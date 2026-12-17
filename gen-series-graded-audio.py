#!/usr/bin/env python3
"""Recorded-voice clips for the measured series (Level 0) and graded A1.

The graded/series readers were written after the Dec 7, 2026 clip passes,
so every Listen there fell back to the browser's device voice. This reruns
the SAME offline pass the repo already used (see gen-story-audio-missing.py
and app/audio/README.md), over the exact sentence strings the readers pass
to speak()/speakSeq():

- Spain:  es_ES-davefx-medium (dataset CC0)      -> app/audio/stories/
- Mexico: es_MX-ald-medium    (dataset Unlicense) -> app/audio/mx/stories/
- Piper 1.9.0, MP3 libmp3lame 96 kbps mono 22.05 kHz, no model shipped.

Sentences are read from the data files themselves, never re-split from
joined text: series chapters are authored as paragraphs[].es[] sentence
arrays and graded levels as levels.A1[].es, so a manifest entry is byte-for-
byte the string the app looks up. Manifest story ids are the readers' own
pseudo-ids ('graded-series-<chapter id>', 'graded-<story id>-A1'), so the
exact-text index and any playStory() route both find them with no app.js
change.

A sentence that already has a clip in that voice (a word example, an older
story, or an earlier chapter in this pass) reuses that file instead of
shipping a duplicate recording of the same text. Resume-safe: an existing
mp3 with ffprobe duration > 0 is skipped. Manifests are only written if
every clip succeeded, and only by merging new story ids into the four
existing manifests in their existing byte formats.

Scope is deliberate: series Level 0 first, graded A1 second. Graded A2/B1,
the graded novel, frames and circles still have no clips and stay honestly
labelled device voice until a later pass (numbers in
docs/voice-clips-series.md). Never label a device voice as recorded.

Voices: models are read from ./voices if present, else ANF_VOICES, else
~/workspace/spanish-dict-clone/voices/. The two model files are SHA-256
pinned below to the files that generated the existing 11,371 clips; a
different file under the same name is refused rather than quietly
changing the voice. Piper must be importable as piper_tts
(pip install piper-tts==1.9.0), ffmpeg/ffprobe on PATH.

Usage: python3 gen-series-graded-audio.py [--jobs-only]
"""
import hashlib
import io
import json
import os
import subprocess
import sys
import time
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent
VOICES = ROOT / "voices"
if not (VOICES / "es_ES-davefx-medium.onnx").exists():
    VOICES = Path(os.environ.get("ANF_VOICES") or
                  Path.home() / "workspace" / "spanish-dict-clone" / "voices")
AUDIO = ROOT / "app" / "audio"

MODEL_SHA256 = {
    "es_ES-davefx-medium.onnx":
        "d2c9224e122321aac3c33343957fff4d0f465226cb74c66b0f520ca3f8c0dd07",
    "es_MX-ald-medium.onnx":
        "6ca4b9bc22b3fa19792c212822186fa0f34cb73c1bdced6be83e4038aa946e10",
}

# Exact reader strings, in reader order. Series: Level 0 books only.
JOBS_JS = r"""
const fs = require('fs');
eval(fs.readFileSync('app/data/series-valdeluz.js', 'utf8'));
eval(fs.readFileSync('app/data/graded-stories.js', 'utf8'));
const units = [];
for (const book of ANF_SERIES.books.filter(b => b.level === 0)) {
  for (const ch of book.chapters) {
    units.push({ id: 'graded-series-' + ch.id,
                 sentences: ch.paragraphs.flatMap(p => p.es) });
  }
}
for (const st of ANF_GRADED) {
  units.push({ id: 'graded-' + st.id + '-A1',
               sentences: st.levels.A1.map(s => s.es) });
}
for (const u of units) {
  if (!u.sentences.length) throw new Error('empty unit ' + u.id);
  for (const t of u.sentences) {
    if (!t || t !== t.trim()) throw new Error('untrimmed sentence in ' + u.id);
  }
}
console.log(JSON.stringify(units));
"""


