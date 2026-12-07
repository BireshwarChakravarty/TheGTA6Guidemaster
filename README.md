# GTA VI Guidemaster

An unofficial, all-in-one **GTA VI field guide for PS5 and Xbox Series X|S**: settings, a spoiler-safe walkthrough of every
mission chapter by chapter, Strangers & Freaks, money, wanted level and heat, endings, every vehicle and weapon, clothing,
collectibles and 100%, activities, secrets and Easter eggs, cheats, all 55 trophies, an interactive map of Leonida with
10,000+ pins, and an Ask assistant.

| | |
|---|---|
| **Live (Claude-hosted, with account sync and Claude answers)** | https://claude.ai/artifact/Nbg32UiiUsVbcsbgg73wrg |
| **GitHub Pages (static)** | https://bireshwarchakravarty.github.io/TheGTA6Guidemaster/ |
| **Default branch** | `main` |

## What's in it
- **20 guide chapters** plus a companion page for each story chapter (every main, side and optional mission with steps,
  choices, missables and rewards).
- **Interactive map** on the Yanis GTA VI Community Map. Every pin uses in-game coordinates and shows its sources and accuracy:
  *Exact spot* (from GTABase or gtadb.org map data), *Area only* (known by area from guides) or *Approximate*.
  Layers for robberies, gang hideouts, loot and safes, weapons, vehicles, collectibles, activities, secrets, Strangers,
  random events, shops, services and real-world inspirations, with a per-type filter.
- **Spoiler Shield.** Set the story chapter you're on; anything later is masked until you click to reveal. Secrets are masked separately.
- **Console-aware.** Pick PS5 or Xbox at login and every button prompt switches.
- **Ask the Guide.** On the Claude-hosted page, Claude researches the guide with page tools and cites map pins; elsewhere you
  get ranked results grouped by chapter. Both respect the Spoiler Shield.
- **Progress per login.** Missions, trophies, found pins, chapters read and shield level are saved per user
  (Claude account on the hosted page; local name-and-passcode profiles elsewhere).

## Progress is never wiped
- Account progress is written only after it has been read successfully. On a slow connection, edits stay in the browser and
  merge in when the account answers; offline edits newer than the account copy are merged, not discarded.
- A save that would drop more than half of what's saved is held back unless the player chose Reset or Restore.
- Daily backups in the account (last 14) and in the browser (last 7), plus one right before any reset or restore.
  User menu: *Restore an earlier backup*, *Download a backup file*, *Restore from a file*.
- Saved ticks survive renames and merges: `research/key_aliases.json` (aliases from earlier published versions) plus
  merges recorded by `tools/build_world.py` map old mission, trophy and pin keys to the current ones. Pin ids must stay
  stable; when one has to change, add the old id to the aliases.

## How the content is built and checked
Every fact comes from research passes saved in `research/` (see `research/README.md`), each with source URLs. Claims are
cross-checked against at least two independent sources (`research/VERIFY_BRIEF.md`); where reputable sources disagree the guide
says *Sources disagree* and shows both, and anything nobody has documented yet is marked *Not yet documented* instead of guessed.
Verification logs are in `research/verify_*.json`.

## Project layout
```
index.html               built standalone site (served by GitHub Pages)
dist/guidemaster.html    built page body for the Claude-hosted version
assets/img/              chapter artwork (<name>.webp 1600w, <name>-sm.webp 720w), thumb.jpg (share card)
assets/img/leonida-map*  base map (3600w and 1200w) + assets/img/map/z4-*.webp full-detail chunks
src/data/00-core.js      content helpers (spoiler tags, tables, buttons)
src/data/01..19-*.js     hand-written chapters
src/data/50-world.js     GENERATED: map pins, regions, companion missions
src/data/51-catalog.js   GENERATED: researched sections (weapons, vehicles, style, trophies, strangers, ...)
src/app*.js              app: login, routing, spoiler shield, map, companions, Ask
src/styles.css           design system and layout
research/                source datasets and research passes (JSON), verification logs
tools/stitch_map.py      builds the base map from the gtadb.org tile pyramid
tools/geo.py             in-game coordinate helpers, area geocoding, regions
tools/build_world.py     research/ -> src/data/50-world.js and 51-catalog.js (+ research/AREAS.md)
tools/world_seed.py      hand-compiled seed pins
tools/img.py             converts artwork into the WebP sizes above
build.py                 inlines src/ into index.html and dist/guidemaster.html
```

## Building
```
pip install -r requirements.txt
python3 tools/build_world.py      # after changing research/ or tools/
python3 build.py                  # after changing src/
```
Commit the generated files (`src/data/50-world.js`, `src/data/51-catalog.js`, `index.html`, `dist/`) with your changes;
CI fails if they are out of date. To rebuild the base map you need a clone of
[rolux/gtadb.org](https://github.com/rolux/gtadb.org): `python3 tools/stitch_map.py /path/to/gtadb.org`.

## Editing content
- Hand-written chapters: `src/data/*.js`. Helpers in `00-core.js`: `sp(ch, html)` / `spb(ch, html)` mask until story chapter
  `ch` (6 = finished the story); `secret(html)` / `ssec(html)` are click-to-reveal; `btn("R2")` is a button (PS5 names; the site
  converts to Xbox); `pad("U R D L")` is a D-pad code; `conflict(...)` marks a source disagreement; `psOnly` / `xbOnly` for console-specific text.
- Researched data: add or fix entries in `research/*.json` (same schema as the existing files; use names from `research/AREAS.md`
  or give in-game `gx`/`gy`), then run `tools/build_world.py`.

## Enabling GitHub Pages
Settings → Pages → Source: **Deploy from a branch**, branch `main`, folder `/ (root)`. `.nojekyll` makes Pages serve files as they are.

## Credits and licences
See [CREDITS.md](CREDITS.md). Map art and landmark data are CC BY 4.0 (gtadb.org and contributors); the code is this project's.
Unofficial fan project. Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. No Rockstar artwork is used.
