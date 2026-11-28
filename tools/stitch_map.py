#!/usr/bin/env python3
"""Stitch the Leonida base map from the Yanis GTA VI Community Map (v18) tiles.

Source: gtadb.org tile pyramid (github.com/rolux/gtadb.org, maps/tiles/6/yanis,18), licensed
CC BY 4.0 — "GTA VI Map Tiles (CC BY 4.0) — https://map.gtadb.org", map art by Yanis and the
GTA VI mapping community. Changes made: cropped to the playable area, stitched and resized.

Tiles are 256 px, centred on world (0, 0); level z has 32 / 2**z metres per pixel, so level 5
is 1 px/m. World y points north. The crop window comes from research/map_frame.json, the same
frame tools/build_world.py uses to place pins, so pins line up with the image exactly.

Usage: python3 tools/stitch_map.py /path/to/gtadb.org [level]
"""
import glob, json, os, pathlib, sys
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/home/user/rolux/gtadb.org") / "maps" / "tiles" / "6" / "yanis,18"
Z = int(sys.argv[2]) if len(sys.argv) > 2 else 4
F = json.loads((ROOT / "research" / "map_frame.json").read_text())
MPP = 32 / 2 ** Z                      # metres per pixel at this level
px = lambda wx: (wx + 16384) / MPP     # world -> level pixel
py = lambda wy: (16384 - wy) / MPP

x0, x1, y0, y1 = px(F["X0"]), px(F["X1"]), py(F["Y1"]), py(F["Y0"])
W, H = round(x1 - x0), round(y1 - y0)
sea = (44, 103, 164)
canvas = Image.new("RGB", (W, H), sea)
n = 0
for f in glob.glob(str(SRC / str(Z) / "*.jpg")):
    _, ty, tx = (int(v) for v in os.path.basename(f)[:-4].split(","))
    ox, oy = tx * 256 - x0, ty * 256 - y0
    if ox + 256 < 0 or oy + 256 < 0 or ox > W or oy > H: continue
    canvas.paste(Image.open(f).convert("RGB"), (round(ox), round(oy))); n += 1
out = ROOT / "assets" / "img"
# full-detail chunks (level-4 resolution, 0.5 px per metre) loaded only when zoomed in
CH = 4
cdir = out / "map"; cdir.mkdir(exist_ok=True)
for old in cdir.glob("z4-*.webp"): old.unlink()
cw, chh = W / CH, H / CH
for r in range(CH):
    for c in range(CH):
        box = (round(c * cw), round(r * chh), round((c + 1) * cw), round((r + 1) * chh))
        canvas.crop(box).save(cdir / f"z4-{r}-{c}.webp", "WEBP", quality=80, method=6)
hi_w = 3600
canvas.resize((hi_w, round(hi_w * H / W)), Image.LANCZOS).save(out / "leonida-map.webp", "WEBP", quality=84, method=6)
canvas.resize((1200, round(1200 * H / W)), Image.LANCZOS).save(out / "leonida-map-sm.webp", "WEBP", quality=80, method=6)
print(f"level {Z}: {n} tiles -> {W}x{H}px, saved {hi_w}px and 1200px")
