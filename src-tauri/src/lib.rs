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

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        // External links (Ko-fi tip jar, GitHub feedback) open in the system
        // browser. The capability allowlist restricts this to ko-fi.com and
        // this repo's GitHub pages; see capabilities/default.json.
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![write_widget_snapshot])
        .run(tauri::generate_context!())
        .expect("error while running AnF Spanish");
}
