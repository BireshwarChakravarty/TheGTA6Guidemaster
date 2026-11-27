/* The GTA VI Guidemaster — app shell, login, spoiler shield, search/Ask, progress sync. */
(function () {
  "use strict";
  var G = window.GUIDE;
  var CH = G.chapters;
  var byId = {}; CH.forEach(function (c) { byId[c.id] = c; });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function lsGet(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var LEVELS = [
    { v: 1, label: "Story Ch 1" }, { v: 2, label: "Story Ch 2" }, { v: 3, label: "Story Ch 3" },
    { v: 4, label: "Story Ch 4" }, { v: 5, label: "Story Ch 5" }, { v: 6, label: "Story finished" }
  ];
  function levelName(v) { return v >= 6 ? "the finale" : "story Chapter " + v; }

  var TIPS = [
    "Bank your cash. You can only carry $20,000, and you lose it all if you're Wasted or Busted.",
    "Press L3 + R3 to locate nearby sounds. Random events hide behind them.",
    "Turn Motion Blur down to 0–1 in Display settings for a much clearer image at 30 fps.",
    "Fishing is the fastest way to train Focus: about +10 per catch.",
    "Driving off a bridge into the water is the quickest way to lose the cops.",
    "Irredeemable is permanent. Keep your Criminal Profile clean.",
    "Hold Right on the D-pad for partner commands: distraction, Wait In, Follow Me.",
    "Scan every new car with WAiNK. 100% needs 200 base models.",
    "Cheats unlock only after the story, and they disable trophies and saving.",
    "Save manually before every chapter finale. There's no mission replay."
  ];

  /* ------------------------------------------------------------------ Artwork */
  var IMG_BASE = "assets/img/";
  function imgSrc(name, small) { return IMG_BASE + name + (small ? "-sm" : "") + ".webp"; }
  function picture(name, alt, eager) {
    return '<img src="' + imgSrc(name) + '" srcset="' + imgSrc(name, true) + ' 720w, ' + imgSrc(name) + ' 1600w" sizes="100vw" alt="' + esc(alt || "") + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }
  function thumb(name, alt) { return '<img src="' + imgSrc(name, true) + '" alt="' + esc(alt || "") + '" loading="lazy" decoding="async">'; }
  var TICK_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>';
  /* ------------------------------------------------------------------ State & storage */
  var DEFAULTS = { v: 1, progress: 1, autoSecrets: false, console: "", checks: {}, read: {}, asked: [] };
  var state = clone(DEFAULTS);
  var session = { mode: "guest", name: "Guest", id: null, avatar: null };
  var store = null;
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function normalize(s) {
    var o = clone(DEFAULTS);
    if (s && typeof s === "object") {
      var p = Number(s.progress); if (p >= 1 && p <= 6) o.progress = Math.round(p);
      o.autoSecrets = !!s.autoSecrets;
      if (s.console === "ps5" || s.console === "xbox") o.console = s.console;
      if (s.checks && typeof s.checks === "object") Object.keys(s.checks).forEach(function (k) { if (s.checks[k] === true) o.checks[String(k).slice(0, 120)] = true; });
      if (s.read && typeof s.read === "object") Object.keys(s.read).forEach(function (k) { if (byId[k]) o.read[k] = true; });
      if (Array.isArray(s.asked)) o.asked = s.asked.filter(function (a) { return a && typeof a.q === "string"; }).slice(0, 20).map(function (a) { return { q: a.q.slice(0, 300), t: Number(a.t) || 0 }; });
    }
    return o;
  }

  function LocalStore(key) {
    return {
      kind: "local",
      load: function () { return Promise.resolve(normalize(lsGet(key))); },
      save: function (s) { lsSet(key, s); return Promise.resolve(); }
    };
  }
  function AccountStore(db, uid) {
    var ref = db.doc("data/users/" + uid + "/guide-state");
    var cacheKey = "gm:acct:" + uid, failed = false;
    return {
      kind: "account",
      load: function () {
        var cached = lsGet(cacheKey);
        return new Promise(function (resolve) {
          var done = false;
          var timer = setTimeout(function () { if (!done) { done = true; resolve(normalize(cached)); } }, 10000);
          ref.get().then(function (snap) {
            if (done) return; done = true; clearTimeout(timer);
            var d = snap && snap.exists ? snap.data() : null;
            var raw = d && typeof d.json === "string" ? safeParse(d.json) : null;
            resolve(normalize(raw || cached));
          }, function () { if (!done) { done = true; clearTimeout(timer); resolve(normalize(cached)); } });
        });
      },
      save: function (s) {
        lsSet(cacheKey, s);
        return ref.set({ json: JSON.stringify(s), updatedAt: new Date().toISOString() }).catch(function (e) {
          if (!failed) { failed = true; toast("Couldn't sync to your account, so progress is saved in this browser instead."); }
        });
      }
    };
  }
  function safeParse(t) { try { return JSON.parse(t); } catch (e) { return null; } }
  var saveTimer = null;
  function persist() {
    if (!store) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { store.save(clone(state)); }, 700);
  }

  /* ------------------------------------------------------------------ Local profiles (offline / GitHub Pages) */
  function profiles() { return lsGet("gm:profiles") || {}; }
  function randomSalt() {
    var a = new Uint8Array(12);
    (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach(function (_, i) { a[i] = Math.random() * 256; });
    return Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }
  function hashPass(salt, pass) {
    var text = salt + "|" + pass;
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
      });
    }
    var h = 5381; for (var i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
    return Promise.resolve("djb2-" + (h >>> 0).toString(16));
  }

  /* ------------------------------------------------------------------ Login gate */
  var claudeUser = null, claudeDb = null, claudeSample = null;
  function useCap(name) {
    if (!window.claude || typeof window.claude.use !== "function") return Promise.resolve(null);
    return window.claude.use(name).catch(function () { return null; });
  }

  function showGate() {
    var gate = document.createElement("div");
    gate.className = "gate";
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-label", "Sign in to the Guidemaster");
    gate.innerHTML =
      '<div class="gate-bg grain" aria-hidden="true">' + picture("login", "", true) + "</div>" +
      '<div class="gate-inner">' +
        '<div class="collage" aria-hidden="true">' +
          '<div class="panel p1">' + thumb("story") + '<span class="cap">Chapter one</span></div>' +
          '<div class="panel p2">' + thumb("wanted") + '<span class="cap">Six stars</span></div>' +
          '<div class="panel p3">' + thumb("world") + '<span class="cap">Leonida</span></div>' +
        "</div>" +
        '<div class="gate-card"><div class="wordmark">Guide<b>master</b></div>' +
          '<h1>Your all-in-one GTA VI field guide.</h1>' +
          '<p class="lede">Settings, every mission, secrets, cheats and trophies, with a spoiler shield that keeps the story yours.</p>' +
          '<div class="consoles" role="radiogroup" aria-label="Which console do you play on?"><span class="eyebrow">I play on</span>' +
            '<button type="button" role="radio" data-c="ps5"><span class="cg">' + CONSOLE_ICON.ps5 + '</span><b>PlayStation 5</b><small>✕ ○ □ △ · L1 R1</small></button>' +
            '<button type="button" role="radio" data-c="xbox"><span class="cg">' + CONSOLE_ICON.xbox + '</span><b>Xbox Series X|S</b><small>A B X Y · LB RB</small></button></div>' +
          '<div id="gate-body"><p class="msg">Checking for your account…</p></div>' +
          '<p class="fine">Unofficial fan guide. Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.</p>' +
        "</div>" +
      "</div>" +
      '<div class="loadbar"><span class="pct" id="gate-pct">00%</span><p class="tip" id="gate-tip"></p><div class="track"><i></i></div></div>';
    document.body.appendChild(gate);
    pickedConsole = lsGet("gm:console") === "xbox" ? "xbox" : "ps5";
    var syncPick = function () { $$(".consoles button", gate).forEach(function (b) { b.setAttribute("aria-checked", b.dataset.c === pickedConsole); }); };
    $$(".consoles button", gate).forEach(function (b) { b.onclick = function () { pickedConsole = b.dataset.c; lsSet("gm:console", pickedConsole); syncPick(); }; });
    syncPick();
    var ti = Math.floor(Math.random() * TIPS.length), tipEl = $("#gate-tip", gate);
    function nextTip() { tipEl.innerHTML = "<b>TIP</b>" + esc(TIPS[ti++ % TIPS.length]); tipEl.style.animation = "none"; void tipEl.offsetWidth; tipEl.style.animation = ""; }
    nextTip();
    var tipTimer = setInterval(nextTip, 5200);
    var pct = 0, pctEl = $("#gate-pct", gate);
    var pctTimer = setInterval(function () { pct = Math.min(100, pct + Math.ceil((100 - pct) / 6)); pctEl.textContent = String(pct).padStart(2, "0") + "%"; if (pct >= 100) clearInterval(pctTimer); }, 120);
    gate._cleanup = function () { clearInterval(tipTimer); clearInterval(pctTimer); };

    useCap("user").then(function (u) {
      claudeUser = u;
      if (!u) return null;
      return u.id().then(function (id) { return id ? u.me().then(function (me) { return { id: id, me: me }; }) : null; }, function () { return null; });
    }).then(function (acct) {
      if (acct) return renderAccountGate(gate, acct);
      renderLocalGate(gate);
    });
  }

  function renderAccountGate(gate, acct) {
    var body = $("#gate-body", gate);
    var name = (acct.me && acct.me.name) || "";
    body.innerHTML = '<div class="acct"><img alt="" id="gate-av"><div><b id="gate-name"></b><span>Signed in with Claude. Your progress syncs wherever you open the guide.</span></div></div>' +
      '<button class="btn btn-primary btn-block" id="gate-enter">Enter Leonida <span class="arr">→</span></button>' +
      '<div class="or">or</div><button class="btn btn-block btn-sm" id="gate-local">Use a profile saved in this browser</button>';
    $("#gate-name", body).textContent = name || "Signed in";
    if (acct.me && acct.me.avatarUrl) $("#gate-av", body).src = acct.me.avatarUrl; else $("#gate-av", body).remove();
    $("#gate-enter", body).onclick = function () {
      this.disabled = true; this.textContent = "Loading your progress…";
      useCap("db").then(function (db) {
        claudeDb = db;
        session = { mode: "account", name: name || "Player", id: acct.id, avatar: acct.me && acct.me.avatarUrl };
        store = db ? AccountStore(db, acct.id) : LocalStore("gm:state:acct:" + acct.id);
        return store.load();
      }).then(function (s) { state = s; leaveGate(gate); });
    };
    $("#gate-local", body).onclick = function () { renderLocalGate(gate, true); };
    setTimeout(function () { var b = $("#gate-enter", body); if (b) b.focus(); }, 500);
  }

  function renderLocalGate(gate, fromAccount) {
    var body = $("#gate-body", gate);
    var last = lsGet("gm:session");
    var profs = profiles();
    if (last && profs[last] && !fromAccount) {
      body.innerHTML = '<div class="acct"><span class="av" aria-hidden="true"></span><div><b></b><span>Welcome back. Your profile is saved in this browser.</span></div></div>' +
        '<button class="btn btn-primary btn-block" id="gate-cont">Continue <span class="arr">→</span></button><div class="or">or</div><button class="btn btn-block btn-sm" id="gate-switch">Switch profile</button>';
      $(".acct b", body).textContent = profs[last].name;
      $(".acct .av", body).textContent = profs[last].name.charAt(0).toUpperCase();
      $("#gate-cont", body).onclick = function () { enterLocal(gate, last, profs[last].name); };
      $("#gate-switch", body).onclick = function () { lsDel("gm:session"); renderLocalGate(gate); };
      setTimeout(function () { var b = $("#gate-cont", body); if (b) b.focus(); }, 500);
      return;
    }
    var hasProfiles = Object.keys(profs).length > 0;
    body.innerHTML =
      '<div class="seg" role="tablist"><span class="knob" aria-hidden="true"></span><button role="tab" id="tab-in">Sign in</button><button role="tab" id="tab-new">Create profile</button></div>' +
      '<form id="gate-form" novalidate><div class="field"><label for="g-user">Player name</label><input id="g-user" autocomplete="username" maxlength="24" required placeholder="e.g. LuciaFan305"></div>' +
      '<div class="field"><label for="g-pass">Passcode</label><input id="g-pass" type="password" autocomplete="current-password" minlength="4" maxlength="64" required placeholder="4+ characters"></div>' +
      '<p class="msg" id="g-msg" role="status"></p><button class="btn btn-primary btn-block" id="g-go" type="submit"></button></form>' +
      '<div class="or">or</div><button class="btn btn-block btn-sm" id="g-guest">Continue as guest</button>' +
      '<p class="fine">Profiles and progress are saved in this browser.' + (claudeUser ? "" : " Open the hosted version while signed in to Claude to sync across devices.") + "</p>";
    var mode = hasProfiles ? "in" : "new";
    function setMode(m) {
      mode = m;
      $(".seg", body).classList.toggle("right", m === "new");
      $("#tab-in", body).setAttribute("aria-selected", m === "in");
      $("#tab-new", body).setAttribute("aria-selected", m === "new");
      $("#g-go", body).innerHTML = (m === "in" ? "Sign in" : "Create profile &amp; enter") + ' <span class="arr">→</span>';
      $("#g-pass", body).setAttribute("autocomplete", m === "in" ? "current-password" : "new-password");
      $("#g-msg", body).textContent = "";
    }
    setMode(mode);
    $("#tab-in", body).onclick = function () { setMode("in"); };
    $("#tab-new", body).onclick = function () { setMode("new"); };
    $("#g-guest", body).onclick = function () {
      session = { mode: "guest", name: "Guest", id: null, avatar: null };
      store = LocalStore("gm:state:guest");
      store.load().then(function (s) { state = s; leaveGate(gate); });
    };
    $("#gate-form", body).onsubmit = function (e) {
      e.preventDefault();
      var name = $("#g-user", body).value.trim(), pass = $("#g-pass", body).value, msg = $("#g-msg", body);
      if (name.length < 2) { msg.textContent = "Enter a player name of at least 2 characters."; return; }
      if (pass.length < 4) { msg.textContent = "Passcodes need at least 4 characters."; return; }
      var key = name.toLowerCase(), all = profiles();
      if (mode === "in") {
        if (!all[key]) { msg.textContent = "No profile with that name in this browser. Create one instead."; return; }
        hashPass(all[key].salt, pass).then(function (h) {
          if (h !== all[key].hash) { msg.textContent = "That passcode doesn't match. Try again."; return; }
          enterLocal(gate, key, all[key].name);
        });
      } else {
        if (all[key]) { msg.textContent = "That name is taken in this browser. Sign in instead."; return; }
        var salt = randomSalt();
        hashPass(salt, pass).then(function (h) {
          all[key] = { name: name, salt: salt, hash: h, created: Date.now() };
          lsSet("gm:profiles", all);
          enterLocal(gate, key, name);
        });
      }
    };
    setTimeout(function () { var i = $("#g-user", body); if (i) i.focus(); }, 500);
  }
  function enterLocal(gate, key, name) {
    lsSet("gm:session", key);
    session = { mode: "local", name: name, id: key, avatar: null };
    store = LocalStore("gm:state:" + key);
    store.load().then(function (s) { state = s; leaveGate(gate); });
  }
  function leaveGate(gate) {
    gate._cleanup && gate._cleanup();
    state.console = pickedConsole; persist();
    setConsole(state.console);
    buildApp();
    requestAnimationFrame(function () { gate.classList.add("leaving"); });
    setTimeout(function () { gate.remove(); }, 900);
  }

  /* ------------------------------------------------------------------ App shell */
  var ICON = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>'
  };
  function buildApp() {
    var bar = document.createElement("header");
    bar.className = "topbar";
    bar.innerHTML =
      '<a class="wordmark" href="#home" aria-label="Guidemaster home">Guide<b>master</b></a>' +
      '<nav class="nav" aria-label="Main"><a href="#home" data-r="home">Home</a><button type="button" id="guide-btn" aria-expanded="false">Guide ' + ICON.chev + '</button><a href="#map" data-r="map">Map</a><a href="#story" data-r="story">Story</a><a href="#ask" data-r="ask">Ask</a><a href="#trophies" data-r="trophies">Trophies</a></nav>' +
      '<span class="spacer"></span>' +
      '<button type="button" class="cmdk" id="cmdk" aria-label="Ask the guide">' + ICON.search + '<span>Ask anything</span><kbd>⌘K</kbd></button>' +
      '<div class="shield" title="Spoiler Shield: story content past this point stays masked">' + ICON.shield +
        '<label class="sr" for="shield-sel">I am on</label><select id="shield-sel">' + LEVELS.map(function (l) { return '<option value="' + l.v + '">' + l.label + "</option>"; }).join("") + "</select></div>" +
      '<button type="button" class="icon-btn" id="grid-btn" aria-label="All guide chapters" aria-expanded="false">' + ICON.grid + "</button>" +
      '<button type="button" class="avatar" id="av-btn" aria-label="Account menu" aria-haspopup="true" aria-expanded="false"></button>';
    document.body.appendChild(bar);
    var main = document.createElement("main"); main.id = "main"; main.tabIndex = -1;
    document.body.appendChild(main);
    var extras = document.createElement("div");
    extras.innerHTML = '<div class="scrollbar" id="scrollbar" aria-hidden="true"><i></i></div><div class="routebar" id="routebar" aria-hidden="true"></div>' +
      '<button type="button" class="fab" id="fab" aria-label="Back to top"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" class="fab-bg"/><circle cx="22" cy="22" r="19" class="fab-fg" id="fab-ring"/></svg><span>↑</span></button>' +
      '<nav class="tabbar" aria-label="Quick navigation"><a href="#home" data-r="home">' + TAB_ICON.home + '<span>Home</span></a><a href="#map" data-r="map">' + TAB_ICON.map + '<span>Map</span></a><a href="#story" data-r="story">' + TAB_ICON.story + '<span>Story</span></a><a href="#ask" data-r="ask">' + TAB_ICON.ask + '<span>Ask</span></a><button type="button" id="tab-more">' + TAB_ICON.grid + "<span>Guide</span></button></nav>";
    Array.prototype.slice.call(extras.children).forEach(function (el) { document.body.appendChild(el); });
    $("#fab").onclick = function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); };
    $("#tab-more").onclick = toggleMega;

    var av = $("#av-btn");
    if (session.avatar) { var img = document.createElement("img"); img.alt = ""; img.src = session.avatar; av.appendChild(img); }
    else { var sp = document.createElement("span"); sp.textContent = (session.name || "G").charAt(0).toUpperCase(); av.appendChild(sp); }
    av.onclick = toggleUserMenu;

    var sel = $("#shield-sel");
    sel.value = String(state.progress);
    sel.onchange = function () {
      state.progress = Number(sel.value); persist();
      refreshMasks(document);
      toast("Spoiler Shield: " + LEVELS[state.progress - 1].label + ". Anything later stays masked.");
    };
    $("#cmdk").onclick = function () { openPalette(); };
    $("#guide-btn").onclick = toggleMega;
    $("#grid-btn").onclick = toggleMega;
    document.addEventListener("keydown", function (e) {
      var t = e.target, typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT");
      if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); openPalette(); }
      if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey && !$("#palette")) {
        if (e.key === "]" || e.key === "[") { var nb = $(e.key === "]" ? ".pn a.next" : ".pn a:not(.next)"); if (nb) { e.preventDefault(); nb.click(); } }
        if (e.key === "m") go("map");
        if (e.key === "h") go("home");
        if (e.key === "?") openPalette("?");
      }
      if (e.key === "Escape") { closeMega(); closeUserMenu(); closePalette(); }
    });
    var ringLen = 2 * Math.PI * 19;
    var onScroll = function () {
      bar.classList.toggle("solid", window.scrollY > 40 || !!$("#mega"));
      var max = document.documentElement.scrollHeight - window.innerHeight, f = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      $("#scrollbar i").style.transform = "scaleX(" + f.toFixed(4) + ")";
      $("#fab").classList.toggle("show", window.scrollY > 700);
      $("#fab-ring").style.strokeDasharray = ringLen.toFixed(1); $("#fab-ring").style.strokeDashoffset = (ringLen * (1 - f)).toFixed(1);
    };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    window.addEventListener("hashchange", function () { closeMega(); route(true); });
    bindPointerFx();
    buildIndex();
    route(false);
    useCap("sample").then(function (s) { claudeSample = s; var m = $("#ask-mode"); if (m) setAskMode(m); });
  }

  function toggleMega() { if ($("#mega")) closeMega(); else openMega(); }
  function openMega() {
    var m = document.createElement("div"); m.className = "mega"; m.id = "mega";
    m.innerHTML = '<div class="mega-grid"><a href="#ask" style="animation-delay:0ms">' + thumb("ask") + '<span class="n">?</span><b>Ask the Guide</b></a><a href="#map">' + thumb("world") + '<span class="n">MAP</span><b>Interactive map</b></a>' + [1, 2, 3, 4, 5].map(function (k) { return '<a href="#story-' + k + '">' + thumb(COMP_IMG[k]) + '<span class="n">STORY CH ' + k + "</span><b>Chapter " + k + " companion</b></a>"; }).join("") + CH.map(function (c, i) {
      return '<a href="#' + c.id + '" style="animation-delay:' + (i * 18) + 'ms">' + thumb(c.id) + '<span class="n">' + pad2(c.num) + "</span><b>" + esc(c.title) + "</b></a>";
    }).join("") + "</div>";
    m.addEventListener("click", function (e) { if (e.target === m) closeMega(); });
    document.body.appendChild(m);
    $("#guide-btn").setAttribute("aria-expanded", "true"); $("#grid-btn").setAttribute("aria-expanded", "true");
    $(".topbar").classList.add("solid");
    document.documentElement.style.overflow = "hidden";
  }
  function closeMega() {
    var m = $("#mega"); if (!m) return;
    m.remove(); document.documentElement.style.overflow = "";
    $("#guide-btn").setAttribute("aria-expanded", "false"); $("#grid-btn").setAttribute("aria-expanded", "false");
    $(".topbar").classList.toggle("solid", window.scrollY > 40);
  }
  function pad2(n) { return String(n).padStart(2, "0"); }

  function toggleUserMenu() { if ($("#user-menu")) closeUserMenu(); else openUserMenu(); }
  function closeUserMenu() { var m = $("#user-menu"); if (m) { m.remove(); $("#av-btn").setAttribute("aria-expanded", "false"); } }
  function openUserMenu() {
    var m = document.createElement("div"); m.className = "menu-pop"; m.id = "user-menu";
    var where = session.mode === "account" ? "Signed in with Claude. Progress syncs to your account." : session.mode === "local" ? "Local profile. Progress is saved in this browser." : "Guest. Progress is saved in this browser.";
    m.innerHTML = '<div class="who"></div><div class="where">' + esc(where) + "</div>" +
      '<div class="row"><span>Console</span><span class="seg mini' + (state.console === "xbox" ? " right" : "") + '"><span class="knob" aria-hidden="true"></span><button type="button" data-c="ps5" aria-selected="' + (state.console !== "xbox") + '">PS5</button><button type="button" data-c="xbox" aria-selected="' + (state.console === "xbox") + '">Xbox</button></span></div>' +
      '<label class="row" for="opt-secrets">Auto-reveal secrets &amp; Easter eggs <span class="tick"><input type="checkbox" id="opt-secrets"' + (state.autoSecrets ? " checked" : "") + '><span class="tick-box">' + TICK_SVG + "</span></span></label>" +
      '<div class="row"><span>Trophies tracked</span><b class="eyebrow" style="color:var(--text)">' + countChecks("trophy:") + " / 54</b></div>" +
      '<button class="btn btn-sm" id="opt-reset">Reset my progress</button>' +
      '<button class="btn btn-sm" id="opt-out">' + (session.mode === "account" ? "Use a local profile instead" : "Sign out") + "</button>";
    $(".who", m).textContent = session.name;
    $(".topbar").appendChild(m);
    $("#av-btn").setAttribute("aria-expanded", "true");
    $$(".seg.mini button", m).forEach(function (b) { b.onclick = function () { state.console = b.dataset.c; lsSet("gm:console", state.console); persist(); setConsole(state.console); closeUserMenu(); route(false); toast((state.console === "xbox" ? "Xbox" : "PS5") + " buttons on. Every prompt in the guide now matches your controller."); }; });
    $("#opt-secrets", m).onchange = function () { state.autoSecrets = this.checked; persist(); refreshMasks(document); };
    var armed = false;
    $("#opt-reset", m).onclick = function () {
      if (!armed) { armed = true; this.textContent = "Tap again to erase checklists and history"; return; }
      state = clone(DEFAULTS); persist(); closeUserMenu(); $("#shield-sel").value = "1"; route(false); toast("Progress reset.");
    };
    $("#opt-out", m).onclick = function () { lsDel("gm:session"); location.hash = "#home"; location.reload(); };
    setTimeout(function () { document.addEventListener("click", outside); }, 0);
    function outside(e) { if (!e.target.closest("#user-menu") && !e.target.closest("#av-btn")) { closeUserMenu(); document.removeEventListener("click", outside); } }
  }

  /* Magnetic buttons and tilting cards (pointer devices only) */
  function bindPointerFx() {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.addEventListener("pointermove", function (e) {
      var b = e.target.closest && e.target.closest(".btn-primary, .ctas .btn");
      if (b) { var r = b.getBoundingClientRect(); b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) / r.width * 10).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) / r.height * 8).toFixed(1) + "px)"; }
      var c = e.target.closest && e.target.closest(".card");
      if (c) { var q = c.getBoundingClientRect(), x = (e.clientX - q.left) / q.width - .5, y = (e.clientY - q.top) / q.height - .5; c.style.transform = "perspective(900px) rotateX(" + (-y * 5).toFixed(2) + "deg) rotateY(" + (x * 5).toFixed(2) + "deg) translateY(-3px)"; }
    }, { passive: true });
    document.addEventListener("pointerout", function (e) {
      var b = e.target.closest && e.target.closest(".btn-primary, .ctas .btn, .card");
      if (b && !b.contains(e.relatedTarget)) b.style.transform = "";
    });
  }

  /* ------------------------------------------------------------------ Routing */
  var pendingQuestion = null, pendingSection = null, morphFrom = null;
  function go(r) { if (location.hash === "#" + r) route(true); else location.hash = "#" + r; }
  document.addEventListener("click", function (e) {
    var card = e.target.closest && e.target.closest(".card, .hub, .pn a, .mega a, .hg .side");
    morphFrom = card ? card.querySelector("img") : null;
  }, true);
  function route(animated) {
    var r = (location.hash || "#home").slice(1);
    var comp = /^story-([1-5])$/.exec(r);
    if (r !== "home" && r !== "ask" && r !== "map" && !comp && !byId[r]) r = "home";
    var run = function () {
      if (morphFrom) morphFrom.style.viewTransitionName = "";
      var main = $("#main");
      if (r !== "map") { document.body.classList.remove("on-map"); if (leafletMap) { leafletMap.remove(); leafletMap = null; } }
      if (r === "home") renderHome(main);
      else if (r === "ask") renderAsk(main);
      else if (r === "map") renderMap(main);
      else if (comp) renderCompanion(main, Number(comp[1]));
      else renderChapter(main, byId[r]);
      var rb = $("#routebar"); if (rb) { rb.classList.toggle("go", false); void rb.offsetWidth; rb.classList.toggle("go", true); }
      $$(".tabbar [data-r]").forEach(function (a) { if (a.dataset.r === r || (comp && a.dataset.r === "story")) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
      $$(".nav [data-r]").forEach(function (a) { if (a.dataset.r === r || (comp && a.dataset.r === "story")) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
      main.firstElementChild && main.firstElementChild.classList.add("view-in");
      if (pendingSection) {
        var target = document.getElementById(pendingSection); pendingSection = null;
        if (target) setTimeout(function () { target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }); target.classList.add("flash"); setTimeout(function () { target.classList.remove("flash"); }, 1900); }, 120);
      } else window.scrollTo(0, 0);
      $(".topbar").classList.toggle("solid", window.scrollY > 40);
    };
    if (animated && document.startViewTransition && !reduceMotion) {
      if (morphFrom && r !== "home") morphFrom.style.viewTransitionName = "hero-img";
      var t = document.startViewTransition(run);
      t.finished.finally(function () { morphFrom = null; });
    } else { run(); morphFrom = null; }
  }

  /* ------------------------------------------------------------------ Home */
  function countChecks(prefix) { return Object.keys(state.checks).filter(function (k) { return k.indexOf(prefix) === 0; }).length; }
  var TOTAL_MISSIONS = 0;
  var SUGGESTED = ["What are the best PS5 settings?", "How do I get the best ending?", "Fastest car and where to find it?", "Best way to make money early?", "How do I lose the cops?", "Where are the UFOs?", "How do cheats work?", "What can I miss in Chapter 1?"];
  var TICKER = ["Patch 01.002.002 is live on PS5: wanted-level and autosave fixes", "Metacritic 99, tied for the highest score ever", "Bank your cash: you can only carry $20,000", "Motion blur 0–1 is the biggest clarity win at 30 fps", "Cheats unlock after the story and disable trophies", "55 trophies, about 200 hours to Platinum", "Spoiler Shield keeps later chapters masked", "Answer your partner's calls. It matters."];
  var BENTO = ["w6 h2", "w6", "w3", "w3", "w4", "w4", "w4", "w3 h2", "w6", "w3 h2", "w6", "w4", "w4", "w4", "w6", "w6", "w4", "w4", "w4"];
  function chapterDone(c) {
    if (c.id === "story") return TOTAL_MISSIONS ? countChecks("mission:") / TOTAL_MISSIONS : 0;
    if (c.id === "trophies") return countChecks("trophy:") / 54;
    return state.read[c.id] ? 1 : 0;
  }
  function renderHome(main) {
    var trophies = countChecks("trophy:"), missions = countChecks("mission:"), read = Object.keys(state.read).length;
    var overall = Math.round(((trophies / 54) + (TOTAL_MISSIONS ? missions / TOTAL_MISSIONS : 0) + read / CH.length) / 3 * 100);
    var resume = byId[lsGet("gm:last:" + (session.id || "guest")) || ""] || byId.start;
    var first = session.mode === "guest" ? "" : (session.name || "").split(" ")[0];
    var circ = 2 * Math.PI * 58;
    main.innerHTML =
      '<section class="hero grain"><div class="bg" aria-hidden="true">' + picture("hero", "", true) + "</div>" +
        '<div class="hero-inner"><span class="pill-eyebrow eyebrow"><i></i>' + (state.console === "xbox" ? "Xbox Series X|S · Update 1.0.2.2" : "PS5 · Patch 01.002.002") + ' · Updated ' + esc(G.updated) + "</span>" +
        '<h1 class="display"><span class="ln"><span>' + (first ? "Welcome back," : "Welcome to") + '</span></span><span class="ln"><span class="grad-text">' + (first ? esc(first) + "." : "Leonida.") + "</span></span></h1>" +
        '<p class="tag"><span class="serif">Everything, in one place.</span> Best PS5 settings, the story chapter by chapter, money, secrets, cheats and all 55 trophies. Spoilers stay masked until you choose to look.</p>' +
        '<div class="ctas"><a class="btn btn-primary" href="#' + resume.id + '">' + (state.read[resume.id] ? "Resume: " + esc(resume.title) : "Start the guide") + ' <span class="arr">→</span></a><a class="btn" href="#ask">Ask the Guide</a></div></div>' +
        '<span class="scroll-cue" aria-hidden="true">Scroll</span></section>' +
      '<div class="ticker" aria-label="Latest"><div class="track">' + TICKER.concat(TICKER).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div></div>" +
      '<div class="wrap">' +
        '<section class="block reveal"><div class="block-head"><div><span class="eyebrow">Your run</span><h2>Progress <span class="serif">so far</span></h2></div><p>Tracked to your ' + (session.mode === "account" ? "Claude account" : "profile") + ". Tick missions and trophies as you go.</p></div>" +
          '<div class="dash"><div class="ring-card"><div class="ring"><svg viewBox="0 0 136 136" aria-hidden="true"><defs><linearGradient id="gradRing" x1="0" x2="1"><stop offset="0" stop-color="#ffe3a3"/><stop offset=".5" stop-color="#ff6f7d"/><stop offset="1" stop-color="#9b5cf6"/></linearGradient></defs><circle class="bgc" cx="68" cy="68" r="58"/><circle class="fg" id="ring-fg" cx="68" cy="68" r="58" stroke="url(#gradRing)" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + circ.toFixed(1) + '"/></svg><div class="val"><b id="ring-num">0%</b><small>OVERALL</small></div></div>' +
            "<div><h3>Spoiler Shield: " + esc(LEVELS[state.progress - 1].label) + "</h3><p>Anything from later in the story stays blurred until you reveal it or move the shield.</p><a class=\"btn btn-sm\" href=\"#story\">Open the story <span class=\"arr\">→</span></a></div></div>" +
            '<div class="tiles">' + tile("Missions", missions, TOTAL_MISSIONS || "—", TOTAL_MISSIONS ? missions / TOTAL_MISSIONS : 0) + tile("Trophies", trophies, 54, trophies / 54) + tile("Chapters read", read, CH.length, read / CH.length) + "</div></div></section>" +
        '<section class="block"><div class="block-head reveal"><div><span class="eyebrow">Play along</span><h2>Chapter <span class="serif">companions</span></h2></div><p>Every mission step by step, plus the robberies, loot, cars, secrets and fun that open up as you play. Later chapters stay masked.</p></div>' +
          '<div class="comp-row">' + [1, 2, 3, 4, 5].map(function (k) { var cc = compCounts(k), lk = k > state.progress; return '<a class="card reveal" href="#story-' + k + '"><div class="img">' + thumb(COMP_IMG[k]) + '</div><span class="num" aria-hidden="true">' + pad2(k) + '</span><span class="k">Story chapter ' + k + "</span><h3>" + (lk ? "Locked by shield" : "Companion") + "</h3><p>" + (lk ? "Tap to reveal" : cc.done + " / " + cc.total + " missions done") + '</p><div class="meter"><i style="width:' + (cc.total ? Math.round(cc.done / cc.total * 100) : 0) + '%"></i></div></a>'; }).join("") + "</div></section>" +
        '<section class="block"><a class="map-cta reveal" href="#map"><div class="img">' + picture("world", "") + '</div><div class="map-cta-in"><span class="eyebrow" style="color:var(--sun-2)">Interactive map</span><h2>Explore <span class="serif">Leonida</span></h2><p>' + (W.pois || []).length + ' pins: robberies, gang hideouts, loot, legendary weapons, cars, secrets and activities. Filter by category and mark what you\'ve found.</p><span class="btn btn-primary">Open the map <span class="arr">→</span></span></div></a></section>' +
        '<section class="block"><div class="block-head reveal"><div><span class="eyebrow">The guide · ' + CH.length + ' chapters</span><h2>Pick a <span class="serif">chapter</span></h2></div><p>Each one is a deep dive. Open the grid from the top bar anytime.</p></div>' +
          '<div class="bento">' + CH.map(function (c, i) {
            var pct = Math.round(chapterDone(c) * 100);
            return '<a class="card ' + BENTO[i % BENTO.length] + ' reveal" href="#' + c.id + '"><div class="img">' + thumbOrFull(c.id, BENTO[i].indexOf("w6") >= 0) + '</div><span class="num" aria-hidden="true">' + pad2(c.num) + '</span><span class="k">' + esc(c.short) + "</span><h3>" + esc(c.title) + "</h3><p>" + esc(c.kicker) + '</p><div class="meter" aria-label="' + pct + '% done"><i style="width:' + pct + '%"></i></div></a>';
          }).join("") + "</div></section>" +
        '<section class="block"><div class="block-head reveal"><div><span class="eyebrow">Quick hubs</span><h2>Jump <span class="serif">straight in</span></h2></div></div>' +
          '<div class="hubs">' + [["money", "Money"], ["secrets", "Secrets"], ["cheats", "Cheats"], ["trophies", "Trophies"], ["best-settings", "Settings"]].map(function (h) {
            return '<a class="hub" href="#' + h[0] + '">' + thumb(h[0]) + "<span><small>" + pad2(byId[h[0]].num) + "</small>" + h[1] + "</span></a>";
          }).join("") + "</div></section>" +
        footer() + "</div>";
    setTimeout(function () {
      var fg = $("#ring-fg"), num = $("#ring-num"); if (!fg) return;
      fg.style.strokeDashoffset = (circ * (1 - overall / 100)).toFixed(1);
      var n = 0, step = Math.max(1, Math.ceil(overall / 30));
      var iv = setInterval(function () { n = Math.min(overall, n + step); num.textContent = n + "%"; if (n >= overall) clearInterval(iv); }, 35);
    }, 250);
  }
  function thumbOrFull(name, big) { return big ? picture(name, "") : thumb(name); }
  function tile(k, v, of, frac) {
    return '<div class="tile"><span class="eyebrow">' + esc(k) + '</span><div class="v">' + v + "<small> / " + of + '</small></div><div class="pb"><i style="width:' + Math.round(Math.min(1, frac) * 100) + '%"></i></div></div>';
  }
  function footer() {
    return '<footer class="foot"><a class="wordmark" href="#home">Guide<b>master</b></a><p>An unofficial GTA VI fan guide for PS5, compiled from launch-week sources (see <a href="#sources">Sources</a>). Artwork is original and AI-generated for this site.</p><p>Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. Last updated ' + esc(G.updated) + ".</p></footer>";
  }

  /* ------------------------------------------------------------------ Chapter */
  function sectionId(c, s) { return "sec-" + c.id + "-" + s.id; }
  function plain(h) { return String(h).replace(/<[^>]+>/g, ""); }
  function titleLines(t) {
    var words = t.split(" "), lines = [], cur = "";
    words.forEach(function (w) { if ((cur + " " + w).trim().length > 14 && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); });
    if (cur) lines.push(cur);
    return lines.map(function (l) { return '<span class="ln"><span>' + esc(l) + "</span></span>"; }).join("");
  }
  function renderChapter(main, c) {
    try { lsSet("gm:last:" + (session.id || "guest"), c.id); } catch (e) {}
    var spoilerSecs = c.sections.filter(function (s) { return s.ch; }).length;
    var html = '<section class="ch-hero grain"><div class="bg" aria-hidden="true">' + picture(c.id, "", true) + "</div>" +
      '<div class="wrap"><div class="crumbs"><a href="#home">Home</a><span>/</span><a href="#" id="crumb-guide">Guide</a><span>/</span><span>' + pad2(c.num) + "</span></div>" +
      '<span class="eyebrow" style="color:var(--sun-2)">Chapter ' + pad2(c.num) + " · " + esc(c.kicker) + "</span>" +
      '<h1 class="ch-title">' + titleLines(chTitle(c)) + '</h1><p class="ch-intro">' + c.intro + "</p>" +
      '<div class="chips"><span class="chip"><i></i>' + c.sections.length + " sections</span>" + (spoilerSecs ? '<span class="chip"><i style="background:var(--sun-4)"></i>' + spoilerSecs + " spoiler-gated</span>" : "") + '<span class="chip"><i style="background:var(--sun-2)"></i>Shield: ' + esc(LEVELS[state.progress - 1].label) + "</span></div></div></section>" +
      '<div class="wrap"><div class="ch-body"><aside class="spy" aria-label="In this chapter"><span class="eyebrow">In this chapter</span><nav><span class="ind" aria-hidden="true"></span>' +
        c.sections.map(function (s) { return '<a href="#' + c.id + '" data-sec="' + sectionId(c, s) + '">' + plain(s.title) + "</a>"; }).join("") + "</nav></aside>" +
      '<div class="ch-main"><nav class="chipbar" aria-label="Sections">' + c.sections.map(function (s) { return '<a href="#' + c.id + '" data-sec="' + sectionId(c, s) + '">' + plain(s.title) + "</a>"; }).join("") + "</nav>";
    c.sections.forEach(function (s) {
      html += '<section class="sec reveal" id="' + sectionId(c, s) + '"><h2>' + s.title + (s.ch ? '<span class="tag">' + (s.ch >= 6 ? "Post-story" : "Story Ch " + s.ch) + "</span>" : "") + "</h2>" + s.body + "</section>";
    });
    var idx = CH.indexOf(c), prev = CH[idx - 1], next = CH[idx + 1];
    html += '<div class="pn">' + (prev ? '<a href="#' + prev.id + '">' + thumb(prev.id) + "<small>← Previous · " + pad2(prev.num) + "</small><b>" + esc(prev.title) + "</b></a>" : "<span></span>") +
      (next ? '<a class="next" href="#' + next.id + '">' + thumb(next.id) + "<small>Next · " + pad2(next.num) + " →</small><b>" + esc(next.title) + "</b></a>" : "") + "</div>" +
      "</div></div>" + footer() + "</div>";
    main.innerHTML = html;
    $("#crumb-guide").onclick = function (e) { e.preventDefault(); openMega(); };
    enhanceTables(main, c);
    applySpoilers(main, c.id);
    bindChecks(main);
    bindSpy(main);
    if (!state.read[c.id]) { state.read[c.id] = true; persist(); }
  }
  var spyObs = null;
  function bindSpy(root) {
    var links = $$(".spy a, .chipbar a", root), ind = $(".spy .ind", root);
    links.forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var t = document.getElementById(a.dataset.sec); if (t) t.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }; });
    if (spyObs) spyObs.disconnect();
    if (!("IntersectionObserver" in window)) return;
    spyObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        links.forEach(function (a) { a.classList.toggle("on", a.dataset.sec === id); });
        var on = $('.spy a[data-sec="' + id + '"]', root);
        if (on && ind) { ind.style.transform = "translateY(" + on.offsetTop + "px)"; ind.style.height = on.offsetHeight + "px"; }
        var chip = $('.chipbar a[data-sec="' + id + '"]', root);
        if (chip && chip.parentNode.scrollTo) chip.parentNode.scrollTo({ left: chip.offsetLeft - 16, behavior: reduceMotion ? "auto" : "smooth" });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    $$(".sec", root).forEach(function (s) { spyObs.observe(s); });
  }
  function enhanceTables(root, c) {
    $$("table.missions", root).forEach(function (t) {
      var sec = t.closest(".sec"), secKey = sec ? sec.id : c.id;
      var hr = t.querySelector("thead tr"); var th = document.createElement("th"); th.innerHTML = '<span class="sr">Done</span>'; hr.insertBefore(th, hr.firstChild);
      $$("tbody tr", t).forEach(function (tr) {
        var name = (tr.children[1] && tr.children[1].textContent || "").trim();
        var td = document.createElement("td");
        td.innerHTML = '<label class="tick"><input type="checkbox" class="track" data-key="mission:' + esc(secKey + ":" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-")) + '"><span class="tick-box" aria-hidden="true"></span><span class="sr">Mark ' + esc(name) + " done</span></label>";
        tr.insertBefore(td, tr.firstChild);
      });
    });
  }
  function sparks(el) {
    if (reduceMotion) return;
    var r = el.getBoundingClientRect(), cols = ["#ffe3a3", "#ffb36b", "#ff6f7d", "#f2459a", "#9b5cf6", "#2fd3c7"];
    for (var i = 0; i < 6; i++) {
      var s = document.createElement("span"), a = (i / 6) * Math.PI * 2;
      s.className = "spark"; s.style.left = (r.left + r.width / 2 - 3) + "px"; s.style.top = (r.top + r.height / 2 - 3) + "px"; s.style.background = cols[i];
      s.style.setProperty("--dx", (Math.cos(a) * 26).toFixed(1) + "px"); s.style.setProperty("--dy", (Math.sin(a) * 26).toFixed(1) + "px");
      document.body.appendChild(s); setTimeout(function (x) { return function () { x.remove(); }; }(s), 600);
    }
  }
  function bindChecks(root) {
    $$("input.track", root).forEach(function (inp) {
      var box = inp.nextElementSibling; if (box && !box.querySelector("svg")) box.innerHTML = TICK_SVG;
      var k = inp.dataset.key; inp.checked = !!state.checks[k];
      var row = inp.closest("tr"); if (row) row.classList.toggle("done", inp.checked);
      inp.onchange = function () {
        if (inp.checked) { state.checks[k] = true; sparks(inp); } else delete state.checks[k];
        if (row) row.classList.toggle("done", inp.checked);
        persist();
      };
    });
  }
  /* ------------------------------------------------------------------ Spoiler shield */
  var revealed = {};
  function spoilKey(scope, i) { return scope + ":" + i; }
  function isMasked(el) {
    if (revealed[el.dataset.sk]) return false;
    if (el.dataset.kind === "secret") return !state.autoSecrets;
    return Number(el.dataset.ch || 0) > state.progress;
  }
  function applySpoilers(root, scope) {
    $$(".spoil", root).forEach(function (el, i) {
      if (el.dataset.sk) return;
      el.dataset.sk = spoilKey(scope, i);
      var isSecret = el.dataset.kind === "secret", ch = Number(el.dataset.ch || 0);
      if (el.classList.contains("spoil-block")) {
        var inner = document.createElement("div"); inner.className = "spoil-inner";
        while (el.firstChild) inner.appendChild(el.firstChild);
        el.appendChild(inner);
        var cover = document.createElement("button"); cover.type = "button"; cover.className = "spoil-cover";
        var label = el.dataset.label || "";
        var title = isSecret ? "Secret" : ch >= 6 ? "Ending spoiler" : "Spoiler · Chapter " + ch;
        var sub = isSecret ? (label ? label + ". " : "") + "Hidden so you can discover it yourself."
          : (ch >= 6 ? "Finale and ending content." : "Story Chapter " + ch + " content" + (label ? ": " + label : "") + ".") + " Your shield is set to " + LEVELS[state.progress - 1].label + ".";
        cover.innerHTML = '<span class="pill"><i></i>' + esc(title) + ' · <em>Reveal</em></span><span class="sub">' + esc(sub) + "</span>";
        cover.onclick = function (e) { e.stopPropagation(); revealed[el.dataset.sk] = true; setMask(el, false); };
        el.appendChild(cover);
      } else {
        el.addEventListener("click", function (e) { if (el.classList.contains("masked")) { e.preventDefault(); e.stopPropagation(); revealed[el.dataset.sk] = true; setMask(el, false); } }, true);
        el.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && el.classList.contains("masked")) { e.preventDefault(); revealed[el.dataset.sk] = true; setMask(el, false); } });
        el.dataset.chip = isSecret ? "Secret" : ch >= 6 ? "Ending" : "Ch " + ch;
      }
      setMask(el, isMasked(el), true);
    });
  }
  function setMask(el, masked, initial) {
    var was = el.classList.contains("masked");
    el.classList.toggle("masked", masked);
    if (el.classList.contains("spoil-block")) {
      var cover = el.querySelector(":scope > .spoil-cover"), inner = el.querySelector(":scope > .spoil-inner");
      if (cover) cover.hidden = !masked;
      if (inner) { if (masked) inner.setAttribute("aria-hidden", "true"); else inner.removeAttribute("aria-hidden"); inner.inert = masked; }
      if (cover && masked) {
        var ch = Number(el.dataset.ch || 0), span = cover.querySelector(".sub");
        if (span && el.dataset.kind !== "secret") span.textContent = (ch >= 6 ? "Finale and ending content." : "Story Chapter " + ch + " content" + (el.dataset.label ? ": " + el.dataset.label : "") + ".") + " Your shield is set to " + LEVELS[state.progress - 1].label + ".";
      }
    } else {
      if (masked) { el.setAttribute("role", "button"); el.tabIndex = 0; el.setAttribute("aria-label", (el.dataset.kind === "secret" ? "Hidden secret" : "Hidden spoiler from " + levelName(Number(el.dataset.ch))) + ". Activate to reveal."); }
      else { el.removeAttribute("role"); el.removeAttribute("tabindex"); el.removeAttribute("aria-label"); }
    }
    if (!initial && was && !masked) { el.classList.remove("revealed"); void el.offsetWidth; el.classList.add("revealed"); }
  }
  function refreshMasks(root) { $$(".spoil[data-sk]", root).forEach(function (el) { setMask(el, isMasked(el)); }); }

  /* ------------------------------------------------------------------ Search index */
  var INDEX = [], DF = {}, AVGLEN = 1;
  var STOP = "a an the and or of to in on for is it be are was do does did how what where when which who why can i my me you your with at by from as this that these those any all get got into vs about there their".split(" ");
  var STOPSET = {}; STOP.forEach(function (w) { STOPSET[w] = 1; });
  var SYN = {
    money: ["cash", "earn", "payout", "rich", "dollar", "income"], cash: ["money"], car: ["vehicle", "cars", "supercar"], vehicle: ["car"],
    fast: ["fastest", "speed", "quick"], fastest: ["fast", "speed"], gun: ["weapon", "rifle", "pistol"], weapon: ["gun"], cop: ["police", "wanted", "heat"],
    police: ["cop", "wanted", "heat"], lose: ["escape", "clear", "evade"], ending: ["finale", "endings"], best: ["top", "recommended"],
    setting: ["settings", "option", "display", "graphics"], graphics: ["display", "resolution", "fps", "pro"], trophy: ["trophies", "platinum", "achievement"],
    cheat: ["cheats", "code"], secret: ["easter", "egg", "hidden", "mystery"], easter: ["egg", "secret"], ufo: ["alien", "abduction"], alien: ["ufo"],
    collectible: ["collectibles", "cards", "flamingo", "waink"], miss: ["missable", "missables"], missable: ["miss"], save: ["saving", "autosave"],
    relationship: ["romance", "partner", "hot", "together"], focus: ["meditation", "fishing"], fps: ["frame", "performance", "60"], bigfoot: ["skunk", "ape"],
    radio: ["station", "song", "music"], song: ["radio", "music"], map: ["region", "leonida"], fish: ["fishing"], bank: ["vault", "fleeca", "lombank"], vault: ["bank"],
    garage: ["garages", "property", "properties"], house: ["property", "garage"], glitch: ["bug", "exploit", "softlock"], bug: ["glitch", "crash", "fix"]
  };
  function stem(w) {
    if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + "y";
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    return w;
  }
  function tokens(text) { return (text.toLowerCase().replace(/&[a-z]+;/g, " ").match(/[a-z0-9$]+/g) || []).filter(function (w) { return !STOPSET[w]; }).map(stem); }
  function buildIndex() {
    var host = document.createElement("div");
    CH.forEach(function (c) {
      c.sections.forEach(function (s) {
        host.innerHTML = s.body;
        var secTitle = s.title.replace(/<[^>]+>/g, ""), base = Number(s.ch || 0);
        var leaves = $$("p, li, tr, h4", host).filter(function (el) { return !el.querySelector("p, li, tr"); });
        var push = function (text, el) {
          text = text.replace(/\s+/g, " ").trim(); if (text.length < 3) return;
          var lvl = base, secretFlag = false;
          if (el) {
            var n = el; while (n && n !== host) { if (n.classList && n.classList.contains("spoil")) { if (n.dataset.kind === "secret") secretFlag = true; else lvl = Math.max(lvl, Number(n.dataset.ch || 0)); } n = n.parentNode; }
            $$(".spoil", el).forEach(function (d) { if (d.dataset.kind === "secret") secretFlag = true; else lvl = Math.max(lvl, Number(d.dataset.ch || 0)); });
          }
          var tk = tokens(text + " " + secTitle + " " + c.title);
          var tf = {}; tk.forEach(function (t) { tf[t] = (tf[t] || 0) + 1; });
          INDEX.push({ c: c, s: s, sid: sectionId(c, s), secTitle: secTitle, text: text, lvl: lvl, secret: secretFlag, tf: tf, len: tk.length, titleTok: tokens(secTitle + " " + c.title) });
        };
        push(secTitle + " (" + c.title + ")", null);
        leaves.forEach(function (el) {
          var t = el.tagName === "TR" ? $$("td", el).map(function (td) { return td.textContent; }).join(" · ") : el.textContent;
          push(t, el);
        });
        if (c.id === "story") TOTAL_MISSIONS += $$("table.missions tbody tr", host).length;
      });
    });
    // Story companions (detailed missions) and map pins
    var addDoc = function (c, sid, secTitle, text, lvl, secretFlag) {
      var tk = tokens(text + " " + secTitle + " " + c.title), tf = {};
      tk.forEach(function (t) { tf[t] = (tf[t] || 0) + 1; });
      INDEX.push({ c: c, s: null, sid: sid, secTitle: secTitle, text: text, lvl: lvl, secret: !!secretFlag, tf: tf, len: tk.length, titleTok: tokens(secTitle + " " + c.title) });
    };
    [1, 2, 3, 4, 5].forEach(function (n) {
      var pc = { id: "story-" + n, num: "S" + n, title: "Story Ch " + n + " companion", img: COMP_IMG[n] };
      (compData(n).missions || []).forEach(function (m) {
        addDoc(pc, "comp-" + n + "-" + (m.type === "main" ? "missions" : "side"), m.name, [m.name, (m.steps || []).join(". "), (m.tips || []).join(" "), (m.choices || []).join(" "), m.rewards || "", m.missable || ""].join(" · "), n, false);
      });
    });
    var mapC = { id: "map", num: "MAP", title: "Leonida map", img: "world" };
    (W.pois || []).forEach(function (p) {
      addDoc(mapC, "poi:" + p.id, (CAT[p.cat] || {}).label || "Map", p.name + " · " + (p.area || "") + " · " + (p.loot || "") + " · " + (p.details || ""), Math.max(p.chapter || 0, p.spoiler || 0), p.secret);
    });
    var total = 0;
    INDEX.forEach(function (d) { total += d.len; Object.keys(d.tf).forEach(function (t) { DF[t] = (DF[t] || 0) + 1; }); });
    AVGLEN = total / Math.max(1, INDEX.length);
  }
  function search(q) {
    var qt = tokens(q), weights = {};
    qt.forEach(function (t) { weights[t] = 1; (SYN[t] || []).forEach(function (s) { s = stem(s); if (!weights[s]) weights[s] = 0.5; }); });
    var terms = Object.keys(weights), N = INDEX.length, k1 = 1.3, b = 0.72, out = [];
    if (!terms.length) return [];
    INDEX.forEach(function (d) {
      var score = 0, matched = 0;
      terms.forEach(function (t) {
        var f = d.tf[t]; if (!f) return;
        var idf = Math.log(1 + (N - DF[t] + 0.5) / (DF[t] + 0.5));
        score += weights[t] * idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.len / AVGLEN));
        if (weights[t] === 1) matched++;
        if (d.titleTok.indexOf(t) >= 0) score += 0.6 * weights[t];
      });
      if (score > 0) { score *= 1 + 0.35 * matched; if (d.c.id === "sources") score *= 0.3; out.push({ d: d, score: score }); }
    });
    out.sort(function (a, b2) { return b2.score - a.score; });
    return out.slice(0, 60);
  }
  function groupHits(hits) {
    var groups = {}, order = [];
    hits.forEach(function (h) {
      var id = h.d.c.id;
      if (!groups[id]) { groups[id] = { c: h.d.c, hits: [], best: h.score }; order.push(id); }
      if (groups[id].hits.length < 4 && !groups[id].hits.some(function (x) { return x.d.text === h.d.text; })) groups[id].hits.push(h);
    });
    return order.slice(0, 6).map(function (id) { return groups[id]; });
  }
  function hitVisible(d) { return d.lvl <= state.progress && (!d.secret || state.autoSecrets); }
  function highlight(text, q) {
    var words = tokens(q).filter(function (w) { return w.length > 2; });
    var t = esc(text.length > 260 ? text.slice(0, 257) + "…" : text);
    words.forEach(function (w) { t = t.replace(new RegExp("\\b(" + w.replace(/[^a-z0-9]/g, "") + "[a-z]*)", "gi"), "<mark>$1</mark>"); });
    return t;
  }

  /* ------------------------------------------------------------------ Ask */
  var askCtl = null;
  function setAskMode(el) {
    var on = !!claudeSample;
    el.classList.toggle("on", on);
    el.innerHTML = "<i></i>" + (on ? "Claude writes answers from this guide, within your Spoiler Shield" : "Instant answers from the guide, split by chapter");
  }
  function renderAsk(main) {
    main.innerHTML = '<section class="ask-hero grain"><div class="bg" aria-hidden="true">' + picture("ask", "", true) + "</div>" +
      '<div class="wrap"><span class="eyebrow" style="color:var(--sun-2)">Ask the Guidemaster</span><h1 class="ch-title"><span class="ln"><span>What do you</span></span><span class="ln"><span class="grad-text">need to know?</span></span></h1>' +
      '<form class="palette" id="ask-form">' + ICON.search + '<label class="sr" for="ask-q">Your question</label><input id="ask-q" autocomplete="off" placeholder="e.g. Where do I find the Pegassi Vitello?"><button class="btn btn-primary" type="submit">Ask <span class="arr">→</span></button></form>' +
      '<div class="sugg" id="ask-chips">' + SUGGESTED.map(function (q) { return '<button type="button">' + esc(q) + "</button>"; }).join("") + "</div>" +
      '<div class="mode" id="ask-mode"></div></div></section>' +
      '<div class="wrap"><div class="ask-grid"><aside class="recent" id="history"></aside><div id="answer"><div class="empty">Answers are split by guide chapter. Anything past your Spoiler Shield (' + esc(LEVELS[state.progress - 1].label) + ") stays masked.</div></div></div>" + footer() + "</div>";
    setAskMode($("#ask-mode"));
    var input = $("#ask-q");
    $("#ask-form").onsubmit = function (e) { e.preventDefault(); var q = input.value.trim(); if (q) ask(q); };
    $$("#ask-chips button").forEach(function (b) { b.onclick = function () { input.value = b.textContent; ask(b.textContent); }; });
    renderHistory();
    if (pendingQuestion) { var q = pendingQuestion; pendingQuestion = null; input.value = q; ask(q); }
    else setTimeout(function () { input.focus({ preventScroll: true }); }, 400);
  }
  function renderHistory() {
    var h = $("#history"); if (!h) return;
    if (!state.asked.length) { h.innerHTML = '<span class="eyebrow">Recent</span><p style="font-size:14px;color:var(--text-3)">Your questions will appear here.</p>'; return; }
    h.innerHTML = '<span class="eyebrow">Recent</span>' + state.asked.slice(0, 12).map(function (a) { return '<button type="button">' + esc(a.q) + "</button>"; }).join("");
    $$("button", h).forEach(function (b) { b.onclick = function () { $("#ask-q").value = b.textContent; ask(b.textContent); }; });
  }
  function ask(q) {
    state.asked = [{ q: q, t: Date.now() }].concat(state.asked.filter(function (a) { return a.q.toLowerCase() !== q.toLowerCase(); })).slice(0, 20);
    persist();
    var hits = search(q), groups = groupHits(hits), out = $("#answer");
    var html = "";
    if (claudeSample) html += '<div class="ai" id="ai-card"><div class="lbl"><span class="dot"></span>Guidemaster answer</div><div class="ai-body" id="ai-body"><span class="dots" aria-label="Thinking"><i></i><i></i><i></i></span></div><div class="ai-actions"><button class="btn btn-sm" id="ai-stop" type="button">Stop</button></div></div>';
    else {
      var top = hits.filter(function (h) { return hitVisible(h.d); })[0];
      if (top) html += '<div class="ai"><div class="lbl">Best match · ' + esc(top.d.c.title) + " › " + esc(top.d.secTitle) + '</div><div class="ai-body"><p>' + esc(top.d.text) + '</p></div><div class="ai-actions"><a class="btn btn-sm" href="#' + top.d.c.id + '" data-sec="' + top.d.sid + '">Open this section <span class="arr">→</span></a></div></div>';
    }
    if (groups.length) {
      html += '<div class="hits-head"><h2>From the guide, by chapter</h2><span>' + hits.length + " passages · " + groups.length + " chapters</span></div>";
      groups.forEach(function (g, gi) {
        html += '<section class="hg" style="animation-delay:' + (gi * 60) + 'ms"><a class="side" href="#' + g.c.id + '">' + thumb(g.c.img || g.c.id) + "<small>" + (typeof g.c.num === "number" ? "CHAPTER " + pad2(g.c.num) : esc(g.c.title).toUpperCase()) + "</small><b>" + esc(g.c.title) + "</b></a><div>";
        g.hits.forEach(function (h) {
          var d = h.d;
          if (hitVisible(d)) html += '<a class="hit" href="#' + d.c.id + '" data-sec="' + d.sid + '"><div class="where">' + esc(d.secTitle) + '</div><div class="snip">' + highlight(d.text, q) + "</div></a>";
          else html += '<a class="hit masked-hit" href="#' + d.c.id + '" data-sec="' + d.sid + '"><div class="where">' + esc(d.secTitle) + '</div><div class="snip">' + (d.secret ? "● Secret: open the section and tap to reveal" : "● Spoiler from " + esc(levelName(d.lvl)) + ": open the section and tap to reveal") + "</div></a>";
        });
        html += "</div></section>";
      });
    } else if (!claudeSample) {
      html += '<div class="empty">Nothing in the guide matches that yet. Try different words, like "money", "fastest car" or "ending".</div>';
    }
    out.innerHTML = html;
    $$("[data-sec]", out).forEach(function (a) { a.addEventListener("click", function (e) {
      if (a.dataset.sec.indexOf("poi:") === 0) { e.preventDefault(); showOnMap(a.dataset.sec.slice(4)); return; }
      pendingSection = a.dataset.sec; if (location.hash === a.getAttribute("href")) route(false); }); });
    renderHistory();
    if (claudeSample) askClaude(q, hits);
  }
  function askClaude(q, hits) {
    if (askCtl) askCtl.abort();
    var ctl = askCtl = new AbortController();
    var body = $("#ai-body"), stop = $("#ai-stop");
    stop.onclick = function () { ctl.abort(); };
    var allowed = hits.filter(function (h) { return h.d.lvl <= state.progress; }).slice(0, 36);
    var passages = allowed.map(function (h) {
      var d = h.d; return "[" + (d.secret ? "SECRET · " : "") + "Ch " + d.c.num + " " + d.c.title + " › " + d.secTitle + "] " + d.text;
    }).join("\n");
    var titles = CH.map(function (c) { return c.num + ". " + c.title; }).concat(["Story Ch 1 companion", "Story Ch 2 companion", "Story Ch 3 companion", "Story Ch 4 companion", "Story Ch 5 companion", "Leonida map"]).join("; ");
    var prompt = "You are the Guidemaster, the assistant inside an unofficial GTA VI fan guide website. The player uses " + (state.console === "xbox" ? "an Xbox Series X|S: always write Xbox button names (A, B, X, Y, LB, RB, LT, RT, LS, RS, View, Menu) instead of PlayStation ones" : "a PS5: use PlayStation button names (✕, ○, □, △, L1, R1, L2, R2, L3, R3, Touchpad, Options)") + ".\n" +
      "Answer the player's question using ONLY the guide passages below. Do not use outside knowledge about GTA VI.\n\n" +
      "SPOILER RULES: The player is on " + (state.progress >= 6 ? "the end of the story (finished it)" : "story Chapter " + state.progress + " of 5") + ". The passages are already filtered to what they may see. Never speculate about later story events, characters, missions or endings.\n" +
      "Any detail that comes from a passage tagged SECRET must be wrapped in double pipes like ||this|| so the site can hide it behind a reveal button. Keep the location/name outside the pipes and the how-to/reward inside.\n\n" +
      "FORMAT: Split the answer by guide chapter. For each relevant guide chapter (most relevant first, at most 4), write a line starting with '## ' followed by the exact guide chapter title from this list: " + titles + ". Under it, give 2-6 short bullet points ('- ') with concrete numbers, button names and locations. Use **bold** for key items. No intro sentence, no closing summary. If the passages don't answer it, write one short line saying so and name the guide chapter most likely to help.\n\n" +
      "QUESTION: " + q + "\n\nGUIDE PASSAGES:\n" + (passages || "(no matching passages)");
    claudeSample(prompt, {
      signal: ctl.signal,
      onText: function (u) { renderMd(body, u.text); }
    }).then(function (res) {
      renderMd(body, res.text);
      finishAi(res.truncated ? "Answer cut short. Try a narrower question." : "");
    }, function (e) {
      if (e && e.text) renderMd(body, e.text); else if (!e || e.code !== "cancelled") body.innerHTML = "";
      var msg = {
        cancelled: "Stopped.", not_granted: "Claude answers are off for this page. The chapter-split results below still work.",
        rate_limited: "Too many questions at once. Wait a moment and ask again.", sampling_disabled: "Claude isn't available on this account. Results below are from the guide.",
        refused: "Claude couldn't answer that one. Try rephrasing."
      }[e && e.code] || "Couldn't reach Claude just now. The results below are from the guide.";
      if (e && (e.code === "not_granted" || e.code === "sampling_disabled" || e.code === "not_declared")) { claudeSample = null; var m = $("#ask-mode"); if (m) setAskMode(m); }
      finishAi(msg);
    });
    function finishAi(note) {
      var lbl = $("#ai-card .dot"); if (lbl) lbl.remove();
      stop.remove();
      if (note) { var p = document.createElement("p"); p.style.cssText = "font-size:13px;color:var(--dim);margin:10px 0 0"; p.textContent = note; $("#ai-card").appendChild(p); }
    }
  }
  function inlineMd(s) {
    return s.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`([^`]+)`/g, '<kbd class="ps">$1</kbd>')
      .replace(/\|\|(.+?)\|\|/g, '<span class="spoil" data-kind="secret">$1</span>');
  }
  function renderMd(el, text) {
    var lines = esc(text).split(/\n/), html = "", inList = false;
    lines.forEach(function (raw) {
      var line = raw.trim();
      var h = line.match(/^#{1,3}\s+(.+)$/);
      if (h) {
        if (inList) { html += "</ul>"; inList = false; }
        var title = h[1].replace(/\*\*/g, "").trim(), c = null;
        CH.forEach(function (x) { if (!c && title.toLowerCase().indexOf(x.title.toLowerCase().replace(/&/g, "&amp;")) >= 0) c = x; });
        html += "<h3>" + (c ? '<span class="n">' + String(c.num).padStart(2, "0") + '</span><a href="#' + c.id + '" style="color:inherit;text-decoration:none">' + inlineMd(title) + "</a>" : inlineMd(title)) + "</h3>";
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
  }

  /* ------------------------------------------------------------------ Toast */
  var toastTimer = null;
  function toast(msg) {
    var t = $("#toast"); if (t) t.remove();
    t = document.createElement("div"); t.className = "toast"; t.id = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t);
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.remove(); }, 3600);
  }

  /* ------------------------------------------------------------------ Global link handling for section deep links inside content */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.dataset.sec) return;
    var id = a.getAttribute("href").slice(1);
    if (byId[id] || id === "home" || id === "ask") closeUserMenu();
  });

  /*@@MODULES@@*/
  showGate();
})();
