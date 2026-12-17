# Vendored pdf.js (PDF text extraction only)

Mozilla pdf.js, Apache-2.0 (see `LICENSE` in this folder). Only the two
minified build files needed for text extraction are vendored — no viewer,
CMaps, standard fonts, wasm, or source maps.

- Package: `pdfjs-dist@6.5.438` (npm tarball, registry sha1
  `e7f8986ec4ea04057b5d9d2f0e5b63ea94d2303f`, verified before vendoring)
- `pdf.min.mjs` — 474,284 bytes, sha256
  `3a88402882cfa3e7e72c2c9b5149f52f0f88baf1c5b62aa11a41abdbc2072440`
- `pdf.worker.min.mjs` — 1,271,915 bytes, sha256
  `1e64c8240e54735ec5913b37acd5134747799cb8c6bb3777c70adbc01232d2aa`
- Gzipped together ≈ 516 KB.

Rules for this vendor copy:

- Loaded lazily on the first PDF pick only (`app/app.js` dynamic
  `import()`); never precached by the service worker. In the PWA the
  files are cache-first in the preserved `anf-spanish-pdf` cache after
  first use; in the native shell they are bundled assets. The
  single-file build does not include them and says PDF import is
  unavailable there.
- Extraction only: no page rendering, no annotation/form/scripting
  layers, `enableXfa: false`, `disableFontFace: true`. This pinned
  version no longer exposes `isEvalSupported` (the eval path behind
  CVE-2024-4367 was removed upstream), so there is no flag to set.
- Parsing runs in a real module Worker created by the app and handed
  to pdf.js as `GlobalWorkerOptions.workerPort`; if the worker cannot
  start, import fails honestly — there is no main-thread fallback.
- Updating = a deliberate PR: bump the versioned folder name, replace
  both files together (versions must match), re-verify the tarball
  hash and record the new file hashes here. pdf.js has had real CVEs;
  staying current is part of the cost of shipping it.
