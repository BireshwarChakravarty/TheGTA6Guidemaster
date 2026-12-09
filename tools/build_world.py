#!/usr/bin/env python3
"""Build src/data/50-world.js (map pins, regions, labels, chapter companion missions).

Inputs:
  tools/world_seed.py          hand-compiled POIs from the researched guide
  research/*.json (optional)   extra POIs / detailed missions from research passes (same schema)
  src/data/05-story.js         mission tables, used as the base for companion pages
Positions are GTABase in-game map coordinates (see tools/geo.py), drawn on the base map
rendered from the same data by tools/render_map.py. Pins with a known spot are exact
(acc "exact"); pins known only by area sit at that area's anchor with a small deterministic
spread (acc "area"); a few areas GTABase doesn't name are estimated (acc "est").
"""
import hashlib, json, math, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from world_seed import POIS  # noqa: E402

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


from geo import g2f, region_of, geocode, build_warp, FRAME, MARKERS, LM, REGION_LABEL  # noqa: E402
FRAME_H = FRAME["H"]
GEO_REPORT = []
_found = geocode(GAZ, GEO_REPORT)
# verified fixes from the location research pass (research/location_fixes.json)
_LF_PATH = ROOT / "research" / "location_fixes.json"
_LF = json.loads(_LF_PATH.read_text()) if _LF_PATH.exists() else {}
for _a, _v in (_LF.get("areas") or {}).items():
    if _a in GAZ and isinstance(_v.get("x"), (int, float)) and isinstance(_v.get("y"), (int, float)):
        _found[_a] = (_v["x"], _v["y"], 1, "verified")
# no such places in the game: anchor their few pins where the evidence puts them (location_fixes.json "unresolved")
if _LF:
    _found.setdefault("Keys Beach", (-2772, -6494, 1, "verified"))     # Gun Nut House, south Key Lento
    _found.setdefault("Sweetbay Inn", (-7128, 167, 1, "gtabase-name"))  # unconfirmed name; Capri town centre
warp = build_warp([GAZ[k][:2] for k in _found], [_found[k][:2] for k in _found])
GAME = {k: (_found[k][0], _found[k][1]) if k in _found else warp(GAZ[k][0], GAZ[k][1]) for k in GAZ}
GAME_ACC = {k: "area" if k in _found else "est" for k in GAZ}


def resolve_area(area):
    """Map free-text areas ('near Little Cuba', 'Vice-Dale (exact spot unconfirmed)') to a gazetteer key."""
    if area in GAME: return area
    s0 = re.sub(r"\(.*?\)", "", area or "").strip()
    s0 = re.sub(r"^(near|north of|south of|east of|west of|outside|off|behind|by|in|around)\s+", "", s0, flags=re.I).strip()
    if s0 in GAME: return s0
    low = s0.lower(); best = None
    for k in GAME:
        if re.search(r"\b" + re.escape(k.lower()) + r"\b", low) and (best is None or len(k) > len(best)): best = k
    if best: return best
    # not in the gazetteer: geocode the name itself against GTABase markers and gtadb landmarks (cached)
    s1 = re.sub(r"\s*[;,].*$", "", s0).strip()
    if len(s1) >= 4 and s1 not in _GEO_MISS:
        g = geocode([s1]).get(s1)
        if g and g[3] in ("exact", "gtadb-area", "gtabase-name"):
            GAME[s1] = (g[0], g[1]); GAME_ACC[s1] = "area"; return s1
        _GEO_MISS.add(s1)
    return None


_GEO_MISS = set()


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:60]


def place(area, uid, xy=None, game=None):
    """-> (frame x, frame y, region, accuracy). game = exact in-game coords when known."""
    if game:
        gx, gy = game; acc = "exact"
    else:
        k = resolve_area(area)
        if k:
            gx, gy = GAME[k]; acc = GAME_ACC[k]
            h = int(hashlib.md5(uid.encode()).hexdigest()[:8], 16)
            a = (h % 360) * math.pi / 180; r = 60 + (h >> 9) % 170          # spread in game units
            gx += math.cos(a) * r; gy += math.sin(a) * r
        elif xy and xy[0] is not None:
            gx, gy = warp(xy[0], xy[1]); acc = "est"
        else:
            return None, None, (xy[2] if xy else ""), "none"
    fx, fy = g2f(gx, gy)
    return fx, fy, region_of(gx, gy), acc


pois, seen, byname = [], set(), {}
ADD_ALIAS = {}   # id an entry would have had -> pin it merged into (keeps saved ticks working when research order changes)
GANGS = ("kingfishers", "kolt & associates", "kolt", "m7", "la polilla negra", "final chapter", "san4san", "ptt youngin$", "guardia brothers")


def norm_name(name):
    n = re.sub(r"\([^)]*\)", "", name.lower()).split(" - ")[0]
    for g in GANGS:
        if n.startswith(g + ":") or n.startswith(g + " -"):
            n = n.split(":", 1)[-1] if ":" in n else n.split(" -", 1)[-1]
    n = re.sub(r"^the\s+", "", n.strip())
    return re.sub(r"[^a-z0-9]+", "", n)


def add(cat, name, area, chapter, loot="", details="", secret=False, spoiler=0, link="", source="", xy=None, game=None, sub=""):
    pid = slug(cat + "-" + name + "-" + area)
    key = cat + ":" + norm_name(name)
    if pid in seen or key in byname:
        cur = byname.get(key)
        if cur is not None and pid != cur["id"]: ADD_ALIAS.setdefault(pid, cur["id"])
        if cur is not None:  # merge richer text into the first entry
            if len(loot or "") > len(cur["loot"] or ""): cur["loot"] = loot
            if len(details or "") > len(cur["details"] or ""): cur["details"] = details
            if game and cur.get("acc") != "exact":          # upgrade to an exact spot
                cur["x"], cur["y"], cur["region"], cur["acc"] = place(area, cur["id"], None, game)
            elif cur["x"] is None:
                x, y, r, acc = place(area, cur["id"], xy, game)
                if x is not None: cur.update(x=x, y=y, region=r, acc=acc, area=area or cur["area"])
            if sub and not cur.get("sub"): cur["sub"] = sub
        return cur
    seen.add(pid)
    x, y, region, acc = place(area, pid, xy, game)
    poi = {"id": pid, "cat": cat, "name": name, "area": area, "region": region, "x": x, "y": y, "acc": acc, **({"sub": sub} if sub else {}),
           "chapter": int(chapter or 0), "spoiler": int(spoiler or 0), "secret": bool(secret),
           "loot": loot, "details": details, **({"link": link} if link else {}), **({"source": source} if source else {})}
    byname[key] = poi
    pois.append(poi)
    return poi


LINKS = {"weapon": "weapons", "secret": "secrets", "vehicle": "vehicles", "robbery": "money", "gang-op": "money", "stash": "money", "activity": "activities", "stranger": "strangers", "collectible": "collectibles"}
research = ROOT / "research"
_MK = {m["id"]: m for m in MARKERS}          # GTABase marker id -> marker (exact positions for researched entries)
_crime = research / "crime_loot.json"
_has_ops = _crime.exists() and json.loads(_crime.read_text()).get("gang_ops")
for row in POIS:
    cat, name, area, ch, loot, details = row[:6]
    if _has_ops and cat == "gang-op":
        continue  # detailed room-by-room research replaces the seed rows
    secret = row[6] if len(row) > 6 else False
    spoiler = row[7] if len(row) > 7 else 0
    add(cat, name, area, ch, loot, details, secret, spoiler, LINKS.get(cat, ""))

# Optional research files (same POI schema; unknown areas are skipped and reported)
research = ROOT / "research"
skipped = []
if research.exists():
    for f in sorted(research.glob("*.json")):
        if f.name in ("gtabase_markers.json", "gtadb_landmarks.json", "map_frame.json", "key_aliases.json", "location_fixes.json", "mysteries_encounters.json") or f.name.startswith(("guide_gapfill", "verify_")): continue
        data = json.loads(f.read_text())
        if not isinstance(data, dict): continue
        buckets = []
        for key, val in data.items():
            if isinstance(val, list) and val and isinstance(val[0], dict) and "cat" in val[0]:
                buckets += val
        for ch in data.get("chapters", []):
            for key in ("loot", "robberies", "explore", "cars"):
                buckets += ch.get(key, [])
        for p in buckets:
            area = p.get("area", "") or ""
            game = None
            if isinstance(p.get("gtabase_xy"), list) and len(p["gtabase_xy"]) == 2: game = tuple(p["gtabase_xy"])
            elif p.get("gtabase_id") and p["gtabase_id"] in _MK: game = (_MK[p["gtabase_id"]]["x"], _MK[p["gtabase_id"]]["y"])
            elif isinstance(p.get("gx"), (int, float)) and isinstance(p.get("gy"), (int, float)): game = (p["gx"], p["gy"])
            xy = (p["x"], p["y"], p.get("region", "")) if isinstance(p.get("x"), (int, float)) and isinstance(p.get("y"), (int, float)) else (None, None, p.get("region", ""))
            if not game and not resolve_area(area) and xy[0] is None: skipped.append(area + " (listed, no pin)")
            extra = []
            for k, label in (("gang", "Gang"), ("security", "Security"), ("take", "Typical take"), ("safe_code", "Safe"), ("fence", "Fence"), ("hours", "Hours")):
                if p.get(k): extra.append(label + ": " + str(p[k]))
            details = p.get("details", "") or ""
            if extra: details = (" · ".join(extra) + (". " + details if details else ""))
            r_ = add(p.get("cat", "landmark"), p.get("name", "?"), area, p.get("chapter", 0), p.get("loot", ""), details,
                     p.get("secret", False), p.get("spoiler", 0), LINKS.get(p.get("cat", ""), ""), p.get("source", "") or " ; ".join(p.get("sources") or []), xy, game, p.get("sub", ""))
            if r_ is not None and p.get("gtabase_id"): r_["_gbid"] = p["gtabase_id"]

