# Credits and licences

## Map
- **Base map: Yanis GTA VI Community Map (v18)**, by Yanis and the GTA VI mapping community, distributed by
  [gtadb.org](https://map.gtadb.org) as "GTA VI Map Tiles (CC BY 4.0) — https://map.gtadb.org".
  Licence: [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/).
  Changes made: tiles from level 4 stitched, cropped to the playable area, resized and split into chunks (`tools/stitch_map.py`).
- **Landmarks: "GTA VI Landmarks Data (CC BY 4.0) — https://map.gtadb.org"**, gtadb.org and contributors.
  Licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes made: converted to map pins
  (`research/gtadb_landmarks.json` is an unmodified copy of `map/data/6/landmarks.json`).
- **Map markers: [GTABase](https://www.gtabase.com/gta-6/map/)** interactive map (positions, names and descriptions of
  collectibles, robberies, activities, vehicles, weapons, events and services). Each pin built from it is labelled
  "Source: GTABase map" and links back.

## Research sources
Guide text was researched from, and cross-checked against, published sources including Rockstar Games, GTABase, PowerPyx,
Game8, IGN, gta.fandom, gta.wiki, PSNProfiles, Eurogamer, Polygon, GameSpot, Kotaku, PC Gamer, Digital Foundry, TheGamer,
Game Rant and Dexerto, plus community discoveries on Reddit and YouTube where labelled. Source URLs for every research pass
are stored in `research/*.json` (`_sources` and per-entry `source` fields) and listed in the guide's *Sources* chapter.

## Artwork
Chapter artwork is original, AI-generated with Canva for this project.

## Software
[Leaflet](https://leafletjs.com) and [Leaflet.markercluster](https://github.com/Leaflet/Leaflet.markercluster) (BSD-2-Clause / MIT).

Grand Theft Auto and GTA VI are trademarks of Take-Two Interactive. This is an unofficial fan project, not affiliated with or
endorsed by Rockstar Games or Take-Two Interactive.
