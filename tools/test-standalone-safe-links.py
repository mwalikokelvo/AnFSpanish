#!/usr/bin/env python3
"""Exercise the real standalone builder with inert in-memory module fixtures."""
import base64
import re
from html.parser import HTMLParser
from pathlib import Path
from types import SimpleNamespace


def check(builder_source, index_source):
    shell = index_source
    tag = '<script src="safe-links.js"></script>'
    assert shell.count(tag) == 1, "expected one safe-links tag in real shell"

    def build(html):
        result = []

        class Fixture:
            def __init__(self, name):
                self.name = name

            def __truediv__(self, name):
                return Fixture(Path(name).name)

            def read_text(self, **kwargs):
                if self.name == "index.html":
                    return html
                if self.name == "app.js":
                    return "    return loadDictionaryShards().then(function (d) {"
                if self.name.endswith(".json"):
                    return "{}"
                if self.name == "free-shelf-data.js":
                    # Builder parses the catalogue rows to embed them as
                    # inert JSON; the fixture supplies parseable rows.
                    rows = ",".join(
                        '["fixture-%d","Fixture","https://example.org/",'
                        '"books","PD","free",false,"","blurb","es"]' % i
                        for i in range(180))
                    return "root.AnFFreeShelfData = [" + rows + "];"
                return "/* fixture:" + self.name + " */"

            def read_bytes(self):
                return ("fixture:" + self.name).encode("ascii")

            def exists(self):
                return True

            def write_text(self, value, **kwargs):
                assert self.name == "anf-spanish.html"
                result.append(value)

            def stat(self):
                return SimpleNamespace(st_size=len(result[0]))

        namespace = {"__name__": "standalone_test", "__file__": "build-single-file.py"}
        exec(compile(builder_source, "build-single-file.py", "exec"), namespace)
        namespace["ROOT"] = namespace["APP"] = Fixture("synthetic")
        namespace["main"]()
        assert len(result) == 1, "expected one standalone output"
        return result[0]

    output = build(shell)
    for name, mime in (("icon.svg", "image/svg+xml"), ("favicon.ico", "image/x-icon"), ("icon-192.png", "image/png"), ("apple-touch-icon.png", "image/png")):
        uri = "data:" + mime + ";base64," + base64.b64encode(("fixture:" + name).encode("ascii")).decode("ascii")
        assert 'href="' + uri + '"' in output, name + " favicon not embedded"
        if name == "icon-192.png":
            assert '<img class="brand-mark" src="' + uri + '"' in output, "visible brand not embedded"

    class AssetRefs(HTMLParser):
        def __init__(self):
            super().__init__()
            self.refs = []

        def handle_starttag(self, tag, attrs):
            self.refs.extend(v for k, v in attrs if k in ("src", "href") and v is not None)

    refs = AssetRefs()
    refs.feed(output)
    assert not any(v.startswith("icons/") or v in ("favicon.ico", "manifest.webmanifest") for v in refs.refs), "relative brand/manifest asset remains"
    assert not re.findall(r'<script src="[^"]+"></script>', output), 'standalone has external script tags'
    positions = []
    for src in re.findall(r'<script src="([^"]+)"></script>', shell):
        if src in ('data/audio-manifest.js', 'data/audio-manifest-mx.js', 'data/audio-manifest-mx-ext.js'):
            continue
        marker = 'window.__CLARO_DICT__ =' if src == 'app.js' else '/* fixture:' + Path(src).name + ' */'
        assert output.count(marker) == 1, src + ' must be embedded once'
        positions.append(output.index(marker))
    assert positions == sorted(positions), 'script source order changed'
    for name in ("safe-links.js", "analytics-growth.js"):
        marker = "/* fixture:" + name + " */"
        assert output.count(marker) == 1, name + " must be embedded once"
        assert '<script src="' + name + '"></script>' not in output
        assert output.index(marker) < output.index("window.__CLARO_DICT__ ="), name + " must precede app"

    for name in ("safe-links.js", "listening-loop.js", "privacy-defaults.js", "tense-map.js", "diplomat-drill.js"):
        tag = '<script src="' + name + '"></script>'
        for invalid in (shell.replace(tag, ""), shell.replace(tag, tag + "\n" + tag)):
            try:
                build(invalid)
            except AssertionError as error:
                assert name[:-3] in str(error), "unrelated assertion: " + str(error)
            else:
                raise AssertionError(name + " missing or duplicated must fail")
    print("standalone safe-links once ok")


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    check((root / "build-single-file.py").read_text(encoding="utf-8"),
          (root / "app" / "index.html").read_text(encoding="utf-8"))
