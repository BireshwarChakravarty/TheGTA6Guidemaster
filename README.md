# GTA VI Guidemaster

An unofficial, all-in-one **GTA VI (PS5) field guide** website: best settings, a spoiler-safe chapter-by-chapter story walkthrough, money, wanted/heat, endings, vehicles, 100+ legendary weapon locations, activities, collectibles & 100%, secrets & Easter eggs, all 61 cheats, all 55 trophies, the map/cast/radio, and launch-week social buzz & bug fixes.

## Features
- **19 guide chapters** compiled from launch-week sources (GTABase, OutputLag, PowerPyx, Red Bull, Game Haus, GameLeap, ViceSplat, Meowdb, GTAside, Beebom, GTA6BUGS, TikFuel and more; see the in-app *Sources* chapter).
- **Spoiler Shield**: set the story chapter you're on. Anything from later chapters (missions, characters, choices, story trophies, even names inside tips) is masked behind a *Spoiler* card you click to reveal. Secrets and Easter eggs are masked separately.
- **Ask the Guide**: type a question. Answers are split by guide chapter and respect your Spoiler Shield. On the hosted Claude version, Claude writes the answer from the guide's passages; elsewhere you get instant search results grouped by chapter.
- **Login & progress**: mission and trophy checklists, chapters read, question history and shield level are saved per user.
  - Hosted on claude.ai: sign in with your Claude account, and progress syncs to your account.
  - Static hosting (GitHub Pages or a local file): local profiles (name + passcode, hashed) saved in that browser.
- Cinematic GTA VI-inspired design: original AI-generated artwork (Canva), with Ken Burns heroes, view-transition morphs, scroll-driven reveals and a loading-screen login.

## Run it
Open `index.html` in a browser. No build step is needed to view it.

## Publish on GitHub Pages
In the repo, open Settings → Pages, choose **Deploy from a branch**, then select this branch and the `/ (root)` folder. The site is served from `index.html` with images in `assets/img/`.

## Edit content
- Guide content lives in `src/data/*.js` (one file per chapter). Helpers in `00-core.js` handle spoiler tags: `sp(ch, html)` (inline), `spb(ch, html, label)` (block), `secret(html)`, plus `table`, `ul`, `tip`, `warn` and `pad` for cheat codes.
- App logic is in `src/app.js` and styles in `src/styles.css`.
- After editing, run `python3 build.py`. It writes `index.html` (standalone) and `dist/guidemaster.html` (the hosted artifact page).
- `tools_img.py` converts artwork into the WebP sizes used by the site.

Unofficial fan project. Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. All artwork is original and AI-generated for this site; no Rockstar assets are used.
