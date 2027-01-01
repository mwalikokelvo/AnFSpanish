#!/usr/bin/env python3
"""Print the SHORT GitHub release body for a version, or the full changelog.

Usage:
  python3 scripts/release-notes.py 1.4.0 [--debug-signed-android]
  python3 scripts/release-notes.py 1.4.0 --full   # FULL-CHANGELOG asset

Correction -> check (owner order Dec 31, 2026): the v1.4.0 body was a
13,302-char wall before the Assets because this script dumped the whole
CHANGELOG section into the body. Now the body is the short template only:
Download first per platform, at most 8 plain "What's new" bullets, at
most 2 Known-limits lines, and a link to the FULL-CHANGELOG asset where
the complete section lives. tools/check-release-notes.js enforces the
length/template/no-jargon rules and runs in CI and in release.yml before
publish, so a wall fails the release instead of shipping.

The short bullets/limits live in the CHANGELOG section inside markers:

    <!-- user-notes
    - Plain bullet for the user.
    -->
    <!-- user-limits
    Device checks are still UNVERIFIED on real phones.
    -->

Missing markers fail loudly with that template; there is no fallback to
dumping the full section into the body.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO = "mwalikokelvo/AnFSpanish"


def changelog_section(version: str) -> str:
    text = (ROOT / "CHANGELOG.md").read_text()
    match = re.search(
        rf"(?ms)^## \[{re.escape(version)}\][^\n]*\n(.*?)(?=^## \[|\Z)", text
    )
    if not match:
        sys.exit(f"CHANGELOG.md has no '## [{version}]' section")
    return match.group(1).strip()


def marked(section: str, name: str, version: str) -> str:
    match = re.search(rf"(?ms)<!--\s*{name}\s*\n(.*?)-->", section)
    if not match or not match.group(1).strip():
        sys.exit(
            f"CHANGELOG.md [{version}] has no <!-- {name} ... --> block.\n"
            "Short user notes are required; the full section is never "
            "dumped into the release body. Add inside the section:\n\n"
            "<!-- user-notes\n"
            "- At most 8 plain bullets, written for the user.\n"
            "-->\n"
            "<!-- user-limits\n"
            "At most 2 lines, including device UNVERIFIED when true.\n"
            "-->"
        )
    return match.group(1).strip()


def asset(version: str, name: str) -> str:
    return f"https://github.com/{REPO}/releases/download/v{version}/{name}"


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        sys.exit("usage: release-notes.py <x.y.z> [--debug-signed-android] [--full]")
    version = args[0]
    section = changelog_section(version)

    if "--full" in sys.argv:
        body = re.sub(r"(?ms)<!--\s*user-(?:notes|limits)\s*\n.*?-->\n?", "", section)
        print(f"# AnF Spanish {version} \u2014 full changelog\n")
        print(body.strip())
        return

    bullets = marked(section, "user-notes", version)
    limits = marked(section, "user-limits", version)
    debug_signed = "--debug-signed-android" in sys.argv
    debug = " (debug-signed build)" if debug_signed else ""
    # Asset name must match release.yml exactly, or the Download link 404s.
    apk_name = (f"AnF-Spanish-{version}-android-debug-signed.apk" if debug_signed
                else f"AnF-Spanish-{version}-android.apk")
    apk = asset(version, apk_name)
    setup = asset(version, f"AnF-Spanish-{version}-windows-setup.exe")
    portable = asset(version, f"AnF-Spanish-{version}-windows-portable.zip")
    appimage = asset(version, f"AnF-Spanish-{version}-linux-x86_64.AppImage")
    full = asset(version, f"FULL-CHANGELOG-v{version}.md")

    print(f"""## Download

- **Android:** [APK]({apk}) \u2014 install over the existing app, keep data. Never uninstall first.{debug}
- **Windows:** [setup.exe]({setup}) or [portable.zip]({portable}) \u2014 install over existing, keep data.
- **Linux:** [AppImage]({appimage}) \u2014 make executable, run it, keep your data.

Fully offline from first launch: dictionary, lessons, stories and audio bundled in. No ads, no paywall, no account. Large download (~350\u2013400 MB) because nothing is fetched later.

## What's new

{bullets}

## Known limits

{limits}

Full changelog: [FULL-CHANGELOG-v{version}.md]({full})

\u2014 AnF""")


if __name__ == "__main__":
    main()
