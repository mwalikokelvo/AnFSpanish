#!/usr/bin/env python3
"""Patch the Tauri-generated Android project (src-tauri/gen/android).

The Android project is generated in CI by `tauri android init` and is not
committed (see .gitignore), so the two changes we need are applied here,
right after init, by both native.yml and release.yml:

1. Release signing from keystore.properties, when that file exists.
   CI writes it from the ANDROID_KEYSTORE_BASE64 / ANDROID_KEYSTORE_PASSWORD
   repo secrets (plus optional ANDROID_KEY_ALIAS / ANDROID_KEY_PASSWORD).
   Without it the release build stays unsigned and CI falls back to a
   debug-signed APK, flagged in the release notes. No key is ever committed.
2. Microphone permission, for the Speak/Shadow recording features
   (getUserMedia in app/app.js). The Tauri template only declares INTERNET.
3. The home-screen widget (android-widget/): plain-Java AppWidgetProvider
   plus RemoteViews resources, copied in, and its <receiver> inserted into
   the generated manifest. No permission, no dependency. See
   docs/home-screen-widget.md.

Book open-with/share intent filters (VIEW/SEND) are deliberately
NOT registered: nothing in the native layer reads an intent URI or
EXTRA_STREAM yet, so a filter would launch the app and silently
drop the book. They land together with a real native handler and
device proof; until then the in-app picker is the Android route.

Idempotent: running it twice changes nothing the second time.
Fails loudly if the generated template no longer matches the anchors,
so a Tauri template change breaks CI visibly instead of silently
shipping an unsigned or mic-less APK.

4. Speech (android-tts/): Android WebView has no speechSynthesis, so a
   TextToSpeech bridge is copied in, attached in MainActivity, and the
   TTS engine query is declared (required to see it on Android 11+).
"""

import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ANDROID = ROOT / "src-tauri" / "gen" / "android"
GRADLE = ANDROID / "app" / "build.gradle.kts"
MANIFEST = ANDROID / "app" / "src" / "main" / "AndroidManifest.xml"

# Imports only: Gradle allows imports before the plugins block, but not
# other statements, so the properties load goes after it (SIGNING_VALS).
SIGNING_HEADER = """
// --- AnF Spanish: release signing (scripts/patch-android.py) ---
// keystore.properties is written by CI from repo secrets and never committed.
import java.util.Properties
import java.io.FileInputStream
"""

SIGNING_VALS = """
// --- AnF Spanish: release signing (scripts/patch-android.py) ---
val keystoreProperties = Properties()
val keystorePropertiesFile = rootProject.file("keystore.properties")
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(FileInputStream(keystorePropertiesFile))
}

"""

SIGNING_CONFIG = """
    signingConfigs {
        create("release") {
            if (keystorePropertiesFile.exists()) {
                keyAlias = keystoreProperties["keyAlias"] as String
                keyPassword = keystoreProperties["keyPassword"] as String
                storeFile = file(keystoreProperties["storeFile"] as String)
                storePassword = keystoreProperties["storePassword"] as String
            }
        }
    }
"""

PERMISSIONS = [
    "android.permission.RECORD_AUDIO",
    "android.permission.MODIFY_AUDIO_SETTINGS",
    # In-app update install: hand the verified APK to the system installer.
    "android.permission.REQUEST_INSTALL_PACKAGES",
]


def patch_gradle() -> None:
    text = GRADLE.read_text()
    if "keystoreProperties" in text:
        print("build.gradle.kts: signing already patched")
        return

    # 1. Imports at the very top (only the ones the template does not
    #    already have — current Tauri templates import Properties, and a
    #    duplicate import is a Kotlin compile error); the properties load
    #    after the plugins block, just before android { } (Gradle
    #    requires plugins first).
    header = SIGNING_HEADER
    for imp in ("import java.util.Properties", "import java.io.FileInputStream"):
        if imp in text:
            header = header.replace(imp + "\n", "")
    text = header.lstrip("\n") + "\n" + text
    android = re.search(r"^android\s*\{", text, re.MULTILINE)
    if not android:
        sys.exit("patch-android: no android block in build.gradle.kts")
    text = text[: android.start()] + SIGNING_VALS.lstrip("\n") + text[android.start() :]

    # 2. signingConfigs block just before buildTypes, inside android { }.
    anchor = re.search(r"^(\s*)buildTypes\s*\{", text, re.MULTILINE)
    if not anchor:
        sys.exit("patch-android: no buildTypes block in build.gradle.kts")
    text = text[: anchor.start()] + SIGNING_CONFIG.lstrip("\n") + text[anchor.start() :]

    # 3. Use it for the release build type, only when the keystore exists.
    release = re.search(r'(getByName\("release"\)\s*\{)', text)
    if not release:
        sys.exit('patch-android: no getByName("release") in build.gradle.kts')
    line = (
        "\n            if (keystorePropertiesFile.exists()) "
        'signingConfig = signingConfigs.getByName("release")'
    )
    text = text[: release.end()] + line + text[release.end() :]

    GRADLE.write_text(text)
    print("build.gradle.kts: signing patched")