def get_units():
    r = subprocess.run(["node", "-e", JOBS_JS], cwd=ROOT,
                       capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stderr, file=sys.stderr)
        raise SystemExit("node sentence read failed")
    return json.loads(r.stdout)


def existing_text_files(manifests):
    """text -> file for clips a voice already has (words win, as in app)."""
    idx = {}
    for man in manifests:
        for sents in (man.get("stories") or {}).values():
            for c in sents:
                idx[c["text"]] = c["file"]
    for man in manifests:
        for word, e in (man.get("words") or {}).items():
            if e.get("sentenceText") and e.get("sentenceFile"):
                idx[e["sentenceText"]] = e["sentenceFile"]
            if e.get("wordFile"):
                idx[word] = e["wordFile"]
    return idx


def plan(units, have):
    """Manifest entries per unit plus the clips that really need synthesis.

    Reuse is per voice, because the two voices do not cover identical
    word sets; a file planned earlier in this pass is reused too.
    """
    entries, jobs, seen = {}, [], dict(have)
    for u in units:
        rows = []
        for i, text in enumerate(u["sentences"], 1):
            if text in seen:
                rows.append({"text": text, "file": seen[text]})
                continue
            f = "stories/%s-%02d.mp3" % (u["id"], i)
            seen[text] = f
            jobs.append({"text": text, "file": f})
            rows.append({"text": text, "file": f})
        entries[u["id"]] = rows
    return entries, jobs


def ffprobe_duration(path):
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(path)], capture_output=True, text=True)
    try:
        d = float(r.stdout.strip())
        return d if d > 0 else 0.0
    except ValueError:
        return 0.0


def check_model(model):
    want = MODEL_SHA256[model.name]
    got = hashlib.sha256(model.read_bytes()).hexdigest()
    if got != want:
        raise SystemExit(
            f"{model.name} SHA-256 {got} != pinned {want}; refusing to "
            "generate with a different voice file")


class Synth:
    def __init__(self, model):
        from piper_tts import PiperVoice, SynthesisConfig
        self.voice = PiperVoice.load(str(model))
        self.cfg = SynthesisConfig()
        self.sr = self.voice.config.sample_rate

    def to_mp3(self, text, out_path):
        buf = io.BytesIO()
        with wave.open(buf, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(self.sr)
            self.voice.synthesize_wav(text, w, self.cfg)
        wav = buf.getvalue()
        if len(wav) <= 44:
            return False, "empty wav"
        r = subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", "pipe:0",
             "-codec:a", "libmp3lame", "-b:a", "96k", "-ac", "1",
             "-ar", "22050", str(out_path)],
            input=wav, capture_output=True)
        if r.returncode != 0:
            return False, r.stderr.decode()[:200]
        return True, ""


def run_voice(name, model, base_dir, jobs):
    check_model(model)
    print(f"[{name}] voice {model.name} -> {base_dir} ({len(jobs)} clips)",
          flush=True)
    synth = Synth(model)
    done, skipped, failed = 0, 0, []
    t0 = time.time()
    for i, j in enumerate(jobs, 1):
        out = base_dir / j["file"]
        out.parent.mkdir(parents=True, exist_ok=True)
        if out.exists() and ffprobe_duration(out) > 0:
            skipped += 1
            continue
        ok, err = synth.to_mp3(j["text"], out)
        if not ok or ffprobe_duration(out) <= 0:
            failed.append((j["file"], j["text"], err or "zero duration"))
            if out.exists():
                out.unlink()
            print(f"  FAIL {j['file']} :: {j['text'][:60]} :: {err}",
                  flush=True)
        else:
            done += 1
        if i % 50 == 0:
            print(f"  [{name}] {i}/{len(jobs)} done={done} "
                  f"skipped={skipped} failed={len(failed)} "
                  f"elapsed={time.time()-t0:.0f}s", flush=True)
    total = sum((base_dir / j["file"]).stat().st_size for j in jobs
                if (base_dir / j["file"]).exists())
    print(f"[{name}] finished: generated={done} skipped={skipped} "
          f"failed={len(failed)} new bytes={total} "
          f"elapsed={time.time()-t0:.0f}s", flush=True)
    return failed


