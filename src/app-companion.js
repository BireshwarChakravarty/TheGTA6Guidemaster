  /* ================================================================== Story chapter companions */
  var COMP_IMG = { 1: "beginner", 2: "strangers", 3: "start", 4: "vehicles", 5: "endings" };
  var COMP_SECTIONS = [
    { id: "missions", label: "Main missions" },
    { id: "side", label: "Side & optional" },
    { id: "robbery", label: "Robberies", cats: ["robbery", "gang-op"] },
    { id: "loot", label: "Loot & stashes", cats: ["stash", "weapon", "collectible"] },
    { id: "cars", label: "Cars to grab", cats: ["vehicle"] },
    { id: "explore", label: "Explore & fun", cats: ["activity", "landmark", "stranger", "shop"] },
    { id: "secrets", label: "Secrets", cats: ["secret"] }
  ];
  var compRevealed = {};
  function compData(n) { return (W.missions || {})[n] || { summary: "", missions: [] }; }
  function missionKey(n, m) { return "mission:sec-story-chapter-" + n + ":" + m.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
  function compCounts(n) {
    var ms = compData(n).missions, done = ms.filter(function (m) { return state.checks[missionKey(n, m)]; }).length;
    return { total: ms.length, done: done };
  }
  function renderCompanion(main, n) {
    var d = compData(n), locked = n > state.progress && !compRevealed[n];
    var cc = compCounts(n);
    var html = '<section class="ch-hero grain"><div class="bg" aria-hidden="true">' + picture(COMP_IMG[n], "", true) + "</div>" +
      '<div class="wrap"><div class="crumbs"><a href="#home">Home</a><span>/</span><a href="#story">Story</a><span>/</span><span>Chapter ' + n + "</span></div>" +
      '<span class="eyebrow" style="color:var(--sun-2)">Story companion · Chapter ' + n + " of 5</span>" +
      '<h1 class="ch-title"><span class="ln"><span>Chapter ' + n + '</span></span><span class="ln"><span class="grad-text">Companion</span></span></h1>' +
      '<p class="ch-intro">' + (locked ? "Everything for this chapter is hidden by your Spoiler Shield." : esc(d.summary || "Every mission step by step, plus the robberies, loot, cars, secrets and fun that open up in this chapter.")) + "</p>" +
      '<div class="chips"><span class="chip"><i></i>' + cc.done + " / " + cc.total + ' missions done</span><span class="chip"><i style="background:var(--sun-2)"></i>Shield: ' + esc(LEVELS[state.progress - 1].label) + "</span></div>" +
      '<div class="comp-steps">' + [1, 2, 3, 4, 5].map(function (k) { return '<a href="#story-' + k + '" class="' + (k === n ? "on" : "") + (k > state.progress ? " lock" : "") + '">Ch ' + k + "</a>"; }).join("") + "</div></div></section>";
    html += '<div class="wrap">';
    if (locked) {
      html += '<div class="comp-gate"><div class="spoil-cover" style="position:relative;min-height:260px;border-radius:20px"><span class="pill"><i></i>Spoiler · Chapter ' + n + ' · <em>Reveal</em></span><span class="sub">Your shield is set to ' + esc(LEVELS[state.progress - 1].label) + ". Reveal to see every mission, robbery, car and secret from Chapter " + n + ", or move the shield in the top bar.</span></div></div>";
      html += footer() + "</div>";
      main.innerHTML = html;
      $(".comp-gate .spoil-cover", main).onclick = function () { compRevealed[n] = true; renderCompanion(main, n); };
      return;
    }
    var pois = (W.pois || []).filter(function (p) { return (p.chapter || 0) === n; });
    var mains = d.missions.filter(function (m) { return m.type === "main"; }), sides = d.missions.filter(function (m) { return m.type !== "main"; });
    var secs = [];
    COMP_SECTIONS.forEach(function (s) {
      var body = "", count = 0;
      if (s.id === "missions") { count = mains.length; body = missionCards(n, mains); }
      else if (s.id === "side") {
        var strangers = pois.filter(function (p) { return p.cat === "stranger"; });
        count = sides.length; body = missionCards(n, sides);
      } else {
        var list = pois.filter(function (p) { return s.cats.indexOf(p.cat) >= 0; });
        count = list.length; body = poiCards(list);
      }
      if (!count) return;
      secs.push({ id: "comp-" + n + "-" + s.id, label: s.label, count: count, body: body });
    });
    html += '<div class="ch-body"><aside class="spy" aria-label="In this chapter"><span class="eyebrow">Chapter ' + n + '</span><nav><span class="ind" aria-hidden="true"></span>' +
      secs.map(function (s) { return '<a href="#story-' + n + '" data-sec="' + s.id + '">' + esc(s.label) + ' <span class="spy-n">' + s.count + "</span></a>"; }).join("") + "</nav></aside><div class=\"ch-main\">" +
      '<nav class="chipbar" aria-label="Sections">' + secs.map(function (s) { return '<a href="#story-' + n + '" data-sec="' + s.id + '">' + esc(s.label) + "</a>"; }).join("") + "</nav>";
    if (!secs.length) html += '<div class="empty">Companion data for this chapter is still being compiled.</div>';
    secs.forEach(function (s) { html += '<section class="sec reveal" id="' + s.id + '"><h2>' + esc(s.label) + ' <span class="tag">' + s.count + "</span></h2>" + s.body + "</section>"; });
    var prev = n > 1 ? n - 1 : 0, next = n < 5 ? n + 1 : 0;
    html += '<div class="pn">' + (prev ? '<a href="#story-' + prev + '">' + thumb(COMP_IMG[prev]) + "<small>← Chapter " + prev + "</small><b>Companion</b></a>" : '<a href="#story">' + thumb("story") + "<small>← Story</small><b>Walkthrough overview</b></a>") +
      (next ? '<a class="next" href="#story-' + next + '">' + thumb(COMP_IMG[next]) + "<small>Chapter " + next + " →</small><b>Companion</b></a>" : '<a class="next" href="#endings">' + thumb("endings") + "<small>Next →</small><b>Endings</b></a>") + "</div>";
    html += "</div></div>" + footer() + "</div>";
    main.innerHTML = html;
    applySpoilers(main, "comp" + n);
    bindChecks(main);
    bindSpy(main);
    $$("[data-map]", main).forEach(function (b) { b.onclick = function () { showOnMap(b.dataset.map); }; });
    $$(".mc-card > summary", main).forEach(function (s) { s.addEventListener("click", function () { var det = s.parentNode; if (!det.open) setTimeout(function () { det.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" }); }, 50); }); });
  }
  function charPills(c) {
    return String(c || "").split(/\s*(?:&|and|,|\/)\s*/).filter(Boolean).map(function (x) {
      x = x.trim(); var cls = /jason/i.test(x) ? "j" : /lucia/i.test(x) ? "l" : "b";
      return '<span class="who who-' + cls + '">' + esc(x) + "</span>";
    }).join("");
  }
  function missionCards(n, ms) {
    return '<div class="mcards">' + ms.map(function (m, i) {
      var key = missionKey(n, m);
      var meta = [m.giver ? "Giver: " + esc(m.giver) : "", m.start ? "Starts: " + esc(m.start) : ""].filter(Boolean).join(" · ");
      return '<details class="mc-card"><summary><label class="tick" onclick="event.stopPropagation()"><input type="checkbox" class="track" data-key="' + esc(key) + '"><span class="tick-box" aria-hidden="true"></span><span class="sr">Mark ' + esc(m.name) + ' done</span></label>' +
        '<span class="mc-n">' + String(i + 1).padStart(2, "0") + '</span><span class="mc-t"><b>' + esc(m.name) + "</b>" + (meta ? "<small>" + meta + "</small>" : "") + "</span>" +
        '<span class="mc-tags">' + charPills(m.character) + (m.type && m.type !== "main" ? '<span class="who who-o">' + esc(m.type) + "</span>" : "") + (m.missable ? '<span class="who who-x">Missable</span>' : "") + "</span><span class=\"mc-chev\" aria-hidden=\"true\"></span></summary>" +
        '<div class="mc-body">' +
          (m.steps && m.steps.length ? '<ol class="steps">' + m.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" : "") +
          (m.choices && m.choices.length ? m.choices.map(function (c) { return '<p class="note note-conflict"><b>Choice</b> ' + esc(c) + "</p>"; }).join("") : "") +
          (m.tips && m.tips.length ? m.tips.map(function (t) { return '<p class="note note-tip"><b>Tip</b> ' + esc(t) + "</p>"; }).join("") : "") +
          (m.missable ? '<p class="note note-warn"><b>Missable</b> ' + esc(m.missable) + "</p>" : "") +
          '<div class="mc-foot">' + (m.rewards ? "<span><b>Rewards</b> " + esc(m.rewards) + "</span>" : "") + (m.trophy ? "<span><b>Trophy</b> " + esc(m.trophy) + "</span>" : "") + "</div>" +
        "</div></details>";
    }).join("") + "</div>";
  }
  function poiCards(list) {
    return '<div class="pcards">' + list.map(function (p) {
      var c = CAT[p.cat] || CAT.landmark, hide = p.secret && !state.autoSecrets;
      var inner = (p.loot ? '<p class="pc-loot"><b>Loot</b> ' + esc(p.loot) + "</p>" : "") + (p.details ? "<p>" + esc(p.details) + "</p>" : "");
      return '<article class="pcard" style="--c:' + c.color + '"><header><i>' + c.glyph + '</i><div><b>' + (hide ? '<span class="spoil" data-kind="secret">' + esc(p.name) + "</span>" : esc(p.name)) + "</b><small>" + esc((p.area ? p.area + " · " : "") + (REGION_NAMES[p.region] || "")) + "</small></div></header>" +
        (hide ? '<div class="spoil spoil-block" data-kind="secret" data-label="' + esc(p.area || "Secret") + '">' + inner + "</div>" : inner) +
        '<footer><label class="tick"><input type="checkbox" class="track" data-key="' + esc(poiKey(p)) + '"><span class="tick-box" aria-hidden="true"></span><span class="sr">Found</span></label><span>Found</span>' + (p.x != null ? '<button type="button" class="btn btn-sm" data-map="' + esc(p.id) + '">Show on map</button>' : "") + "</footer></article>";
    }).join("") + "</div>";
  }

