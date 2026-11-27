"""Download exported Canva slides and produce web-ready images: assets/img/<name>.webp (1600w) and <name>-sm.webp (720w)."""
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