def load_js_manifest(path, varname):
    txt = path.read_text(encoding="utf-8")
    prefix = "var %s = " % varname
    assert txt.startswith(prefix), f"{path} unexpected prefix"
    body = txt[len(prefix):]
    if body.endswith(";\n"):
        body = body[:-2]
    elif body.endswith(";"):
        body = body[:-1]
    return json.loads(body)


def merge(man, entries, label):
    for unit, rows in entries.items():
        if unit in man["stories"]:
            assert man["stories"][unit] == rows, \
                f"{unit} already in {label} with different entries"
        else:
            man["stories"][unit] = rows
    return man


def update_manifests(es_entries, mx_entries):
    """Merge into all four manifests, each in its existing byte format."""
    es_path = AUDIO / "manifest.json"
    es = merge(json.loads(es_path.read_text(encoding="utf-8")),
               es_entries, "ES JSON")
    es_path.write_text(json.dumps(es, ensure_ascii=False, indent=2) + "\n",
                       encoding="utf-8")
    es_js_path = ROOT / "app" / "data" / "audio-manifest.js"
    es_js = merge(load_js_manifest(es_js_path, "ANF_AUDIO_MANIFEST"),
                  es_entries, "ES JS")
    es_js_path.write_text(
        "var ANF_AUDIO_MANIFEST = " +
        json.dumps(es_js, ensure_ascii=False) + ";\n", encoding="utf-8")
    mx_path = AUDIO / "mx" / "manifest.json"
    mx = merge(json.loads(mx_path.read_text(encoding="utf-8")),
               mx_entries, "MX JSON")
    mx_path.write_text(json.dumps(mx, ensure_ascii=False,
                                  separators=(",", ":")),
                       encoding="utf-8")
    mx_js_path = ROOT / "app" / "data" / "audio-manifest-mx.js"
    mx_js = merge(load_js_manifest(mx_js_path, "ANF_AUDIO_MANIFEST_MX"),
                  mx_entries, "MX JS")
    mx_js_path.write_text(
        "var ANF_AUDIO_MANIFEST_MX = " +
        json.dumps(mx_js, ensure_ascii=False, separators=(",", ":")) + ";",
        encoding="utf-8")
    for label, man in (("ES", es), ("MX", mx)):
        print(f"manifest {label}: stories={len(man['stories'])} "
              f"sentences={sum(len(v) for v in man['stories'].values())}")


def main():
    units = get_units()
    es_man = json.loads((AUDIO / "manifest.json").read_text(encoding="utf-8"))
    mx_man = json.loads((AUDIO / "mx" / "manifest.json")
                        .read_text(encoding="utf-8"))
    mx_ext = json.loads((AUDIO / "mx" / "manifest-ext.json")
                        .read_text(encoding="utf-8"))
    # Drop this pass's own ids first so a rerun plans the same filenames.
    for man in (es_man, mx_man):
        for u in units:
            man["stories"].pop(u["id"], None)
    es_entries, es_jobs = plan(units, existing_text_files([es_man]))
    mx_entries, mx_jobs = plan(units, existing_text_files([mx_man, mx_ext]))
    sents = sum(len(u["sentences"]) for u in units)
    print(f"units={len(units)} sentences={sents} "
          f"new clips ES={len(es_jobs)} MX={len(mx_jobs)} "
          f"(reused ES={sents-len(es_jobs)} MX={sents-len(mx_jobs)})",
          flush=True)
    if "--jobs-only" in sys.argv:
        print(json.dumps({"units": units, "es": es_jobs, "mx": mx_jobs},
                         ensure_ascii=False))
        return
    failed = []
    failed += run_voice("spain", VOICES / "es_ES-davefx-medium.onnx",
                        AUDIO, es_jobs)
    failed += run_voice("mexico", VOICES / "es_MX-ald-medium.onnx",
                        AUDIO / "mx", mx_jobs)
    if failed:
        print(f"FAILED ({len(failed)}), manifests NOT updated", flush=True)
        raise SystemExit(1)
    update_manifests(es_entries, mx_entries)
    print("no failures", flush=True)


if __name__ == "__main__":
    main()
