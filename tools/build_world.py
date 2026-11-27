#!/usr/bin/env python3
"""Build src/data/50-world.js (map pins, regions, labels, chapter companion missions).

Inputs:
  tools/world_seed.py          hand-compiled POIs from the researched guide
  research/*.json (optional)   extra POIs / detailed missions from research passes (same schema)
  src/data/05-story.js         mission tables, used as the base for companion pages
Coordinates are in the base-map frame: x 0..1000 (west->east), y 0..1414 (north->south),
calibrated against assets/img/leonida-map.webp. Pins sit at their area anchor with a small,
deterministic spread so stacked pins stay clickable.
"""
import hashlib, json, math, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from world_seed import POIS  # noqa: E402

FRAME_H = 1414
# name: (x, y, region, kind)  — kind 'region' / 'town' get map labels
GAZ = {
    # Kelly County: Port Gellhorn & surroundings (north-west Gulf coast)
    "Port Gellhorn": (170, 205, "port-gellhorn", "town"), "North Port Gellhorn": (190, 140, "port-gellhorn", ""),
    "Brooks Boatworks": (150, 255, "port-gellhorn", ""), "Tanglewood Lane": (225, 235, "port-gellhorn", ""),
    "Rodgers Ranch": (255, 300, "port-gellhorn", ""), "Thrillbilly Mud Club": (300, 335, "port-gellhorn", "poi"),
    "Starlet Motel": (300, 205, "port-gellhorn", ""), "Manifest Canyon": (275, 95, "port-gellhorn", ""),
    "Dino Golf": (330, 285, "port-gellhorn", ""), "Hyde Island": (45, 110, "port-gellhorn", "town"),
    # Lummox County: Mount Kalaga National Park (north)
    "Kalaga Reservoir": (560, 110, "kalaga", "town"), "Lake Tallaloko": (390, 192, "kalaga", "town"),
    "Moreau": (470, 160, "kalaga", "town"), "Bonanza": (640, 215, "kalaga", "town"), "Grayson": (365, 110, "kalaga", "town"),
    "Lummox Ruins": (430, 60, "kalaga", ""), "Mount Kalaga Summit": (320, 35, "kalaga", "poi"),
    "Lummox Hunting Grounds": (500, 255, "kalaga", ""), "North Ravine": (520, 18, "kalaga", ""),
    # Ambrosia & Lake Leonida (centre)
    "Ambrosia": (645, 430, "ambrosia", "town"), "Lake Leonida": (540, 530, "ambrosia", "town"),
    "Big Day Motel": (455, 470, "ambrosia", ""), "McKittrick Farm": (430, 360, "ambrosia", ""),
    "Wild Hog Airfield": (560, 330, "ambrosia", ""),
    # Leonard County (east coast north of Vice City)
    "Belville": (690, 265, "leonard", "town"), "Waning Sands": (775, 340, "leonard", "town"),
    "Flamingo Pinkway": (770, 375, "leonard", ""), "Leonard Farmland": (650, 600, "leonard", ""),
    "Balsero": (690, 690, "leonard", "town"), "Griffin Shooting Range": (625, 760, "leonard", ""),
    # Grassrivers (south-west swamps)
    "Watson Bay": (250, 520, "grassrivers", "town"), "Pelican Valley": (300, 650, "grassrivers", "town"),
    "Sunrise RV Park": (465, 1005, "grassrivers", ""), "Mill Station": (360, 800, "grassrivers", ""),
    "Wetman Bay": (300, 990, "grassrivers", "town"), "Big Pine": (440, 905, "grassrivers", ""),
    "Gullet Marsh": (380, 1045, "grassrivers", "town"), "Hamlet": (555, 975, "grassrivers", "town"),
    "Boone Speedway": (590, 1025, "grassrivers", "poi"), "All Grade Scrapyard": (612, 1012, "grassrivers", ""),
    "North Mariana": (430, 1045, "grassrivers", ""), "South Vice-Dale": (600, 1065, "grassrivers", ""),
    # Vice City (south-east)
    "Downtown Vice City": (705, 905, "vice-city", "town"), "Little Cuba": (655, 935, "vice-city", "town"),
    "La Perle": (720, 800, "vice-city", "town"), "Rockridge": (640, 860, "vice-city", ""),
    "Crosstown": (690, 965, "vice-city", ""), "Southside": (720, 1010, "vice-city", ""),
    "Tequesta": (650, 1005, "vice-city", "town"), "Port Vice City": (765, 1000, "vice-city", ""),
    "VCIA": (620, 820, "vice-city", "town"), "VCIA South-East": (655, 845, "vice-city", ""),
    "Nova Auto Junkyard": (565, 985, "grassrivers", ""), "San4San Studio": (700, 860, "vice-city", ""),
    "Peacock Estates": (745, 770, "vice-city", ""),
    "Washington Beach": (895, 830, "vice-city", ""), "Washington Island": (905, 845, "vice-city", ""),
    "Crimsonpalms Condominiums": (885, 860, "vice-city", ""), "Ocean Beach": (875, 890, "vice-city", "town"),
    "Vice Beach": (855, 955, "vice-city", "town"), "Starfish Island": (800, 1012, "vice-city", "town"),
    "Vespucci Island": (822, 1040, "vice-city", "town"), "Waxman Island": (785, 992, "vice-city", ""),
    "Tortoise Lake": (760, 1070, "vice-city", ""), "Capri": (775, 1100, "vice-city", "town"),
    "Dalton Island": (845, 1060, "vice-city", ""),
    # Leonida Keys (south arc)
    "Riquezas Keys": (700, 1135, "keys", "town"), "Gambit Bay": (520, 1135, "keys", ""),
    "Key Lento": (615, 1205, "keys", "town"), "Keys Beach": (565, 1250, "keys", ""),
    "Belpoint": (520, 1240, "keys", "town"), "Permit Keys": (380, 1290, "keys", "town"),
    "Bobcat Key": (250, 1300, "keys", "town"), "Bobcat Blight": (205, 1330, "keys", ""),
    "Mile Zero Air Station": (150, 1345, "keys", "town"),
    "Corsair Key": (805, 1125, "keys", ""), "Three Sheets Liquor": (622, 1198, "keys", ""),
    "Delights": (160, 215, "port-gellhorn", ""), "Emerald Springs": (560, 470, "ambrosia", ""),
    "Stockyard": (745, 805, "vice-city", ""), "Hathaway Apartments": (870, 900, "vice-city", ""),
    "Sweetbay Inn": (778, 1095, "vice-city", ""), "Tallaloko Resort": (370, 200, "kalaga", ""),
    "Manatee Motel": (520, 1010, "grassrivers", ""), "Cottonmouth Lake": (470, 1030, "grassrivers", "town"),
}
REGIONS = [
    {"id": "kalaga", "name": "Mount Kalaga", "x1": 230, "y1": 0, "x2": 780, "y2": 300, "lx": 470, "ly": 80},
    {"id": "port-gellhorn", "name": "Port Gellhorn", "x1": 0, "y1": 60, "x2": 350, "y2": 400, "lx": 230, "ly": 270},
    {"id": "ambrosia", "name": "Ambrosia", "x1": 330, "y1": 320, "x2": 720, "y2": 720, "lx": 540, "ly": 400},
    {"id": "leonard", "name": "Leonard County", "x1": 600, "y1": 120, "x2": 800, "y2": 720, "lx": 720, "ly": 500},
    {"id": "grassrivers", "name": "Grassrivers", "x1": 170, "y1": 380, "x2": 560, "y2": 1100, "lx": 330, "ly": 760},
    {"id": "vice-city", "name": "Vice City", "x1": 590, "y1": 700, "x2": 910, "y2": 1110, "lx": 740, "ly": 930},
    {"id": "keys", "name": "Leonida Keys", "x1": 80, "y1": 1080, "x2": 840, "y2": 1400, "lx": 420, "ly": 1235},
]


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:60]


