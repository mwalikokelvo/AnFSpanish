#!/usr/bin/env python3
"""Build anf-spanish.html: the whole app inlined into one HTML file.

Inlines app/style.css, app/app.js, app/data/v3-content.js,
app/data/grammar-lessons-*.js, app/data/v6-content.js and
app/data/learn-levels.js into app/index.html,
and embeds app/data/dictionary-subset.json (the frequency-ranked ~12,000-word
subset, ñ-fixed) as window.__CLARO_DICT__ (replacing the fetch in loadData)
and app/data/freq-rank.json as window.__FREQ_RANK__. The multi-file app loads
the full app/data/dictionary.json (~102,000 words) instead. The audio
manifests are NOT inlined: the single file has no audio clips, so it uses

the speech-synthesis fallback — the Mexico ext manifest alone is 3,971
entries and would only produce failed clip requests. The voice switch still
works in the single file: it picks the synthesis language hint (es-MX vs
es-ES) and never shows a dead play button; Listen buttons speak via the
browser's speech synthesis. The full audio lives in the multi-file app
(app/audio/ for Spain, app/audio/mx/ for Mexico). The vendored PDF
engine (app/vendor/pdfjs-.../) is likewise NOT inlined — a PDF worker
is a separate module file — so PDF book import is honestly
unavailable in the single file (window.__ANF_SINGLE_FILE__ tells the
app); TXT/EPUB import still works. Output is a single
self-contained file that runs offline except for the optional MyMemory
online fallback.
"""
import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
APP = ROOT / "app"


