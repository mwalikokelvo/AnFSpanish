// AnF Spanish native shell (Tauri v2).
//
// The app itself is the existing static web app in ../app — dictionary data,
// stories, lessons and every audio clip are embedded in the binary via
// build.frontendDist in tauri.conf.json, so the installed app works fully
// offline with no first-run download. Progress persists in the webview's
// per-app localStorage, exactly as in the browser build.
//
// Local AI (Ollama/Whisper) is a later phase and deliberately not wired in
// here; nothing in this shell blocks on it.

/// Write the home-screen widget snapshot (app/widget-snapshot.js is the
/// contract; docs/home-screen-widget.md). One fixed file in app-private
/// storage, size-capped, prefix-checked, written atomically (temp +
/// rename) so the widget never reads half a snapshot. No network, no
/// other files, nothing read back.
///
/// ANDROID ONLY. `data_dir()` on purpose, not `app_data_dir()`: on Android
/// Tauri's data_dir() is the activity data dir, exactly what the widget
/// reads via Context.getDataDir(); app_data_dir()'s identifier handling is
/// murkier. On desktop data_dir() is the BARE shared user data dir (no
/// bundle identifier), so writing there would drop an unscoped file where
/// no widget exists and where other Always&Forever apps would collide.
/// Off Android this command is therefore an honest no-op skip: it writes
/// nothing and claims no widget update. The exact on-device path is
/// UNVERIFIED until a device run proves the widget reads what this wrote.
///
/// No capability entry: Tauri v2 allows app-registered commands to the
/// app's own windows by default (this app has one window, and the command
/// can only write this one validated file). Plugin commands are the ones
/// the capability allowlist gates.
#[cfg(not(target_os = "android"))]
#[tauri::command]
fn write_widget_snapshot(app: tauri::AppHandle, snapshot: String) -> Result<(), String> {
    let _ = (app, snapshot);
    Ok(()) // no desktop widget; never write the shared data dir
}

#[cfg(target_os = "android")]
#[tauri::command]
fn write_widget_snapshot(app: tauri::AppHandle, snapshot: String) -> Result<(), String> {
    use tauri::Manager;
    const MAX_BYTES: usize = 512 * 1024; // agrees with the JS builder and the widget
    if snapshot.len() > MAX_BYTES
        || !snapshot.starts_with("{\"version\":1,\"app\":\"anf-spanish\",")
        || snapshot.contains('\0')
    {
        return Err("not a v1 widget snapshot".into());
    }
    let dir = app.path().data_dir().map_err(|e| e.to_string())?;
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let tmp = dir.join("widget-snapshot.json.tmp");
    std::fs::write(&tmp, snapshot.as_bytes()).map_err(|e| e.to_string())?;
    std::fs::rename(&tmp, dir.join("widget-snapshot.json")).map_err(|e| e.to_string())
}


/// In-app update downloader (user's permanent rule, Dec 28, 2026: one
/// click and the download starts inside the app; never rerouted to
/// GitHub/HuggingFace/a browser). Streams this repo's own release
/// asset to app-private storage with HTTP Range resume from a `.part`
/// file, incremental SHA-256 while streaming (the partial is re-hashed
/// on resume, so the digest covers the whole file), progress events
/// (`update-download`), and pause/cancel flags the popup sets through
/// `download_update_control`. The old flow verified only up to 64 MiB
/// in webview memory and opened the browser for every real
/// 364-443 MB asset; there is no size cap here because bytes go to
/// disk, never to memory. A checksum mismatch deletes the partial and
/// installs nothing. Activation is `install_downloaded_update`, which
/// hands the verified file to the OS installer — that OS step is
/// labelled in the UI, and Android intent behaviour is UNVERIFIED
/// until a device run proves it.
mod update_download {
    use sha2::{Digest, Sha256};
    use std::io::{Read, Seek, SeekFrom, Write};
    use std::path::PathBuf;
    use std::sync::atomic::{AtomicU8, Ordering};
    use tauri::{Emitter, Manager};