# ---------------------------------------------------------------- GTABase map markers (exact in-game positions)
# category -> (our category, label for the sub-type filter)
GB_CATS = {
    "smash-n-grab": ("robbery", "Smash 'n' grab store"), "liquor-store": ("robbery", "Liquor store"), "convenience-store": ("robbery", "Convenience store"),
    "bank": ("robbery", "Bank"), "payday-loan": ("robbery", "Payday loan job"), "towable-atm": ("robbery", "Towable ATM"),
    "gang-operation": ("gang-op", "Illegal operation"), "gang-compound": ("gang-op", "Gang compound"), "kitty-litter-lab": ("gang-op", "Kitty Litter lab"),
    "safe": ("stash", "Safe"), "yellow-loot-box": ("stash", "Yellow loot box"), "scoop-container": ("stash", "SCOOP container"), "hidden-package": ("stash", "Hidden stash"),
    "unique-weapon": ("weapon", "Unique weapon"), "weapon-spawn": ("weapon", "Weapon pickup"),
    "standout-vehicle": ("vehicle", "Standout vehicle"), "vehicle-spawn": ("vehicle", "Vehicle spawn"), "vehicle-request": ("vehicle", "Vehicle request"), "wyman-car": ("vehicle", "Wyman project part"),
    "meteorite": ("collectible", "Meteorite"), "treasure": ("collectible", "Kenton treasure"), "shipwreck": ("collectible", "Shipwreck"), "cocaine-flamingo": ("collectible", "Cocaine flamingo"),
    "magazine": ("collectible", "Magazine"), "style-magazine": ("collectible", "Discovered Style magazine"), "luxury-watch": ("collectible", "Luxury watch"),
    "message-bottle": ("collectible", "Message in a bottle"), "underwater": ("collectible", "Underwater discovery"), "ahol-street-art": ("collectible", "Ahol street art"),
    "mural": ("collectible", "1010 mural"), "comics": ("collectible", "Comic"), "book-swap": ("collectible", "Book swap"), "playlist": ("collectible", "Playlist poster"),
    "clothing-pickups": ("collectible", "Clothing pickup"), "waink-curiosity": ("collectible", "WAiNK: curiosity"), "waink-landmark": ("collectible", "WAiNK: landmark"),
    "waink-sculpture": ("collectible", "WAiNK: sculpture"), "waink-noflusher": ("collectible", "WAiNK: No Flusher"), "waink-peewee": ("collectible", "WAiNK: Peewee"),
    "race": ("activity", "Race"), "race-challenge": ("activity", "Race challenge"), "drone-race": ("activity", "Drone trial"), "knife-flight": ("activity", "Knife flight"),
    "base-jump": ("activity", "Base jump"), "parachuting": ("activity", "Parachuting"), "stunt-jump": ("activity", "Stunt jump"), "under-the-bridge": ("activity", "Under the bridge"),
    "basketball": ("activity", "Basketball hoop"), "fishing": ("activity", "Fishing spot"), "hunting": ("activity", "Hunting"), "golf": ("activity", "Golf"),
    "mini-golf": ("activity", "Mini golf"), "arcade": ("activity", "Arcade"), "pool": ("activity", "Pool"), "meditation": ("activity", "Meditation"), "gym": ("activity", "Gym"),
    "shooting-range": ("activity", "Shooting range"), "car-meet": ("activity", "Car meet"), "nightclub": ("activity", "Nightclub"), "bar": ("activity", "Bar"),
    "easter-egg": ("secret", "Easter egg"), "random-event": ("event", "Random event"),
    "landmark": ("landmark", "Landmark"), "safehouse": ("landmark", "Safehouse"),
    "ammu-nation": ("shop", "Ammu-Nation"), "clothing": ("shop", "Clothing"), "clothing-souvenir": ("shop", "Souvenir clothing"), "clothing-sportswear": ("shop", "Sportswear"),
    "clothing-formal": ("shop", "Formal wear"), "clothing-thrift": ("shop", "Thrift store"), "footwear": ("shop", "Footwear"), "haircut": ("shop", "Hair salon"),
    "tattoo": ("shop", "Tattoo parlour"), "electronics": ("shop", "Electronics"), "phone-store": ("shop", "Phone store"), "vehicle-mod-shop": ("shop", "Mod shop"),
    "pay-n-spray": ("shop", "Pay 'n' Spray"), "car-wash": ("shop", "Car wash"), "vehicle-rental": ("shop", "Vehicle rental"), "garage": ("shop", "Garage"), "fence": ("shop", "Fence"),
    "atm": ("service", "ATM"), "bus-stop": ("service", "Bus stop"), "ev-charger": ("service", "EV charger"), "gas-station": ("service", "Gas station"),
    "street-food": ("service", "Street food"), "cafe-takeout": ("service", "Cafe / takeout"), "food-and-drink": ("service", "Food & drink"), "public-transport": ("service", "Public transport"),
    "ferry": ("service", "Ferry"), "helipad": ("service", "Helipad"), "hospital": ("service", "Hospital"), "police-station": ("service", "Police station"),
    "fire-station": ("service", "Fire station"), "marina": ("service", "Marina"), "airport": ("service", "Airport"),
}
GB_SECRET = {"easter-egg", "treasure", "underwater"}
GB_URL = "https://www.gtabase.com/gta-6/map/"
_BYGB = {p["_gbid"]: p for p in pois if p.get("_gbid")}   # researched entries that name their GTABase marker
gb_new = gb_upgraded = 0
GB_ID2POI = {}
for m in MARKERS:
    cat_sub = GB_CATS.get(m["category"])
    if not cat_sub: continue
    cat, sub = cat_sub
    if cat == "landmark" and m["category"] == "landmark" and m["name"] in GAZ: pass
    desc = re.sub(r"\s+", " ", (m.get("description") or "").replace("; ", ". ")).strip()
    name = m["name"].strip() or sub
    key = cat + ":" + norm_name(name)
    cur = _BYGB.get(m["id"]) or byname.get(key)
    if cur is not None and cur.get("_gb"): cur = None      # never merge two distinct GTABase markers that share a name
    if cur is None and cat == "gang-op":
        cur = next((p for p in pois if p["cat"] == "gang-op" and not p.get("_gb") and norm_name(p["name"]).startswith(norm_name(name)[:10])), None)
    if cur is not None:                       # same place already researched: take GTABase's exact position, keep the research text
        if cur.get("acc") != "exact":
            cur["x"], cur["y"] = g2f(m["x"], m["y"]); cur["region"] = region_of(m["x"], m["y"]); cur["acc"] = "exact"; gb_upgraded += 1
        cur.setdefault("sub", sub)
        if desc and desc.lower()[:40] not in (cur.get("details") or "").lower():
            cur["details"] = (cur.get("details") or "") + (" · " if cur.get("details") else "") + "GTABase: " + desc
        cur.setdefault("srcs", []).append("GTABase map"); GB_ID2POI[m["id"]] = cur["id"]
        continue
    uid = "gb-" + m["id"]
    fx, fy = g2f(m["x"], m["y"])
    poi = {"id": uid, "cat": cat, "sub": sub, "name": name, "area": "", "region": region_of(m["x"], m["y"]), "x": fx, "y": fy, "acc": "exact",
           "chapter": 0, "spoiler": 0, "secret": m["category"] in GB_SECRET, "loot": "", "details": desc,
           "link": LINKS.get(cat, ""), "source": GB_URL, "srcs": ["GTABase map"], "_gb": 1}
    pois.append(poi); byname.setdefault(key, poi); gb_new += 1; GB_ID2POI[m["id"]] = uid

# researched pins known only by area -> snap to the GTABase marker for the same place
# (same category, within ~2.3 km, >= 2 distinctive words shared covering >= 75% of the research name)
_STOP = set("the and with near from into north south east west island key keys lake beach city county store shop safe stash loot house gang operation illegal unique vehicle weapon car mission".split())
def _tok(s): return {w for w in re.split(r"[^a-z0-9']+", re.sub(r"\(.*?\)", " ", s.lower())) if len(w) >= 4 and w not in _STOP}
MERGE_ALIAS = {}   # dropped pin id -> pin that now holds that place (keeps saved "Found" ticks working)
_gbs = [p for p in pois if p.get("_gb")]
_drop = set(); snapped = 0
for r in pois:
    if r.get("_gb") or r.get("acc") == "exact" or r["cat"] == "inspo": continue
    tr = _tok(r["name"])
    if len(tr) < 2: continue
    best = None
    for g in _gbs:
        if g["cat"] != r["cat"] or g["id"] in _drop: continue
        d = 0 if r["x"] is None else math.hypot(g["x"] - r["x"], g["y"] - r["y"])
        if d > 160: continue
        hit = len(tr & _tok(g["name"] + " " + g.get("sub", "")))
        if hit >= 2 and hit / len(tr) >= .75 and (best is None or (hit, -d) > best[0]): best = ((hit, -d), g)
    if best:
        g = best[1]; _drop.add(g["id"]); snapped += 1; MERGE_ALIAS[g["id"]] = r["id"]
        r.update(x=g["x"], y=g["y"], region=g["region"], acc="exact"); r.setdefault("sub", g.get("sub", ""))
        if g["details"] and g["details"].lower()[:40] not in (r["details"] or "").lower():
            r["details"] = (r["details"] or "") + (" · " if r["details"] else "") + "GTABase: " + g["details"]
        r.setdefault("srcs", []).append("GTABase map")
