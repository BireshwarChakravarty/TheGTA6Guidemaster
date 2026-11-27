/* Guide content model. Each chapter: {id, num, title, short, kicker, intro, spoiler?, sections:[{id,title,body}]}.
   body is trusted HTML authored in this repo. Helpers below keep the content files compact. */
window.GUIDE = { chapters: [], updated: "27 November 2026", gameVersion: "PS5 launch build (patch 1.002.001 + day-one fixes)" };
function chapter(c) { window.GUIDE.chapters.push(c); }
function ul(items) { return "<ul>" + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>"; }
function ol(items) { return "<ol>" + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ol>"; }
function table(head, rows, cls) {
  return '<div class="tbl-wrap"><table' + (cls ? ' class="' + cls + '"' : "") + "><thead><tr>" +
    head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" +
    rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") +
    "</tbody></table></div>";
}
function tip(t) { return '<p class="note note-tip"><b>Tip</b> ' + t + "</p>"; }
function warn(t) { return '<p class="note note-warn"><b>Watch out</b> ' + t + "</p>"; }
function conflict(t) { return '<p class="note note-conflict"><b>Sources disagree</b> ' + t + "</p>"; }
/* D-pad sequence: "U R D L" -> keycaps */
function pad(seq) {
  if (!seq) return '<span class="seq-unknown">Not yet discovered</span>';
  var map = { U: "↑", D: "↓", L: "←", R: "→" }, names = { U: "Up", D: "Down", L: "Left", R: "Right" };
  return '<span class="seq" aria-label="' + seq.split(" ").map(function (k) { return names[k]; }).join(", ") + '">' +
    seq.split(" ").map(function (k) { return '<kbd class="dp">' + map[k] + "</kbd>"; }).join("") +
    '<span class="seq-text">' + seq.split(" ").map(function (k) { return names[k]; }).join(" ") + "</span></span>";
}
function btn(b) { return '<kbd class="ps">' + b + "</kbd>"; }
/* ---------- Spoiler tagging ----------
   Story levels: 1-5 = story chapters, 6 = finished the story (finale / endings).
   sp(ch, html)      inline masked span, revealed automatically once progress >= ch
   spb(ch, html, l)  masked block, same rule
   secret(html, l)   discovery spoiler: always masked until clicked (unless the viewer turns on auto-reveal)
   A section can also carry {ch: N} to mask the whole section. */
function sp(ch, html) { return '<span class="spoil" data-ch="' + ch + '">' + html + "</span>"; }
function spb(ch, html, label) { return '<div class="spoil spoil-block" data-ch="' + ch + '"' + (label ? ' data-label="' + label + '"' : "") + ">" + html + "</div>"; }
function secret(html, label) { return '<div class="spoil spoil-block" data-kind="secret"' + (label ? ' data-label="' + label + '"' : "") + ">" + html + "</div>"; }
function ssec(html) { return '<span class="spoil" data-kind="secret">' + html + "</span>"; }
/* Console-specific content: shown only for the console picked at login */
function psOnly(html) { return '<div class="only-ps">' + html + "</div>"; }
function xbOnly(html) { return '<div class="only-xb">' + html + "</div>"; }
function psIn(html) { return '<span class="only-ps">' + html + "</span>"; }
function xbIn(html) { return '<span class="only-xb">' + html + "</span>"; }
