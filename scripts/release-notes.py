#!/usr/bin/env python3
"""Print the GitHub release notes for a version.

Usage: python3 scripts/release-notes.py 1.0.0 [--debug-signed-android]

Notes are the matching CHANGELOG.md section, wrapped with install
instructions. --debug-signed-android adds the warning that applies when
the ANDROID_KEYSTORE_* secrets were not set for the release build.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def changelog_section(version: str) -> str:
    text = (ROOT / "CHANGELOG.md").read_text()
    match = re.search(
        rf"(?ms)^## \[{re.escape(version)}\][^\n]*\n(.*?)(?=^## \[|\Z)", text
    )
    if not match:
        sys.exit(f"CHANGELOG.md has no '## [{version}]' section")
    return match.group(1).strip()


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        sys.exit("usage: release-notes.py <x.y.z> [--debug-signed-android]")
    version = args[0]
    debug_signed = "--debug-signed-android" in sys.argv

    print(f"""# AnF Spanish {version}

The native app: the full dictionary, lessons, stories and every audio clip
are bundled in, so it works completely offline from the first launch.
No ads, no paywall, no account. The download is large (~350-400 MB)
because nothing is fetched later.

## Install

- **Windows:** run `AnF-Spanish-{version}-windows-setup.exe`
  (per-user install, no admin needed), or unzip
  `AnF-Spanish-{version}-windows-portable.zip` and run the exe inside.
  Windows may show a SmartScreen warning because the app is not
  code-signed; choose "More info" then "Run anyway".
- **Linux:** download `AnF-Spanish-{version}-linux-x86_64.AppImage`,
  make it executable (`chmod +x`), and run it.
- **Android:** download the APK and open it to install (sideload;
  allow installs from your browser/files app when asked).
  64-bit ARM phones (aarch64), Android 7.0+.
- **iPhone/iPad:** use the web app at anf-spanish.vercel.app for now
  (add it to the Home Screen); an AltStore build is a later phase.

Verify downloads against `SHA256SUMS` if you like.
""")

    if debug_signed:
        print("""> **Android signing:** this APK is debug-signed because the
> ANDROID_KEYSTORE_* release secrets were not set when it was built.
> It installs and runs fine, but a later properly-signed release will
> not update it in place — you would uninstall first, which deletes
> on-device progress. Add the secrets before the next release.
""")

    print(changelog_section(version))


if __name__ == "__main__":
    main()