pois[:] = [p for p in pois if p["id"] not in _drop]
print(f"snapped {snapped} researched pins onto exact GTABase spots")

# exact spots confirmed by the location research pass
_pin_fix = _LF.get("pins") or {}
fixed_n = 0
for p in pois:
    v = _pin_fix.get(p["id"])
    if v and isinstance(v.get("x"), (int, float)) and isinstance(v.get("y"), (int, float)) and v.get("confidence") in ("high", "medium"):
        p["x"], p["y"] = g2f(v["x"], v["y"]); p["region"] = region_of(v["x"], v["y"]); p["acc"] = "exact" if v["confidence"] == "high" else "area"
        p.setdefault("srcs", []).append("Location check: " + str(v.get("matched", ""))[:60]); fixed_n += 1
if _pin_fix: print(f"location fixes applied to {fixed_n} pins")

# ---------------------------------------------------------------- "where" labels from the nearest gtadb landmark (in-game address)
# Exact-spot pins with no area, or whose area came from a location fix, get the neighbourhood of the nearest
# gtadb landmark within 700 m, so the label comes from in-game addresses rather than guesswork.
from scipy.spatial import cKDTree as _KD  # noqa: E402
_lm_xy = [(l["x"], l["y"]) for l in LM]
_lm_where = []
for l in LM:
    parts = [p_.strip() for p_ in l["addr"].split(",")[1:] if p_.strip()]
    _lm_where.append(", ".join(parts[:2]))
_kd = _KD(_lm_xy)
_NEIGH = {l["parts"][1] for l in LM if len(l["parts"]) > 2}
_f = FRAME
def _f2g(fx, fy): return _f["X0"] + fx / _f["W"] * (_f["X1"] - _f["X0"]), _f["Y1"] - fy / _f["H"] * (_f["Y1"] - _f["Y0"])
relabelled = 0
_fixed_ids = set((_LF.get("pins") or {}).keys())
for p in pois:
    if p["cat"] == "inspo" or p.get("x") is None or p.get("acc") != "exact": continue
    gx, gy = _f2g(p["x"], p["y"])
    if p.get("area") and p["id"] not in _fixed_ids:
        k_ = resolve_area(p["area"])
        if not k_: continue
        d_, i_ = _kd.query((gx, gy))
        here = LM[i_]["parts"][1] if len(LM[i_]["parts"]) > 1 else ""
        kn = re.sub(r"\s+(vice city|vice beach)$", "", k_.lower())
        clash = kn in _NEIGH and d_ <= 400 and here and here != kn      # address at the spot names another neighbourhood
        if not clash and math.hypot(GAME[k_][0] - gx, GAME[k_][1] - gy) <= 1500: continue   # stated area agrees with the spot
    d, i = _kd.query((gx, gy))
    if d <= 700 and _lm_where[i]:
        p["area"] = _lm_where[i]; relabelled += 1
print(f"labelled {relabelled} exact pins from the nearest in-game address")
# take values: guide research vs GTABase's map card. If they differ, say so instead of silently listing both.
_take_conf = 0
for p in pois:
    d = p.get("details") or ""
    a_ = re.search(r"Typical take: ([^·.]*\$[\d,]+[^·.]*)", d); b_ = re.search(r"Take value: (\$[\d,]+\s*-\s*\$[\d,]+)", d)
    if a_ and b_:
        na_ = re.findall(r"\$([\d,]+)", a_.group(1)); nb_ = re.findall(r"\$([\d,]+)", b_.group(1))
        if na_[:2] != nb_[:2]:
            p["details"] = "Sources disagree on the take: guide research says %s; GTABase's map card says %s. " % (a_.group(1).strip(), b_.group(1)) + d
            _take_conf += 1
print(f"flagged {_take_conf} take-value conflicts")
# an exact spot makes "position unconfirmed" caveats stale
_STALE = re.compile(r"\s*(?:\(|\b)(?:exact\s+)?(?:area|spot|position|town|location)\s+(?:is\s+)?unconfirmed\)?\.?|\s*Location not yet documented by GTABase \(unconfirmed\)\.?", re.I)
for p in pois:
    if p.get("acc") == "exact":
        for k in ("details", "area"):
            if p.get(k): p[k] = _STALE.sub("", p[k]).strip(" ;·")

# ---------------------------------------------------------------- correct place names that don't exist in the game
# (verified in research/location_fixes.json against GTABase markers and gtadb landmarks)
AREA_RENAME = {
    "North Port Gellhorn": "Port Gellhorn", "Tanglewood Lane": "Tanglewood Ln, Port Gellhorn",
    "Lummox Ruins": "Lawton Co. Paper Mill ruins", "Mount Kalaga Summit": "Mount Kalaga summit",
    "Lummox Hunting Grounds": "Moreau Hunting Spot", "North Ravine": "Ravine north of the Saint Attaway Islands",
    "Flamingo Pinkway": "Flamingo Parkway", "San4San Studio": "Sound4Sound Studio", "Crimsonpalms Condominiums": "Crimson Palms",
    "Bobcat Blight": "Bobcat Bight", "Tallaloko Resort": "Tallaloko Lakeside Resort", "All Grade Scrapyard": "Peyton's Scrapyard, Hamlet",
    "VCIA South-East": "Salton", "Keys Beach": "Key Lento", "Leonard Farmland": "Leonard County farmland",
}
TEXT_FIX = [(re.compile(r"\bSan4San Studio\b"), "Sound4Sound Studio"), (re.compile(r"\bBobcat Blight\b"), "Bobcat Bight"),
            (re.compile(r"\bCrimsonpalms Condominiums\b"), "Crimson Palms"), (re.compile(r"\bFlamingo Pinkway\b"), "Flamingo Parkway"),
            (re.compile(r"\bTallaloko Resort\b"), "Tallaloko Lakeside Resort")]
renamed = 0
for p in pois:
    if p.get("area") in AREA_RENAME: p["area"] = AREA_RENAME[p["area"]]; renamed += 1
    for k in ("name", "loot", "details", "area"):
        if p.get(k):
            for rx_, to_ in TEXT_FIX: p[k] = rx_.sub(to_, p[k])
print(f"renamed {renamed} pin areas to their in-game names")

# ---------------------------------------------------------------- gtadb.org landmarks: real-world inspirations (CC BY 4.0)
lm_n = 0
for l in LM:
    name = l["addr"].split(",")[0].strip()
    if not name: continue
    fx, fy = g2f(l["x"], l["y"])
    if not (0 <= fx <= FRAME["W"] and 0 <= fy <= FRAME["H"]): continue
    where = ", ".join(p.strip() for p in l["addr"].split(",")[1:])
    poi = {"id": "lm-" + l["id"].lower(), "cat": "inspo", "sub": (l["types"][0].replace("-", " ").title() if l["types"] else "Building"),
           "name": name, "area": where, "region": region_of(l["x"], l["y"]), "x": fx, "y": fy, "acc": "exact",
           "chapter": 0, "spoiler": 0, "secret": False, "loot": ("Real life: " + l["rl"]) if l["rl"] else "", "details": "In-game address: " + l["addr"] + ".",
           "source": "https://map.gtadb.org", "srcs": ["gtadb.org landmarks"]}
    pois.append(poi); lm_n += 1

# provenance: every pin lists its sources; two or more independent sources = cross-checked
for p in pois:
    s = list(p.get("srcs", []))
    for u in re.findall(r"https?://(?:www\.)?([^/\s;]+)", p.get("source", "") or ""):
        d = {"gtabase.com": "GTABase", "powerpyx.com": "PowerPyx", "game8.co": "Game8", "ign.com": "IGN", "gta.fandom.com": "GTA Wiki",
             "gamerant.com": "Game Rant", "thegamer.com": "TheGamer", "dexerto.com": "Dexerto", "beebom.com": "Beebom", "map.gtadb.org": "gtadb.org landmarks"}.get(u, u)
        if d == "GTABase" and "GTABase map" in s: continue
        s.append(d)
    if not s: s = ["Guide research"]
    p["srcs"] = list(dict.fromkeys(s))
    p.pop("_gb", None); p.pop("_gbid", None)
print(f"GTABase: {gb_new} new pins, {gb_upgraded} researched pins moved to exact spots · gtadb landmarks: {lm_n}")

# regions and labels from the real positions
REGIONS = []
for rid, label in REGION_LABEL.items():
    xs = sorted(p["x"] for p in pois if p["region"] == rid and p["x"] is not None and p["cat"] != "inspo")
    ys = sorted(p["y"] for p in pois if p["region"] == rid and p["y"] is not None and p["cat"] != "inspo")
    if not xs: continue
    q = lambda a, f: a[min(len(a) - 1, max(0, int(len(a) * f)))]
    REGIONS.append({"id": rid, "name": label, "x1": q(xs, .02), "y1": q(ys, .02), "x2": q(xs, .98), "y2": q(ys, .98),
                    "lx": q(xs, .5), "ly": q(ys, .5)})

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


def mkeys(name):
    """Match keys for a mission name: the whole name, the name without brackets, and each multi-word '/' alternative.
    Bracketed text is never a key on its own: it is often just the character's name, shared by many missions."""
    n = name.lower().replace("’", "'").replace("…", "...")
    bare = re.sub(r"\s*\(.*?\)\s*", " ", n).strip()
    parts = [n, bare] + [q for q in re.split(r"\s+/\s+|\s+aka\s+", bare) if len(q.split()) > 1]
    if ": " in bare and len(bare.split(": ", 1)[1].split()) > 1: parts.append(bare.split(": ", 1)[1])
    return [k for k in dict.fromkeys(re.sub(r"[^a-z0-9]+", "", p) for p in parts) if len(k) > 3]


