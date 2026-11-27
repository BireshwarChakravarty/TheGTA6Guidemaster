#!/usr/bin/env python3
"""Build The GTA VI Guidemaster.

Outputs:
  dist/guidemaster.html  page body for publishing as a hosted Claude artifact (skeleton added by the host)
  index.html             full standalone document for GitHub Pages / any static host / opening locally
"""
import pathlib, re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"

def read(p):
    return (SRC / p).read_text(encoding="utf-8")

data = "\n".join(p.read_text(encoding="utf-8") for p in sorted((SRC / "data").glob("*.js")))
app = read("app.js")
css = read("styles.css")
for name, chunk in (("data", data), ("app", app)):
    if re.search(r"</script", chunk, re.I):
        raise SystemExit(f"{name} contains </script> which would break inlining")

HEAD = """<title>GTA VI Guidemaster</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preload" as="image" href="assets/img/login.webp">
<link rel="artifact-thumbnail" href="assets/img/thumb.jpg">
<meta property="og:image" content="assets/img/thumb.jpg">
<meta name="description" content="Unofficial all-in-one GTA VI PS5 guide: settings, chapter-by-chapter walkthrough, money, secrets, cheats and trophies, with a spoiler shield and Ask the Guide.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&family=Instrument+Serif:ital@1&family=Unbounded:wght@700;800;900&display=swap">
<style>
""" + css + """
</style>"""

BODY = """<noscript><p style="padding:24px;color:#fff;background:#0c0a15">The GTA VI Guidemaster needs JavaScript to run.</p></noscript>
<script>
""" + data + """
</script>
<script>
""" + app + """
</script>"""

fragment = HEAD + "\n" + BODY + "\n"
(ROOT / "dist").mkdir(exist_ok=True)
(ROOT / "dist" / "guidemaster.html").write_text(fragment, encoding="utf-8")

full = ("<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n"
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n"
        "<meta name=\"theme-color\" content=\"#0c0a15\">\n" + HEAD + "\n</head>\n<body>\n" + BODY + "\n</body>\n</html>\n")
(ROOT / "index.html").write_text(full, encoding="utf-8")
print(f"dist/guidemaster.html {len(fragment)//1024} KB, index.html {len(full)//1024} KB")
