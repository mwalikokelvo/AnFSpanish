#!/usr/bin/env python3
"""Generate story-sentence audio for the 10 NEW v3 stories (doctor, birthday,
park, job, airport, library, rain, cooking, beach, lost) in BOTH voices.

- Spain:  es_ES-davefx-medium -> app/audio/stories/<story>-NN.mp3
- Mexico: es_MX-ald-medium  -> app/audio/mx/stories/<story>-NN.mp3

Sentences come from ANF_V3.STORIES in app/data/v3-content.js, split with the
same quote-aware splitter used for the original 68 clips (a ./!/? only ends a
sentence when outside « ... » quotes); the split is verified by rejoining to
the original `es` text, and against the existing 68-clip manifests.

Format: MP3, libmp3lame, 96 kbps, mono, 22.05 kHz (same as both existing sets).
Engine: Piper 1.9.0 in-process (PiperVoice.load once per voice), espeak-ng.
Resume-safe: an existing mp3 with ffprobe duration > 0 is skipped.
Also updates app/audio/manifest.json + app/data/audio-manifest.js (Spain)
and app/audio/mx/manifest.json + app/data/audio-manifest-mx.js (Mexico),
preserving each file's existing formatting byte-for-byte elsewhere.

Usage: PYTHONPATH=$HOME/.local/lib/python3.12/site-packages python3 gen-story-audio-new.py
"""
import io
import json
import subprocess
import sys
import time
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent
VOICES = ROOT / "voices"
AUDIO = ROOT / "app" / "audio"
NEW_STORIES = ["doctor", "birthday", "park", "job", "airport", "library",
               "rain", "cooking", "beach", "lost"]

SPLIT_JS = r"""
const fs = require('fs');
eval(fs.readFileSync('app/data/v3-content.js', 'utf8'));
function splitEs(es) {
  const out = []; let start = 0, inQ = false;
  for (let i = 0; i < es.length; i++) {
    const c = es[i];
    if (c === '«') inQ = true; else if (c === '»') inQ = false;
    else if ((c === '.' || c === '!' || c === '?') && !inQ) {
      const rest = es.slice(i + 1);
      const m = rest.match(/^\s*(.)/);
      if (!m || /[A-ZÁÉÍÓÚÑ«¿¡]/.test(m[1]) || i === es.length - 1) {
        out.push(es.slice(start, i + 1).trim()); start = i + 1;
      }
    }
  }
  const tail = es.slice(start).trim(); if (tail) out.push(tail);
  return out;
}
const want = new Set(%s);
const jobs = [];
for (const st of ANF_V3.STORIES.filter(s => want.has(s.id))) {
  const sents = splitEs(st.es);
  if (sents.join(' ') !== st.es) throw new Error('rejoin mismatch ' + st.id);
  sents.forEach((t, i) => jobs.push({story: st.id, idx: i + 1, text: t,
    file: 'stories/' + st.id + '-' + String(i + 1).padStart(2, '0') + '.mp3'}));
}
console.log(JSON.stringify(jobs));
""" % json.dumps(NEW_STORIES)


def get_jobs():
    r = subprocess.run(["node", "-e", SPLIT_JS], cwd=ROOT,
                       capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stderr, file=sys.stderr)
        raise SystemExit("node sentence split failed")
    return json.loads(r.stdout)


def ffprobe_duration(path):
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(path)], capture_output=True, text=True)
    try:
        d = float(r.stdout.strip())
        return d if d > 0 else 0.0
    except ValueError:
        return 0.0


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


def run_voice(name, model, out_dir, jobs):
    print(f"[{name}] voice {model.name} -> {out_dir}", flush=True)
    synth = Synth(model)
    out_dir.mkdir(parents=True, exist_ok=True)
    done, skipped, failed = 0, 0, []
    t0 = time.time()
    for i, j in enumerate(jobs, 1):
        out = out_dir / j["file"].split("/", 1)[1]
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
        if i % 25 == 0:
            print(f"  [{name}] {i}/{len(jobs)} done={done} skipped={skipped} "
                  f"failed={len(failed)} elapsed={time.time()-t0:.0f}s",
                  flush=True)
    print(f"[{name}] finished: {len(jobs)} items, generated={done}, "
          f"skipped={skipped}, failed={len(failed)}, "
          f"elapsed={time.time()-t0:.0f}s", flush=True)
    return failed


def update_manifests(jobs):
    """Append the new stories to both core manifests + JS mirrors."""
    # --- Spain (pretty indent=2, trailing newline; JS mirror default seps) ---
    es_path = AUDIO / "manifest.json"
    es = json.loads(es_path.read_text(encoding="utf-8"))
    for story in NEW_STORIES:
        es["stories"][story] = [
            {"text": j["text"], "file": j["file"]}
            for j in jobs if j["story"] == story]
    es_path.write_text(json.dumps(es, ensure_ascii=False, indent=2) + "\n",
                       encoding="utf-8")
    (ROOT / "app" / "data" / "audio-manifest.js").write_text(
        "var ANF_AUDIO_MANIFEST = " +
        json.dumps(es, ensure_ascii=False) + ";\n", encoding="utf-8")
    # --- Mexico (compact, no trailing newline; JS mirror compact) ---
    mx_path = AUDIO / "mx" / "manifest.json"
    mx = json.loads(mx_path.read_text(encoding="utf-8"))
    for story in NEW_STORIES:
        mx["stories"][story] = [
            {"text": j["text"], "file": j["file"]}
            for j in jobs if j["story"] == story]
    mx_path.write_text(json.dumps(mx, ensure_ascii=False,
                                  separators=(",", ":")),
                       encoding="utf-8")
    (ROOT / "app" / "data" / "audio-manifest-mx.js").write_text(
        "var ANF_AUDIO_MANIFEST_MX = " +
        json.dumps(mx, ensure_ascii=False, separators=(",", ":")) + ";",
        encoding="utf-8")
    n_es = sum(len(v) for v in es["stories"].values())
    n_mx = sum(len(v) for v in mx["stories"].values())
    print(f"manifests written: ES stories={len(es['stories'])} "
          f"({n_es} sentences), MX stories={len(mx['stories'])} "
          f"({n_mx} sentences)")


def main():
    jobs = get_jobs()
    print(f"jobs: {len(jobs)} sentences across "
          f"{len(set(j['story'] for j in jobs))} new stories", flush=True)
    all_failed = []
    all_failed += run_voice(
        "spain", VOICES / "es_ES-davefx-medium.onnx",
        AUDIO / "stories", jobs)
    all_failed += run_voice(
        "mexico", VOICES / "es_MX-ald-medium.onnx",
        AUDIO / "mx" / "stories", jobs)
    if all_failed:
        print(f"FAILED ({len(all_failed)}), manifests NOT updated:",
              flush=True)
        for rel, text, err in all_failed:
            print(f"  {rel} :: {text[:60]} :: {err}", flush=True)
        raise SystemExit(1)
    update_manifests(jobs)
    print("no failures", flush=True)


if __name__ == "__main__":
    main()
