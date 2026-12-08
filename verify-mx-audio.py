#!/usr/bin/env python3
"""Verify Mexico-voice audio: every mx clip has real duration > 0 (ffprobe),
and both mx manifests list exactly the files on disk (no missing, no orphan).
Also confirms the Spain set is untouched (564 files, manifest matches).
Usage: python3 verify-mx-audio.py
Exit 0 = all checks pass.
"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
AUDIO = ROOT / "app" / "audio"
MX = AUDIO / "mx"


def duration(path):
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(path)], capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except ValueError:
        return 0.0


def check_manifest(manifest_path, base_dir):
    man = json.loads(Path(manifest_path).read_text(encoding="utf-8"))
    listed = set()
    for w, e in man.get("words", {}).items():
        if e.get("wordFile"):
            listed.add(e["wordFile"])
        if e.get("sentenceFile"):
            listed.add(e["sentenceFile"])
    for sents in man.get("stories", {}).values():
        for s in sents:
            listed.add(s["file"])
    on_disk = {str(p.relative_to(base_dir)) for p in base_dir.rglob("*.mp3")}
    missing = sorted(listed - on_disk)
    orphans = sorted(on_disk - listed)
    bad = []
    total_dur = 0.0
    for rel in sorted(listed):
        d = duration(base_dir / rel)
        total_dur += d
        if d <= 0:
            bad.append(rel)
    return {"words": len(man.get("words", {})),
            "story_sents": sum(len(v) for v in man.get("stories", {}).values()),
            "listed": len(listed), "on_disk": len(on_disk),
            "missing": missing, "orphans": orphans, "bad": bad,
            "total_minutes": total_dur / 60}


def main():
    ok = True
    all_listed = set()
    for name, mpath, base in [
            ("mx core", MX / "manifest.json", MX),
            ("mx ext", MX / "manifest-ext.json", MX)]:
        r = check_manifest(mpath, base)
        print(f"[{name}] words={r['words']} story_sents={r['story_sents']} "
              f"listed={r['listed']} duration={r['total_minutes']:.2f} min")
        for k in ("missing", "bad"):
            if r[k]:
                ok = False
                print(f"  {k}: {r[k][:10]}{'...' if len(r[k]) > 10 else ''}")
        man = json.loads(Path(mpath).read_text(encoding="utf-8"))
        for w, e in man.get("words", {}).items():
            if e.get("wordFile"):
                all_listed.add(e["wordFile"])
            if e.get("sentenceFile"):
                all_listed.add(e["sentenceFile"])
        for sents in man.get("stories", {}).values():
            for s in sents:
                all_listed.add(s["file"])
    on_disk = {str(p.relative_to(MX)) for p in MX.rglob("*.mp3")}
    orphans = sorted(on_disk - all_listed)
    print(f"[mx combined] listed={len(all_listed)} on_disk={len(on_disk)} "
          f"orphans={len(orphans)}")
    if orphans:
        ok = False
        print(f"  orphans: {orphans[:10]}")
    # Spain set untouched
    spain = json.loads((AUDIO / "manifest.json").read_text(encoding="utf-8"))
    listed = set()
    for w, e in spain["words"].items():
        listed.add(e["wordFile"])
        listed.add(e["sentenceFile"])
    for sents in spain["stories"].values():
        for s in sents:
            listed.add(s["file"])
    disk_words = {f"words/{p.name}" for p in (AUDIO / "words").glob("*.mp3")}
    disk_stories = {f"stories/{p.name}" for p in (AUDIO / "stories").glob("*.mp3")}
    print(f"[spain] listed={len(listed)} on_disk={len(disk_words | disk_stories)} "
          f"match={listed == (disk_words | disk_stories)}")
    if listed != (disk_words | disk_stories):
        ok = False
    # JS mirrors parse
    for js in ["audio-manifest-mx.js", "audio-manifest-mx-ext.js"]:
        txt = (ROOT / "app" / "data" / js).read_text(encoding="utf-8")
        var, payload = txt.split("=", 1)
        json.loads(payload.strip().rstrip(";"))
        print(f"[js] {js} parses OK ({var.strip()})")
    print("PASS" if ok else "FAIL")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
