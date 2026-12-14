#!/usr/bin/env python3
"""Audio pack manifest for AnFSpanish (see docs/APK-SIZE.md).

Packs are per-dialect/per-kind so a future downloader can fetch story audio
once, verify SHA-256, resume with HTTP Range, then work offline. No account,
no store. Run from repo root: python3 scripts/audio-packs.py [--hashes]
"""
import hashlib, json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PACKS = {
    "mx-stories": "app/audio/mx/stories",
    "es-stories": "app/audio/stories",
    "mx-words": "app/audio/mx/words",
    "es-words": "app/audio/words",
}
OPUS24_RATIO = 0.254  # measured Dec 12 2026, 24-file sample, docs/APK-SIZE.md

def pack_info(rel, hashes=False):
    files = sorted((ROOT / rel).rglob("*.mp3"))
    total = sum(f.stat().st_size for f in files)
    digest = hashlib.sha256()
    entries = []
    for f in files:
        name = f.relative_to(ROOT).as_posix()
        digest.update(name.encode()); digest.update(str(f.stat().st_size).encode())
        if hashes:
            h = hashlib.sha256(f.read_bytes()).hexdigest()
            entries.append({"path": name, "bytes": f.stat().st_size, "sha256": h})
    info = {"dir": rel, "files": len(files), "bytes": total,
            "mib": round(total / 1048576, 1),
            "opus24_projected_mib": round(total * OPUS24_RATIO / 1048576, 1),
            "list_sha256": digest.hexdigest()}
    if hashes:
        info["entries"] = entries
    return info

def main():
    hashes = "--hashes" in sys.argv
    manifest = {"version": 1, "packs": {k: pack_info(v, hashes) for k, v in PACKS.items()}}
    out = ROOT / "audio-packs-manifest.json"
    out.write_text(json.dumps(manifest, indent=2) + "\n")
    for k, v in manifest["packs"].items():
        print(f"{k}: {v['files']} files, {v['mib']} MiB MP3, ~{v['opus24_projected_mib']} MiB Opus24")
    print("wrote", out.name)

if __name__ == "__main__":
    main()
