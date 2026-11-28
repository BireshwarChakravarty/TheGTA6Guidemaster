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


pois, seen, byname = [], set(), {}
GANGS = ("kingfishers", "kolt & associates", "kolt", "m7", "la polilla negra", "final chapter", "san4san", "ptt youngin$", "guardia brothers")


def norm_name(name):
    n = re.sub(r"\([^)]*\)", "", name.lower()).split(" - ")[0]
    for g in GANGS:
        if n.startswith(g + ":") or n.startswith(g + " -"):
            n = n.split(":", 1)[-1] if ":" in n else n.split(" -", 1)[-1]
    n = re.sub(r"^the\s+", "", n.strip())
    return re.sub(r"[^a-z0-9]+", "", n)


def add(cat, name, area, chapter, loot="", details="", secret=False, spoiler=0, link="", source="", xy=None):
    pid = slug(cat + "-" + name + "-" + area)
    key = cat + ":" + norm_name(name)
    if pid in seen or key in byname:
        cur = byname.get(key)
        if cur is not None:  # merge richer text into the first entry
            if len(loot or "") > len(cur["loot"] or ""): cur["loot"] = loot
            if len(details or "") > len(cur["details"] or ""): cur["details"] = details
            if cur["x"] is None and area in GAZ:
                cur["x"], cur["y"], cur["region"] = place(area, cur["id"], None); cur["area"] = area
        return
    seen.add(pid)
    x, y, region = place(area, pid, xy)
    poi = {"id": pid, "cat": cat, "name": name, "area": area, "region": region, "x": x, "y": y,
           "chapter": int(chapter or 0), "spoiler": int(spoiler or 0), "secret": bool(secret),
           "loot": loot, "details": details, **({"link": link} if link else {}), **({"source": source} if source else {})}
    byname[key] = poi
    pois.append(poi)


LINKS = {"weapon": "weapons", "secret": "secrets", "vehicle": "vehicles", "robbery": "money", "gang-op": "money", "stash": "money", "activity": "activities", "stranger": "strangers", "collectible": "collectibles"}
research = ROOT / "research"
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
            extra = []
            for k, label in (("gang", "Gang"), ("security", "Security"), ("take", "Typical take"), ("safe_code", "Safe"), ("fence", "Fence"), ("hours", "Hours")):
                if p.get(k): extra.append(label + ": " + str(p[k]))
            details = p.get("details", "") or ""
            if extra: details = (" · ".join(extra) + (". " + details if details else ""))
            add(p.get("cat", "landmark"), p.get("name", "?"), area, p.get("chapter", 0), p.get("loot", ""), details,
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

cat_out = ROOT / "src" / "data" / "51-catalog.js"
cat_out.write_text("/* Generated by tools/build_world.py, do not edit by hand. */\n(function () {\n  var X = " + json.dumps(extra_sections, ensure_ascii=False) +
                   ";\n  var N = " + json.dumps(new_chapters, ensure_ascii=False) +
                   ";\n  window.GUIDE.chapters.forEach(function (c) { if (X[c.id]) c.sections = c.sections.concat(X[c.id]); });\n"
                   "  var at = window.GUIDE.chapters.findIndex(function (c) { return c.id === \"sources\"; });\n"
                   "  N.forEach(function (c) { window.GUIDE.chapters.splice(at < 0 ? window.GUIDE.chapters.length : at, 0, c); at++; });\n})();\n")
print("catalog:", {k: len(v) for k, v in extra_sections.items()}, "new chapters:", [c["id"] for c in new_chapters])