    pub const RUN: u8 = 0;
    pub const PAUSE: u8 = 1;
    pub const CANCEL: u8 = 2;
    pub static CONTROL: AtomicU8 = AtomicU8::new(RUN);
    static ACTIVE: AtomicU8 = AtomicU8::new(0);

    const URL_PREFIX: &str =
        "https://github.com/mwalikokelvo/AnFSpanish/releases/download/";

    pub fn downloads_dir(app: &tauri::AppHandle) -> Result<PathBuf, String> {
        // app_data_dir, not cache: cache is purgeable and a verified
        // 370 MB download must not vanish before install.
        let base = app
            .path()
            .app_data_dir()
            .or_else(|_| app.path().app_cache_dir())
            .map_err(|e| e.to_string())?;
        let dir = base.join("update-downloads");
        std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
        Ok(dir)
    }

    fn safe_name(name: &str) -> Result<String, String> {
        if name.is_empty()
            || name.len() > 160
            || !name
                .chars()
                .all(|c| c.is_ascii_alphanumeric() || "._-".contains(c))
            || name.starts_with('.')
        {
            return Err("bad asset name".into());
        }
        Ok(name.to_string())
    }

    fn emit(app: &tauri::AppHandle, state: &str, received: u64, total: u64) {
        let _ = app.emit(
            "update-download",
            serde_json::json!({ "state": state, "received": received, "total": total }),
        );
    }

    pub fn run(
        app: tauri::AppHandle,
        url: String,
        name: String,
        expected_sha256: Option<String>,
        expected_size: u64,
    ) -> Result<serde_json::Value, String> {
        if !url.starts_with(URL_PREFIX) || url.contains("..") || url.contains('?') {
            return Err("only this repo's release downloads are allowed".into());
        }
        let name = safe_name(&name)?;
        // Name is bound to the URL's last segment: an asset cannot be
        // saved under a different name/extension than it was fetched as.
        if url.rsplit('/').next() != Some(name.as_str()) {
            return Err("asset name does not match its download URL".into());
        }
        if ACTIVE.swap(1, Ordering::SeqCst) == 1 {
            return Err("a download is already running".into());
        }
        let result = run_inner(&app, &url, &name, expected_sha256, expected_size);
        ACTIVE.store(0, Ordering::SeqCst);
        result
    }