missions = {}
for n, rows in base.items():
    missions[n] = {"summary": "", "missions": [{"name": r["name"], "type": "main", "character": r["character"], "steps": [], "tips": [r["note"]] if r["note"].strip() else []} for r in rows]}
if research.exists():
    for f in sorted(research.glob("missions_*.json")):
        for ch in json.loads(f.read_text()).get("chapters", []):
            n = str(ch["chapter"]); cur = missions.setdefault(n, {"summary": "", "missions": []})
            if ch.get("summary"): cur["summary"] = ch["summary"]
            idx = {}
            for old in cur["missions"]:
                for k in mkeys(old["name"]): idx.setdefault(k, old)
            for m in ch.get("missions", []):
                hit = next((idx[k] for k in mkeys(m["name"]) if k in idx), None)
                if hit is not None:
                    old_tips = hit.get("tips", [])
                    if m["name"] != hit["name"]: hit.setdefault("aka", m["name"])
                    for kk, vv in m.items():
                        if not vv or kk in ("tips", "name"): continue
                        if kk == "steps" and len(hit.get("steps") or []) > len(vv): continue  # keep the more detailed walkthrough
                        hit[kk] = vv
                    hit["tips"] = list(dict.fromkeys((m.get("tips") or []) + old_tips))
                else:
                    cur["missions"].append(m)
                    for k in mkeys(m["name"]): idx.setdefault(k, m)

# ---------------------------------------------------------------- merge duplicates at the same spot
# Two exact pins of the same category within ~60 m whose names match (one contains the other, or most words
# overlap) are one place: keep the more detailed entry and fold in the other's text, type and sources.
def _ntoks(s): return {w for w in re.split(r"[^a-z0-9]+", re.sub(r"\(.*?\)", " ", s.lower())) if len(w) >= 3}
_bycat = {}
for p in pois:
    if p["cat"] != "inspo" and p.get("acc") == "exact" and p.get("x") is not None: _bycat.setdefault(p["cat"], []).append(p)
_gone = set(); merged_n = 0
for cat_, L_ in _bycat.items():
    L_.sort(key=lambda p: p["x"])
    for i, a in enumerate(L_):
        if a["id"] in _gone: continue
        na, ta = norm_name(a["name"]), _ntoks(a["name"])
        for b in L_[i + 1:]:
            if b["x"] - a["x"] > 4.5: break                       # ~65 m in frame units
            if b["id"] in _gone or abs(b["y"] - a["y"]) > 4.5: continue
            if (a.get("srcs") or []) == ["GTABase map"] and (b.get("srcs") or []) == ["GTABase map"]: continue   # distinct markers
            if re.findall(r"#\s*\d+", a["name"]) != re.findall(r"#\s*\d+", b["name"]): continue
            nb, tb = norm_name(b["name"]), _ntoks(b["name"])
            same = (na and nb and (na in nb or nb in na)) or (ta and tb and len(ta & tb) / min(len(ta), len(tb)) >= .67)
            if not same: continue
            keep, drop = (a, b) if len(a.get("details") or "") + len(a.get("loot") or "") >= len(b.get("details") or "") + len(b.get("loot") or "") else (b, a)
            if drop.get("details") and drop["details"][:40].lower() not in (keep.get("details") or "").lower():
                keep["details"] = (keep.get("details") or "") + (" · " if keep.get("details") else "") + drop["details"]
            if drop.get("loot") and not keep.get("loot"): keep["loot"] = drop["loot"]
            if drop.get("sub") and not keep.get("sub"): keep["sub"] = drop["sub"]
            keep["srcs"] = list(dict.fromkeys((keep.get("srcs") or []) + (drop.get("srcs") or [])))
            keep["chapter"] = max(keep.get("chapter") or 0, drop.get("chapter") or 0)
            keep["spoiler"] = max(keep.get("spoiler") or 0, drop.get("spoiler") or 0)
            keep["secret"] = bool(keep.get("secret") or drop.get("secret"))
            _gone.add(drop["id"]); merged_n += 1; MERGE_ALIAS[drop["id"]] = keep["id"]
            if drop is a: break
pois[:] = [p for p in pois if p["id"] not in _gone]
print(f"merged {merged_n} same-spot duplicates")

# ---------------------------------------------------------------- spoiler gating from text
# A pin whose text names a story mission (or says "Chapter N") is gated to that chapter, so imported
# descriptions can't leak later story content. Only distinctive mission names (>= 2 words, >= 9 letters) count.
_MISSION_CH = {}
for n_, c_ in missions.items():
    for m_ in c_["missions"]:
        for nm in [m_["name"]] + ([m_["aka"]] if m_.get("aka") else []):
            base_ = re.sub(r"\s*\(.*?\)\s*", " ", nm).strip()
            if len(base_.split()) >= 2 and len(re.sub(r"[^a-z]", "", base_.lower())) >= 9:
                _MISSION_CH.setdefault(base_.lower(), int(n_))
_places = {k.lower() for k in GAME} | {p_.strip().lower() for l_ in LM for p_ in l_["addr"].split(",")[1:]} | {m_["name"].lower() for m_ in MARKERS if m_["category"] in ("city-town", "landmark")}
for k in list(_MISSION_CH):
    if k in _places: del _MISSION_CH[k]          # mission titles that are also place names ("Ocean Beach") would gate everything nearby
_mrx = re.compile(r"\b(" + "|".join(re.escape(k) for k in sorted(_MISSION_CH, key=len, reverse=True)) + r")\b") if _MISSION_CH else None
gated_n = 0
for p in pois:
    if p["cat"] == "inspo": continue
    txt = (p["name"] + " " + (p.get("loot") or "") + " " + (p.get("details") or "")).lower()
    ch_need = 0
    for mm in re.finditer(r"\bchapter\s+([2-5])\b|\bch\.?\s?([2-5])\b", txt): ch_need = max(ch_need, int(mm.group(1) or mm.group(2)))
    if _mrx:
        for mm in _mrx.finditer(txt): ch_need = max(ch_need, _MISSION_CH[mm.group(1)])
    if ch_need > max(p.get("chapter") or 0, p.get("spoiler") or 0) and ch_need > 1:
        p["spoiler"] = ch_need; gated_n += 1
print(f"spoiler-gated {gated_n} pins from mission / chapter mentions")

labels = [{"t": r["name"], "x": r["lx"], "y": r["ly"], "k": "region"} for r in REGIONS]
labels += [{"t": n, "x": g2f(*GAME[n])[0], "y": g2f(*GAME[n])[1], "k": v[3]} for n, v in GAZ.items() if v[3] in ("town", "poi") and GAME_ACC[n] != "est"]
def _compact(p):
    """Drop empty/default fields and repeated source URLs (the popup shows srcs)."""
    q = {k: v for k, v in p.items() if v not in ("", None, False, 0, []) or k in ("x", "y")}
    q.pop("source", None)
    if q.get("cat") == "inspo": q.pop("details", None)
    return q


