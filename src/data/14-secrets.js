function egg(name, where, body) { return '<div class="egg"><h4>' + name + '</h4><p class="egg-where">' + where + "</p>" + secret(body, name) + "</div>"; }
chapter({
  id: "secrets", num: 14, title: "Secrets & Easter Eggs", short: "Secrets",
  kicker: "UFOs, cryptids, cults and nods to past GTAs",
  intro: "Every secret below is masked. The name and rough area are visible; tap the card to reveal how to trigger it and what you get. Details come from GTAside (updated 27 Nov), AOEAH, Mobalytics, MMO Culture and community finds. Where guides disagree, it says so inside the reveal.",
  sections: [
    { id: "supernatural", title: "Supernatural and sci-fi", body:
      egg("UFO abduction", "Kelly County, east of Port Gellhorn, near the Starlet Motel · from Chapter 2",
        "<p>Around <b>2:00 AM</b> in-game, after Chapter 2, find a car left with its lights on by a dark road. Follow the trail into the woods, free the woman caught in the light, then return for her car. You lose three in-game days. Reward: hidden trophy <b><i>The Truth Is Out There</i></b>.</p>") +
      egg("The alien storyline (3 parts)", "Follows the abduction",
        "<p>Keep sleeping after the abduction until you wake inside the ship: a dream puzzle with eggs, a solar-system model and a glass of milk. That leads to a restricted research site with a keypad. GTAside derives the code from the lines drawn above the keypad (2-3-4-1 unconfirmed); AOEAH gives <b>2314</b> for a north-Leonida facility. Put the milk in the containment slot to free the alien, and the UFO destroys three government vehicles.</p><p>Reward: a permanent health/stamina/Focus boost (GTAside) or a meteorite to sell (AOEAH).</p>") +
      egg("Defeat Satan", "House with an open garage north of Port Gellhorn · night",
        "<p>Talk to two metalheads (one is called Beelzebub) and tell them the music is good. Ride their van to a campfire and hold " + btn("L2") + " when told to look into the flames. Fight waves of demons with a shotgun; Satan is invulnerable until his bar turns red.</p><p>Reward: the <b>Hellspawn Comshot 12</b>, a Circles of Hell top, a tattoo design and a <b>permanent max-health boost</b>.</p>") +
      egg("Demon ritual", "Unmarked warehouse north of Capri, near Tortoise Lake · night",
        "<p>Knock out a passer-by and lay them on the pentagram to trigger a horror sequence. Save first.</p>") +
      egg("Killer clown", "Haymarket hotel, Ocean Beach · after midnight",
        "<p>Take the right-hand elevator, the one full of balloons (the left reads Out of Order). It's a jump scare referencing <i>IT</i>. No reward.</p>") +
      egg("Haunted Marbelle Hotel", "South Crosstown, Vice City",
        "<p>Enter from the back and climb the stairs. The safe code <b>955214</b> opens it for a Crowex watch and cash. Players compare it to Silent Hill.</p>") +
      egg("Pet cemetery", "Woods south of Grayson, Lummox County, near SR 73",
        "<p>Find the altar and scan it with WAiNK. It logs as a Curiosity and references <i>Pet Sematary</i>.</p>")
    },
    { id: "cryptids", title: "Cryptids and creatures", body:
      egg("Skunk Ape", "Gullet Marsh (across Gambit Bay from Jason's house); also Grassrivers / Cottonmouth Lake · Chapter 1+",
        "<p>Read the Skunk Ape flyers around Leonida to add <b>Kirk</b> as a contact, then do his night-only mission <i>Search for the Skunk Ape</i>. His strand continues with tree effigies and <i>Help Kirk Find Mr. Mangrove</i> (Lucia, night). Players report a way to hunt it for good after the strand, unconfirmed.</p>") +
      egg("The giant crab", "Pelican Valley research outpost / Gullet Marsh",
        "<p>A nod to the 2006 \"giant enemy crab\" meme. AOEAH: enter the password <b>Cleves</b> at the computer, read the lab notes, open the safe with <b>0072</b> ($1,093), then the garage with <b>0212</b> for the <b>Crabshack VF5</b> SMG, a $10,000 stash bag and a jet ski. GTAside: switch the breaker on, read the journal, step away, and the crab attacks. It also randomly jump-scares at the computer in Jason's safehouse.</p>") +
      egg("Cool Dog on a jet ski", "Open water off Gambit Bay",
        "<p>Follow the dog on the jet ski to a sandy island, where it digs up about <b>$1,200</b> (GTAside). AOEAH describes a rescue and a hidden wallet.</p>") +
      egg("Talking parrots", "Liquor store, Leonida Keys",
        "<p>Win the brawl and listen for the word \"generator\". Check the nearby generator for a cash stash. It's a nod to Tony the parrot from San Andreas.</p>") +
      egg("Red Hulk", "A farmer's giant-strawberry quest",
        "<p>The chemicals quest goes wrong and a Red Hulk parody goes on a rampage.</p>")
    },
    { id: "hunts", title: "Deadly detours", body:
      egg("Hyde Island manhunt", "Island at the very top of the map, north of Lummox County",
        "<p>Arrive alone by boat or helicopter and walk inland. You're darted and wake in a container wearing an explosive collar, then have to survive an armoured hunter and his dog (a <i>Saw</i> riff). Reward: cash and the <b>Island Poacher</b>, a unique Fairview FF-50.</p>") +
      egg("Mile Zero Air Station", "Far SW of Mariana County, at the end of the Keys bridges",
        "<p>Hit the stunt jump at the SE entrance to get inside. Rhino tanks are in the south of the base and a fighter jet is on the airfield. Taking a tank gives a wanted level and the hidden trophy <b><i>Challenging Tank</i></b>.</p>") +
      egg("Mushroom trip obstacle course", "Shipping container by Lake Tallaloko",
        "<p>A package in the container starts a hallucinogenic obstacle course.</p>")
    },
    { id: "nods", title: "Nods to past Rockstar games", body:
      egg("The literal Easter egg", "Top of a very tall radio tower (South Vice-Dale per AOEAH; GTAside says the tallest tower in Vice City)",
        "<p>Climb the ladders (6–7 minutes) to a bird's nest of painted eggs. Take one and throw it toward the city, and a cutscene shows it landing on a windshield. It's a callback to the chocolate egg in 2002's Vice City.</p>") +
      egg("Vice City 2002 portal", "12 LPL power substations across Leonida",
        "<p>Find all 12 substations; together they spell a classic 2002 cheat phrase. A portal opens with <b>Tommy Vercetti's Hawaiian shirt and motorcycle</b> (GTAside; players say Kent Paul's voice appears).</p>") +
      egg("Movie-car tribute", "Villa garage, Vespucci Island",
        "<p>A bright-green <b>Maibatsu Penumbra FF</b> styled after Paul Walker's Mitsubishi Eclipse from the first Fast &amp; Furious. Drive it away; no mission needed.</p>") +
      egg("Michael's yacht and ringtone", "Moored near Jason's house",
        "<p>The boat's navigation screen shows a Los Santos map, and Michael's <i>Wind Chimes</i> ringtone is in your phone settings. Jason's house also has the book <i>Lethal by Design: A Liberty City Memoir</i> (a GTA IV nod).</p>") +
      egg("Dexter's kill room", "Washington Island, NE Vice City (GTAside) / Bay Harbor marina (AOEAH)",
        "<p>A rooftop kit (rope, plastic sheeting, knife, syringes, toolbox) plus a twin-motor boat at the docks, referencing the Dexter series.</p>") +
      egg("Mario &amp; Luigi hats", "Ruins in Lummox County",
        "<p>Jump into the near-invisible floating block at the top for a red <b>J</b> hat and a green <b>L</b> hat.</p>") +
      egg("Monument of Leonidan Supremacy", "Manifest Canyon, Kelly County",
        "<p>A pillar, a globe and four horses with symbols. The controller vibrates and beeps in a possible Morse pattern. It's unsolved, this game's Mount Chiliad.</p>") +
      egg("Belville conspiracy garage", "Belville, Leonard County",
        "<p>Break into the garage of the house from the 2021 teaser photo: a conspiracy theorist's den with notes about \"J and L\". AOEAH reports a meteorite under the bed and snakes in car trunks.</p>") +
      egg("Smaller nods", "All over the state",
        ul(["A Western novel at Jacob's Tavern and an Arthur Morgan-style hat (Red Dead); Austin licence plates (New Austin)",
            "Mount Chiliad bar gossip early on, and a truck with an eye symbol",
            "Floyd &amp; Deborah murder podcast on On Demand radio; Fabian the yoga instructor in a magazine",
            "A Joy System console in Jason's house with three mini-games, including Tenebrae Lux",
            "A SpongeBob pineapple bus stop; a #SendBeer island spelled in cans; Purple Hippo bins"]))
    },
    { id: "stashes", title: "Hidden cash stashes", body: secret(table(["Stash", "Where", "Value"], [
      ["Teddy-bear warehouse", "South Vice-Dale", "$6,000 stash bag + about $12,000 in cocaine bricks + a safe with a card"],
      ["Crab lab", "Pelican Valley", "$1,093 safe + $10,000 stash bag"],
      ["Cool Dog's island", "Off Gambit Bay", "About $1,200"],
      ["Marbelle Hotel safe", "South Crosstown", "Cash + Crowex watch"],
      ["Parrot generator", "Keys liquor store", "Cash"],
      ["Donnie's radio tower compartment", "Keys", "About $150"],
      ["Crashed plane", "Near Hamlet", "Drug packages to fence"],
      ["Shark-attack cocaine shipment", "Open sea", "Floating cocaine"]
    ]), "Cash stash locations") },
    { id: "unconfirmed", title: "Unconfirmed leads", body: secret(ul([
      "A ghost woman at the windshield after your car stalls at night (reported near Grayson)",
      "A glowing green ghost ship offshore, seen from a lighthouse at night",
      "A Love Fist sticker on a Starlet Motel door",
      "A near-invulnerable passer-by who appears at night when you aim a sniper rifle"
    ]), "Unconfirmed leads") }
  ]
});