def place(area, uid, xy=None):
    if area not in GAZ and xy and xy[0] is None:
        return None, None, xy[2]
    if area not in GAZ and xy:
        return round(float(xy[0]), 1), round(float(xy[1]), 1), xy[2]
    if area not in GAZ:
        raise SystemExit(f"Unknown area '{area}' (add it to GAZ)")
    x, y, region, _ = GAZ[area]
    h = int(hashlib.md5(uid.encode()).hexdigest()[:8], 16)
    a = (h % 360) * math.pi / 180
    r = 4 + (h >> 9) % 12
    return round(x + math.cos(a) * r, 1), round(y + math.sin(a) * r, 1), region


pois, seen = [], set()


def add(cat, name, area, chapter, loot="", details="", secret=False, spoiler=0, link="", source="", xy=None):
    pid = slug(cat + "-" + name + "-" + area)
    if pid in seen:
        return
    seen.add(pid)
    x, y, region = place(area, pid, xy)
    pois.append({"id": pid, "cat": cat, "name": name, "area": area, "region": region, "x": x, "y": y,
                 "chapter": int(chapter or 0), "spoiler": int(spoiler or 0), "secret": bool(secret),
                 "loot": loot, "details": details, **({"link": link} if link else {}), **({"source": source} if source else {})})


