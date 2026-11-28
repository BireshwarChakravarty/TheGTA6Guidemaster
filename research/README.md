# research/

Source data and research passes behind the guide. `tools/build_world.py` turns these into the map and the researched chapter
sections. Coordinates are in-game metres (x east, y north) unless a file says otherwise.

| File | What it is | Source / licence |
|---|---|---|
| `gtabase_markers.json` | 6,512 interactive-map markers (id, name, category, x, y, description) | GTABase map; credited per pin |
| `gtadb_landmarks.json` | 4,778 landmarks: in-game address, position, real-life counterpart | gtadb.org, CC BY 4.0 (unmodified copy) |
| `map_frame.json` | the game-coordinate window shown by the site's base map | generated |
| `AREAS.md` | every area name pins can snap to, with in-game coordinates and how each was located | generated |
| `missions_*.json` | per-chapter mission walkthroughs (steps, choices, missables, rewards) + chapter loot/robberies/cars | research passes; later files update earlier ones |
| `crime_loot.json` | gang operations room by room, store targets, big jobs, stashes, fences | research pass |
| `explore_map.json` | secrets, landmarks, activities, exploration spots | research pass |
| `weapons.json` | every weapon (stats, price, where), unique variants, Ammu-Nation stores, pickups | research pass (GTABase weapon pages + map) |
| `vehicles.json` | standout and notable vehicles, collection lists (Randy, Moses, gang ops, sets) | research pass (GTABase vehicle pages + map) |
| `clothing.json` | clothing/footwear/hair/tattoo stores, unique outfits, watches | research pass |
| `guide_gapfill_a.json` | Collectibles, Activities and Trophies chapters + the 55-trophy list | research pass, 34 sources |
| `guide_gapfill_b.json` | Strangers & Freaks, Wanted, Money and Buzz chapters + every Strangers chain | research pass, 120 sources |
| `location_fixes.json` | exact positions found for area-only pins and unlocated areas (when present) | location research pass |
| `verify_*.json` | claim-by-claim verification logs for the hand-written chapters | verification passes |
| `VERIFY_BRIEF.md` | the rules every verification pass follows | — |

Conventions: `chapter` / `spoiler` = earliest story chapter an entry reveals (masked by the Spoiler Shield); `secret: true` =
click-to-reveal discovery; conflicts are written as "Sources disagree: ..." and unknowns as "Not yet documented".