def patch_manifest() -> None:
    text = MANIFEST.read_text()
    added = []
    for perm in PERMISSIONS:
        if perm in text:
            continue
        tag = f'    <uses-permission android:name="{perm}" />\n'
        # Insert after the last existing uses-permission, else after <manifest ...>.
        matches = list(re.finditer(r"[ \t]*<uses-permission[^>]*/>\n", text))
        if matches:
            at = matches[-1].end()
        else:
            m = re.search(r"<manifest[^>]*>\n", text)
            if not m:
                sys.exit("patch-android: no <manifest> tag in AndroidManifest.xml")
            at = m.end()
        text = text[:at] + tag + text[at:]
        added.append(perm)
    if added:
        MANIFEST.write_text(text)
        print("AndroidManifest.xml: added " + ", ".join(added))
    else:
        print("AndroidManifest.xml: permissions already present")


WIDGET_RECEIVER = """        <!-- AnF Spanish home-screen widget (scripts/patch-android.py) -->
        <receiver
            android:name=".SpanishWidgetProvider"
            android:exported="true"
            android:label="@string/anf_widget_name">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
            </intent-filter>
            <meta-data
                android:name="android.appwidget.provider"
                android:resource="@xml/widget_spanish_info" />
        </receiver>
"""


def patch_widget() -> None:
    source = ROOT / "android-widget"
    main_dir = ANDROID / "app" / "src" / "main"
    if not source.is_dir():
        sys.exit("patch-android: android-widget/ not found")
    # The widget class lives in the app namespace so it can use R directly.
    # If the generated namespace ever moves, fail here instead of shipping
    # a widget that cannot compile or be found.
    if "com.alwaysnforever.anfspanish" not in GRADLE.read_text():
        sys.exit("patch-android: generated namespace is not com.alwaysnforever.anfspanish")
    copied = 0
    for src in sorted(source.rglob("*")):
        if not src.is_file():
            continue
        dst = main_dir / src.relative_to(source)
        dst.parent.mkdir(parents=True, exist_ok=True)
        if not dst.exists() or dst.read_bytes() != src.read_bytes():
            shutil.copyfile(src, dst)
            copied += 1
    text = MANIFEST.read_text()
    if "SpanishWidgetProvider" in text:
        print(f"widget: receiver already present ({copied} files copied)")
        return
    anchor = text.rfind("    </application>")
    if anchor < 0:
        anchor = text.rfind("</application>")
    if anchor < 0:
        sys.exit("patch-android: no </application> in AndroidManifest.xml")
    MANIFEST.write_text(text[:anchor] + WIDGET_RECEIVER + text[anchor:])
    print(f"widget: {copied} files copied, receiver added")


TTS_QUERIES = """    <!-- AnF Spanish: see the speech engine on Android 11+ -->
    <queries>
        <intent>
            <action android:name="android.intent.action.TTS_SERVICE" />
        </intent>
    </queries>
"""

TTS_HOOK = """
  override fun onWebViewCreate(webView: android.webkit.WebView) {
    webView.addJavascriptInterface(TtsBridge(this, webView), "AnFTts")
  }
"""


def patch_tts() -> None:
    main_dir = ANDROID / "app" / "src" / "main"
    relative = Path("java/com/alwaysnforever/anfspanish")
    bridge = ROOT / "android-tts" / relative / "TtsBridge.java"
    activity = main_dir / relative / "MainActivity.kt"
    if not bridge.is_file() or not activity.is_file():
        sys.exit("patch-android: TtsBridge.java or generated MainActivity.kt not found")
    shutil.copyfile(bridge, main_dir / relative / "TtsBridge.java")

    code = activity.read_text()
    if "TtsBridge" not in code:
        anchor = re.search(r"class MainActivity\s*:\s*TauriActivity\(\)\s*\{\n", code)
        if not anchor:
            sys.exit("patch-android: no MainActivity class body to hook")
        activity.write_text(code[: anchor.end()] + TTS_HOOK.lstrip("\n") + code[anchor.end() :])

    text = MANIFEST.read_text()
    if "android.intent.action.TTS_SERVICE" not in text:
        app_tag = re.search(r"^[ \t]*<application\b", text, re.MULTILINE)
        if not app_tag:
            sys.exit("patch-android: no <application> in AndroidManifest.xml")
        MANIFEST.write_text(text[: app_tag.start()] + TTS_QUERIES + text[app_tag.start() :])
    print("speech: bridge copied, MainActivity hooked, TTS query declared")


def main() -> None:
    if not GRADLE.exists() or not MANIFEST.exists():
        sys.exit(
            "patch-android: src-tauri/gen/android not found — "
            "run `tauri android init` first"
        )
    patch_gradle()
    patch_manifest()
    patch_widget()
    patch_tts()


if __name__ == "__main__":
    main()