LINKS = {"weapon": "weapons", "secret": "secrets", "vehicle": "vehicles", "robbery": "money", "gang-op": "money", "stash": "money", "activity": "activities", "stranger": "strangers", "collectible": "collectibles"}
for row in POIS:
    cat, name, area, ch, loot, details = row[:6]
    secret = row[6] if len(row) > 6 else False
    spoiler = row[7] if len(row) > 7 else 0
    add(cat, name, area, ch, loot, details, secret, spoiler, LINKS.get(cat, ""))

# Optional research files (same POI schema; unknown areas are skipped and reported)
research = ROOT / "research"
skipped = []
if research.exists():
    for f in sorted(research.glob("*.json")):
        data = json.loads(f.read_text())
        buckets = []
        for key, val in data.items():
            if isinstance(val, list) and val and isinstance(val[0], dict) and "cat" in val[0]:
                buckets += val
        for ch in data.get("chapters", []):
            for key in ("loot", "robberies", "explore", "cars"):
                buckets += ch.get(key, [])
        for p in buckets:
            area = p.get("area", "") or ""
            xy = None
            if area not in GAZ:
                if isinstance(p.get("x"), (int, float)) and isinstance(p.get("y"), (int, float)) and p.get("region") in {r["id"] for r in REGIONS}:
                    xy = (p["x"], p["y"], p["region"])
                elif p.get("region") in {r["id"] for r in REGIONS}:
                    xy = (None, None, p["region"]); skipped.append(area + " (listed, no pin)")
                else:
                    skipped.append(area); continue
            add(p.get("cat", "landmark"), p.get("name", "?"), area, p.get("chapter", 0), p.get("loot", ""), p.get("details", ""),
                p.get("secret", False), p.get("spoiler", 0), LINKS.get(p.get("cat", ""), ""), p.get("source", ""), xy)

# Companion missions: base from the story tables, overridden by detailed research when present
js = subprocess.run(["node", "-e", """
global.window={}; const fs=require('fs'); for (const f of fs.readdirSync('src/data').sort()) if (f < '50') eval(fs.readFileSync('src/data/'+f,'utf8'));
const st = window.GUIDE.chapters.find(c=>c.id==='story'); const out={};
for (const s of st.sections) { const m=/^chapter-(\\d)$/.exec(s.id); if(!m) continue; const rows=[];
  const re=/<tr><td>(\\d+)<\\/td><td><b>([^<]+)<\\/b><\\/td><td>([^<]*)<\\/td><td>([\\s\\S]*?)<\\/td><\\/tr>/g; let r;
  while ((r=re.exec(s.body))) rows.push({name:r[2], character:r[3].replace(/&amp;/g,'&'), note:r[4].replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ')});
  out[m[1]]=rows; }
console.log(JSON.stringify(out));
"""], cwd=ROOT, capture_output=True, text=True, check=True).stdout
base = json.loads(js)
missions = {}
for n, rows in base.items():
    missions[n] = {"summary": "", "missions": [{"name": r["name"], "type": "main", "character": r["character"], "steps": [], "tips": [r["note"]] if r["note"].strip() else []} for r in rows]}
if research.exists():
    for f in sorted(research.glob("missions_*.json")):
        for ch in json.loads(f.read_text()).get("chapters", []):
            n = str(ch["chapter"]); cur = missions.setdefault(n, {"summary": "", "missions": []})
            if ch.get("summary"): cur["summary"] = ch["summary"]
            idx = {m["name"].lower(): m for m in cur["missions"]}
            for m in ch.get("missions", []):
                k = m["name"].lower()
                if k in idx:
                    old_tips = idx[k].get("tips", [])
                    idx[k].update({kk: vv for kk, vv in m.items() if vv and kk != "tips"})
                    idx[k]["tips"] = list(dict.fromkeys((m.get("tips") or []) + old_tips))
                else: cur["missions"].append(m)

labels = [{"t": r["name"], "x": r["lx"], "y": r["ly"], "k": "region"} for r in REGIONS]
labels += [{"t": n, "x": v[0], "y": v[1], "k": v[3]} for n, v in GAZ.items() if v[3] in ("town", "poi")]
world = {"frameH": FRAME_H, "regions": REGIONS, "labels": labels, "pois": pois, "missions": missions}
out = ROOT / "src" / "data" / "50-world.js"
out.write_text("/* Generated by tools/build_world.py, do not edit by hand. */\nwindow.GUIDE.world = " + json.dumps(world, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(f"{len(pois)} pins, {sum(len(m['missions']) for m in missions.values())} companion missions", "| skipped areas:", sorted(set(skipped))[:20])
