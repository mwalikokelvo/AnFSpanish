#!/usr/bin/env python3
"""Generate Mexico-voice (es_MX-ald-medium) audio clips for AnF Spanish.

Jobs:
  core  - the 248 curated words + their 248 example sentences + 68 story
          sentences (mirrors the Spain set 1:1, same filenames, under mx/).
  ext   - top 2,000 subset words by OpenSubtitles frequency (wordfreq) that
          are NOT in the curated 248, + their example sentence where one
          exists (1,971 of 2,000).

Output: app/audio/mx/words/<slug>-word.mp3, ...-<slug>-sentence.mp3,
        app/audio/mx/stories/<story>-NN.mp3
Format: MP3, libmp3lame, 96 kbps, mono, 22.05 kHz (same as the Spain set).
Engine: Piper 1.9.0 in-process (PiperVoice.load once), espeak-ng phonemizer.
Voice:  es_MX-ald-medium (Spanish, Mexico; dataset Unlicense, base CC0).

Slug rule (same as v5): lowercase, accents stripped (ñ -> n), spaces -> '-',
other punctuation dropped. Collisions (accent variants like el/él, más/mas,
and uña/una) get a -2, -3... suffix in frequency order; the manifest is the
source of truth for filenames, not the slug rule.

Resume-safe: an existing mp3 with ffprobe duration > 0 is skipped.
Usage: PYTHONPATH=$HOME/.local/lib/python3.12/site-packages python3 gen-mx-audio.py [--job core|ext|all]
"""
import io
import json
import subprocess
import sys
import time
import unicodedata
import wave
from itertools import islice
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MODEL = ROOT / "voices" / "es_MX-ald-medium.onnx"
AUDIO = ROOT / "app" / "audio"
MX = AUDIO / "mx"
WORDS_DIR = MX / "words"
STORIES_DIR = MX / "stories"


def norm(s):
    s = (s or "").lower().strip().replace("\u00f1", "\ue000")
    s = unicodedata.normalize("NFD", s)
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return s.replace("\ue000", "\u00f1")


def slug(s):
    s = norm(s).replace("\u00f1", "n")
    s = "".join(c if c.isalnum() or c == " " else "" for c in s)
    return "-".join(s.split())


def load_manifests():
    spain = json.loads((AUDIO / "manifest.json").read_text(encoding="utf-8"))
    subset = json.loads((ROOT / "app" / "data" / "dictionary-subset.json").read_text(encoding="utf-8"))
    return spain, subset


def assign_slugs(words_in_order, used):
    """words_in_order: display forms in priority order. Returns {word: slug}."""
    out = {}
    for w in words_in_order:
        base = slug(w)
        s = base
        i = 2
        while s in used:
            s = f"{base}-{i}"
            i += 1
        used.add(s)
        out[w] = s
    return out


def build_jobs():
    spain, subset = load_manifests()
    entries = {norm(e["es"]): e["es"] for e in subset["entries"]}
    examples = subset["examples"]
    curated = {norm(k) for k in spain["words"]}

    # --- core: identical content to the Spain set ---
    core = []  # (kind, key, text, filename)
    used = set()
    core_slugs = assign_slugs(list(spain["words"].keys()), used)
    for word, entry in spain["words"].items():
        s = core_slugs[word]
        core.append(("word", word, word, f"words/{s}-word.mp3"))
        core.append(("sentence", word, entry["sentenceText"], f"words/{s}-sentence.mp3"))
    for story, sents in spain["stories"].items():
        for i, s in enumerate(sents, 1):
            core.append(("story", f"{story}-{i:02d}", s["text"], f"stories/{story}-{i:02d}.mp3"))

    # --- ext: top 2000 subset words by frequency, minus curated ---
    from wordfreq import iter_wordlist

    ranked = list(islice(iter_wordlist("es", "large"), 6000))
    top = []
    seen = set()
    for w in ranked:
        n = norm(w)
        # wordfreq's list contains accent variants of the same headword
        # (de/dé, el/él, si/sí, mas/más, este/éste/esté...): same
        # pronunciation, same dictionary headword after norm — keep the
        # first (most frequent) occurrence only.
        if n in seen:
            continue
        seen.add(n)
        if n in entries and n not in curated:
            top.append(n)
        if len(top) >= 2000:
            break

    def ex_lookup(n):
        if n in examples:
            return examples[n][0][0]
        n2 = n.replace("\u00f1", "n")
        if n2 in examples:
            return examples[n2][0][0]
        return None

    ext = []
    ext_slugs = assign_slugs([entries[t] for t in top], used)
    for t in top:
        disp = entries[t]
        s = ext_slugs[disp]
        ext.append(("word", disp, disp, f"words/{s}-word.mp3"))
        sent = ex_lookup(t)
        if sent:
            ext.append(("sentence", disp, sent, f"words/{s}-sentence.mp3"))
    return core, ext, spain, subset, top, ex_lookup, ext_slugs


def ffprobe_duration(path):
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(path)],
        capture_output=True, text=True)
    try:
        d = float(r.stdout.strip())
        return d if d > 0 else 0.0
    except ValueError:
        return 0.0


