#!/usr/bin/env python3
"""Generate the original, stylised Leonida base map used by the interactive map.

Output: src/map/basemap.js  ->  window.LEONIDA_SVG = "<svg ...>"  (inlined by build.py)
Coordinate frame: x 0 (west) .. 1000 (east), y 0 (north) .. 1200 (south). Pins use the same frame.
Geography is an approximation of the in-game layout (Florida-inspired); it is not traced from Rockstar's map.
Tune shapes in tools/map_config.json and re-run:  python3 tools/make_map.py
"""
import json, math, pathlib, random

ROOT = pathlib.Path(__file__).resolve().parent.parent
CFG = json.loads((ROOT / "tools" / "map_config.json").read_text())
W, H = 1000, 1200


def smooth(pts, closed=True, t=0.5):
    """Catmull-Rom -> cubic Bezier path."""
    n = len(pts)
    if n < 3:
        return "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    d = f"M{pts[0][0]:.1f},{pts[0][1]:.1f}"
    rng = range(n) if closed else range(n - 1)
    for i in rng:
        p0 = pts[(i - 1) % n] if closed or i > 0 else pts[0]
        p1 = pts[i]
        p2 = pts[(i + 1) % n]
        p3 = pts[(i + 2) % n] if closed or i + 2 < n else pts[-1]
        c1 = (p1[0] + (p2[0] - p0[0]) * t / 3, p1[1] + (p2[1] - p0[1]) * t / 3)
        c2 = (p2[0] - (p3[0] - p1[0]) * t / 3, p2[1] - (p3[1] - p1[1]) * t / 3)
        d += f" C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}"
    return d + (" Z" if closed else "")


def blob(cx, cy, rx, ry, seed, k=14, wob=0.18):
    r = random.Random(seed)
    pts = []
    for i in range(k):
        a = 2 * math.pi * i / k
        f = 1 + r.uniform(-wob, wob)
        pts.append((cx + math.cos(a) * rx * f, cy + math.sin(a) * ry * f))
    return smooth(pts)


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


out = []
out.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="none">')
out.append("""<defs>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0b1f"/><stop offset="1" stop-color="#0a1222"/></linearGradient>
<radialGradient id="glowVC" cx=".82" cy=".72" r=".3"><stop offset="0" stop-color="#f2459a" stop-opacity=".35"/><stop offset="1" stop-color="#f2459a" stop-opacity="0"/></radialGradient>
<pattern id="waves" width="18" height="10" patternUnits="userSpaceOnUse"><path d="M0 5 Q4.5 2 9 5 T18 5" fill="none" stroke="#2fd3c7" stroke-opacity=".05" stroke-width="1"/></pattern>
<pattern id="marsh" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M3 11 v-5 M5 11 v-7 M7 11 v-4 M11 6 v-4 M12.5 6 v-3" stroke="#7fd08a" stroke-opacity=".16" stroke-width="1"/></pattern>
<pattern id="forest" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.1" fill="#4fae7a" fill-opacity=".14"/><circle cx="9" cy="8.5" r="2.4" fill="#4fae7a" fill-opacity=".11"/></pattern>
<pattern id="city" width="8" height="8" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="3" height="3" fill="#ffb36b" fill-opacity=".14"/><rect x="5" y="4.5" width="2" height="2" fill="#f2459a" fill-opacity=".14"/></pattern>
<pattern id="fields" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><path d="M0 4 H16 M0 12 H16" stroke="#ffd36b" stroke-opacity=".09" stroke-width="2"/></pattern>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="glow"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<clipPath id="landClip"><path d="LANDPATH"/></clipPath>
</defs>""")
out.append(f'<rect width="{W}" height="{H}" fill="url(#sea)"/><rect width="{W}" height="{H}" fill="url(#waves)"/>')
# graticule
g = []
for x in range(0, W + 1, 100):
    g.append(f'<path d="M{x} 0 V{H}"/>')
for y in range(0, H + 1, 100):
    g.append(f'<path d="M0 {y} H{W}"/>')
out.append('<g stroke="#ffffff" stroke-opacity=".035" stroke-width="1">' + "".join(g) + "</g>")

def island_pts(spec):
    if isinstance(spec, list):
        return [tuple(p) for p in spec]
    r = random.Random(spec.get("name", "") + str(spec["x"]))
    a0 = math.radians(spec.get("rot", 0)); pts = []
    for i in range(12):
        a = 2 * math.pi * i / 12
        f = 1 + r.uniform(-.12, .12)
        ex, ey = math.cos(a) * spec["rx"] * f, math.sin(a) * spec["ry"] * f
        pts.append((spec["x"] + ex * math.cos(a0) - ey * math.sin(a0), spec["y"] + ex * math.sin(a0) + ey * math.cos(a0)))
    return pts


