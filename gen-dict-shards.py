#!/usr/bin/env python3
"""Regenerate the dictionary shards (app/data/dict-*.json) from an existing
app/data/dictionary.json, without rebuilding the whole dictionary.

Run: python3 gen-dict-shards.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("build_data", ROOT / "build-data.py")
build_data = importlib.util.module_from_spec(spec)
spec.loader.exec_module(build_data)

full = json.loads((ROOT / "app" / "data" / "dictionary.json").read_text(encoding="utf-8"))
build_data.write_shards(full)
print("shards written", flush=True)