pois_out = [_compact(p) for p in pois]
world = {"frameH": FRAME_H, "regions": REGIONS, "labels": labels, "pois": pois_out, "missions": missions}
out = ROOT / "src" / "data" / "50-world.js"
out.write_text("/* Generated by tools/build_world.py, do not edit by hand. */\nwindow.GUIDE.world = " + json.dumps(world, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(f"{len(pois)} pins, {sum(len(m['missions']) for m in missions.values())} companion missions", "| skipped areas:", sorted(set(skipped))[:20])


# ---------------------------------------------------------------- Catalog sections (51-catalog.js)
# Non-location research (full weapon list, store tiers, clothing, rules) becomes extra chapter sections.
import html as _html


def E(s): return _html.escape(str(s or ""), quote=True)


def gated(ch, inner, is_secret=False, block=False):
    ch = int(ch or 0)
    if is_secret: return ('<div class="spoil spoil-block" data-kind="secret">' if block else '<span class="spoil" data-kind="secret">') + inner + ("</div>" if block else "</span>")
    if ch > 1: return ('<div class="spoil spoil-block" data-ch="%d">' if block else '<span class="spoil" data-ch="%d">') % ch + inner + ("</div>" if block else "</span>")
    return inner


def pin_btn(cat, name):
    p = byname.get(cat + ":" + norm_name(name))
    return ' <button type="button" class="pinchip" data-gopin="%s">Map</button>' % p["id"] if p and p["x"] is not None else ""


def tbl(head, rows, cls="cat-tbl"):
    return ('<div class="tbl-wrap"><table class="%s"><thead><tr>' % cls + "".join("<th>%s</th>" % h for h in head) + "</tr></thead><tbody>"
            + "".join("<tr>" + "".join("<td>%s</td>" % c for c in r) + "</tr>" for r in rows) + "</tbody></table></div>")


def fold(title, n, inner):
    return '<details class="cat-fold"><summary><b>%s</b> <span class="cat-count">%d</span></summary>%s</details>' % (E(title), n, inner)


REGION_NAME = {r["id"]: r["name"] for r in REGIONS}
extra_sections = {}  # chapter id -> [sections]
new_chapters = []

wf = research / "weapons.json"
if wf.exists():
    W_ = json.loads(wf.read_text()); secs = []
    if W_.get("notes"):
        secs.append({"id": "how-weapons-work", "title": "How weapons work: ownership, lockers, carry limits", "body": "<ul>" + "".join("<li>%s</li>" % E(n) for n in W_["notes"]) + "</ul>"})
    groups = {}
    for w in W_.get("weapons", []): groups.setdefault(w.get("class", "other"), []).append(w)
    order = ["pistol", "revolver", "smg", "shotgun", "assault rifle", "tactical rifle", "lmg", "sniper", "launcher", "throwable", "melee", "equipment"]
    body = '<p class="lede-sm">Every standard weapon with base stats, price and where to buy it. %d weapons in %d classes. Unique variants are listed separately below and pinned on the map.</p>' % (len(W_.get("weapons", [])), len(groups))
    for cls in sorted(groups, key=lambda c: order.index(c) if c in order else 99):
        rows = [["<b>%s</b>%s" % (E(w["name"]), ('<small class="cat-note">%s</small>' % E(w["notes"])) if w.get("notes") else ""),
                 E(w.get("base", "")), E(w.get("price", "")) or "n/a", gated(w.get("chapter"), E(w.get("where", "")))] for w in groups[cls]]
        body += fold(cls.title().replace("Smg", "SMG").replace("Lmg", "LMG"), len(rows), tbl(["Weapon", "Base stats", "Price", "Where to get it"], rows))
    secs.append({"id": "arsenal", "title": "Full arsenal: every weapon, stats and price", "body": body})
    if W_.get("stores"):
        rows = [["<b>%s</b>" % E(s["name"]) + pin_btn(s.get("cat", "shop"), s["name"]), E(s.get("area", "")), E(s.get("tier", "")), E(s.get("loot", ""))] for s in W_["stores"]]
        secs.append({"id": "ammu-nation", "title": "Ammu-Nation stores and their stock tiers", "body": '<p class="lede-sm">Only <b>Expanded</b> stores sell LMGs, snipers and launchers. Some stores carry exclusive unique weapons.</p>' + tbl(["Store", "Area", "Tier", "Exclusives / notes"], rows)})
    uq = W_.get("unique", [])
    if uq:
        byreg = {}
        for u in uq: byreg.setdefault(u.get("region", ""), []).append(u)
        body = '<p class="lede-sm">All %d named unique variants. They can\'t be modded, unlock for both characters and stay in your weapon locker for good. Secret ones are masked: click to reveal. Locations past your story chapter stay hidden.</p>' % len(uq)
        for reg in [r["id"] for r in REGIONS] + [k for k in byreg if k not in REGION_NAME]:
            if reg not in byreg: continue
            rows = [["<b>%s</b>" % E(u["name"]) + pin_btn(u.get("cat", "weapon"), u["name"]),
                     gated(u.get("chapter"), E(u.get("area", "")) + (" · " + E(u["details"]) if u.get("details") else ""), u.get("secret")),
                     E(u.get("method", "")) or ("Fixed world pickup" if u.get("fixed_spot") else "")] for u in byreg[reg]]
            body += fold(REGION_NAME.get(reg, reg or "Other"), len(rows), tbl(["Weapon", "Where", "How"], rows))
        secs.append({"id": "unique-all", "title": "Every unique weapon, by region", "body": body})
    extra_sections["weapons"] = secs

cf = research / "clothing.json"
if cf.exists():
    C_ = json.loads(cf.read_text()); secs = []
    if C_.get("notes"):
        secs.append({"id": "style-basics", "title": "How clothing works", "body": "<ul>" + "".join("<li>%s</li>" % E(n) for n in C_["notes"]) + "</ul>"})
    for key, title, lede in (("stores", "Clothing stores", "Where to shop, what each store sells and its price range."),
                             ("unique", "Unique outfits and how to unlock them", "Outfits you can't buy: mission rewards, challenges and hidden pickups."),
                             ("watches", "Watches and accessories", "Luxury pieces, where to buy or find them.")):
        items = C_.get(key) or []
        if not items: continue
        rows = [["<b>%s</b>" % E(i.get("name", "")) + pin_btn(i.get("cat", "shop"), i.get("name", "")),
                 gated(i.get("chapter"), E(i.get("area", "")), i.get("secret")),
                 gated(i.get("chapter"), E(i.get("loot", "")) + (" · " + E(i["details"]) if i.get("details") else ""), i.get("secret"))] for i in items]
        secs.append({"id": "style-" + key, "title": title, "body": '<p class="lede-sm">%s</p>' % lede + tbl(["Item", "Where", "Details"], rows)})
    if secs:
        new_chapters.append({"id": "style", "num": 20, "title": "Clothing & Style", "short": "Style",
                             "kicker": "Stores, unique outfits, watches and how to look the part",
                             "intro": "Everything wearable in Leonida: where to shop, what's unique, and which outfits are locked behind missions or secrets. Every location is also pinned on the map.",
                             "sections": secs})

vf = research / "vehicles.json"
if vf.exists():
    V_ = json.loads(vf.read_text()); secs = []
    if V_.get("notes"):
        secs.append({"id": "garage-rules", "title": "Garages, ownership and modding", "body": "<ul>" + "".join("<li>%s</li>" % E(n) for n in V_["notes"]) + "</ul>"})
    for L_ in V_.get("lists", []):
        cars = L_.get("cars") or []
        rows = [["<b>%s</b>" % E(c.get("name", "")) + pin_btn("vehicle", c.get("name", "")), gated(L_.get("chapter"), E(c.get("area", "")) or "n/a"), gated(L_.get("chapter"), E(c.get("notes", "")))] for c in cars]
        head = '<p class="lede-sm"><b>From:</b> %s%s%s</p>' % (E(L_.get("giver", "")), (" · <b>Unlock:</b> " + E(L_["unlock"])) if L_.get("unlock") else "", (" · <b>Reward:</b> " + E(L_["reward"])) if L_.get("reward") else "")
        if L_.get("notes"): head += '<p class="note note-conflict"><b>Sources disagree</b> %s</p>' % E(L_["notes"])
        secs.append({"id": "list-" + slug(L_.get("name", "list"))[:40], "title": L_.get("name", "List") if re.search(r"\(\d+\)", L_.get("name", "")) else "%s (%d)" % (L_.get("name", "List"), len(cars)),
                     "body": gated(L_.get("chapter"), head + tbl(["Vehicle", "Where", "Notes"], rows), block=True)})
    allv = V_.get("vehicles") or []
    if allv:
        groups = {}
        for c in allv: groups.setdefault((c.get("class") or "Other").strip().title(), []).append(c)
        body = '<p class="lede-sm">%d vehicles with stats and where they spawn. %d have a pin on the map. Rows past your story chapter stay hidden.</p>' % (len(allv), sum(1 for c in allv if c.get("x") is not None))
        for g in sorted(groups):
            rows = [["<b>%s</b>" % E(c["name"]) + pin_btn("vehicle", c["name"]) + (('<small class="cat-note">%s</small>' % E(c["set"])) if c.get("set") else ""),
                     E(c.get("loot", "")), gated(c.get("chapter"), E(c.get("area", "")) + (" · " + E(c["details"]) if c.get("details") else "") + ((" · " + E(c["how"])) if c.get("how") else ""), c.get("secret"))] for c in sorted(groups[g], key=lambda c: c["name"])]
            body += fold(g, len(rows), tbl(["Vehicle", "Stats", "Where / how"], rows))
        secs.append({"id": "car-catalog", "title": "Every vehicle, by class", "body": body})
    if secs: extra_sections["vehicles"] = secs

# ---------------------------------------------------------------- researched chapter rewrites (guide_gapfill_*.json)
BTN_RE = re.compile(r"(?<![\w/])(L1|R1|L2|R2|L3|R3|Options|Touchpad|✕|○|□|△)(?![\w])")
FACE_RE = re.compile(r"\b(press|hold|tap|mash|release|then|or|and|with|\()\s*(Cross|Circle|Square|Triangle)\b")
FACE = {"Cross": "✕", "Circle": "○", "Square": "□", "Triangle": "△"}


def rich(t):
    """Escape research text, then turn PS5 button names into console-aware keycaps."""
    h = E(t)
    h = FACE_RE.sub(lambda m: m.group(1) + " " + FACE[m.group(2)], h)
    h = BTN_RE.sub(lambda m: '<kbd class="ps">' + m.group(1) + "</kbd>", h)
    return h


def note(t):
    if re.match(r"(?i)sources? disagree", t): return '<p class="note note-conflict"><b>Sources disagree</b> ' + rich(re.sub(r"(?i)^sources? disagree[:,.]?\s*", "", t)) + "</p>"
    if re.match(r"(?i)not yet documented", t): return '<p class="note note-warn"><b>Not yet documented</b> ' + rich(re.sub(r"(?i)^not yet documented[:,.]?\s*", "", t)) + "</p>"
    return None


def render_sec(s):
    body = ""
    if s.get("intro"): body += "<p>" + rich(s["intro"]) + "</p>"
    if s.get("bullets"):
        items, extra = [], ""
        for b in s["bullets"]:
            n = note(b)
            if n: extra += n
            else: items.append("<li>" + rich(b) + "</li>")
        if items: body += "<ul>" + "".join(items) + "</ul>"
        body += extra
    t = s.get("table")
    if t and t.get("rows"):
        body += tbl([rich(h) for h in t.get("head", [])], [[rich(c) for c in r] for r in t["rows"]])
    for tp in s.get("tips") or []:
        body += note(tp) or '<p class="note note-tip"><b>Tip</b> ' + rich(tp) + "</p>"
    ch = int(s.get("chapter") or 0)
    if ch > 1: body = gated(ch, body, block=True)
    return {"id": "r-" + s["id"], "title": s["title"], "body": body}


replace_sections = {}   # chapter id -> (old section ids to keep, new sections)
for gf in sorted(research.glob("guide_gapfill_*.json")):
    G_ = json.loads(gf.read_text())
    for cid, secs in (G_.get("chapters") or {}).items():
        keep = {"collectibles": ["checklist"]}.get(cid, [])
        new = [render_sec(s) for s in secs if not (cid == "trophies" and s["id"] in ("trophies-story", "trophies-strangers", "trophies-activities", "trophies-crime", "trophies-hidden-misc"))]
        if cid == "trophies" and G_.get("trophy_list"):
            # one checklist from the verified 55-trophy list, grouped like the research tables
            group_of = {}
            for s in secs:
                if s["id"].startswith("trophies-") and s.get("table"):
                    for r in s["table"]["rows"]: group_of.setdefault(r[0], s["title"])
            groups = {}
            for t in G_["trophy_list"]: groups.setdefault(group_of.get(t["name"], "Platinum" if t["grade"] == "Platinum" else "Other trophies"), []).append(t)
            body = '<p class="lede-sm">All %d trophies (%s). Tick them off as you go; progress saves to your account. Story trophies past your Spoiler Shield stay masked, and hidden trophy descriptions are click-to-reveal.</p>' % (
                len(G_["trophy_list"]), ", ".join("%d %s" % (sum(1 for t in G_["trophy_list"] if t["grade"] == g), g) for g in ("Platinum", "Gold", "Silver", "Bronze")))
            for gname in sorted(groups, key=lambda g: (g != "Platinum", g)):
                rows = []
                for t in groups[gname]:
                    sl = re.sub(r"[^a-z0-9]+", "-", t["name"].lower()).strip("-")
                    chk = '<label class="tick"><input type="checkbox" class="track" data-key="trophy:%s"><span class="tick-box" aria-hidden="true"></span><span class="sr">%s</span></label>' % (sl, E(t["name"]))
                    name, desc = "<b>%s</b>" % E(t["name"]), rich(t["description"]) + ('<span class="t-tip">%s</span>' % rich(t["how"]) if t.get("how") else "")
                    if (t.get("missable") or "No") != "No": desc += '<span class="t-tip"><b>Missable:</b> %s</span>' % rich(t["missable"])
                    ch = int(t.get("chapter") or 0)
                    if ch > 1: name, desc = gated(ch, name), gated(ch, desc)
                    elif t.get("secret"): desc = '<span class="spoil" data-kind="secret">' + desc + "</span>"
                    gs = ("%dG" % t["xbox_gs"]) if t.get("xbox_gs") else "n/a"
                    rows.append([chk, name, '<span class="grade g-%s">%s</span><small class="cat-note">%s</small>' % (t["grade"].lower(), t["grade"], gs), desc])
                body += fold(gname, len(rows), '<div class="tbl-wrap"><table class="trophies"><thead><tr><th></th><th>Trophy</th><th>Grade</th><th>How to unlock</th></tr></thead><tbody>' +
                             "".join("<tr>" + "".join("<td>%s</td>" % c for c in r) + "</tr>" for r in rows) + "</tbody></table></div>")
            new.insert(2, {"id": "r-trophy-checklist", "title": "Every trophy: the checklist", "body": body})
        if cid == "strangers" and G_.get("strangers_list"):
            body = '<p class="lede-sm">Every Strangers &amp; Freaks chain and side character, part by part. Chains past your Spoiler Shield stay masked.</p>'
            for st in sorted(G_["strangers_list"], key=lambda x: (int(x.get("chapter") or 0), x["name"])):
                pid = GB_ID2POI.get(st.get("gtabase") or "")
                head = '<p class="mc-meta"><b>Giver:</b> %s · <b>Where:</b> %s%s · <b>Play as:</b> %s · <b>Counts for the trophy:</b> %s</p>' % (
                    rich(st.get("giver", "")), rich(st.get("area", "") or "n/a"),
                    (' <button type="button" class="pinchip" data-gopin="%s">Map</button>' % pid) if pid else "",
                    rich(st.get("character", "") or "Either"), {True: "Yes", False: "No"}.get(st.get("counts"), "Sources disagree"))
                parts = "".join("<h4>%s</h4>%s%s" % (rich(p.get("name", "")), ("<ol>" + "".join("<li>%s</li>" % rich(x) for x in p.get("steps") or []) + "</ol>") if p.get("steps") else "",
                                                       ('<p class="pop-loot"><b>Reward</b> %s</p>' % rich(p["reward"])) if p.get("reward") else "") for p in st.get("parts") or [])
                tail = "".join(note(x) or '<p class="note note-tip"><b>Tip</b> %s</p>' % rich(x) for x in (st.get("tips") or []))
                if st.get("choices"): tail += "<p><b>Choices:</b> " + rich("; ".join(st["choices"]) if isinstance(st["choices"], list) else st["choices"]) + "</p>"
                if st.get("missable"): tail += '<p class="note note-warn"><b>Missable</b> %s</p>' % rich(st["missable"])
                if st.get("rewards"): tail += '<p class="pop-loot"><b>Chain rewards</b> %s</p>' % rich(st["rewards"])
                inner = gated(int(st.get("chapter") or 0), head + parts + tail, block=True)
                ch_ = int(st.get("chapter") or 0)
                title_ = ("Ch %d · " % ch_ if ch_ else "") + gated(ch_, E(st["name"]))
                body += '<details class="cat-fold"><summary><b>%s</b> <span class="cat-count">%d</span></summary>%s</details>' % (title_, len(st.get("parts") or []), inner)
            new.insert(1, {"id": "r-every-chain", "title": "Every chain, step by step", "body": body})
        replace_sections[cid] = (keep, new)
print("chapter rewrites:", {k: len(v[1]) for k, v in replace_sections.items()})

TROPHY_TOTAL = max([len(json.loads(f.read_text()).get("trophy_list") or []) for f in research.glob("guide_gapfill_*.json")] + [54])

# ---------------------------------------------------------------- Sources chapter: method, coverage, verification log, every source
_core = [p for p in pois if p["cat"] != "inspo"]
_acc = {k: sum(1 for p in _core if p.get("acc") == k) for k in ("exact", "area", "est", "none")}
_xc = sum(1 for p in _core if len(p.get("srcs") or []) >= 2)
_ms = [m for c in missions.values() for m in c["missions"]]
_ms_ok = sum(1 for m in _ms if len(m.get("steps") or []) >= 3)
_vlogs = [json.loads(f.read_text()) for f in sorted(research.glob("verify_*.json"))]
secs = []
body = ("<p>Every fact in this guide comes from a research pass with its sources saved alongside it. Facts are cross-checked "
        "against at least two independent sources, in this order of authority: Rockstar Games and the platform stores; the comprehensive "
        "guide sites (GTABase, PowerPyx, Game8, IGN, the GTA wikis, PSNProfiles); established outlets (Eurogamer, Polygon, GameSpot, Kotaku, "
        "PC Gamer, Digital Foundry and others); and community finds, used only as a second source or clearly labelled.</p>"
        "<ul><li><b>Sources disagree</b> notes show both versions when reputable sources conflict, rather than picking one.</li>"
        "<li><b>Not yet documented</b> marks anything nobody has published yet. Nothing is filled in by guesswork.</li>"
        "<li>Every map pin shows where it comes from and how exact it is.</li></ul>")
body += tbl(["Coverage", "Count"], [
    ["Map pins (gameplay layers)", "{:,}".format(len(_core))],
    ['Pins at an <span class="acc acc-exact">exact spot</span>', "{:,}".format(_acc["exact"])],
    ['Pins known by <span class="acc acc-area">area only</span>', "{:,}".format(_acc["area"])],
    ['<span class="acc acc-est">Approximate</span> or unplaced', "{:,}".format(_acc["est"] + _acc["none"])],
    ['Pins <span class="acc acc-x">cross-checked</span> by two or more sources', "{:,}".format(_xc)],
    ["Real-world inspiration landmarks (gtadb.org)", "{:,}".format(sum(1 for p in pois if p["cat"] == "inspo"))],
    ["Story missions with a full walkthrough", "%d of %d" % (_ms_ok, len(_ms))],
])
secs.append({"id": "method", "title": "How this guide is researched and checked", "body": body})
if _vlogs:
    vb, tot = "", {}
    for v in _vlogs:
        for e in v.get("entries", []): tot[e.get("verdict", "?")] = tot.get(e.get("verdict", "?"), 0) + 1
    vb += "<p>Claim-by-claim checks of the hand-written chapters: " + ", ".join("%d %s" % (n, k) for k, n in sorted(tot.items(), key=lambda kv: -kv[1])) + ".</p>"
    for v in _vlogs:
        es = v.get("entries", [])
        rows = [[E(e.get("section", "")), E(e.get("claim", "")), '<span class="verdict v-%s">%s</span>' % (E(e.get("verdict", "")), E(e.get("verdict", ""))),
                 " ".join('<a href="%s" target="_blank" rel="noopener">%s</a>' % (E(u), E(re.sub(r"^https?://(www\.)?", "", u).split("/")[0])) for u in (e.get("sources") or []) if str(u).startswith("http"))
                 or ('<span class="na">None found</span>' if e.get("verdict") == "unverifiable" else '<span class="na">Earlier research files</span>')]
                for e in es]
        vb += fold(", ".join(re.sub(r"^src/data/\d+-|\.js$", "", f) for f in v.get("files", [])) or v.get("agent", "log"), len(rows), tbl(["Section", "Claim", "Verdict", "Sources"], rows))
    secs.append({"id": "verification-log", "title": "Verification log", "body": vb})
_urls = []
for f in sorted(research.glob("*.json")):
    if f.name in ("gtabase_markers.json", "gtadb_landmarks.json", "map_frame.json"): continue
    _urls += re.findall(r"https?://[^\s\"'<>;,)]+", f.read_text())
_dom = {}
for u in dict.fromkeys(_urls):
    d = re.sub(r"^https?://(www\.)?", "", u).split("/")[0]
    _dom.setdefault(d, []).append(u)
sb = "<p>%d distinct pages from %d sites were used across the research passes.</p>" % (sum(len(v) for v in _dom.values()), len(_dom))
for d in sorted(_dom, key=lambda k: -len(_dom[k])):
    sb += fold(d, len(_dom[d]), "<ul>" + "".join('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (E(u), E(u.split("://", 1)[-1][:110])) for u in _dom[d]) + "</ul>")
secs.append({"id": "all-sources", "title": "Every source used", "body": sb})
secs.append({"id": "credits", "title": "Map credits and licences", "body":
    "<ul><li>Base map: <b>Yanis GTA VI Community Map</b> by Yanis and the GTA VI mapping community, via "
    '<a href="https://map.gtadb.org" target="_blank" rel="noopener">gtadb.org</a> ("GTA VI Map Tiles (CC BY 4.0)"), '
    '<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Changes: cropped, stitched, resized.</li>'
    '<li>Real-world inspirations: "GTA VI Landmarks Data (CC BY 4.0) — https://map.gtadb.org", gtadb.org and contributors.</li>'
    '<li>Marker positions and descriptions: <a href="https://www.gtabase.com/gta-6/map/" target="_blank" rel="noopener">GTABase</a> interactive map, credited on every pin.</li>'
    "<li>Unofficial fan project, not affiliated with Rockstar Games or Take-Two Interactive. No Rockstar artwork is used.</li></ul>"})
extra_sections["sources"] = secs

# ---------------------------------------------------------------- Legendary Finds chapter (research/legendary_*.json, mysteries_encounters.json)
_ids_now = {p["id"] for p in pois}
def _pin_for_gb(gbid):
    pid = GB_ID2POI.get(gbid or "")
    seen_ = 0
    while pid and pid not in _ids_now and pid in MERGE_ALIAS and seen_ < 8: pid = MERGE_ALIAS[pid]; seen_ += 1
    return pid if pid in _ids_now else None
def _map_btn(entry, cat):
    pid = _pin_for_gb(entry.get("gtabase_id")) or next((_pin_for_gb(g) for g in (entry.get("gtabase_ids") or []) if _pin_for_gb(g)), None)
    if pid: return ' <button type="button" class="pinchip" data-gopin="%s">Map</button>' % pid
    return pin_btn(cat, entry.get("name", ""))
def _srcs(entry):
    raw = entry.get("sources") or []
    if isinstance(raw, str): raw = [raw]
    us = [u.strip() for r_ in raw for u in str(r_).split(";") if u.strip().startswith("http")]
    return " ".join('<a href="%s" target="_blank" rel="noopener">%s</a>' % (E(u), E(re.sub(r"^https?://(www\.)?", "", u).split("/")[0])) for u in us[:4]) or '<span class="na">Earlier research files</span>'
def _gate_cell(entry, html):
    return gated(max(int(entry.get("chapter") or 0), int(entry.get("spoiler") or 0)), html, bool(entry.get("secret")))

leg_secs = []
_lv, _lm, _me = research / "legendary_vehicles.json", research / "legendary_misc.json", research / "mysteries_encounters.json"
if _lv.exists():
    LV = json.loads(_lv.read_text())
    TYPES = [("car", "Legendary cars"), ("bike", "Legendary bikes"), ("van-truck", "Legendary vans & trucks"), ("boat", "Legendary boats"),
             ("aircraft", "Legendary aircraft"), ("military", "Military & special vehicles")]
    for tkey, title in TYPES:
        rows = [["<b>%s</b>%s<small class=\"cat-note\">%s%s</small>" % (E(v["name"]), _map_btn(v, "vehicle"), rich(v.get("why_legendary", "")),
                  " · <b>Single source:</b> not yet confirmed by a second guide" if str(v.get("confidence", "")).startswith("single") else ""),
                 _gate_cell(v, E(v.get("area", "")) + (" · " + rich(v.get("how") or v.get("details") or "") if (v.get("how") or v.get("details")) else "")),
                 rich(v.get("stats") or v.get("loot") or ""), _srcs(v)]
                for v in LV.get("vehicles", []) if (v.get("type") or "").lower() == tkey]
        if rows:
            leg_secs.append({"id": "lg-" + tkey, "title": "%s (%d)" % (title, len(rows)),
                             "body": '<p class="lede-sm">One-off and best-in-class finds, where they are and how to get them. Locations past your story chapter stay hidden; Easter-egg finds are click-to-reveal.</p>' +
                                     tbl(["Vehicle", "Where & how", "Stats", "Sources"], rows)})
    if LV.get("rankings"):
        body = ""
        for rk in LV["rankings"]:
            rows = [[E(r.get("rank", "")), "<b>%s</b>" % E(r.get("name", "")), rich(r.get("why", "")), _srcs({"sources": [r.get("source")] if r.get("source") else []})] for r in rk.get("rows", [])]
            body += fold(rk.get("title") or rk.get("type", "Ranking"), len(rows), tbl(["#", "Vehicle", "Why", "Source"], rows))
        leg_secs.append({"id": "lg-vehicle-rankings", "title": "Best vehicles, ranked", "body": body})
if _lm.exists():
    LM_ = json.loads(_lm.read_text())
    if LM_.get("weapon_rankings"):
        body = '<p class="lede-sm">The legendary weapon worth chasing in each class. Every location is in the Weapons chapter and on the map.</p>'
        for rk in LM_["weapon_rankings"]:
            rows = [[E(r.get("rank", "")), "<b>%s</b>%s" % (E(r.get("name", "")), pin_btn("weapon", r.get("name", ""))), rich(r.get("why", "")), _gate_cell(r, rich(r.get("where", ""))), _srcs({"sources": [r.get("source")] if r.get("source") else []})] for r in rk.get("rows", [])]
            body += fold((rk.get("class") or "Class").title(), len(rows), tbl(["#", "Weapon", "Why", "Where", "Source"], rows))
        leg_secs.append({"id": "lg-guns", "title": "Legendary guns: the best in each class", "body": body})
    if LM_.get("missable_weapons"):
        rows = [["<b>%s</b>" % E(w.get("name", "")), rich(w.get("why", "")), rich(w.get("before", ""))] for w in LM_["missable_weapons"]]
        leg_secs.append({"id": "lg-missable-guns", "title": "Missable legendary weapons", "body": '<p class="note note-warn"><b>Watch out</b> Grab these before the point listed, or they are gone for good.</p>' + tbl(["Weapon", "Why it's missable", "Get it before"], rows)})
    if LM_.get("animals"):
        rows = [["<b>%s</b>%s" % (E(a.get("name", "")), _map_btn(a, "activity")), _gate_cell(a, E(a.get("area", ""))), rich(a.get("when", "")), rich(a.get("how", "")), rich(a.get("reward", ""))] for a in LM_["animals"]]
        leg_secs.append({"id": "lg-animals", "title": "Legendary animals & hunting (%d)" % len(rows), "body": tbl(["Animal", "Where", "When", "How", "Reward"], rows)})
    if LM_.get("hidden_places"):
        rows = [["<b>%s</b>%s%s" % (E(h.get("name", "")), _map_btn(h, "secret"), '<small class="cat-note">Single source: not yet confirmed by a second guide</small>' if h.get("single_source") else ""),
                 _gate_cell(h, E(h.get("area", "")) + " · " + rich(h.get("how_in", ""))), _gate_cell(h, rich(h.get("inside") or h.get("loot") or "")), _srcs(h)] for h in LM_["hidden_places"]]
        leg_secs.append({"id": "lg-hidden", "title": "Hidden interiors, bunkers & secret rooms (%d)" % len(rows), "body": '<p class="lede-sm">Click a row to reveal it; these are discoveries.</p>' + tbl(["Place", "Where & how to get in", "What's inside", "Sources"], rows)})
    if LM_.get("notes"):
        leg_secs.append({"id": "lg-notes", "title": "Hunting decks and other notes", "body": "<ul>" + "".join("<li>%s</li>" % rich(n) for n in LM_["notes"] if not note(n)) + "</ul>" + "".join(note(n) for n in LM_["notes"] if note(n))})
if _me.exists():
    ME = json.loads(_me.read_text())
    if ME.get("mysteries"):
        body = '<p class="lede-sm">Every documented mystery as a step-by-step trail. Names and steps are click-to-reveal so you can still discover them yourself.</p>'
        for mys in sorted(ME["mysteries"], key=lambda x: (x.get("category", ""), x.get("name", ""))):
            inner = ('<p>%s</p>' % rich(mys.get("summary", ""))) + (('<p><b>Conditions:</b> %s</p>' % rich(mys["conditions"])) if mys.get("conditions") else "") + \
                    (("<ol>" + "".join("<li>%s</li>" % rich(x) for x in mys.get("steps") or []) + "</ol>") if mys.get("steps") else "") + \
                    (('<p><b>Codes:</b> %s</p>' % rich(mys["codes"])) if mys.get("codes") else "") + \
                    (('<p class="pop-loot"><b>Reward</b> %s</p>' % rich(mys["reward"])) if mys.get("reward") else "") + \
                    (('<p><b>Trophy:</b> %s</p>' % rich(mys["trophy"])) if mys.get("trophy") else "") + \
                    (('<p class="note note-warn"><b>Missable</b> %s</p>' % rich(mys["missable"])) if mys.get("missable") else "") + \
                    '<p class="pop-src">%s · %s%s</p>' % (E(mys.get("area", "")), _srcs(mys), _map_btn(mys, "secret"))
            ch_ = int(mys.get("chapter") or 0)
            inner = gated(ch_, inner, True, block=True) if True else inner
            title_ = '%s · <span class="spoil" data-kind="secret">%s</span>' % (E((mys.get("category") or "Mystery").title()), E(mys.get("name", "")))
            body += '<details class="cat-fold"><summary><b>%s</b> <span class="cat-count">%d</span></summary>%s</details>' % (title_, len(mys.get("steps") or []), inner)
        leg_secs.append({"id": "lg-mysteries", "title": "Mysteries, step by step (%d)" % len(ME["mysteries"]), "body": body})
    if ME.get("encounters"):
        enc = ME["encounters"]
        uniq = [e for e in enc if e.get("unique_reward")]
        def _enc_rows(L):
            return [["<b>%s</b>%s%s" % (E(e.get("name", "")), _map_btn(e, "event"), ('<small class="cat-note">%d spawn points</small>' % e["spawn_points"]) if e.get("spawn_points") else ""),
                     _gate_cell(e, rich(e.get("what_happens", ""))), _gate_cell(e, rich(e.get("best_choice", ""))), _gate_cell(e, rich(e.get("reward", ""))),
                     rich(e.get("conditions", "") or ("Repeats" if e.get("repeats") else ""))] for e in L]
        if uniq:
            leg_secs.append({"id": "lg-encounters-unique", "title": "Encounters with unique rewards (%d)" % len(uniq),
                             "body": '<p class="lede-sm">Random encounters that give something you can\'t get anywhere else: weapons, outfits, vehicles, contacts. Worth hunting.</p>' + tbl(["Encounter", "What happens", "Best choice", "Reward", "When"], _enc_rows(uniq))})
        cats = {}
        for e in enc: cats.setdefault((e.get("category") or "Other").strip().title(), []).append(e)
        body = '<p class="lede-sm">Every random encounter type, grouped. The map\'s "Random events" layer shows every spawn point.</p>'
        for c_ in sorted(cats):
            body += fold(c_, len(cats[c_]), tbl(["Encounter", "What happens", "Best choice", "Reward", "When"], _enc_rows(sorted(cats[c_], key=lambda x: x.get("name", "")))))
        leg_secs.append({"id": "lg-encounters", "title": "Every random encounter (%d types)" % len(enc), "body": body})
if leg_secs:
    new_chapters.append({"id": "legendary", "num": 21, "title": "Legendary Finds", "short": "Legendary",
                         "kicker": "One-off cars, bikes, vans, boats and aircraft, the best guns, every mystery and encounter",
                         "intro": "The rare, the one-of-a-kind and the strange: legendary vehicles by type with exact locations, the best legendary gun in every class, legendary animals, hidden interiors, every mystery as a step-by-step trail and a full catalog of random encounters. Every find links to its pin on the map.",
                         "sections": leg_secs})
print("legendary sections:", [s_["id"] for s_ in leg_secs])

# ---------------------------------------------------------------- saved-progress key aliases
# Saved ticks are keyed by mission / trophy name and pin id. When a name or id changes (renames, merges), the old
# key is mapped to the new one so earlier progress keeps showing. research/key_aliases.json holds aliases from
# earlier published versions; merges made by this build are added here.
_ids = {p["id"] for p in pois}
KEY_ALIASES = {}
_ka_path = research / "key_aliases.json"
if _ka_path.exists(): KEY_ALIASES.update(json.loads(_ka_path.read_text()))
KEY_ALIASES.update({"poi:" + a: "poi:" + b for a, b in MERGE_ALIAS.items()})
KEY_ALIASES.update({"poi:" + a: "poi:" + b for a, b in ADD_ALIAS.items() if a not in _ids})
# v9 named GTABase pins "<cat>-<marker id>-<name>"; point every such id at the pin holding that marker now
for m_ in MARKERS:
    cs_ = GB_CATS.get(m_["category"])
    if not cs_ or m_["id"] not in GB_ID2POI: continue
    old_id = slug(cs_[0] + "-" + m_["id"] + "-" + (m_["name"].strip() or cs_[1]))
    if old_id not in _ids: KEY_ALIASES.setdefault("poi:" + old_id, "poi:" + GB_ID2POI[m_["id"]])
    if ("gb-" + m_["id"]) not in _ids: KEY_ALIASES.setdefault("poi:gb-" + m_["id"], "poi:" + GB_ID2POI[m_["id"]])   # marker absorbed by a researched entry
for n_, c_ in missions.items():                     # companion keys used research names before the alias-aware merge
    for m_ in c_["missions"]:
        if m_.get("aka"):
            sl = lambda t: re.sub(r"[^a-z0-9]+", "-", t.lower())
            KEY_ALIASES["mission:sec-story-chapter-%s:%s" % (n_, sl(m_["aka"]))] = "mission:sec-story-chapter-%s:%s" % (n_, sl(m_["name"]))
def _resolve(k, depth=0):
    t = KEY_ALIASES.get(k)
    return k if t is None or depth > 8 else _resolve(t, depth + 1)
KEY_ALIASES = {k: _resolve(k) for k in KEY_ALIASES}
KEY_ALIASES = {k: v for k, v in KEY_ALIASES.items() if k != v and (not v.startswith("poi:") or v[4:] in _ids)}
# the app derives "<cat>-<marker id>-<name>" -> "gb-<marker id>" itself (gbAlias in app.js); only list the exceptions
_OURCATS = sorted({c for c, _ in GB_CATS.values()}, key=len, reverse=True)
def _gb_rule(k):
    if not k.startswith("poi:"): return None
    x = k[4:]
    for c in _OURCATS:
        if x.startswith(c + "-"):
            mm = re.match(r"((?:[a-z]+-)*?[a-z]+-\d{3})(?:-|$)", x[len(c) + 1:])
            return ("poi:gb-" + mm.group(1)) if mm else None
    return None
KEY_ALIASES = {k: v for k, v in KEY_ALIASES.items() if _gb_rule(k) != v}
print(f"saved-progress aliases: {len(KEY_ALIASES)}")

# ---------------------------------------------------------------- guard: no published pin may lose its saved "Found" tick
# research/published_pin_ids.json lists every pin id that has ever been published. Each must still exist or have an alias
# (explicit, or the app's "<cat>-<marker id>-<name>" -> "gb-<marker id>" rule). The registry then grows with today's ids.
_reg_path = research / "published_pin_ids.json"
_reg = set(json.loads(_reg_path.read_text())) if _reg_path.exists() else set()
def _alive(i):
    if i in _ids: return True
    t = KEY_ALIASES.get("poi:" + i)
    if t and t[4:] in _ids: return True
    g = _gb_rule("poi:" + i)
    return bool(g and g[4:] in _ids)
_lost = sorted(i for i in _reg if not _alive(i))
if _lost:
    raise SystemExit("These published pins would lose saved progress (add aliases or keep their ids):\n  " + "\n  ".join(_lost[:40]))
_reg_path.write_text(json.dumps(sorted(_reg | _ids), separators=(",\n", ":")))
print(f"progress guard: all {len(_reg)} published pin ids resolve")

cat_out = ROOT / "src" / "data" / "51-catalog.js"
cat_out.write_text("/* Generated by tools/build_world.py, do not edit by hand. */\n(function () {\n  var X = " + json.dumps(extra_sections, ensure_ascii=False) +
                   ";\n  var N = " + json.dumps(new_chapters, ensure_ascii=False) +
                   ";\n  var R = " + json.dumps(replace_sections, ensure_ascii=False) +
                   ";\n  window.GUIDE.keyAliases = " + json.dumps(KEY_ALIASES, ensure_ascii=False, separators=(",", ":")) +
                   ";\n  window.GUIDE.trophyTotal = " + str(TROPHY_TOTAL) +
                   ";\n  window.GUIDE.chapters.forEach(function (c) {\n"
                   "    if (R[c.id]) { var keep = R[c.id][0]; c.sections = R[c.id][1].concat(c.sections.filter(function (s) { return keep.indexOf(s.id) >= 0; })); }\n"
                   "    if (X[c.id]) c.sections = c.sections.concat(X[c.id]);\n  });\n"
                   "  var at = window.GUIDE.chapters.findIndex(function (c) { return c.id === \"sources\"; });\n"
                   "  N.forEach(function (c) { window.GUIDE.chapters.splice(at < 0 ? window.GUIDE.chapters.length : at, 0, c); at++; });\n})();\n")
print("catalog:", {k: len(v) for k, v in extra_sections.items()}, "new chapters:", [c["id"] for c in new_chapters])

# ---------------------------------------------------------------- research/AREAS.md (generated reference for researchers)
_lines = ["# Area names for map pins", "",
          "Generated by tools/build_world.py. Use one of these exact `area` names in research files and the pin is placed",
          "at that area (accuracy \"area\"). If you know the exact spot, give in-game coordinates instead: `\"gx\"`/`\"gy\"`",
          "(metres, x east, y north; the system used by GTABase and gtadb.org). Accuracy here says how the area itself was located:",
          "exact = a GTABase marker or gtadb landmark with that name; gtadb-area / gtabase-* = median of places in that area;",
          "verified = fixed by the location research pass; est = estimated, needs a source.", ""]
for _r in REGION_LABEL:
    _lines.append("## " + REGION_LABEL[_r])
    for _k in sorted(GAZ):
        _gx, _gy = GAME[_k]
        if region_of(_gx, _gy) != _r: continue
        _how = _found[_k][3] if _k in _found else "est"
        _lines.append(f"- {_k} ({round(_gx)}, {round(_gy)}) · {_how}")
    _lines.append("")
(ROOT / "research" / "AREAS.md").write_text("\n".join(_lines))
