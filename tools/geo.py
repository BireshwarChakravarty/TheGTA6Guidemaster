"""Game-coordinate helpers for the Leonida map.

All positions are GTABase in-game map coordinates (x east, y north, game units).
The site frame is x 0..W (west->east), y 0..H (north->south); research/map_frame.json
holds the window used by tools/render_map.py, so pins and the base map always agree.
"""
import json, math, pathlib, re, statistics
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
FRAME = json.loads((ROOT / "research" / "map_frame.json").read_text())
MARKERS = json.loads((ROOT / "research" / "gtabase_markers.json").read_text())


def g2f(gx, gy):
    f = FRAME
    return round((gx - f["X0"]) / (f["X1"] - f["X0"]) * f["W"], 1), round((f["Y1"] - gy) / (f["Y1"] - f["Y0"]) * f["H"], 1)


# ---------------------------------------------------------------- regions (by nearest named place)
REGION_SEEDS = {
    "kalaga": [(-3812, 7691), (-4051, 8310), (-5503, 6621), (-2894, 6810), (-3430, 6371), (-1918, 6997), (-6400, 7600), (-1200, 8000)],
    "port-gellhorn": [(-6600, 4230), (-5963, 4551), (-5355, 3462), (-6375, 3580), (-5337, 4949), (-8000, 3800)],
    "ambrosia": [(-3022, 4461), (-1975, 4732), (-4512, 3829), (-4076, 2590), (-4040, 4061), (-2600, 3300)],
    "leonard": [(-1353, 2840), (-284, 3988), (500, 3200), (-600, 5200), (900, 4600)],
    "vice-city": [(-1050, 62), (-854, 1558), (-1270, 981), (-697, 1136), (-1703, -2077), (-896, -1102), (-491, -298), (1764, 434),
                  (1490, 855), (1655, 2148), (675, 193), (1818, -1191), (830, -440), (-1894, -654), (-2063, 600), (-333, 1797), (680, -1440)],
    "grassrivers": [(-7037, 216), (-4900, -3440), (-3527, -3880), (-4954, -2549), (-4543, -4609), (-5007, -1782), (-2900, -3156),
                    (-3188, -3481), (-3981, -2239), (-7664, -855), (-6126, -2358), (-3807, 1637), (-5200, 500), (-6000, 1800)],
    "keys": [(-2400, -6030), (-4200, -6500), (-7207, -6625), (-6933, -7084), (-4513, -6798), (-6260, -6559), (-1163, -5624), (-400, -6500)],
}
REGION_LABEL = {"kalaga": "Mount Kalaga", "port-gellhorn": "Port Gellhorn", "ambrosia": "Ambrosia", "leonard": "Leonard County",
                "vice-city": "Vice City", "grassrivers": "Grassrivers", "keys": "Leonida Keys"}
_seed_xy = np.array([p for k in REGION_SEEDS for p in REGION_SEEDS[k]], float)
_seed_id = [k for k in REGION_SEEDS for _ in REGION_SEEDS[k]]


def region_of(gx, gy):
    d = ((_seed_xy[:, 0] - gx) ** 2 + (_seed_xy[:, 1] - gy) ** 2)
    return _seed_id[int(d.argmin())]


# ---------------------------------------------------------------- gazetteer in game coordinates
LANDMARKS = json.loads((ROOT / "research" / "gtadb_landmarks.json").read_text())   # gtadb.org, CC BY 4.0
# each: id -> [ig_address "Name, Neighbourhood, City", [x, y], ..., rl_address, rl_coords, ..., types, ...]
LM = [{"id": k, "addr": v[0], "x": v[1][0], "y": v[1][1], "parts": [p.strip().lower() for p in v[0].split(",")],
       "rl": v[3] if len(v) > 3 else "", "types": v[6] if len(v) > 6 else []} for k, v in LANDMARKS.items() if v and v[1]]


def _median_pos(pts):
    mx = statistics.median(p[0] for p in pts); my = statistics.median(p[1] for p in pts)
    keep = [p for p in pts if abs(p[0] - mx) + abs(p[1] - my) < 2500] or pts
    return statistics.median(p[0] for p in keep), statistics.median(p[1] for p in keep), len(keep)


def geocode(names, report=None):
    """Locate each named area from two independent datasets.
    1. exact name of a GTABase marker or gtadb landmark;  2. gtadb landmarks whose in-game address
    lies in that neighbourhood/town (>= 2);  3. GTABase markers named or described as in that area (>= 3).
    Returns area -> (x, y, n, method). If report is a list, disagreements between sources > 1 km are appended."""
    out = {}
    for area in names:
        a = area.lower()
        rx = re.compile(r"\b" + re.escape(a) + r"\b")
        g_exact = [(m["x"], m["y"]) for m in MARKERS if m["name"].lower() == a]
        l_exact = [(l["x"], l["y"]) for l in LM if l["parts"][0] == a]
        l_area = [(l["x"], l["y"]) for l in LM if a in l["parts"][1:]]
        g_named = [(m["x"], m["y"]) for m in MARKERS if rx.search(m["name"].lower())]
        g_desc = [(m["x"], m["y"]) for m in MARKERS if rx.search((m.get("description") or "").lower())]
        cands = []
        if g_exact or l_exact: cands.append(("exact", g_exact + l_exact))
        if l_area: cands.append(("gtadb-area", l_area))       # an in-game address naming the area beats a name match
        if g_named: cands.append(("gtabase-name", g_named))
        if len(g_desc) >= 3: cands.append(("gtabase-desc", g_desc))
        if not cands: continue
        method, pts = cands[0]
        x, y, n = _median_pos(pts)
        out[area] = (x, y, n, method)
        if report is not None and len(cands) > 1:
            for m2, p2 in cands[1:]:
                x2, y2, _ = _median_pos(p2)
                if math.hypot(x - x2, y - y2) > 1000:
                    report.append(f"{area}: {method} vs {m2} differ by {math.hypot(x - x2, y - y2) / 1000:.1f} km")
    return out


def build_warp(old_xy, game_xy):
    """Smooth map from the old hand-made frame to game coords, fitted on areas known in both.
    Only used for the few areas GTABase doesn't name; residual outliers are dropped."""
    from scipy.interpolate import RBFInterpolator
    A = np.array(old_xy, float); B = np.array(game_xy, float)
    keep = np.ones(len(A), bool)
    for _ in range(3):
        X = np.c_[A[keep], np.ones(keep.sum())]
        coef, *_ = np.linalg.lstsq(X, B[keep], rcond=None)
        res = np.hypot(*(np.c_[A, np.ones(len(A))] @ coef - B).T)
        keep = res < max(1800, np.percentile(res[keep], 75) * 2)
    f = RBFInterpolator(A[keep], B[keep], kernel="thin_plate_spline", smoothing=40.0)
    return lambda x, y: tuple(float(v) for v in f(np.array([[x, y]]))[0])
