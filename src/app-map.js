  /* ================================================================== Interactive Leonida map */
  var W = G.world || { pois: [], places: {}, regions: [] };
  var CATS = [
    { id: "robbery", label: "Robberies & heists", color: "#ff5470", glyph: "$" },
    { id: "gang-op", label: "Gang hideouts", color: "#ff6f7d", glyph: "☠" },
    { id: "stash", label: "Loot, safes & stashes", color: "#f4c65a", glyph: "◆" },
    { id: "weapon", label: "Weapons", color: "#c9cfd8", glyph: "✛" },
    { id: "vehicle", label: "Cars & vehicles", color: "#2fd3c7", glyph: "⚑" },
    { id: "secret", label: "Secrets & Easter eggs", color: "#9b5cf6", glyph: "?" },
    { id: "collectible", label: "Collectibles", color: "#f2459a", glyph: "★" },
    { id: "activity", label: "Activities & fun", color: "#5be49b", glyph: "●" },
    { id: "stranger", label: "Strangers & side missions", color: "#ffb36b", glyph: "!" },
    { id: "event", label: "Random events", color: "#ffd166", glyph: "ϟ" },
    { id: "mission-start", label: "Story missions", color: "#ffe3a3", glyph: "M" },
    { id: "landmark", label: "Landmarks & explore", color: "#b8d8f2", glyph: "▲" },
    { id: "shop", label: "Shops", color: "#a99bd6", glyph: "■" },
    { id: "service", label: "Services & travel", color: "#7f8aa3", glyph: "•" },
    { id: "inspo", label: "Real-world inspirations", color: "#e8e2d0", glyph: "◎" }
  ];
  var CAT = {}; CATS.forEach(function (c) { CAT[c.id] = c; });
  var REGION_NAMES = { "vice-city": "Vice City", keys: "Leonida Keys", grassrivers: "Grassrivers", "port-gellhorn": "Port Gellhorn", ambrosia: "Ambrosia", kalaga: "Mount Kalaga", leonard: "Leonard County" };
  var ACC = { exact: ["Exact spot", "acc-exact"], area: ["Area only", "acc-area"], est: ["Approximate", "acc-est"] };
  var LIST_MAX = 300;
  var mapState = { on: {}, hideFound: false, showLocked: false, q: "", region: "", sub: "" };
  var OFF_BY_DEFAULT = { "mission-start": 1, shop: 1, service: 1, inspo: 1, event: 1 };
  CATS.forEach(function (c) { mapState.on[c.id] = !OFF_BY_DEFAULT[c.id]; });
  var pendingFocus = null, leafletMap = null, markerById = {};

  function poiLocked(p) { return (p.spoiler || 0) > state.progress || (p.chapter || 0) > state.progress; }
  function poiKey(p) { return "poi:" + p.id; }
  function poiFound(p) { return !!state.checks[poiKey(p)]; }
  function poiPasses(p) {
    if (p.x == null) return false;
    if (!mapState.on[p.cat]) return false;
    if (mapState.sub && p.sub !== mapState.sub) return false;
    if (mapState.hideFound && poiFound(p)) return false;
    if (!mapState.showLocked && poiLocked(p)) return false;
    if (mapState.region && p.region !== mapState.region) return false;
    if (mapState.q) {
      var hay = (p.name + " " + (p.sub || "") + " " + (p.area || "") + " " + (p.loot || "") + " " + (p.details || "")).toLowerCase();
      if (poiLocked(p) || (p.secret && !state.autoSecrets)) hay = ((p.sub || "") + " " + (p.area || "") + " " + (REGION_NAMES[p.region] || "")).toLowerCase();
      if (hay.indexOf(mapState.q) < 0) return false;
    }
    return true;
  }
  function poiTitle(p) {
    if (poiLocked(p)) return "Spoiler · Chapter " + Math.max(p.spoiler || 0, p.chapter || 0);
    if (p.secret && !state.autoSecrets) return "Secret · " + (p.sub || p.area || REGION_NAMES[p.region] || "");
    return p.name;
  }
  function pinHtml(p) {
    var c = CAT[p.cat] || CAT.landmark, locked = poiLocked(p);
    return '<div class="pin' + (poiFound(p) ? " found" : "") + (locked ? " locked" : "") + (p.acc && p.acc !== "exact" ? " approx" : "") + '" style="--c:' + c.color + '"><span>' + (locked ? "?" : c.glyph) + "</span></div>";
  }
  function srcHtml(p) {
    var s = p.srcs || [], a = ACC[p.acc] || null;
    return '<div class="pop-meta">' + (a ? '<span class="acc ' + a[1] + '">' + a[0] + "</span>" : "") +
      (s.length >= 2 ? '<span class="acc acc-x">Cross-checked</span>' : "") +
      '<span class="pop-src">Source' + (s.length > 1 ? "s" : "") + ": " + esc(s.join(", ")) + "</span></div>";
  }
  function popupHtml(p) {
    var c = CAT[p.cat] || CAT.landmark, locked = poiLocked(p), hide = p.secret && !state.autoSecrets;
    var where = esc((p.area ? p.area + " · " : "") + (REGION_NAMES[p.region] || ""));
    var h = '<div class="pop"><span class="pop-cat" style="--c:' + c.color + '">' + esc(p.sub || c.label) + (p.chapter ? " · from Ch " + p.chapter : "") + "</span>";
    if (locked) {
      return h + "<h4>Spoiler · Chapter " + Math.max(p.spoiler || 0, p.chapter || 0) + '</h4><p class="pop-where">' + where + '</p><p class="pop-d">This spot belongs to a later part of the story. Move your Spoiler Shield forward to unlock it.</p></div>';
    }
    h += "<h4>" + (hide ? "Secret" : esc(p.name)) + '</h4><p class="pop-where">' + where + "</p>";
    var body = "";
    if (p.loot) body += '<p class="pop-loot"><b>' + (p.cat === "inspo" ? "Inspired by" : "Loot") + "</b> " + esc(p.loot.replace(/^Real life: /, "")) + "</p>";
    if (p.details) body += '<p class="pop-d">' + esc(p.details) + "</p>";
    if (hide) body = '<span class="spoil" data-kind="secret">' + (esc(p.name) + ". " + body.replace(/<[^>]+>/g, " ")) + "</span>";
    h += body + srcHtml(p);
    h += '<div class="pop-foot"><label class="tick"><input type="checkbox" class="track" data-key="' + esc(poiKey(p)) + '"' + (poiFound(p) ? " checked" : "") + '><span class="tick-box">' + TICK_SVG + "</span></label><span>Found</span>" +
      (p.link ? '<a href="#' + esc(p.link) + '">Guide →</a>' : "") + "</div></div>";
    return h;
  }

  function renderMap(main) {
    main.innerHTML =
      '<section class="map-shell">' +
        '<aside class="map-panel" id="map-panel" aria-label="Map filters">' +
          '<button type="button" class="map-handle" id="map-handle" aria-expanded="false"><span></span>Filters &amp; list</button>' +
          '<div class="map-panel-in">' +
            '<span class="eyebrow" style="color:var(--sun-2)">Interactive map</span><h1>Leonida</h1>' +
            '<p class="map-note">Pins use in-game coordinates. <b class="acc acc-exact">Exact spot</b> pins come from GTABase and gtadb.org map data; <b class="acc acc-area">Area only</b> pins are known by area from guides. Your Spoiler Shield hides anything past ' + esc(LEVELS[state.progress - 1].label) + ".</p>" +
            '<label class="sr" for="map-q">Search the map</label><input id="map-q" class="map-q" placeholder="Search places, loot, cars, cards…" autocomplete="off">' +
            '<div class="map-toggles"><label><span class="tick"><input type="checkbox" id="mt-found"><span class="tick-box">' + TICK_SVG + '</span></span>Hide found</label><label><span class="tick"><input type="checkbox" id="mt-locked"><span class="tick-box">' + TICK_SVG + "</span></span>Show locked pins</label></div>" +
            '<div class="map-regions" id="map-regions"></div>' +
            '<div class="map-cats" id="map-cats"></div>' +
            '<label class="sr" for="map-sub">Only show one type</label><select id="map-sub" class="map-sub"></select>' +
            '<div class="map-list" id="map-list"></div>' +
            '<p class="map-credit">Map: <a href="https://map.gtadb.org" target="_blank" rel="noopener">Yanis GTA VI Community Map via gtadb.org</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>), cropped and resized. Pins: <a href="https://www.gtabase.com/gta-6/map/" target="_blank" rel="noopener">GTABase</a>, gtadb.org landmarks (CC BY 4.0) and this guide’s research.</p>' +
          "</div>" +
        "</aside>" +
        '<div class="map-canvas" id="map-canvas" role="application" aria-label="Map of Leonida"></div>' +
      "</section>";
    document.body.classList.add("on-map");
    $("#map-handle").onclick = function () { var pnl = $("#map-panel"); var open = pnl.classList.toggle("open"); this.setAttribute("aria-expanded", open); };
    $("#mt-found").checked = mapState.hideFound; $("#mt-locked").checked = mapState.showLocked;
    $("#mt-found").onchange = function () { mapState.hideFound = this.checked; refreshMap(); };
    $("#mt-locked").onchange = function () { mapState.showLocked = this.checked; refreshMap(); };
    var qi = $("#map-q"), qt = 0; qi.value = mapState.q; qi.oninput = function () { clearTimeout(qt); qt = setTimeout(function () { mapState.q = qi.value.trim().toLowerCase(); refreshMap(); }, 160); };
    $("#map-sub").onchange = function () { mapState.sub = this.value; refreshMap(); };
    $("#map-regions").innerHTML = '<button type="button" data-r="">All</button>' + Object.keys(REGION_NAMES).map(function (r) { return '<button type="button" data-r="' + r + '">' + esc(REGION_NAMES[r]) + "</button>"; }).join("");
    $$("#map-regions button").forEach(function (b) { b.onclick = function () { mapState.region = b.dataset.r; refreshMap(); flyRegion(b.dataset.r); }; });
    if (!window.L) {
      $("#map-canvas").innerHTML = '<div class="empty" style="margin:40px">The map library could not load. Check your connection and reload. The lists on the left still work.</div>';
      refreshMap(); return;
    }
    initLeaflet();
    refreshMap();
    if (pendingFocus) { var id = pendingFocus; pendingFocus = null; setTimeout(function () { focusPoi(id); }, 350); }
  }
  var FH = W.frameH || 1333;
  function toLL(x, y) { return L.latLng(FH - y, x); }
  var cluster = null;
  function initLeaflet() {
    if (leafletMap) { leafletMap.remove(); leafletMap = null; }
    var crs = L.extend({}, L.CRS.Simple, { transformation: new L.Transformation(0.25, 0, -0.25, 0) });
    var map = leafletMap = L.map("map-canvas", { crs: crs, minZoom: 0, maxZoom: 6, zoomSnap: 1, zoomDelta: 1, wheelPxPerZoomLevel: 90, zoomControl: false, maxBoundsViscosity: 0.8 });
    map.attributionControl.setPrefix(false);
    if (window.innerWidth < 860) map.attributionControl.setPosition("topright");   // clear of the bottom sheet
    map.attributionControl.addAttribution('Map © <a href="https://map.gtadb.org" target="_blank" rel="noopener">Yanis / gtadb.org</a> <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> · Pins: GTABase, gtadb.org');
    L.control.zoom({ position: "bottomright" }).addTo(map);
    var bounds = L.latLngBounds([[0, 0], [FH, 1000]]);
    var lo = L.imageOverlay(imgSrc("leonida-map", true), bounds, { interactive: false, className: "basemap" }).addTo(map);
    var hi = L.imageOverlay(imgSrc("leonida-map"), bounds, { interactive: false, className: "basemap basemap-hi", opacity: 0 }).addTo(map);
    hi.on("load", function () { hi.setOpacity(1); setTimeout(function () { map.removeLayer(lo); }, 600); });
    // full-detail 4x4 chunks, fetched only when zoomed in
    var detail = null, N = 4;
    function ensureDetail() {
      if (detail || map.getZoom() < 3) return;
      detail = L.layerGroup().addTo(map);
      for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
        var b = L.latLngBounds(toLL(c * 1000 / N, (r + 1) * FH / N), toLL((c + 1) * 1000 / N, r * FH / N));
        L.imageOverlay(IMG_BASE + "map/z4-" + r + "-" + c + ".webp", b, { interactive: false, className: "basemap basemap-detail" }).addTo(detail);
      }
    }
    // place names are printed on the community map itself, so no extra label layer
    var zoomCls = function () { var z = map.getZoom(), el = map.getContainer(); el.classList.toggle("z-far", z < 2); el.classList.toggle("z-near", z >= 3); ensureDetail(); };
    map.on("zoomend", zoomCls);
    map.setMaxBounds(bounds.pad(0.15));
    map.fitBounds(bounds, { padding: [20, 20] }); zoomCls();
    cluster = L.markerClusterGroup ? L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 42, spiderfyOnMaxZoom: true, disableClusteringAtZoom: 5, chunkedLoading: true, chunkInterval: 120,
      iconCreateFunction: function (cl) { var n = cl.getChildCount(); return L.divIcon({ html: '<div class="clus' + (n > 99 ? " big" : "") + '"><span>' + n + "</span></div>", className: "", iconSize: [40, 40] }); } }) : L.layerGroup();
    cluster.addTo(map);
    map.on("popupopen", function (e) {
      var el = e.popup.getElement(); if (!el) return;
      applySpoilers(el, "pop-" + Date.now()); bindChecks(el);
      $$("input.track", el).forEach(function (inp) { inp.addEventListener("change", function () { var m = markerById[inp.dataset.key.slice(4)]; if (m) m.setIcon(iconFor(m._poi)); renderMapList(); }); });
    });
  }
  function iconFor(p) { return L.divIcon({ html: pinHtml(p), className: "", iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -14] }); }
  function refreshMap() {
    $$("#map-regions button").forEach(function (b) { b.classList.toggle("on", b.dataset.r === mapState.region); });
    var counts = {}, subs = {};
    W.pois.forEach(function (p) {
      if (p.x == null || (!mapState.showLocked && poiLocked(p))) return;
      counts[p.cat] = (counts[p.cat] || 0) + 1;
      if (mapState.on[p.cat] && p.sub) subs[p.sub] = (subs[p.sub] || 0) + 1;
    });
    $("#map-cats").innerHTML = CATS.map(function (c) {
      return '<button type="button" class="mc' + (mapState.on[c.id] ? " on" : "") + '" data-c="' + c.id + '" aria-pressed="' + !!mapState.on[c.id] + '" style="--c:' + c.color + '"><i>' + c.glyph + "</i>" + esc(c.label) + "<b>" + (counts[c.id] || 0) + "</b></button>";
    }).join("");
    $$("#map-cats .mc").forEach(function (b) { b.onclick = function () { mapState.on[b.dataset.c] = !mapState.on[b.dataset.c]; refreshMap(); }; });
    if (mapState.sub && !subs[mapState.sub]) mapState.sub = "";
    var sel = $("#map-sub");
    if (sel) sel.innerHTML = '<option value="">All types (' + Object.keys(subs).length + ")</option>" + Object.keys(subs).sort().map(function (s) { return '<option value="' + esc(s) + '"' + (s === mapState.sub ? " selected" : "") + ">" + esc(s) + " (" + subs[s] + ")</option>"; }).join("");
    if (leafletMap && cluster) {
      cluster.clearLayers(); markerById = {};
      var ms = [];
      W.pois.forEach(function (p) {
        if (!poiPasses(p)) return;
        var m = L.marker(toLL(p.x, p.y), { icon: iconFor(p), title: poiTitle(p), keyboard: true });
        m._poi = p; m.bindPopup(function () { return popupHtml(p); }, { maxWidth: 340, className: "gm-pop" });
        markerById[p.id] = m; ms.push(m);
      });
      if (cluster.addLayers) cluster.addLayers(ms); else ms.forEach(function (m) { cluster.addLayer(m); });
    }
    renderMapList();
  }
  function renderMapList() {
    var list = $("#map-list"); if (!list) return;
    var items = W.pois.filter(poiPasses), shown = items.slice(0, LIST_MAX);
    var groups = {};
    shown.forEach(function (p) { var k = (REGION_NAMES[p.region] || "Leonida") + "|" + (p.area || p.sub || "Around the region"); (groups[k] = groups[k] || []).push(p); });
    var keys = Object.keys(groups).sort();
    list.innerHTML = '<div class="ml-head"><span class="eyebrow">' + items.length.toLocaleString() + " places" + (items.length > LIST_MAX ? " · showing " + LIST_MAX + ", search or filter to narrow" : "") + "</span></div>" + (keys.length ? keys.map(function (k) {
      var parts = k.split("|");
      return '<div class="ml-group"><div class="ml-area"><b>' + esc(parts[1]) + "</b><span>" + esc(parts[0]) + "</span></div>" + groups[k].map(function (p) {
        var c = CAT[p.cat] || CAT.landmark;
        return '<button type="button" class="ml-item' + (poiFound(p) ? " found" : "") + '" data-id="' + esc(p.id) + '" style="--c:' + c.color + '"><i>' + (poiLocked(p) ? "?" : c.glyph) + "</i><span>" + esc(poiTitle(p)) + "</span></button>";
      }).join("") + "</div>";
    }).join("") : '<p class="map-note">Nothing matches these filters.</p>');
    $$(".ml-item", list).forEach(function (b) { b.onclick = function () { focusPoi(b.dataset.id); var pnl = $("#map-panel"); if (pnl && window.innerWidth < 860) pnl.classList.remove("open"); }; });
  }
  function focusPoi(id) {
    var p = W.pois.filter(function (x) { return x.id === id; })[0]; if (!p || !leafletMap) return;
    if (!mapState.on[p.cat]) { mapState.on[p.cat] = true; }
    if (poiLocked(p)) mapState.showLocked = true;
    mapState.region = ""; mapState.q = ""; mapState.sub = "";
    var qi = $("#map-q"); if (qi) qi.value = "";
    refreshMap();
    var m = markerById[id]; if (!m) return;
    leafletMap.flyTo(toLL(p.x, p.y), 5, { duration: reduceMotion ? 0 : 0.8 });
    setTimeout(function () { if (cluster.zoomToShowLayer) cluster.zoomToShowLayer(m, function () { m.openPopup(); }); else m.openPopup(); }, reduceMotion ? 0 : 850);
  }
  function flyRegion(r) {
    if (!leafletMap) return;
    var box = (W.regions || []).filter(function (x) { return x.id === r; })[0];
    if (!box) { leafletMap.flyToBounds(L.latLngBounds([[0, 0], [FH, 1000]]), { duration: reduceMotion ? 0 : 0.8 }); return; }
    leafletMap.flyToBounds(L.latLngBounds(toLL(box.x1, box.y2), toLL(box.x2, box.y1)), { duration: reduceMotion ? 0 : 0.8, padding: [30, 30] });
  }
  function showOnMap(id) { pendingFocus = id; go("map"); }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-gopin]"); if (b) { e.preventDefault(); showOnMap(b.dataset.gopin); } });