    fn run_inner(
        app: &tauri::AppHandle,
        url: &str,
        name: &str,
        expected_sha256: Option<String>,
        expected_size: u64,
    ) -> Result<serde_json::Value, String> {
        let dir = downloads_dir(app)?;
        let part = dir.join(format!("{name}.part"));
        let final_path = dir.join(name);
        if final_path.exists() && expected_size > 0 {
            if let Ok(meta) = std::fs::metadata(&final_path) {
                if meta.len() == expected_size {
                    // Never trust a same-size file blindly: hash it.
                    let mut hasher = Sha256::new();
                    let mut f = std::fs::File::open(&final_path)
                        .map_err(|e| e.to_string())?;
                    let mut buf = [0u8; 65536];
                    loop {
                        let n = f.read(&mut buf).map_err(|e| e.to_string())?;
                        if n == 0 { break; }
                        hasher.update(&buf[..n]);
                    }
                    let actual = format!("{:x}", hasher.finalize());
                    if let Some(expected) = &expected_sha256 {
                        if !expected.eq_ignore_ascii_case(&actual) {
                            let _ = std::fs::remove_file(&final_path);
                            return Err("existing download failed checksum;                                         deleted — download again".into());
                        }
                    }
                    return Ok(serde_json::json!({
                        "state": "done", "received": expected_size,
                        "total": expected_size, "sha256": actual,
                        "verified": expected_sha256.is_some(),
                        "path": final_path.to_string_lossy(),
                        "alreadyDownloaded": true }));
                }
            }
        }
        let mut existing = std::fs::metadata(&part).map(|m| m.len()).unwrap_or(0);
        if expected_size > 0 && existing > expected_size {
            let _ = std::fs::remove_file(&part);
            existing = 0;
        }
        let mut hasher = Sha256::new();
        if existing > 0 {
            let mut f = std::fs::File::open(&part).map_err(|e| e.to_string())?;
            let mut buf = [0u8; 65536];
            loop {
                let n = f.read(&mut buf).map_err(|e| e.to_string())?;
                if n == 0 { break; }
                hasher.update(&buf[..n]);
            }
        }
        if expected_size > 0 && existing == expected_size {
            return finish(app, &part, &final_path, hasher, expected_sha256, existing, expected_size);
        }
        let agent = ureq::AgentBuilder::new()
            .timeout_connect(std::time::Duration::from_secs(20))
            .timeout_read(std::time::Duration::from_secs(30))
            .build();
        let mut req = agent.get(url);
        if existing > 0 {
            req = req.set("Range", &format!("bytes={existing}-"));
        }
        let resp = match req.call() {
            Ok(r) => r,
            Err(ureq::Error::Status(416, _)) if existing > 0 => {
                // Range beyond end: partial is already complete.
                return finish(app, &part, &final_path, hasher,
                              expected_sha256, existing, expected_size);
            }
            Err(e) => return Err(format!("download failed: {e}")),
        };
        let status = resp.status();
        let mut received = existing;
        let mut range_restarted = false;
        if existing > 0 && status == 200 {
            // Server ignored Range: honest restart from zero.
            range_restarted = true;
            received = 0;
            hasher = Sha256::new();
        } else if status != 200 && status != 206 {
            return Err(format!("download failed: HTTP {status}"));
        }
        if existing > 0 && status == 206 {
            let cr = resp.header("content-range").unwrap_or("").to_string();
            let start: Option<u64> = cr
                .strip_prefix("bytes ")
                .and_then(|s| s.split('-').next())
                .and_then(|s| s.parse().ok());
            if start != Some(existing) {
                return Err("server resumed at the wrong place; retry".into());
            }
        }
        let total = if expected_size > 0 {
            expected_size
        } else {
            resp.header("content-length")
                .and_then(|v| v.parse::<u64>().ok())
                .map(|len| if status == 206 { existing + len } else { len })
                .unwrap_or(0)
        };
        let mut file = std::fs::OpenOptions::new()
            .create(true)
            .write(true)
            .open(&part)
            .map_err(|e| e.to_string())?;
        if range_restarted || existing == 0 {
            file.set_len(0).map_err(|e| e.to_string())?;
            file.seek(SeekFrom::Start(0)).map_err(|e| e.to_string())?;
        } else {
            file.seek(SeekFrom::End(0)).map_err(|e| e.to_string())?;
        }
        emit(app, "downloading", received, total);
        let mut reader = resp.into_reader();
        let mut buf = [0u8; 65536];
        let mut last_emit = std::time::Instant::now();
        loop {
            match CONTROL.load(Ordering::SeqCst) {
                PAUSE => {
                    file.flush().map_err(|e| e.to_string())?;
                    emit(app, "paused", received, total);
                    return Ok(serde_json::json!({
                        "state": "paused", "received": received, "total": total }));
                }
                CANCEL => {
                    drop(file);
                    let _ = std::fs::remove_file(&part);
                    emit(app, "cancelled", 0, total);
                    return Ok(serde_json::json!({
                        "state": "cancelled", "received": 0, "total": total }));
                }
                _ => {}
            }
            let n = reader.read(&mut buf).map_err(|e| {
                format!("download interrupted at {received} bytes; retry resumes: {e}")
            })?;
            if n == 0 { break; }
            hasher.update(&buf[..n]);
            file.write_all(&buf[..n]).map_err(|e| {
                if e.kind() == std::io::ErrorKind::StorageFull {
                    "not enough storage on this device for the download".to_string()
                } else {
                    e.to_string()
                }
            })?;
            received += n as u64;
            if last_emit.elapsed() > std::time::Duration::from_millis(250) {
                emit(app, "downloading", received, total);
                last_emit = std::time::Instant::now();
            }
        }
        file.flush().map_err(|e| e.to_string())?;
        drop(file);
        if total > 0 && received < total {
            emit(app, "error", received, total);
            return Err(format!(
                "download ended early ({received} of {total} bytes); retry resumes where it stopped"
            ));
        }
        let mut out = finish(app, &part, &final_path, hasher, expected_sha256, received, total)?;
        if range_restarted {
            out["rangeRestarted"] = serde_json::json!(true);
        }
        Ok(out)
    }

