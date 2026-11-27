#!/usr/bin/env python3
"""Build The GTA VI Guidemaster.

Outputs:
  dist/guidemaster.html  page body for publishing as a hosted Claude artifact (skeleton added by the host)
  index.html             full standalone document for GitHub Pages (main branch, repo root) / any static host / opening locally

Run from the repo root:  python3 build.py
"""
import pathlib, re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"

def read(p):
    return (SRC / p).read_text(encoding="utf-8")

data = "\n".join(p.read_text(encoding="utf-8") for p in sorted((SRC / "data").glob("*.js")))
app = read("app.js").replace("  /*@@MODULES@@*/\n", read("app-map.js") + read("app-companion.js"))
basemap = (SRC / "map" / "basemap.js").read_text(encoding="utf-8")
vendor_css = (ROOT / "vendor" / "leaflet.css").read_text(encoding="utf-8") + "\n" + (ROOT / "vendor" / "MarkerCluster.css").read_text(encoding="utf-8")
css = read("styles.css")
data = data + "\n" + basemap
for name, chunk in (("data", data), ("app", app)):
    if re.search(r"</script", chunk, re.I):
        raise SystemExit(f"{name} contains </script> which would break inlining")

HEAD = """<title>GTA VI Guidemaster</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preload" as="image" href="assets/img/login.webp">
<link rel="artifact-thumbnail" href="assets/img/thumb.jpg">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1'%3E%3Cstop offset='0' stop-color='%23ffe3a3'/%3E%3Cstop offset='.5' stop-color='%23ff6f7d'/%3E%3Cstop offset='1' stop-color='%239b5cf6'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='14' fill='%2307060b'/%3E%3Ctext x='32' y='44' font-family='Arial Black,Arial' font-weight='900' font-size='30' text-anchor='middle' fill='url(%23g)'%3EGM%3C/text%3E%3C/svg%3E">
<meta name="description" content="Unofficial all-in-one GTA VI PS5 guide: settings, chapter-by-chapter walkthrough, money, secrets, cheats and trophies, with a spoiler shield and Ask the Guide.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&family=Instrument+Serif:ital@1&family=Unbounded:wght@700;800;900&display=swap">
<style>
""" + vendor_css + "\n" + css + """
</style>"""

BODY = """<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/leaflet.markercluster.js"></script>
<noscript><p style="padding:24px;color:#fff;background:#0c0a15">The GTA VI Guidemaster needs JavaScript to run.</p></noscript>
<script>
""" + data + """
</script>
<script>
""" + app + """
</script>"""

SITE_URL = "https://bireshwarchakravarty.github.io/TheGTA6Guidemaster/"
SOCIAL = ("<link rel=\"canonical\" href=\"" + SITE_URL + "\">\n"
          "<meta property=\"og:type\" content=\"website\">\n"
          "<meta property=\"og:title\" content=\"GTA VI Guidemaster\">\n"
          "<meta property=\"og:description\" content=\"Unofficial all-in-one GTA VI PS5 guide with a spoiler shield and Ask the Guide.\">\n"
          "<meta property=\"og:url\" content=\"" + SITE_URL + "\">\n"
          "<meta property=\"og:image\" content=\"" + SITE_URL + "assets/img/thumb.jpg\">\n"
          "<meta name=\"twitter:card\" content=\"summary_large_image\">\n")

fragment = HEAD + "\n" + BODY + "\n"
(ROOT / "dist").mkdir(exist_ok=True)
(ROOT / "dist" / "guidemaster.html").write_text(fragment, encoding="utf-8")

full = ("<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n"
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n"
        "<meta name=\"theme-color\" content=\"#07060b\">\n" + SOCIAL + HEAD + "\n</head>\n<body>\n" + BODY + "\n</body>\n</html>\n")
(ROOT / "index.html").write_text(full, encoding="utf-8")
print(f"dist/guidemaster.html {len(fragment)//1024} KB, index.html {len(full)//1024} KB")
