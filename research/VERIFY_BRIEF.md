# Verification brief (shared by all verification agents)

Goal: every factual claim in the guide is cross-checked against at least two independent,
reputable sources. Nothing is left to assumption.

## Sources, in order of authority
1. Rockstar Games (rockstargames.com, Rockstar Newswire, official patch notes, PlayStation/Xbox store pages, the in-game manual).
2. Comprehensive guide sites: GTABase (gtabase.com/gta-6), PowerPyx, Game8, IGN, gta.fandom wiki, gta.wiki, PSNProfiles, TrueAchievements.
3. Established outlets: Eurogamer, Polygon, GameSpot, Kotaku, PC Gamer, TheGamer, Game Rant, Dexerto, VGC, Digital Foundry.
4. Community (Reddit, YouTube, X, TikTok): acceptable only as a second source, or for "community discovery" claims clearly labelled as such.

Local data you can use (read-only): research/gtabase_markers.json (GTABase map: id, name, category, x, y, description; in-game
coordinates), research/gtadb_landmarks.json (gtadb.org, CC BY 4.0: id -> [in-game address, [x, y], ..., real-life address, ...]).

## Verdicts
- confirmed: two or more independent sources agree with the guide.
- corrected: sources contradict the guide -> fix the text in place.
- conflict: reputable sources disagree with each other -> keep both, using the conflict("...") helper ("Sources disagree").
- unverifiable: no reliable source -> remove the claim, or reword it as "Not yet documented" / clearly label as unconfirmed.
- added: a missing fact the chapter should contain (with two sources).

## Editing rules for src/data/*.js
- These files are JavaScript that builds HTML via helpers from 00-core.js: chapter, ul, ol, table, tip, warn, conflict,
  pad (D-pad sequence "U R D L"), btn("R2") (button keycap; the site converts PS5 names to Xbox), sp(ch, html) / spb(ch, html)
  (spoiler masking until story chapter ch; 6 = finished the story), secret(html) / ssec(html) (click-to-reveal discovery spoiler),
  psOnly/xbOnly/psIn/xbIn (console-specific text).
- Keep every spoiler tag. Anything that reveals a story event, mission name, character fate or unlock from chapter N must be wrapped
  in sp(N, ...) or spb(N, ...). Secrets/easter eggs use secret()/ssec().
- Use PS5 button names inside btn(); never write Xbox names in prose (the site converts). Settings menus that differ by console go
  in psOnly / xbOnly.
- Plain, concrete language. No filler. Keep the existing structure and section ids unless a section is wrong as a whole.
- After every edit run:  node -e "global.window={GUIDE:{chapters:[]}};const fs=require('fs');for(const f of fs.readdirSync('src/data').sort()) eval(fs.readFileSync('src/data/'+f,'utf8'));console.log(window.GUIDE.chapters.length)"
  from /home/user/TheGTA6Guidemaster. It must print a number, no errors.
- Only edit the files assigned to you.

## Verification log
Write research/verify_<your-id>.json as you go (save early, update often):
{"agent": "<id>", "files": [...], "checked": N, "entries": [
  {"file": "...", "section": "<section id>", "claim": "short paraphrase", "verdict": "confirmed|corrected|conflict|unverifiable|added",
   "before": "old text (if changed)", "after": "new text (if changed)", "sources": ["url", "url"]}
]}
Log every claim you checked, not just the changes.