    fn finish(
        app: &tauri::AppHandle,
        part: &PathBuf,
        final_path: &PathBuf,
        hasher: Sha256,
        expected_sha256: Option<String>,
        received: u64,
        total: u64,
    ) -> Result<serde_json::Value, String> {
        if total > 0 && received > total {
            let _ = std::fs::remove_file(part);
            emit(app, "error", 0, total);
            return Err("download was larger than the published size,                         so it was deleted and nothing was installed".into());
        }
        emit(app, "verifying", received, total);
        let actual = format!("{:x}", hasher.finalize());
        if let Some(expected) = &expected_sha256 {
            if !expected.eq_ignore_ascii_case(&actual) {
                let _ = std::fs::remove_file(part);
                emit(app, "error", 0, total);
                return Err(
                    "checksum mismatch — the downloaded file does not match the \
                     published SHA-256, so it was deleted and nothing was installed"
                        .into(),
                );
            }
        }
        if let Ok(f) = std::fs::File::open(part) {
            let _ = f.sync_all();
        }
        // Windows rename fails when the destination exists.
        let _ = std::fs::remove_file(final_path);
        std::fs::rename(part, final_path).map_err(|e| e.to_string())?;
        emit(app, "done", received, total);
        Ok(serde_json::json!({
            "state": "done", "received": received, "total": total,
            "sha256": actual, "verified": expected_sha256.is_some(),
            "path": final_path.to_string_lossy() }))
    }
}