def main():
    html = (APP / "index.html").read_text(encoding="utf-8")
    css = (APP / "style.css").read_text(encoding="utf-8")
    js = (APP / "app.js").read_text(encoding="utf-8")
    book_import = (APP / "book-import.js").read_text(encoding="utf-8")
    phrase_frames = (APP / "phrase-frames.js").read_text(encoding="utf-8")
    cognate_frames = (APP / "cognate-frames.js").read_text(encoding="utf-8")
    recommendation_frames = (APP / "recommendation-frames.js").read_text(encoding="utf-8")
    free_reading = (APP / "free-reading.js").read_text(encoding="utf-8")
    free_shelf = (APP / "free-shelf.js").read_text(encoding="utf-8")
    # Catalogue data embeds as inert JSON (parsed only on first Free
    # Shelf open), never as an executable eager script.
    _shelf_data_src = (APP / "free-shelf-data.js").read_text(encoding="utf-8")
    _shelf_json = _shelf_data_src[
        _shelf_data_src.index("= [") + 2:_shelf_data_src.rindex("];") + 1]
    _shelf_json = "\n".join(
        line.split(" // c2c-allow")[0] for line in _shelf_json.splitlines())
    _shelf_rows = json.loads(_shelf_json)
    assert len(_shelf_rows) >= 180, "free-shelf catalogue shrank"
    free_shelf_json = json.dumps(_shelf_rows, ensure_ascii=False).replace(
        "</", "<\\/")
    keep_talking = (APP / "keep-talking.js").read_text(encoding="utf-8")
    verb_senses = (APP / "verb-senses.js").read_text(encoding="utf-8")
    story_circles = (APP / "story-circles.js").read_text(encoding="utf-8")
    retell = (APP / "retell.js").read_text(encoding="utf-8")
    reading_path = (APP / "reading-path.js").read_text(encoding="utf-8")
    reading_practice = (APP / "data" / "reading-practice.js").read_text(encoding="utf-8")
    micro_lessons = (APP / "micro-lessons.js").read_text(encoding="utf-8")
    body_diagram = (APP / "body-diagram.js").read_text(encoding="utf-8")
    graded_translation = (APP / "graded-translation.js").read_text(encoding="utf-8")
    costa_rica = (APP / "costa-rica.js").read_text(encoding="utf-8")
    pattern_drills = (APP / "pattern-drills.js").read_text(encoding="utf-8")
    android_tts = (APP / "android-tts.js").read_text(encoding="utf-8")
    eyes_free = (APP / "eyes-free-review.js").read_text(encoding="utf-8")
    flow_listening = (APP / "flow-listening.js").read_text(encoding="utf-8")
    radar_slices = (APP / "radar-slices.js").read_text(encoding="utf-8")
    ai_control = (APP / "ai-control.js").read_text(encoding="utf-8")
    cloze_srs = (APP / "cloze-srs.js").read_text(encoding="utf-8")
    listening_loop = (APP / "listening-loop.js").read_text(encoding="utf-8")
    third_student = (APP / "third-student.js").read_text(encoding="utf-8")
    safe_links = (APP / "safe-links.js").read_text(encoding="utf-8")
    auto_update = (APP / "auto-update.js").read_text(encoding="utf-8")
    realuse = (APP / "realuse-core.js").read_text(encoding="utf-8")
    voice_pack = (APP / "voice-pack-core.js").read_text(encoding="utf-8")
    analytics_growth = (APP / "analytics-growth.js").read_text(encoding="utf-8")
    diplomat_drill = (APP / "diplomat-drill.js").read_text(encoding="utf-8")
    graded_library = (APP / "graded-library.js").read_text(encoding="utf-8")
    exposure = (APP / "exposure.js").read_text(encoding="utf-8")
    companion = (APP / "companion.js").read_text(encoding="utf-8")
    speaking_replay = (APP / "speaking-replay.js").read_text(encoding="utf-8")
    screen_ask = (APP / "screen-ask.js").read_text(encoding="utf-8")
    say_next = (APP / "say-next.js").read_text(encoding="utf-8")
    hook_planned = (APP / "hook-planned.js").read_text(encoding="utf-8")
    explain_mastery = (APP / "explain-mastery.js").read_text(encoding="utf-8")
    writing_feedback = (APP / "writing-feedback.js").read_text(encoding="utf-8")
    describe_it = (APP / "describe-it.js").read_text(encoding="utf-8")
    pocket_journal = (APP / "pocket-journal.js").read_text(encoding="utf-8")
    form_ux = (APP / "form-ux.js").read_text(encoding="utf-8")
    exact_steps = (APP / "exact-steps.js").read_text(encoding="utf-8")
    dual_captions = (APP / "dual-captions.js").read_text(encoding="utf-8")
    free_learning = (APP / "free-learning.js").read_text(encoding="utf-8")
    paved_paths = (APP / "paved-paths.js").read_text(encoding="utf-8")
    fresh_probe = (APP / "fresh-probe.js").read_text(encoding="utf-8")
    podcast_ladder = (APP / "podcast-ladder.js").read_text(encoding="utf-8")
    student_picks = (APP / "student-picks.js").read_text(encoding="utf-8")
    read_room = (APP / "read-room.js").read_text(encoding="utf-8")
    experiment_loop = (APP / "experiment-loop.js").read_text(encoding="utf-8")
    triage_inbox = (APP / "triage-inbox.js").read_text(encoding="utf-8")
    offline_share = (APP / "offline-share.js").read_text(encoding="utf-8")
    query_fanout = (APP / "query-fanout.js").read_text(encoding="utf-8")
    progress_backup = (APP / "progress-backup.js").read_text(encoding="utf-8")
    learner_proof = (APP / "learner-proof.js").read_text(encoding="utf-8")
    v3 = (APP / "data" / "v3-content.js").read_text(encoding="utf-8")
    gl1 = (APP / "data" / "grammar-lessons-1.js").read_text(encoding="utf-8")
    gl2 = (APP / "data" / "grammar-lessons-2.js").read_text(encoding="utf-8")
    gl3 = (APP / "data" / "grammar-lessons-3.js").read_text(encoding="utf-8")
    v6 = (APP / "data" / "v6-content.js").read_text(encoding="utf-8")
    learn = (APP / "data" / "learn-levels.js").read_text(encoding="utf-8")
    usage_doubts = (APP / "data" / "usage-doubts.js").read_text(encoding="utf-8")
    graded = (APP / "data" / "graded-stories.js").read_text(encoding="utf-8")
    vocab_report = (APP / "data" / "vocab-report.js").read_text(encoding="utf-8")
    series_valdeluz = (APP / "data" / "series-valdeluz.js").read_text(encoding="utf-8")
    irreg = (APP / "data" / "irregular-tenses.js").read_text(encoding="utf-8")
    freq = (APP / "data" / "freq-rank.json").read_text(encoding="utf-8")
    subset = APP / "data" / "dictionary-subset.json"
    data_path = subset if subset.exists() else APP / "data" / "dictionary.json"
    data = data_path.read_text(encoding="utf-8")
    print(f"embedding {data_path.name} ({len(data)/1024:.0f} KB)")
    print(f"embedding v6-content.js ({len(v6)/1024:.0f} KB) + freq-rank.json ({len(freq)/1024:.0f} KB)")

    old_fetch = """    return loadDictionaryShards().then(function (d) {"""
    new_fetch = """    return Promise.resolve(window.__CLARO_DICT__).then(function (d) {"""
    assert old_fetch in js, "fetch block not found in app.js — update the patch"
    js = js.replace(old_fetch, new_fetch)

    data_escaped = data.replace("<", "\\u003c")
    html = html.replace(
        '<link rel="stylesheet" href="style.css">',
        "<style>\n" + css + "\n</style>",
    )
    # A standalone file has no sibling asset directory. Embed the existing
    # app-owned brand mark and icon links, not a second set of artwork.
    for name, mime in (
        ("icons/icon.svg", "image/svg+xml"),
        ("favicon.ico", "image/x-icon"),
        ("icons/icon-192.png", "image/png"),
        ("icons/apple-touch-icon.png", "image/png"),
    ):
        href = 'href="' + name + '"'
        src = 'src="' + name + '"'
        assert href in html or src in html, "missing standalone icon " + name
        uri = "data:" + mime + ";base64," + base64.b64encode((APP / name).read_bytes()).decode("ascii")
        html = html.replace(href, 'href="' + uri + '"').replace(src, 'src="' + uri + '"')
    # The downloadable standalone file is not an installable PWA.
    html = html.replace('<link rel="manifest" href="manifest.webmanifest">', '')
    assert "vendor/pdfjs" not in book_import
    html = html.replace('<script src="book-import.js"></script>',
        "<script>window.__ANF_SINGLE_FILE__ = true;</script>\n<script>\n" + book_import + "\n</script>")
    html = html.replace('<script src="phrase-frames.js"></script>', "<script>\n" + phrase_frames + "\n</script>")
    html = html.replace('<script src="cognate-frames.js"></script>', "<script>\n" + cognate_frames + "\n</script>")
    html = html.replace('<script src="recommendation-frames.js"></script>', "<script>\n" + recommendation_frames + "\n</script>")
    html = html.replace('<script src="free-reading.js"></script>', "<script>\n" + free_reading + "\n</script>")
    assert '<script src="free-shelf.js"></script>' in html, "free-shelf tag missing"
    html = html.replace('<script src="free-shelf.js"></script>',
        '<script type="application/json" id="free-shelf-data-json">'
        + free_shelf_json + "</script>\n<script>\n" + free_shelf + "\n</script>")
    html = html.replace('<script src="keep-talking.js"></script>', "<script>\n" + keep_talking + "\n</script>")
    assert '<script src="verb-senses.js"></script>' in html, "verb-senses tag missing"
    html = html.replace('<script src="verb-senses.js"></script>', "<script>\n" + verb_senses + "\n</script>")
    html = html.replace('<script src="story-circles.js"></script>', "<script>\n" + story_circles + "\n</script>")
    html = html.replace('<script src="retell.js"></script>', "<script>\n" + retell + "\n</script>")
    html = html.replace('<script src="reading-path.js"></script>', "<script>\n" + reading_path + "\n</script>")
    html = html.replace('<script src="data/reading-practice.js"></script>', "<script>\n" + reading_practice + "\n</script>")
    html = html.replace('<script src="micro-lessons.js"></script>', "<script>\n" + micro_lessons + "\n</script>")
    html = html.replace('<script src="costa-rica.js"></script>', "<script>\n" + costa_rica + "\n</script>")
    # Pattern drills are device-voice only, so they work whole offline.
    # Asserted: a renamed tag must fail the build, not silently ship a
    # single file whose Grammar drills point at a missing file.
    # Android-app shim; inert where a browser already speaks or no native
    # bridge exists, so embed it like every other script.
    assert html.count('<script src="android-tts.js"></script>') == 1, "android-tts tag missing"
    html = html.replace('<script src="android-tts.js"></script>', "<script>\n" + android_tts + "\n</script>")
    assert html.count('<script src="eyes-free-review.js"></script>') == 1, "eyes-free tag missing"
    html = html.replace('<script src="eyes-free-review.js"></script>', "<script>\n" + eyes_free + "\n</script>")
    assert html.count('<script src="flow-listening.js"></script>') == 1, "flow-listening tag missing"
    html = html.replace('<script src="flow-listening.js"></script>', "<script>\n" + flow_listening + "\n</script>")
    assert html.count('<script src="radar-slices.js"></script>') == 1, "radar-slices tag missing"
    html = html.replace('<script src="radar-slices.js"></script>', "<script>\n" + radar_slices + "\n</script>")
    assert html.count('<script src="ai-control.js"></script>') == 1, "ai-control tag missing"
    html = html.replace('<script src="ai-control.js"></script>', "<script>\n" + ai_control + "\n</script>")
    assert '<script src="pattern-drills.js"></script>' in html, "pattern-drills tag not found in index.html"
    html = html.replace('<script src="pattern-drills.js"></script>', "<script>\n" + pattern_drills + "\n</script>")
    assert '<script src="body-diagram.js"></script>' in html
    html = html.replace('<script src="body-diagram.js"></script>', "<script>\n" + body_diagram + "\n</script>")
    assert '<script src="graded-translation.js"></script>' in html, "graded-translation tag not found in index.html"
    html = html.replace('<script src="graded-translation.js"></script>', "<script>\n" + graded_translation + "\n</script>")
    # Keep one privacy gate in the standalone file, before its consumers.
    assert html.count('<script src="safe-links.js"></script>') == 1, "expected one safe-links tag in index.html"
    html = html.replace('<script src="safe-links.js"></script>', "<script>\n" + safe_links + "\n</script>")
    # Asserted like pattern-drills: without this the standalone file
    # silently loses graded cloze + scheduling while promising both.
    assert '<script src="cloze-srs.js"></script>' in html, "cloze-srs tag not found in index.html"
    html = html.replace('<script src="cloze-srs.js"></script>', "<script>\n" + cloze_srs + "\n</script>")
    assert html.count('<script src="listening-loop.js"></script>') == 1, "expected one listening-loop tag in index.html"
    html = html.replace('<script src="listening-loop.js"></script>', "<script>\n" + listening_loop + "\n</script>")
    assert '<script src="third-student.js"></script>' in html, "third-student tag not found in index.html"
    html = html.replace('<script src="third-student.js"></script>', "<script>\n" + third_student + "\n</script>")
    # Asserted like pattern-drills: a renamed tag must fail the build,
    # not silently ship a single file that never checks for updates.
    assert '<script src="auto-update.js"></script>' in html, "auto-update tag not found in index.html"
    html = html.replace('<script src="auto-update.js"></script>', "<script>\n" + auto_update + "\n</script>")
    html = html.replace('<script src="realuse-core.js"></script>', "<script>\n" + realuse + "\n</script>")
    # Pack labels/picker only: the sample MP3s are not embedded (like the
    # recorded clips), and a preview tap says so instead of substituting.
    html = html.replace('<script src="voice-pack-core.js"></script>', "<script>\n" + voice_pack + "\n</script>")
    assert html.count('<script src="analytics-growth.js"></script>') == 1, "expected one analytics-growth tag in index.html"
    html = html.replace('<script src="analytics-growth.js"></script>', "<script>\n" + analytics_growth + "\n</script>")
    assert html.count('<script src="diplomat-drill.js"></script>') == 1, "expected one diplomat-drill tag in index.html"
    html = html.replace('<script src="diplomat-drill.js"></script>', "<script>\n" + diplomat_drill + "\n</script>")
    assert '<script src="graded-library.js"></script>' in html, "graded-library tag missing"
    html = html.replace('<script src="graded-library.js"></script>', "<script>\n" + graded_library + "\n</script>")
    html = html.replace('<script src="exposure.js"></script>', "<script>\n" + exposure + "\n</script>")
    html = html.replace('<script src="companion.js"></script>', "<script>\n" + companion + "\n</script>")
    assert '<script src="speaking-replay.js"></script>' in html
    html = html.replace('<script src="speaking-replay.js"></script>', "<script>\n" + speaking_replay + "\n</script>")
    # screen-ask tutor, not silently lose its point/guide panel.
    assert '<script src="screen-ask.js"></script>' in html, "screen-ask tag not found in index.html"
    html = html.replace('<script src="screen-ask.js"></script>', "<script>\n" + screen_ask + "\n</script>")
    # Asserted like screen-ask: the single file must keep the
    # conversation-rescue card, not silently lose its suggestions.
    assert '<script src="say-next.js"></script>' in html, "say-next tag not found in index.html"
    html = html.replace('<script src="say-next.js"></script>', "<script>\n" + say_next + "\n</script>")
    # Asserted like say-next: the single file must keep the
    # hook-and-planned-answer drill, not silently lose its script.
    assert '<script src="hook-planned.js"></script>' in html, "hook-planned tag not found in index.html"
    html = html.replace('<script src="hook-planned.js"></script>', "<script>\n" + hook_planned + "\n</script>")
    # Asserted like pattern-drills: the single file must keep the
    # explain-it-simply mastery gate, resources and saved list.
    assert '<script src="explain-mastery.js"></script>' in html, "explain-mastery tag not found in index.html"
    html = html.replace('<script src="explain-mastery.js"></script>', "<script>\n" + explain_mastery + "\n</script>")
    # Asserted like explain-mastery: the single file must keep the
    # own-writing sentence feedback card, not silently lose it.
    assert '<script src="writing-feedback.js"></script>' in html, "writing-feedback tag not found in index.html"
    html = html.replace('<script src="writing-feedback.js"></script>', "<script>\n" + writing_feedback + "\n</script>")
    # Asserted like pattern-drills: the single file must keep the
    # pocket journal; its entries are localStorage-only either way.
    assert '<script src="describe-it.js"></script>' in html, "describe-it tag not found"
    html = html.replace('<script src="describe-it.js"></script>', "<script>\n" + describe_it + "\n</script>")
    assert '<script src="pocket-journal.js"></script>' in html, "pocket-journal tag not found in index.html"
    html = html.replace('<script src="pocket-journal.js"></script>', "<script>\n" + pocket_journal + "\n</script>")
    assert '<script src="form-ux.js"></script>' in html, "form-ux tag not found in index.html"
    html = html.replace('<script src="form-ux.js"></script>', "<script>\n" + form_ux + "\n</script>")
    assert '<script src="exact-steps.js"></script>' in html, "exact-steps tag not found in index.html"
    html = html.replace('<script src="exact-steps.js"></script>', "<script>\n" + exact_steps + "\n</script>")
    assert '<script src="dual-captions.js"></script>' in html, "dual-captions tag not found in index.html"
    html = html.replace('<script src="dual-captions.js"></script>', "<script>\n" + dual_captions + "\n</script>")
    assert '<script src="free-learning.js"></script>' in html, "free-learning tag not found in index.html"
    html = html.replace('<script src="free-learning.js"></script>', "<script>\n" + free_learning + "\n</script>")
    assert '<script src="paved-paths.js"></script>' in html, "paved-paths tag not found in index.html"
    html = html.replace('<script src="paved-paths.js"></script>', "<script>\n" + paved_paths + "\n</script>")
    assert '<script src="fresh-probe.js"></script>' in html, "fresh-probe tag not found in index.html"
    html = html.replace('<script src="fresh-probe.js"></script>', "<script>\n" + fresh_probe + "\n</script>")
    assert '<script src="podcast-ladder.js"></script>' in html, "podcast-ladder tag not found in index.html"
    html = html.replace('<script src="podcast-ladder.js"></script>', "<script>\n" + podcast_ladder + "\n</script>")
    assert '<script src="student-picks.js"></script>' in html, "student-picks tag not found in index.html"
    html = html.replace('<script src="student-picks.js"></script>', "<script>\n" + student_picks + "\n</script>")
    assert '<script src="read-room.js"></script>' in html, "read-room tag not found in index.html"
    html = html.replace('<script src="read-room.js"></script>', "<script>\n" + read_room + "\n</script>")
    assert '<script src="experiment-loop.js"></script>' in html, "experiment-loop tag not found in index.html"
    html = html.replace('<script src="experiment-loop.js"></script>', "<script>\n" + experiment_loop + "\n</script>")
    assert '<script src="triage-inbox.js"></script>' in html, "triage-inbox tag not found in index.html"
    html = html.replace('<script src="triage-inbox.js"></script>', "<script>\n" + triage_inbox + "\n</script>")
    # Asserted like triage-inbox: the standalone file must carry the
    # offline share packet/queue, not point at a missing module.
    assert '<script src="offline-share.js"></script>' in html, "offline-share tag not found in index.html"
    html = html.replace('<script src="offline-share.js"></script>', "<script>\n" + offline_share + "\n</script>")
    assert '<script src="query-fanout.js"></script>' in html, "query-fanout tag not found in index.html"
    html = html.replace('<script src="query-fanout.js"></script>', "<script>\n" + query_fanout + "\n</script>")
    html = html.replace('<script src="progress-backup.js"></script>', "<script>\n" + progress_backup + "\n</script>")
    assert html.count('<script src="learner-proof.js"></script>') == 1
    html = html.replace('<script src="learner-proof.js"></script>', "<script>\n" + learner_proof + "\n</script>")
    assert '<script src="data/usage-doubts.js"></script>' in html, "usage-doubts tag not found in index.html"
    html = html.replace('<script src="data/usage-doubts.js"></script>', "<script>\n" + usage_doubts + "\n</script>")
    html = html.replace(
        '<script src="data/v3-content.js"></script>',
        "<script>\n" + v3 + "\n</script>",
    )
    html = html.replace(
        '<script src="data/grammar-lessons-1.js"></script>',
        "<script>\n" + gl1 + "\n</script>",
    )
    html = html.replace(
        '<script src="data/grammar-lessons-2.js"></script>',
        "<script>\n" + gl2 + "\n</script>",
    )
    html = html.replace(
        '<script src="data/grammar-lessons-3.js"></script>',
        "<script>\n" + gl3 + "\n</script>",
    )
    html = html.replace(
        '<script src="data/v6-content.js"></script>',
        "<script>\n" + v6 + "\n</script>",
    )
    html = html.replace(
        '<script src="data/learn-levels.js"></script>',
        "<script>\n" + learn + "\n</script>",
    )
    html = html.replace(
        '<script src="data/graded-stories.js"></script>',
        "<script>\n" + graded + "\n</script>",
    )
    html = html.replace(
        '<script src="data/series-valdeluz.js"></script>',
        "<script>\n" + series_valdeluz + "\n</script>",
    )
    html = html.replace(
        '<script src="data/vocab-report.js"></script>',
        "<script>\n" + vocab_report + "\n</script>",
    )
    html = html.replace(
        '<script src="data/irregular-tenses.js"></script>',
        "<script>\n" + irreg + "\n</script>",
    )
    # Inline current local lesson and privacy modules omitted by earlier merges.
    for name in (
        "data/conjugation-steps.js",
        "data/filler-cloze.js",
        "data/street-fillers.js",
        "data/daily-words.js",
        "listening-ladder.js",
        "widget-snapshot.js",
        "numbers-prices.js",
        "tense-map.js",
        "same-story.js",
        "story-versions.js",
        "privacy-defaults.js",
        "inapp-download.js",
        "local-asr.js",
        "street-families.js",
        "wrong-answer-review.js",
        "street-srs.js",
        "frequency-20.js",
        "top3-sites.js",
        "try-link-tell.js",
        "learner-wiki.js",
        "account-sync.js",
        "study-table.js",
        "bottom-sheet.js",
        "nav-hide-scroll.js",
    ):
        tag = '<script src="' + name + '"></script>'
        assert html.count(tag) == 1, "expected one " + name + " tag in index.html"
        html = html.replace(tag, "<script>\n" + (APP / name).read_text(encoding="utf-8") + "\n</script>")
    # No audio in the single file: drop all three manifest tags so the
    # manifest globals stay undefined and speak() falls back to speech
    # synthesis with the voice switch's language hint (es-MX / es-ES).
    # The MX ext manifest (3,971 entries) is never inlined.
    html = html.replace('<script src="data/dictation-sets.js"></script>', "<script>\n" + (APP / "data" / "dictation-sets.js").read_text(encoding="utf-8") + "\n</script>")
    html = html.replace('<script src="data/audio-manifest.js"></script>\n', '')
    html = html.replace('<script src="data/audio-manifest-mx.js"></script>\n', '')
    html = html.replace('<script src="data/audio-manifest-mx-ext.js"></script>\n', '')
    freq_escaped = freq.replace("<", "\\u003c")
    html = html.replace(
        '<script src="app.js"></script>',
        "<script>\nwindow.__CLARO_DICT__ = "
        + data_escaped
        + ";\nwindow.__FREQ_RANK__ = "
        + freq_escaped
        + ";\n</script>\n<script>\n"
        + js
        + "\n</script>",
    )
    out = ROOT / "anf-spanish.html"
    out.write_text(html, encoding="utf-8")
    print(f"built {out} ({out.stat().st_size/1024:.0f} KB)")


if __name__ == "__main__":
    main()