class Synth:
    def __init__(self):
        from piper_tts import PiperVoice, SynthesisConfig
        self.voice = PiperVoice.load(str(MODEL))
        self.cfg = SynthesisConfig()
        self.sr = self.voice.config.sample_rate

    def wav_bytes(self, text):
        buf = io.BytesIO()
        with wave.open(buf, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(self.sr)
            self.voice.synthesize_wav(text, w, self.cfg)
        return buf.getvalue()

    def to_mp3(self, text, out_path):
        wav = self.wav_bytes(text)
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


def run_job(name, items, synth):
    WORDS_DIR.mkdir(parents=True, exist_ok=True)
    STORIES_DIR.mkdir(parents=True, exist_ok=True)
    done, skipped, failed = 0, 0, []
    t0 = time.time()
    for i, (kind, key, text, rel) in enumerate(items, 1):
        out = MX / rel
        out.parent.mkdir(parents=True, exist_ok=True)
        if out.exists() and ffprobe_duration(out) > 0:
            skipped += 1
            continue
        ok, err = synth.to_mp3(text, out)
        if not ok or ffprobe_duration(out) <= 0:
            failed.append((rel, text, err or "zero duration"))
            if out.exists():
                out.unlink()
            print(f"  FAIL {rel} :: {text[:60]} :: {err}", flush=True)
        else:
            done += 1
        if i % 250 == 0:
            print(f"  [{name}] {i}/{len(items)} done={done} skipped={skipped} "
                  f"failed={len(failed)} elapsed={time.time()-t0:.0f}s", flush=True)
    print(f"[{name}] finished: {len(items)} items, generated={done}, "
          f"skipped={skipped}, failed={len(failed)}, "
          f"elapsed={time.time()-t0:.0f}s", flush=True)
    return done, skipped, failed


def write_manifests(core, ext, spain, top, ex_lookup, ext_slugs):
    # Core manifest mirrors the Spain manifest shape exactly.
    core_words = {}
    core_stories = {}
    for kind, key, text, rel in core:
        if kind == "word":
            core_words[key] = {"wordFile": rel, "sentenceFile": None, "sentenceText": None}
        elif kind == "sentence":
            core_words[key]["sentenceFile"] = rel
            core_words[key]["sentenceText"] = text
        else:
            story, _ = key.rsplit("-", 1)
            core_stories.setdefault(story, []).append({"text": text, "file": rel})
    core_man = {"engine": "piper", "voice": "es_MX-ald-medium", "format": "mp3",
                "stories": core_stories, "words": core_words}
    (MX / "manifest.json").write_text(
        json.dumps(core_man, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (ROOT / "app" / "data" / "audio-manifest-mx.js").write_text(
        "var ANF_AUDIO_MANIFEST_MX = " +
        json.dumps(core_man, ensure_ascii=False, separators=(",", ":")) + ";",
        encoding="utf-8")

    # Extension manifest: top-2000 words (sentence fields null where none exists).
    ext_words = {}
    for kind, key, text, rel in ext:
        if kind == "word":
            ext_words[key] = {"wordFile": rel, "sentenceFile": None, "sentenceText": None}
        else:
            ext_words[key]["sentenceFile"] = rel
            ext_words[key]["sentenceText"] = text
    ext_man = {"engine": "piper", "voice": "es_MX-ald-medium", "format": "mp3",
               "words": ext_words}
    (MX / "manifest-ext.json").write_text(
        json.dumps(ext_man, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (ROOT / "app" / "data" / "audio-manifest-mx-ext.js").write_text(
        "var ANF_AUDIO_MANIFEST_MX_EXT = " +
        json.dumps(ext_man, ensure_ascii=False, separators=(",", ":")) + ";",
        encoding="utf-8")
    return core_man, ext_man


def main():
    job = sys.argv[sys.argv.index("--job") + 1] if "--job" in sys.argv else "all"
    print(f"building job lists (voice es_MX-ald-medium, model {MODEL})...", flush=True)
    core, ext, spain, subset, top, ex_lookup, ext_slugs = build_jobs()
    print(f"core items: {len(core)} (248 words + 248 sentences + 68 story sentences)", flush=True)
    print(f"ext items: {len(ext)} (2000 words + "
          f"{sum(1 for k, _, _, _ in ext if k == 'sentence')} sentences)", flush=True)
    synth = Synth()
    print("voice loaded", flush=True)
    all_failed = []
    if job in ("core", "all"):
        _, _, f = run_job("core", core, synth)
        all_failed += f
    if job in ("ext", "all"):
        _, _, f = run_job("ext", ext, synth)
        all_failed += f
    cm, em = write_manifests(core, ext, spain, top, ex_lookup, ext_slugs)
    print(f"manifests written: mx/manifest.json ({len(cm['words'])} words, "
          f"{sum(len(v) for v in cm['stories'].values())} story sentences), "
          f"mx/manifest-ext.json ({len(em['words'])} words)", flush=True)
    if all_failed:
        print(f"FAILED ({len(all_failed)}):", flush=True)
        for rel, text, err in all_failed:
            print(f"  {rel} :: {text[:60]} :: {err}", flush=True)
    else:
        print("no failures", flush=True)


if __name__ == "__main__":
    main()
