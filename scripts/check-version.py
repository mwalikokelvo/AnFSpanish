#!/usr/bin/env python3
"""Check that a release version matches every place the version lives.

Usage: python3 scripts/check-version.py 1.0.0

The version is kept in src-tauri/tauri.conf.json (what the app reports),
src-tauri/Cargo.toml, package.json, and app/auto-update.js (what the
update popup compares against). A release is only built when all four
already carry the requested version, and CHANGELOG.md has a section
for it — so a release can never ship mislabelled.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main() -> None:
    if len(sys.argv) != 2 or not re.fullmatch(r"\d+\.\d+\.\d+", sys.argv[1]):
        sys.exit("usage: check-version.py <x.y.z>")
    wanted = sys.argv[1]

    found = {}
    conf = json.loads((ROOT / "src-tauri/tauri.conf.json").read_text())
    found["src-tauri/tauri.conf.json"] = conf["version"]
    cargo = (ROOT / "src-tauri/Cargo.toml").read_text()
    found["src-tauri/Cargo.toml"] = re.search(
        r'(?m)^version\s*=\s*"([^"]+)"', cargo
    ).group(1)
    pkg = json.loads((ROOT / "package.json").read_text())
    found["package.json"] = pkg["version"]
    auto_update = (ROOT / "app/auto-update.js").read_text()
    found["app/auto-update.js"] = re.search(
        r"CURRENT_VERSION\s*=\s*'([^']+)'", auto_update
    ).group(1)

    bad = {k: v for k, v in found.items() if v != wanted}
    if bad:
        for path, version in bad.items():
            print(f"{path} carries {version}, not {wanted}")
        sys.exit("version mismatch — bump every file above, commit, then release")

    changelog = (ROOT / "CHANGELOG.md").read_text()
    if not re.search(rf"(?m)^## \[{re.escape(wanted)}\]", changelog):
        sys.exit(f"CHANGELOG.md has no '## [{wanted}]' section")

    print(f"version {wanted} confirmed in tauri.conf.json, Cargo.toml, "
          "package.json, app/auto-update.js and CHANGELOG.md")


if __name__ == "__main__":
    main()
