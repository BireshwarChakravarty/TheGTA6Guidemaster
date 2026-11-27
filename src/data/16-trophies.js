function slug(s) { return s.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function check(key, label) { return '<label class="tick"><input type="checkbox" class="track" data-key="' + key + '"><span class="tick-box" aria-hidden="true"></span><span class="sr">' + (label || "Done") + "</span></label>"; }
/* t(name, grade, description, tip, spoilerCh, isHidden) */
function trophies(rows) {
  return table(["", "Trophy", "Grade", "How to unlock"], rows.map(function (r) {
    var name = "<b>" + r[0] + "</b>", desc = r[2] + (r[3] ? '<span class="t-tip">' + r[3] + "</span>" : "");
    if (r[4]) { name = sp(r[4], name); desc = sp(r[4], desc); }
    else if (r[5]) { desc = ssec(desc); }
    return [check("trophy:" + slug(r[0]), r[0]), name, '<span class="grade g-' + r[1].toLowerCase() + '">' + r[1] + "</span>", desc];
  }), "trophies");
}
chapter({
  id: "trophies", num: 16, title: "Trophies & Platinum", short: "Trophies",
  kicker: "All 55 trophies, a Platinum roadmap, and a tracker",
  intro: "55 trophies: <b>1 Platinum, 2 Gold, 6 Silver, 46 Bronze</b>. 28 are hidden and all are single-player, so everything is doable in one playthrough (about 200 hours). Tick them off as you go; your ticks save to your login. Story trophy names are masked by chapter, and hidden-trophy instructions are masked as secrets.",
  sections: [
    { id: "roadmap", title: "Platinum roadmap: <i>Vice Got a Price!</i>", body: ol([
      "<b>Play the story clean.</b> Grab the Chapter 1 balcony meditation (morning after <i>Down to Earth</i>) and Donnie's trunk items, and don't let either character's profile hit Irredeemable.",
      "<b>Hoover up collectibles as you travel</b>: WAiNK everything, shoot flamingos, grab cards. 3 card sets and 100 WAiNK scans are silver trophies.",
      "<b>Do strangers when they appear.</b> Count 8 qualifying strands (see <a href=\"#strangers\">Strangers</a>).",
      "<b>Finish the story</b>, which unlocks the cheats menu and the 100% page. Never use cheats on your main save.",
      "<b>Mop up activities</b>: shooting-range golds, drone races, 250 stunts, 20 race wins, 50 challenges.",
      "<b>Grind money trophies</b>: 5 vaults, $250k laundered, $100k spent, all garages, 10 registered cars.",
      "<b>Finish 100%</b> for <i>A Long Road</i>, the gold trophy that is the bulk of the grind. Nothing on the list is missable."
    ]) },
    { id: "story-trophies", title: "Story trophies", body: trophies([
      ["Just Like Paradise", "Bronze", "Complete Gone Fishing.", "", 1],
      ["Paradise Lost", "Bronze", "Complete Chapter 1.", "", 2],
      ["T**s Ass Drug Money", "Bronze", "Complete Chapter 2.", "", 3],
      ["Vice City, Baby!", "Bronze", "Complete Chapter 3.", "", 4],
      ["Top Of The World, Ma", "Bronze", "Complete Chapter 4.", "", 5],
      ["You Gotta Know When to Get Off", "Gold", "Complete the final mission.", "Any ending works", 6],
      ["Trust", "Bronze", "Complete Breakfast Run.", "", 2],
      ["Break the Bank", "Bronze", "Complete The Cartel Heist.", "", 3],
      ["Family Matters", "Bronze", "Complete Child's Play.", "", 4],
      ["DWNFALL", "Bronze", "Complete Headliners.", "", 4],
      ["Hi-Jacked", "Bronze", "Complete VCIA Takedown.", "", 4],
      ["Snow Storm", "Bronze", "Complete Operation Savage Glory.", "", 5],
      ["Actions Speak Louder", "Bronze", "Choices made (for better or worse).", "Tied to the finale choices", 6]
    ]) },
    { id: "side-trophies", title: "Strangers and side-content trophies", body: trophies([
      ["Strangers &amp; Freaks", "Silver", "Complete 8 mission strands for strangers across Leonida.", ""],
      ["Baited My Tackle", "Bronze", "Beat Cal in a fishing challenge.", "Chapter 1, after Feng Shui"],
      ["This Was No Boat Accident", "Bronze", "Complete the final mission for Kenton.", "", 3],
      ["The Lone Rider", "Bronze", "Complete the final mission for Billy.", "", 3],
      ["Road to Rehabilitation", "Bronze", "Complete the final mission for Andy.", "", 3],
      ["Supply &amp; Demand", "Bronze", "Complete the final mission for Randy.", "", 3],
      ["Spin On This!", "Bronze", "Complete the final mission for Tyrone.", "", 3],
      ["Fair Game", "Bronze", "Hunt a unique animal for Bret.", "", 2],
      ["Positive Mental Attitude", "Bronze", "Meditate at every spot across Leonida.", "Do Jason's house spot in Chapter 1"]
    ]) },
    { id: "activity-trophies", title: "Activity and collection trophies", body: trophies([
      ["A Long Road", "Gold", "Attain 100% Completion.", "See the <a href=\"#collectibles\">100% checklist</a>"],
      ["Cunning Stunts", "Silver", "Complete 250 Stunts.", "Of 397: jumps, bridges, knife flights, base jumps"],
      ["The Shootist", "Silver", "Earn a gold medal in all Shooting Range challenges.", "42 challenges at two ranges"],
      ["Don't Touch My Deck", "Silver", "Complete 3 Collectible Card sets.", ""],
      ["You WAiNKer!", "Silver", "WAiNK It at 100 locations.", ""],
      ["Master of None", "Bronze", "Try each type of activity once.", ""],
      ["Top Fun", "Bronze", "Win a Top Fun Drone Race at every location.", "14 locations"],
      ["Earn Cash, Not Kudos", "Bronze", "Win 20 different races.", ""],
      ["Stick Fiddler", "Bronze", "Complete an arcade game.", "Bang For Your Buck"],
      ["One Last Thing", "Bronze", "Complete 50 Challenges.", ""],
      ["Whip It Good", "Bronze", "Discover 100 vehicles.", "Scan with WAiNK"],
      ["The Goodtime State", "Bronze", "Explore all of Leonida.", ""]
    ]) },
    { id: "crime-trophies", title: "Crime and money trophies", body: trophies([
      ["Hot Together", "Bronze", "Lose a 4-star Wanted Level with your partner and escape the heat.", "Try the train tunnel north of Ambrosia"],
      ["Retail Therapy", "Bronze", "Rob 3 shops back-to-back with your partner without losing your Wanted Level.", ""],
      ["Gunslinger", "Bronze", "Take down 5 enemies in a single use of Combat Focus.", "Full Focus, an assault rifle, a gang operation"],
      ["Sneakthief", "Bronze", "Rob a jewelry store without being detected.", "Richardson Jewelry &amp; Diamonds"],
      ["Maximum Withdrawal", "Silver", "Rob 5 Bank Vaults and escape.", "Unlocked by an optional mission late in the story", 4],
      ["A Classic Blitz Play", "Bronze", "Rob an Armored Truck and escape.", ""],
      ["Pest Control", "Bronze", "Rob an Illegal Operation belonging to each gang.", ""],
      ["Dime on the Dollar", "Bronze", "Earn $250,000 laundering Marked Bills through your contacts.", ""],
      ["Treat Yo Self", "Bronze", "Spend $100,000 across all shops.", ""],
      ["Little Boxes", "Bronze", "Purchase all garage properties.", "8 garages, about $160k"],
      ["On the Spot", "Bronze", "Register 10 vehicles to the Scooter Bros app.", ""]
    ]) },
    { id: "hidden-trophies", title: "Hidden trophies", body: trophies([
      ["In The Beginning…", "Bronze", "Enjoy a cocktail with a view on Ocean Beach.", "", 0, true],
      ["Catch Me If You Can", "Bronze", "Make an unscheduled departure at VCIA.", "Steal a plane from gates E3/E4", 0, true],
      ["Challenging Tank", "Bronze", "\"Kinda hot in these Rhinos.\"", "Steal a Rhino tank at Mile Zero Air Station", 0, true],
      ["Capital Offense", "Bronze", "Smash your way out of a vehicle showroom in classic style.", "A nod to the 2002 Vice City showroom escape", 0, true],
      ["Let's Go Bowling", "Bronze", "Follow-through at the Kolt &amp; Associates' bowling alley.", "Kingpin Bowling, Port Gellhorn", 0, true],
      ["Ten Pin", "Bronze", "Bowl 'em over with a melee drive-by.", "", 0, true],
      ["Personal Best", "Bronze", "\"A partnership with mass appeal.\"", "Exact trigger unconfirmed", 0, true],
      ["Bad Luck, I Guess", "Bronze", "\"Second time's the charm.\"", "Exact trigger unconfirmed", 0, true],
      ["The Truth Is Out There", "Bronze", "\"What the hell just happened?\"", "The UFO abduction, see Secrets", 0, true]
    ]) + "<p>The Platinum, <b>Vice Got a Price!</b>, unlocks automatically once the other 54 are done.</p>" }
  ]
});