land = smooth([tuple(p) for p in CFG["coast"]])
islands = [smooth(island_pts(isl)) for isl in CFG["islands"]]
out[1] = out[1].replace("LANDPATH", land + " " + " ".join(islands))

# coastal glow + land
out.append(f'<path d="{land} {" ".join(islands)}" fill="none" stroke="#2fd3c7" stroke-opacity=".28" stroke-width="10" filter="url(#soft)"/>')
out.append(f'<path d="{land} {" ".join(islands)}" fill="#1a1628" stroke="#3d3560" stroke-width="1.6"/>')

# region tints (clipped to land)
tint = []
for r in CFG["regions"]:
    tint.append(f'<path d="{blob(r["cx"], r["cy"], r["rx"], r["ry"], r["id"])}" fill="{r["color"]}" fill-opacity="{r.get("alpha", .22)}" filter="url(#soft)"/>')
    if r.get("pattern"):
        tint.append(f'<path d="{blob(r["cx"], r["cy"], r["rx"] * .82, r["ry"] * .82, r["id"] + "p")}" fill="url(#{r["pattern"]})"/>')
out.append('<g clip-path="url(#landClip)">' + "".join(tint) + "</g>")

# lakes
for lk in CFG["lakes"]:
    out.append(f'<path d="{blob(lk["x"], lk["y"], lk["rx"], lk["ry"], lk["name"], 12, .12)}" fill="#0e1830" stroke="#2fd3c7" stroke-opacity=".35" stroke-width="1.2"/>')

# rivers
for rv in CFG.get("rivers", []):
    out.append(f'<path d="{smooth([tuple(p) for p in rv], closed=False)}" fill="none" stroke="#2a4a6a" stroke-width="2.2" stroke-opacity=".8"/>')

# roads
for rd in CFG["roads"]:
    w = 2.6 if rd.get("kind") == "highway" else 1.4
    col = "#ffb36b" if rd.get("kind") == "highway" else "#8a7fa8"
    op = .55 if rd.get("kind") == "highway" else .45
    d = smooth([tuple(p) for p in rd["pts"]], closed=False)
    out.append(f'<path d="{d}" fill="none" stroke="#07060b" stroke-width="{w + 2.4}" stroke-opacity=".6" stroke-linecap="round"/>')
    out.append(f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-opacity="{op}" stroke-linecap="round"' + (' stroke-dasharray="7 5"' if rd.get("kind") == "bridge" else "") + "/>")

# Vice City neon glow
out.append(f'<rect width="{W}" height="{H}" fill="url(#glowVC)" clip-path="url(#landClip)"/>')

# region labels
for r in CFG["regions"]:
    lx, ly = r.get("label", [r["cx"], r["cy"]])
    out.append(f'<text x="{lx}" y="{ly}" text-anchor="middle" font-family="Unbounded, Arial Black, sans-serif" font-weight="800" font-size="{r.get("fs", 20)}" letter-spacing="3" fill="#f6f1ea" fill-opacity=".72" style="text-transform:uppercase">{esc(r["name"].upper())}</text>')
# small place labels
for p in CFG["labels"]:
    out.append(f'<text x="{p[1]}" y="{p[2]}" text-anchor="middle" font-family="Geist Mono, monospace" font-size="{p[3] if len(p) > 3 else 9}" letter-spacing="1" fill="#b9b1c4" fill-opacity=".8">{esc(p[0].upper())}</text>')
# compass
out.append('<g transform="translate(940 1130)" font-family="Geist Mono, monospace" fill="#b9b1c4" fill-opacity=".7"><circle r="22" fill="none" stroke="#b9b1c4" stroke-opacity=".3"/><path d="M0 -18 L5 0 L0 18 L-5 0 Z" fill="#ff6f7d" fill-opacity=".8"/><text y="-27" text-anchor="middle" font-size="10">N</text></g>')
out.append("</svg>")

svg = "".join(out)
dest = ROOT / "src" / "map"
dest.mkdir(parents=True, exist_ok=True)
(dest / "basemap.js").write_text("window.LEONIDA_SVG = " + json.dumps(svg) + ";\n")
print("basemap", len(svg) // 1024, "KB")
