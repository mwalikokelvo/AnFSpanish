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

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        // External links (Ko-fi tip jar, GitHub feedback) open in the system
        // browser. The capability allowlist restricts this to ko-fi.com and
        // this repo's GitHub pages; see capabilities/default.json.
        .plugin(tauri_plugin_opener::init())
        .run(tauri::generate_context!())
        .expect("error while running AnF Spanish");
}
