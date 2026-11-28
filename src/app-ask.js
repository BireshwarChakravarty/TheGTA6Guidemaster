  /* ================================================================== Ask the Guidemaster (v2) */
  var SYN2 = {
    drug: ["cocaine", "weed", "meth", "narcotic", "pill", "product", "brick", "package", "stash"], drugs: ["drug"], coke: ["cocaine"],
    loot: ["cash", "stash", "safe", "valuable", "money", "bag"], stash: ["loot", "cash", "hidden"], safe: ["code", "vault"],
    rob: ["robbery", "heist", "stick", "smash", "grab", "hideout", "operation"], robbery: ["rob", "heist", "store"], heist: ["robbery", "vault", "bank"],
    hideout: ["gang", "operation", "illegal"], gang: ["hideout", "operation"], store: ["shop", "liquor", "pawn", "jewelry"], shop: ["store"],
    liquor: ["store", "sheets"], jewelry: ["jewellery", "diamond", "smash"], jewellery: ["jewelry"],
    clothe: ["clothing", "outfit", "style", "tattoo", "hat", "shirt", "watch"], clothing: ["outfit", "style", "tattoo"], outfit: ["clothing", "style"],
    tattoo: ["style", "clothing"], watch: ["crowex", "style"], hat: ["clothing", "outfit"],
    car: ["vehicle", "supercar", "standout"], cars: ["car"], bike: ["motorcycle", "dirt"], plane: ["jet", "aircraft", "helicopter"], boat: ["jet", "ski", "yacht"],
    weapon: ["gun", "legendary", "rifle", "pistol", "shotgun"], guns: ["weapon"], sniper: ["rifle"], knife: ["melee"],
    where: ["location", "find"], find: ["location"], unlock: ["unlock", "available", "chapter"], ps5: ["playstation", "dualsense"], xbox: ["controller"]
  };
  Object.keys(SYN2).forEach(function (k) { SYN[k] = (SYN[k] || []).concat(SYN2[k]); });
  var VOCAB = null;
  function editDist(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i]; var best = i;
      for (j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < best) best = cur[j]; }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  function expandTerm(t, weights) {
    if (DF[t]) return;
    if (!VOCAB) VOCAB = Object.keys(DF);
    var max = t.length >= 8 ? 2 : 1, found = 0;
    for (var i = 0; i < VOCAB.length && found < 4; i++) {
      var v = VOCAB[i];
      if (t.length >= 4 && v.indexOf(t) === 0) { weights[v] = Math.max(weights[v] || 0, .6); found++; continue; }
      if (t.length >= 4 && editDist(t, v, max) <= max) { weights[v] = Math.max(weights[v] || 0, .7); found++; }
    }
  }
  function intentOf(q) {
    var s = q.toLowerCase(), m = /\b(?:ch(?:apter)?|story ch)\s*([1-5])\b/.exec(s);
    return {
      where: /\b(where|location|located|find|spot|map)\b/.test(s),
      money: /\b(how much|pay|payout|worth|earn|money|cash|\$)\b/.test(s),
      how: /\b(how do|how to|how can|steps|walkthrough|beat|complete)\b/.test(s),
      chapter: m ? Number(m[1]) : 0,
      controls: /\b(button|press|control|hold|tap|key)\b/.test(s)
    };
  }
  function search(q) {
    var qt = tokens(q), weights = {}, it = intentOf(q);
    qt.forEach(function (t) { weights[t] = 1; (SYN[t] || []).forEach(function (s) { s = stem(s); if (!weights[s]) weights[s] = 0.5; }); expandTerm(t, weights); });
    var terms = Object.keys(weights), N = INDEX.length, k1 = 1.3, b = 0.72, out = [];
    if (!terms.length) return [];
    INDEX.forEach(function (d) {
      var score = 0, matched = 0;
      terms.forEach(function (t) {
        var f = d.tf[t]; if (!f) return;
        var idf = Math.log(1 + (N - DF[t] + 0.5) / (DF[t] + 0.5));
        score += weights[t] * idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.len / AVGLEN));
        if (weights[t] >= 0.7) matched++;
        if (d.titleTok.indexOf(t) >= 0) score += 0.6 * weights[t];
      });
      if (score <= 0) return;
      score *= 1 + 0.35 * matched;
      if (d.c.id === "sources") score *= 0.3;
      if (it.where && d.c.id === "map") score *= 1.6;
      if (it.money && /\$\d/.test(d.text)) score *= 1.3;
      if (it.how && /^story-/.test(d.c.id)) score *= 1.4;
      if (it.controls && d.c.id === "controls") score *= 1.5;
      if (it.chapter && (d.c.id === "story-" + it.chapter || d.lvl === it.chapter)) score *= 1.5;
      out.push({ d: d, score: score });
    });
    out.sort(function (a, b2) { return b2.score - a.score; });
    return out.slice(0, 60);
  }

  /* ---- Conversation + rendering ---- */
  var chat = [];
  function setAskMode(el) {
    var on = !!claudeSample;
    el.classList.toggle("on", on);
    el.innerHTML = "<i></i>" + (on ? "Claude researches the whole guide for you: sections, missions, map pins and your progress. Follow-up questions keep the thread." : "Instant answers from the guide, split by chapter. Open the hosted version for Claude-written answers.");
  }
  function renderAsk(main) {
    main.innerHTML = '<section class="ask-hero grain"><div class="bg" aria-hidden="true">' + picture("ask", "", true) + "</div>" +
      '<div class="wrap"><span class="eyebrow" style="color:var(--sun-2)">Ask the Guidemaster</span><h1 class="ch-title"><span class="ln"><span>What do you</span></span><span class="ln"><span class="grad-text">need to know?</span></span></h1>' +
      '<form class="palette" id="ask-form">' + ICON.search + '<label class="sr" for="ask-q">Your question</label><input id="ask-q" autocomplete="off" placeholder="e.g. Where are the Kingfishers hideouts and what loot is inside?"><button class="btn btn-primary" type="submit">Ask <span class="arr">→</span></button></form>' +
      '<div class="sugg" id="ask-chips">' + SUGGESTED.concat(["Where are the cash stashes near Key Lento?", "Which gang hideouts have legendary weapons?"]).map(function (q) { return '<button type="button">' + esc(q) + "</button>"; }).join("") + "</div>" +
      '<div class="mode" id="ask-mode"></div></div></section>' +
      '<div class="wrap"><div class="ask-grid"><aside class="recent" id="history"></aside><div><div id="thread" class="thread"></div><div id="answer"></div></div></div>' + footer() + "</div>";
    setAskMode($("#ask-mode"));
    var input = $("#ask-q");
    $("#ask-form").onsubmit = function (e) { e.preventDefault(); var q = input.value.trim(); if (q) { input.value = ""; ask(q); } };
    $$("#ask-chips button").forEach(function (b) { b.onclick = function () { ask(b.textContent); }; });
    renderHistory();
    drawThread();
    if (pendingQuestion) { var q = pendingQuestion; pendingQuestion = null; ask(q); }
    else setTimeout(function () { input.focus({ preventScroll: true }); }, 400);
  }
  function renderHistory() {
    var h = $("#history"); if (!h) return;
    var top = chat.length ? '<button type="button" class="newchat" id="newchat">+ New conversation</button>' : "";
    if (!state.asked.length) { h.innerHTML = top + '<span class="eyebrow">Recent</span><p style="font-size:14px;color:var(--text-3)">Your questions will appear here.</p>'; }
    else h.innerHTML = top + '<span class="eyebrow">Recent</span>' + state.asked.slice(0, 12).map(function (a) { return '<button type="button" class="rq">' + esc(a.q) + "</button>"; }).join("");
    $$("button.rq", h).forEach(function (b) { b.onclick = function () { ask(b.textContent); }; });
    var nc = $("#newchat"); if (nc) nc.onclick = function () { if (askCtl) askCtl.abort(); chat = []; drawThread(); var a = $("#answer"); if (a) a.innerHTML = ""; renderHistory(); };
  }
  function drawThread() {
    var t = $("#thread"); if (!t) return;
    if (!chat.length) { t.innerHTML = '<div class="empty">Ask anything: missions, loot, cars, settings, secrets. Answers are split by guide chapter and never spoil past your shield (' + esc(LEVELS[state.progress - 1].label) + ").</div>"; return; }
    t.innerHTML = chat.map(function (m, i) {
      return '<div class="turn"><div class="q-bubble">' + esc(m.q) + '</div><div class="ai' + (m.pending ? " pending" : "") + '" id="ai-card-' + i + '"><div class="lbl">' + (m.pending ? '<span class="dot"></span>' : "") + '<span id="ai-status-' + i + '">' + esc(m.status || (m.local ? "Best matches from the guide" : "Guidemaster answer")) + '</span></div><div class="ai-body" id="ai-body-' + i + '"></div>' +
        (m.pending ? '<div class="ai-actions"><button class="btn btn-sm" type="button" id="ai-stop-' + i + '">Stop</button></div>' : "") + (m.note ? '<p class="ai-note">' + esc(m.note) + "</p>" : "") + "</div></div>";
    }).join("");
    chat.forEach(function (m, i) {
      var body = $("#ai-body-" + i);
      if (m.html) { body.innerHTML = m.html; bindAnswer(body); }
      else if (m.a) renderMd(body, m.a);
      else if (m.pending) body.innerHTML = '<span class="dots" aria-label="Thinking"><i></i><i></i><i></i></span>';
      var st = $("#ai-stop-" + i); if (st) st.onclick = function () { if (askCtl) askCtl.abort(); };
    });
  }
  function ask(q) {
    state.asked = [{ q: q, t: Date.now() }].concat(state.asked.filter(function (a) { return a.q.toLowerCase() !== q.toLowerCase(); })).slice(0, 20);
    persist();
    var hits = search(q), groups = groupHits(hits);
    var turn = { q: q, pending: !!claudeSample, local: !claudeSample };
    if (!claudeSample) turn.html = localAnswer(q, hits);
    chat.push(turn);
    if (chat.length > 8) chat.shift();
    drawThread(); renderHistory();
    drawSources(q, hits, groups);
    var last = $("#thread .turn:last-child"); if (last) last.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    if (claudeSample) askClaude(turn, hits);
  }
  function drawSources(q, hits, groups) {
    var out = $("#answer"); if (!out) return;
    if (!groups.length) { out.innerHTML = claudeSample ? "" : '<div class="empty">Nothing in the guide matches that yet. Try other words, like "money", "fastest car" or "Kingfishers".</div>'; return; }
    var html = '<details class="srcs"' + (claudeSample ? "" : " open") + '><summary><h2>From the guide, by chapter</h2><span>' + hits.length + " passages · " + groups.length + " chapters</span></summary>";
    groups.forEach(function (g, gi) {
      html += '<section class="hg" style="animation-delay:' + (gi * 60) + 'ms"><a class="side" href="#' + g.c.id + '">' + thumb(g.c.img || g.c.id) + "<small>" + (typeof g.c.num === "number" ? "CHAPTER " + pad2(g.c.num) : esc(g.c.title).toUpperCase()) + "</small><b>" + esc(g.c.title) + "</b></a><div>";
      g.hits.forEach(function (h) {
        var d = h.d;
        if (hitVisible(d)) html += '<a class="hit" href="#' + d.c.id + '" data-sec="' + d.sid + '"><div class="where">' + esc(d.secTitle) + '</div><div class="snip">' + highlight(d.text, q) + "</div></a>";
        else html += '<a class="hit masked-hit" href="#' + d.c.id + '" data-sec="' + d.sid + '"><div class="where">' + esc(d.secTitle) + '</div><div class="snip">' + (d.secret ? "● Secret: open it and tap to reveal" : "● Spoiler from " + esc(levelName(d.lvl)) + ": open it and tap to reveal") + "</div></a>";
      });
      html += "</div></section>";
    });
    out.innerHTML = html + "</details>";
    bindAnswer(out);
  }
  function bindAnswer(root) {
    $$("[data-sec]", root).forEach(function (a) {
      if (a._bound) return; a._bound = true;
      a.addEventListener("click", function (e) {
        if (a.dataset.sec.indexOf("poi:") === 0) { e.preventDefault(); showOnMap(a.dataset.sec.slice(4)); return; }
        pendingSection = a.dataset.sec; if (location.hash === a.getAttribute("href")) route(false);
      });
    });
    $$("[data-pin]", root).forEach(function (b) { b.onclick = function () { showOnMap(b.dataset.pin); }; });
    applySpoilers(root, "ai-local");
  }
  function localAnswer(q, hits) {
    var vis = hits.filter(function (h) { return hitVisible(h.d) || (h.d.secret && h.d.lvl <= state.progress && h.d.c.id === "map"); });
    if (!vis.length) return '<p>No direct match. Try rephrasing, or browse the chapters below.</p>';
    var it = intentOf(q), pins = vis.filter(function (h) { return h.d.c.id === "map"; }).slice(0, it.where ? 6 : 3);
    var top = vis.filter(function (h) { return h.d.c.id !== "map"; }).slice(0, 3);
    var html = "";
    if (pins.length && (it.where || pins[0].score >= (top[0] ? top[0].score * .8 : 0))) {
      html += "<h3>On the map</h3><ul>" + pins.map(function (h) { var id = h.d.sid.slice(4), p = poiById(id), body = "<b>" + esc(p ? p.name : h.d.secTitle) + "</b>" + (p && p.loot ? " · " + esc(p.loot) : "");
        if (h.d.secret && !state.autoSecrets) body = '<span class="spoil" data-kind="secret">' + body + "</span>";
        return "<li>" + (p ? '<span class="pin-area">' + esc(p.area || "") + "</span> " : "") + body + ' <button type="button" class="pinchip" data-pin="' + esc(id) + '">Show on map</button></li>'; }).join("") + "</ul>";
    }
    if (top.length) html += "<h3>From the guide</h3><ul>" + top.map(function (h) { return '<li><a href="#' + h.d.c.id + '" data-sec="' + h.d.sid + '"><b>' + esc(h.d.secTitle) + "</b></a> · " + esc(h.d.text.length > 220 ? h.d.text.slice(0, 217) + "…" : h.d.text) + "</li>"; }).join("") + "</ul>";
    return html;
  }
  function poiById(id) { var r = null; (W.pois || []).some(function (p) { if (p.id === id) { r = p; return true; } return false; }); return r; }

  /* ---- Claude with page tools ---- */
  function visiblePoi(p) { return !poiLocked(p); }
  function compactPoi(p) { return { id: p.id, name: p.name, category: (CAT[p.cat] || {}).label || p.cat, area: p.area, region: REGION_NAMES[p.region] || p.region, from_chapter: p.chapter || null, type: p.sub || "", loot: p.loot || "", details: p.details || "", secret: !!p.secret,
    accuracy: ({ exact: "exact in-game spot", area: "area only (exact spot not documented)", est: "approximate" })[p.acc] || "unplaced", sources: p.srcs || [] }; }
  var GUIDE_TOOLS = [
    { name: "search_guide", description: "Full-text search across every guide chapter, story companion mission and map pin. Returns up to `limit` passages {ref, chapter, section, text, secret}. Only content within the player's Spoiler Shield is returned. Use several focused queries rather than one long one.",
      inputSchema: { type: "object", properties: { query: { type: "string" }, limit: { type: "number" } }, required: ["query"] },
      execute: function (inp) {
        var q = String(inp.query || ""), lim = Math.max(1, Math.min(20, Number(inp.limit) || 10));
        toolStatus("Searching the guide for “" + q + "”");
        return search(q).filter(function (h) { return h.d.lvl <= state.progress; }).slice(0, lim).map(function (h) { return { ref: h.d.sid, chapter: h.d.c.title, section: h.d.secTitle, text: h.d.text.slice(0, 600), secret: h.d.secret }; });
      } },
    { name: "find_places", description: "Look up map pins (10,000+: robberies, gang hideouts, safes, loot boxes and stashes, weapons, vehicles, secrets, collectibles such as cards, meteorites, flamingos, watches and treasure, activities, Strangers, random events, shops, services, real-world inspirations). Optional filters: query text, category (robbery, gang-op, stash, weapon, vehicle, secret, collectible, activity, stranger, event, landmark, shop, service, inspo), type (e.g. Safe, Meteorite, Stunt jump, Unique weapon), region (vice-city, keys, grassrivers, port-gellhorn, ambrosia, kalaga, leonard). Returns up to 25 pins (exact spots first) with id, name, type, area, loot, details, accuracy and sources; the first item's total_matches says how many pins matched in all. Cite pins in your answer as [[pin:ID|Name]].",
      inputSchema: { type: "object", properties: { query: { type: "string" }, category: { type: "string" }, type: { type: "string" }, region: { type: "string" } } },
      execute: function (inp) {
        var q = String(inp.query || "").toLowerCase(), cat = String(inp.category || ""), reg = String(inp.region || ""), typ = String(inp.type || "").toLowerCase();
        toolStatus("Checking the map" + (q ? " for “" + q + "”" : "") + (cat ? " · " + cat : ""));
        var words = tokens(q);
        var found = (W.pois || []).filter(function (p) {
          if (!visiblePoi(p)) return false;
          if (cat && p.cat !== cat) return false;
          if (reg && p.region !== reg) return false;
          if (typ && (p.sub || "").toLowerCase().indexOf(typ) < 0) return false;
          if (!words.length) return true;
          var hay = tokens(p.name + " " + (p.sub || "") + " " + (p.area || "") + " " + (p.loot || "") + " " + (p.details || "") + " " + ((CAT[p.cat] || {}).label || "")).join(" ");
          return words.every(function (w) { return hay.indexOf(w) >= 0; }) || words.some(function (w) { return w.length > 4 && hay.indexOf(w) >= 0; });
        });
        var rank = { exact: 0, area: 1, est: 2 };
        found.sort(function (a, b) { return (rank[a.acc] == null ? 3 : rank[a.acc]) - (rank[b.acc] == null ? 3 : rank[b.acc]); });
        var out = found.slice(0, 25).map(compactPoi);
        if (out.length) out[0].total_matches = found.length;
        return out;
      } },
    { name: "get_mission", description: "Get the full walkthrough of a story or side mission by name (steps, tips, choices, rewards, missable notes, trophy). Only missions within the player's Spoiler Shield are returned.",
      inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
      execute: function (inp) {
        var n = String(inp.name || "").toLowerCase(), found = null;
        toolStatus("Opening the mission “" + inp.name + "”");
        [1, 2, 3, 4, 5].forEach(function (k) { if (k > state.progress || found) return; (compData(k).missions || []).forEach(function (m) { if (!found && m.name.toLowerCase().indexOf(n) >= 0) found = Object.assign({ chapter: k }, m); }); });
        if (!found) throw new Error("No mission by that name within the player's Spoiler Shield.");
        return found;
      } },
    { name: "get_section", description: "Read a whole guide section by its ref (the `ref` from search_guide results that starts with 'sec-'). Spoiler-masked parts are removed.",
      inputSchema: { type: "object", properties: { ref: { type: "string" } }, required: ["ref"] },
      execute: function (inp) {
        var ref = String(inp.ref || ""), hit = null;
        CH.forEach(function (c) { c.sections.forEach(function (s) { if (sectionId(c, s) === ref) hit = { c: c, s: s }; }); });
        if (!hit) throw new Error("Unknown section ref.");
        toolStatus("Reading “" + plain(hit.s.title) + "”");
        if ((hit.s.ch || 0) > state.progress) return { title: plain(hit.s.title), text: "[Hidden by the Spoiler Shield]" };
        var host = document.createElement("div"); host.innerHTML = hit.s.body;
        $$(".spoil", host).forEach(function (el) { var ch = Number(el.dataset.ch || 0); if (ch > state.progress) el.textContent = " [spoiler hidden] "; else if (el.dataset.kind === "secret") el.textContent = " SECRET{" + el.textContent + "} "; });
        $$("tr", host).forEach(function (tr) { tr.appendChild(document.createTextNode("\n")); });
        return { chapter: hit.c.title, title: plain(hit.s.title), text: host.textContent.replace(/[ \t]+/g, " ").replace(/\n\s*\n/g, "\n").slice(0, 6000) };
      } },
    { name: "player_status", description: "The player's console, Spoiler Shield (story chapter reached), and progress: missions ticked, trophies ticked, map pins found, chapters read.",
      inputSchema: { type: "object", properties: {} },
      execute: function () {
        return { console: state.console === "xbox" ? "Xbox Series X|S" : "PS5", spoiler_shield: state.progress >= 6 ? "finished the story" : "story chapter " + state.progress, missions_done: countChecks("mission:"), missions_total: TOTAL_MISSIONS, trophies_done: countChecks("trophy:") + " of 54", map_pins_found: countChecks("poi:") + " of " + (W.pois || []).length, chapters_read: Object.keys(state.read).length + " of " + CH.length };
      } }
  ];
  var curTurnIdx = -1;
  function toolStatus(t) { var el = $("#ai-status-" + curTurnIdx); if (el) el.textContent = t + "…"; if (chat[curTurnIdx]) chat[curTurnIdx].status = t + "…"; }
  function rulesText() {
    var titles = CH.map(function (c) { return c.title; }).concat(["Story Ch 1 companion", "Story Ch 2 companion", "Story Ch 3 companion", "Story Ch 4 companion", "Story Ch 5 companion", "Leonida map"]).join("; ");
    return "You are the Guidemaster, the expert assistant inside an unofficial GTA VI fan guide website. Be accurate, specific and practical, like a top speedrunner and 100% completionist.\n" +
      "The player uses " + (state.console === "xbox" ? "an Xbox Series X|S: always write Xbox buttons (A, B, X, Y, LB, RB, LT, RT, LS, RS, View, Menu, D-pad)." : "a PS5: write PlayStation buttons (✕, ○, □, △, L1, R1, L2, R2, L3, R3, Touchpad, Options, D-pad).") + "\n" +
      "KNOWLEDGE: Use ONLY what the tools return (the guide). Research before answering: call search_guide with 2-4 focused queries, use find_places for anything about locations, loot, robberies, hideouts, cars, weapons, clothing or secrets, and get_mission for mission questions. If the guide doesn't cover something, say so plainly; never invent locations, payouts, codes or steps. When a place's accuracy is area only, say the exact spot isn't documented. When the guide says sources disagree, give both versions. Name the source (e.g. GTABase, PowerPyx) for numbers, codes and locations.\n" +
      "SPOILERS: The player is on " + (state.progress >= 6 ? "the end of the story" : "story Chapter " + state.progress + " of 5") + ". Tools only return content they may see. Never speculate about later story events. Wrap any detail from an item marked secret (secret:true or SECRET{...}) in double pipes ||like this|| so the site hides it behind a reveal; keep the place name outside the pipes.\n" +
      "FORMAT: Split the answer by guide chapter. For each relevant chapter (most relevant first, max 4) write a line '## <exact title>' using titles from: " + titles + ". Under each, 2-7 short bullets ('- ') with concrete numbers, buttons, codes and locations; **bold** key items. When you mention a map pin, cite it as [[pin:ID|Name]] (the site turns it into a Show on map button). Start with one plain sentence that directly answers the question, then the chapter sections. No closing summary.";
  }
  function askClaude(turn, hits) {
    if (askCtl) askCtl.abort();
    var ctl = askCtl = new AbortController(), idx = chat.indexOf(turn); curTurnIdx = idx;
    var history = [];
    chat.slice(0, idx).forEach(function (m) { if (m.a) { history.push({ role: "user", content: m.q }); history.push({ role: "assistant", content: m.a.slice(0, 3000) }); } });
    var fallbackPassages = hits.filter(function (h) { return h.d.lvl <= state.progress; }).slice(0, 30).map(function (h) { var d = h.d; return "[" + (d.secret ? "SECRET · " : "") + d.c.title + " › " + d.secTitle + (d.sid.indexOf("poi:") === 0 ? " · pin " + d.sid.slice(4) : "") + "] " + d.text; }).join("\n");
    var update = function (text) { turn.a = text; var b = $("#ai-body-" + idx); if (b) renderMd(b, text); };
    var finish = function (note) {
      turn.pending = false; turn.note = note || ""; turn.status = "";
      drawThread();
      var b = $("#ai-body-" + idx); if (b && turn.a) renderMd(b, turn.a);
    };
    var onErr = function (e) {
      if (e && e.text) turn.a = e.text;
      var msg = { cancelled: "Stopped.", not_granted: "Claude answers are off for this page. The chapter-split results below still work.", rate_limited: "Too many questions at once. Wait a moment and ask again.", sampling_disabled: "Claude isn't available on this account.", refused: "Claude couldn't answer that one. Try rephrasing." }[e && e.code] || "Couldn't reach Claude just now. The results below are from the guide.";
      if (e && (e.code === "not_granted" || e.code === "sampling_disabled" || e.code === "not_declared")) { claudeSample = null; var m = $("#ask-mode"); if (m) setAskMode(m); }
      if (!turn.a) { turn.html = localAnswer(turn.q, hits); turn.local = true; }
      finish(msg);
    };
    var plainCall = function () {
      var msgs = [{ role: "user", content: rulesText() + "\n\nThe tools are unavailable in this view, so use these guide passages instead:\n" + (fallbackPassages || "(no matching passages)") }].concat(history).concat([{ role: "user", content: turn.q }]);
      return claudeSample(msgs, { signal: ctl.signal, cache: false, onText: function (u) { update(u.text); } });
    };
    var limitsP = claudeSample.limits ? claudeSample.limits().catch(function () { return null; }) : Promise.resolve(null);
    limitsP.then(function (lim) {
      if (ctl.signal.aborted) throw { code: "cancelled" };
      if (lim && lim.tools) {
        toolStatus("Researching");
        var msgs = [{ role: "user", content: rulesText() }].concat(history).concat([{ role: "user", content: turn.q }]);
        return claudeSample(msgs, { signal: ctl.signal, tools: GUIDE_TOOLS, onText: function (u) { update(u.text); } }).catch(function (e) { if (e && e.code === "tools_unavailable") return plainCall(); throw e; });
      }
      return plainCall();
    }).then(function (res) { update(res.text); finish(res.truncated ? "Answer cut short. Try a narrower question." : ""); }, onErr);
  }
  function inlineMd(s) {
    return s.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`([^`]+)`/g, '<kbd class="ps">$1</kbd>')
      .replace(/\[\[pin:([a-z0-9-]+)\|([^\]]+)\]\]/g, function (m, id, label) { var p = poiById(id); return p && !poiLocked(p) ? '<b>' + label + '</b> <button type="button" class="pinchip" data-pin="' + id + '">Show on map</button>' : "<b>" + label + "</b>"; })
      .replace(/\|\|(.+?)\|\|/g, '<span class="spoil" data-kind="secret">$1</span>');
  }
  var COMP_TITLES = { "story ch 1 companion": "story-1", "story ch 2 companion": "story-2", "story ch 3 companion": "story-3", "story ch 4 companion": "story-4", "story ch 5 companion": "story-5", "leonida map": "map" };
  function renderMd(el, text) {
    var lines = esc(text).split(/\n/), html = "", inList = false;
    lines.forEach(function (raw) {
      var line = raw.trim();
      var h = line.match(/^#{1,3}\s+(.+)$/);
      if (h) {
        if (inList) { html += "</ul>"; inList = false; }
        var title = h[1].replace(/\*\*/g, "").trim(), c = null, low = title.toLowerCase();
        CH.forEach(function (x) { if (!c && low.indexOf(x.title.toLowerCase().replace(/&/g, "&amp;")) >= 0) c = x; });
        var cid = c ? c.id : COMP_TITLES[low.replace(/&amp;/g, "&")];
        html += "<h3>" + (cid ? '<span class="n">' + (c ? pad2(c.num) : cid === "map" ? "MAP" : "S" + cid.slice(-1)) + '</span><a href="#' + cid + '">' + inlineMd(title) + "</a>" : inlineMd(title)) + "</h3>";
        return;
      }
      var li = line.match(/^(?:[-*•]|\d+[.)])\s+(.+)$/);
      if (li) { if (!inList) { html += "<ul>"; inList = true; } html += "<li>" + inlineMd(li[1]) + "</li>"; return; }
      if (inList) { html += "</ul>"; inList = false; }
      if (line) html += "<p>" + inlineMd(line) + "</p>";
    });
    if (inList) html += "</ul>";
    el.innerHTML = html;
    applySpoilers(el, "ai");
    bindAnswer(el);
  }

