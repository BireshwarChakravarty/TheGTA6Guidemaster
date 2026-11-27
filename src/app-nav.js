  /* ================================================================== Console-aware buttons */
  var pickedConsole = "ps5";
  var CONSOLE_ICON = {
    ps5: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="16" cy="18" r="5.2" fill="none" stroke="#5aa9ff" stroke-width="2.4"/><path d="M31 13l6 6M37 13l-6 6" stroke="#7fb4ff" stroke-width="2.4" stroke-linecap="round"/><rect x="11" y="28" width="10" height="10" rx="1.5" fill="none" stroke="#ff7ad9" stroke-width="2.4"/><path d="M34 28l6 10H28z" fill="none" stroke="#4fe3a8" stroke-width="2.4" stroke-linejoin="round"/></svg>',
    xbox: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="12" r="6" fill="#ffd23f"/><circle cx="12" cy="24" r="6" fill="#3a8dff"/><circle cx="36" cy="24" r="6" fill="#ff4d4d"/><circle cx="24" cy="36" r="6" fill="#4ccb5e"/><g font-family="Arial" font-weight="700" font-size="7" text-anchor="middle" fill="#0e0c14"><text x="24" y="14.5">Y</text><text x="12" y="26.5">X</text><text x="36" y="26.5">B</text><text x="24" y="38.5">A</text></g></svg>'
  };
  var TAB_ICON = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9 4l6 2 5-2v14l-5 2-6-2-5 2V6z"/><path d="M9 4v14M15 6v14"/></svg>',
    story: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 4h10l4 4v12H5z"/><path d="M8 11h8M8 15h6"/></svg>',
    ask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5h14v10H10l-4 4v-4H5z"/><path d="M10 9a2 2 0 1 1 2.6 1.9c-.4.2-.6.5-.6.9V12"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>'
  };
  var XBOX_MAP = { "✕": "A", "○": "B", "□": "X", "△": "Y", "L1": "LB", "R1": "RB", "L2": "LT", "R2": "RT", "L3": "LS", "R3": "RS", "Options": "Menu", "Touchpad": "View", "Create": "Share", "PS": "Xbox" };
  function setConsole(c) {
    document.documentElement.setAttribute("data-console", c === "xbox" ? "xbox" : "ps5");
    consolify(document);
  }
  function consolify(root) {
    var xb = state.console === "xbox";
    $$("kbd.ps", root).forEach(function (k) {
      if (!k.hasAttribute("data-ps")) k.setAttribute("data-ps", k.textContent);
      var orig = k.getAttribute("data-ps"), label = xb ? (XBOX_MAP[orig] || orig) : orig;
      if (k.textContent !== label) k.textContent = label;
      k.setAttribute("data-b", label);
    });
  }
  if ("MutationObserver" in window) {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var nodes = muts[i].addedNodes;
        for (var j = 0; j < nodes.length; j++) if (nodes[j].nodeType === 1 && (nodes[j].matches && nodes[j].matches("kbd.ps") || nodes[j].querySelector && nodes[j].querySelector("kbd.ps"))) { consolify(document); return; }
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
  function chTitle(c) { return state.console === "xbox" && c.titleXbox ? c.titleXbox : c.title; }

  /* ================================================================== Command palette */
  var palIdx = 0, palItems = [];
  function palettePages() {
    var pages = [
      { t: "Home", s: "Dashboard, progress and chapters", h: "#home", k: "PAGE" },
      { t: "Interactive map", s: "Robberies, loot, cars, secrets, activities", h: "#map", k: "MAP" },
      { t: "Ask the Guide", s: "Get answers split by chapter", h: "#ask", k: "ASK" }
    ];
    [1, 2, 3, 4, 5].forEach(function (n) { pages.push({ t: "Story Chapter " + n + " companion", s: n > state.progress ? "Masked by your Spoiler Shield" : "Missions, robberies, loot, cars, secrets", h: "#story-" + n, k: "STORY" }); });
    CH.forEach(function (c) {
      pages.push({ t: chTitle(c), s: c.kicker, h: "#" + c.id, k: pad2(c.num) });
      c.sections.forEach(function (sx) { pages.push({ t: plain(sx.title), s: chTitle(c), h: "#" + c.id, sec: sectionId(c, sx), k: "§" }); });
    });
    return pages;
  }
  function openPalette(pre) {
    if ($("#palette")) return;
    closeMega(); closeUserMenu();
    var el = document.createElement("div"); el.className = "pal-wrap"; el.id = "palette";
    el.innerHTML = '<div class="pal" role="dialog" aria-label="Jump to"><div class="pal-in">' + ICON.search + '<input id="pal-q" placeholder="Jump to a chapter, section or page, or ask a question…" autocomplete="off" aria-controls="pal-list"><kbd>Esc</kbd></div><div class="pal-list" id="pal-list" role="listbox"></div>' +
      '<div class="pal-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>/</kbd> palette</span><span><kbd>[</kbd><kbd>]</kbd> prev / next chapter</span><span><kbd>m</kbd> map</span><span><kbd>h</kbd> home</span></div></div>';
    el.addEventListener("click", function (e) { if (e.target === el) closePalette(); });
    document.body.appendChild(el);
    document.documentElement.style.overflow = "hidden";
    var q = $("#pal-q"); q.value = pre && pre !== "?" ? pre : "";
    q.oninput = function () { palIdx = 0; drawPalette(q.value); };
    q.onkeydown = function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); palIdx = Math.min(palItems.length - 1, palIdx + 1); markPal(); }
      if (e.key === "ArrowUp") { e.preventDefault(); palIdx = Math.max(0, palIdx - 1); markPal(); }
      if (e.key === "Enter") { e.preventDefault(); choosePal(palIdx); }
    };
    drawPalette(q.value);
    setTimeout(function () { q.focus(); }, 30);
  }
  function closePalette() { var el = $("#palette"); if (!el) return; el.remove(); if (!$("#mega")) document.documentElement.style.overflow = ""; }
  function drawPalette(qs) {
    var q = qs.trim().toLowerCase(), list = $("#pal-list"), pages = palettePages();
    var scored = pages.map(function (p) {
      if (!q) return { p: p, sc: p.k === "§" ? 0 : 1 };
      var t = p.t.toLowerCase(), sc = 0;
      if (t.indexOf(q) === 0) sc = 5; else if (t.indexOf(q) >= 0) sc = 3; else if ((p.s || "").toLowerCase().indexOf(q) >= 0) sc = 1;
      else { var words = q.split(/\s+/), hit = words.every(function (w) { return (t + " " + (p.s || "").toLowerCase()).indexOf(w) >= 0; }); sc = hit ? 2 : 0; }
      return { p: p, sc: sc ? sc + (p.k === "§" ? 0 : .5) : 0 };
    }).filter(function (x) { return x.sc > 0; }).sort(function (a, b) { return b.sc - a.sc; }).slice(0, q ? 9 : 12);
    palItems = scored.map(function (x) { return x.p; });
    if (q) palItems.unshift({ t: "Ask: “" + qs.trim() + "”", s: "Answer split by chapter, within your Spoiler Shield", ask: qs.trim(), k: "ASK" });
    list.innerHTML = palItems.map(function (p, i) { return '<button type="button" role="option" class="pal-item" data-i="' + i + '"><span class="pal-k">' + esc(p.k) + "</span><span><b>" + esc(p.t) + "</b><small>" + esc(p.s || "") + "</small></span></button>"; }).join("") || '<p class="pal-empty">No matches.</p>';
    $$(".pal-item", list).forEach(function (b) { b.onclick = function () { choosePal(Number(b.dataset.i)); }; b.onmousemove = function () { palIdx = Number(b.dataset.i); markPal(); }; });
    markPal();
  }
  function markPal() { $$(".pal-item").forEach(function (b, i) { b.classList.toggle("on", i === palIdx); b.setAttribute("aria-selected", i === palIdx); if (i === palIdx) b.scrollIntoView({ block: "nearest" }); }); }
  function choosePal(i) {
    var p = palItems[i]; if (!p) return;
    closePalette();
    if (p.ask) { pendingQuestion = p.ask; go("ask"); return; }
    if (p.sec) pendingSection = p.sec;
    if (location.hash === p.h) route(false); else location.hash = p.h;
  }

