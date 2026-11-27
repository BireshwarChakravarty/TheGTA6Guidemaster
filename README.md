# GTA VI Guidemaster

An unofficial, all-in-one **GTA VI (PS5) field guide**: best settings, a spoiler-safe walkthrough of the story chapter by chapter, money, wanted level and heat, endings, vehicles, 100+ legendary weapon locations, activities, collectibles and 100%, secrets and Easter eggs, all 61 cheats, all 55 trophies, the map, cast and radio, and launch-week social buzz and bug fixes.

| | |
|---|---|
| **Live (Claude-hosted, with account sync and Claude answers)** | https://claude.ai/artifact/Nbg32UiiUsVbcsbgg73wrg |
| **GitHub Pages (static)** | https://bireshwarchakravarty.github.io/TheGTA6Guidemaster/ (once Pages is enabled, see below) |
| **Default branch** | `main` |

## Features
- **19 guide chapters** compiled from launch-week sources, listed in the in-app *Sources* chapter.
- **Spoiler Shield.** Set the story chapter you're on. Anything from a later chapter is masked behind a *Spoiler* card you click to reveal. Secrets and Easter eggs are masked separately.
- **Ask the Guide.** Answers are split by guide chapter and respect your Spoiler Shield. On the Claude-hosted page, Claude writes each answer from the guide's own passages. On GitHub Pages you get instant search results grouped by chapter.
- **Login and progress.** Missions, trophies, chapters read, question history and shield level are saved per user.
  - Claude-hosted: sign in with your Claude account and progress syncs to it.
  - GitHub Pages or a local file: name-and-passcode profiles stored in that browser.
- **Cinematic GTA VI-inspired design.** Original AI-generated artwork (made with Canva, with PS5 DualSense controllers), slow-zoom heroes, view-transition morphs, scroll-driven reveals and a loading-screen login.

## Project layout
```
index.html            built standalone site (served by GitHub Pages)
dist/guidemaster.html built page body for the Claude-hosted version
assets/img/           artwork: <name>.webp (1600w), <name>-sm.webp (720w), thumb.jpg (share card)
src/data/NN-*.js      guide content, one file per chapter (00-core.js = helpers)
src/app.js            app: login, routing, spoiler shield, search/Ask, progress
src/styles.css        design system and layout
build.py              inlines src/ into index.html and dist/guidemaster.html
tools_img.py          converts artwork into the WebP sizes above
```

## Editing
1. Edit content in `src/data/*.js`. Spoiler helpers in `00-core.js`:
   - `sp(ch, html)`: inline text masked until the shield reaches story chapter `ch` (6 = finished the story)
   - `spb(ch, html, label)`: a masked block
   - `secret(html)` and `ssec(html)`: discovery spoilers (block and inline)
   - Formatting helpers: `table`, `ul`, `ol`, `tip`, `warn`, `conflict`, `btn` (a PS5 button) and `pad("U R D L")` (a cheat code)
2. Run `python3 build.py` from the repo root.
3. Commit `index.html` and `dist/` together with your `src/` changes, since GitHub Pages serves the built `index.html`.

## Enabling GitHub Pages
Settings → Pages → Source: **Deploy from a branch**. Choose branch `main` and folder `/ (root)`. The `.nojekyll` file makes Pages serve the files as they are.

Unofficial fan project. Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. No Rockstar assets are used.
