"""Turn artwork into the web-ready images the site uses.

Usage (from the repo root):  python3 tools/img.py pairs.json
  pairs.json = [["vehicles", "https://.../export.jpg"], ["hero", ""], ...]
Each image is downloaded to assets/raw/<name>.jpg (skipped if already there; assets/raw is git-ignored)
and written as assets/img/<name>.webp (1600w) and assets/img/<name>-sm.webp (720w).
<name> must match a chapter id in src/data/*.js, or one of: hero, login, ask.
"""
import sys, json, urllib.request, pathlib
from PIL import Image
raw = pathlib.Path("assets/raw"); out = pathlib.Path("assets/img"); raw.mkdir(parents=True, exist_ok=True); out.mkdir(parents=True, exist_ok=True)
pairs = json.load(open(sys.argv[1]))  # [[name, url], ...]
for name, url in pairs:
    p = raw / (name + ".jpg")
    if url and not p.exists():
        urllib.request.urlretrieve(url, p)
    im = Image.open(p).convert("RGB")
    for suffix, w, q in (("", 1600, 72), ("-sm", 720, 68)):
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(out / f"{name}{suffix}.webp", "WEBP", quality=q, method=6)
    print(name, im.size, (out / f"{name}.webp").stat().st_size // 1024, "KB")