#[tauri::command]
async fn download_update(
    app: tauri::AppHandle,
    url: String,
    name: String,
    expected_sha256: Option<String>,
    expected_size: u64,
) -> Result<serde_json::Value, String> {
    update_download::CONTROL.store(update_download::RUN, std::sync::atomic::Ordering::SeqCst);
    tauri::async_runtime::spawn_blocking(move || {
        update_download::run(app, url, name, expected_sha256, expected_size)
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
fn download_update_control(action: String) -> Result<(), String> {
    use std::sync::atomic::Ordering;
    let v = match action.as_str() {
        "pause" => update_download::PAUSE,
        "cancel" => update_download::CANCEL,
        "resume" => update_download::RUN,
        _ => return Err("unknown download control action".into()),
    };
    update_download::CONTROL.store(v, Ordering::SeqCst);
    Ok(())
}

/// Hand the verified download to the OS installer (Android package
/// installer / Windows setup / Linux AppImage). Only files inside the
/// app's own update-downloads folder may be opened — never an
/// arbitrary path from the webview. This OS step is labelled in the
/// UI; Android intent behaviour is UNVERIFIED until a device run.
/// Delete a paused partial (and any same-name final) — cancel after
/// pause, when no download run is active to observe the control flag.
#[tauri::command]
fn download_update_delete(app: tauri::AppHandle, name: String) -> Result<(), String> {
    if name.is_empty() || name.contains('/') || name.contains("..") {
        return Err("bad asset name".into());
    }
    let dir = update_download::downloads_dir(&app)?;
    let _ = std::fs::remove_file(dir.join(format!("{name}.part")));
    let _ = std::fs::remove_file(dir.join(&name));
    Ok(())
}

#[tauri::command]
fn install_downloaded_update(app: tauri::AppHandle, path: String) -> Result<(), String> {
    use tauri_plugin_opener::OpenerExt;
    let dir = update_download::downloads_dir(&app)?;
    let target = std::path::PathBuf::from(&path);
    let canon_dir = dir.canonicalize().map_err(|e| e.to_string())?;
    let canon = target.canonicalize().map_err(|e| e.to_string())?;
    let ext = canon.extension().and_then(|e| e.to_str()).unwrap_or("");
    if !canon.starts_with(&canon_dir)
        || !matches!(ext, "apk" | "exe" | "AppImage" | "dmg" | "zip")
    {
        return Err("only a downloaded update file can be installed".into());
    }
    app.opener()
        .open_path(canon.to_string_lossy().to_string(), None::<&str>)
        .map_err(|e| e.to_string())
}

/// Update check on close (user rule, Dec 31, 2026: auto-check on start
/// AND close, manual click check, popup Download now / Remind me later
/// / Skip version persisted, one-click in-app download). The shell
/// intercepts the desktop window close request once, emits
/// `update-close-check`, and lets app/auto-update.js decide: nothing
/// newer (or skipped/snoozed, or the check failed) confirms the close
/// at once; a newer release shows the popup, where Remind me later /
/// Skip version completes the close and Download now cancels it and
/// stays open. The user is never trapped: a second close request
/// while one is pending closes immediately, and if the frontend never
/// acks within 15 seconds the window closes anyway. On mobile there
/// is no window close to intercept; the web layer checks when the app
/// is backgrounded instead. Device behaviour is UNVERIFIED until a
/// device run proves it.
mod close_check {
    use std::sync::atomic::{AtomicBool, Ordering};

    pub static CONFIRMED: AtomicBool = AtomicBool::new(false);
    pub static PENDING: AtomicBool = AtomicBool::new(false);
    pub static ACKED: AtomicBool = AtomicBool::new(false);

    pub fn reset() {
        PENDING.store(false, Ordering::SeqCst);
        ACKED.store(false, Ordering::SeqCst);
    }
}

/// Frontend received the close-check request and is checking/showing
/// the popup, so the shell's no-answer timeout must not fire.
#[tauri::command]
fn close_check_ack() {
    close_check::ACKED.store(true, std::sync::atomic::Ordering::SeqCst);
}

/// Nothing newer (or Remind/Skip chosen): complete the close the user
/// asked for. Install-over/data preservation is the installer's job;
/// closing never touches app data.
#[tauri::command]
fn confirm_close(window: tauri::WebviewWindow) -> Result<(), String> {
    close_check::CONFIRMED.store(true, std::sync::atomic::Ordering::SeqCst);
    close_check::reset();
    window.close().map_err(|e| e.to_string())
}

/// Download now chosen from a close-check popup: stay open, and the
/// next close request checks again from scratch.
#[tauri::command]
fn cancel_close() {
    close_check::reset();
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        // External links (Ko-fi tip jar, GitHub feedback) open in the system
        // browser. The capability allowlist restricts this to ko-fi.com and
        // this repo's GitHub pages; see capabilities/default.json.
        .plugin(tauri_plugin_opener::init())
        .on_window_event(|window, event| {
            if let tauri::WindowEvent::CloseRequested { api, .. } = event {
                use std::sync::atomic::Ordering;
                if close_check::CONFIRMED.load(Ordering::SeqCst) {
                    return; // frontend confirmed: let it close
                }
                if close_check::PENDING.swap(true, Ordering::SeqCst) {
                    // Second close request while the popup/check is
                    // pending: the user insists — never trap them.
                    close_check::CONFIRMED.store(true, Ordering::SeqCst);
                    close_check::reset();
                    return;
                }
                api.prevent_close();
                close_check::ACKED.store(false, Ordering::SeqCst);
                use tauri::Emitter;
                let _ = window.emit("update-close-check", ());
                // No-answer timeout: a wedged frontend must not make
                // the app unclosable. An acked check/popup is exempt.
                let win = window.clone();
                std::thread::spawn(move || {
                    std::thread::sleep(std::time::Duration::from_secs(15));
                    if close_check::PENDING.load(Ordering::SeqCst)
                        && !close_check::ACKED.load(Ordering::SeqCst)
                        && !close_check::CONFIRMED.load(Ordering::SeqCst)
                    {
                        close_check::CONFIRMED.store(true, Ordering::SeqCst);
                        close_check::reset();
                        let _ = win.close();
                    }
                });
            }
        })
        .invoke_handler(tauri::generate_handler![write_widget_snapshot, download_update, download_update_control, download_update_delete, install_downloaded_update, close_check_ack, confirm_close, cancel_close])
        .run(tauri::generate_context!())
        .expect("error while running AnF Spanish");
}
