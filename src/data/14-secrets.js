function egg(name, where, body) { return '<div class="egg"><h4>' + name + '</h4><p class="egg-where">' + where + "</p>" + secret(body, name) + "</div>"; }
chapter({
  id: "secrets", num: 14, title: "Secrets & Easter Eggs", short: "Secrets",
  kicker: "UFOs, cryptids, cults and nods to past GTAs",
  intro: "Every secret below is masked. The name and rough area are visible; tap the card to reveal how to trigger it and what you get. Locations are checked against the GTABase map's easter-egg pins and at least one guide (Red Bull, Dexerto, gameta, Into Indie Games, Dot Esports). Where guides disagree, it says so inside the reveal.",
  sections: [
    { id: "supernatural", title: "Supernatural and sci-fi", body:
      egg("UFO abduction", "Kelly County, a country road on the east side of Port Gellhorn near the Starlet Motel · from Chapter 2",
        "<p>Around <b>2:00 AM</b> in-game, look for a car left by the road with its lights flashing and doors open, where a small road forks off. It doesn't appear every night: drive off and come back. Follow the track into the woods, help up the woman caught in the light, then go for her car. The UFO takes you and you wake <b>three days</b> later. Reward: hidden trophy <b><i>The Truth Is Out There</i></b> (watching from a distance doesn't count).</p>") +
      egg("The alien rescue (follows the abduction)", "A dream, then a fenced compound south of Hamlet",
        "<p>Sleep at a safehouse on later nights until you wake in a white room. Go through the round door, crouch through the egg room along the left wall, rotate the third planet in the solar-system room, then follow the lit hall to a keypad. Count the light bars in each column, left to right, for the code; gameta and Into Indie Games say it's <b>different in every save</b> (Red Bull and Dexerto quote 2314). At the console, press buttons until every light is lit (4-3-4-3-1 worked for both guides) and pull the lever. Take the milk from the cow room on the left (don't drink it) and put it in the machine on the right.</p><p>Then drive to the unmarked fenced compound south of Hamlet, at the north end of the airstrip between Cottonmouth Lake and Hamlet. Ram the gate, enter on the right side, use the dream code at the Restricted Area keypad and repeat the console, milk and machine steps. Grab the alien and run before the gas gets you; outside, the UFO collects it and destroys the guards.</p><p>Reward: a <b>permanent boost to max health, stamina and Focus</b>.</p>") +
      egg("Defeat Satan", "House with an open garage in north Port Gellhorn · midnight to 4 AM, Chapter 2+",
        "<p>Chat with the two metalheads in the garage (Beelzebub and Dave), then ride their van to a campsite and hold " + btn("L2") + " to stare into the fire. Fight the exploding minions in hell; shoot Satan only when his health bar turns red. Dying sends you back to the camp.</p><p>Reward: the <b>Hellspawn Comshot 12</b> (by the carved throne at a mountain campsite in North Kelly County), a <b>permanent health boost</b>, a Circles of Hell top, demon tattoo designs and the painted van, left at the house.</p>") +
      egg("Killer clown", "The Haymarket, Ocean Beach",
        "<p>Go left from reception to the elevators; a red balloon marks the left one. Call the <b>right-hand</b> elevator: it arrives full of balloons. Step in, the lights go out and a clown appears for a moment, an <i>IT</i> reference. No reward.</p>") +
      egg("Haunted Marbelle Hotel", "Crosstown, Vice City",
        "<p>Mannequins, doors that open themselves, whispers and lights cutting out. A safe is in the basement; the code paper is on the roof (players found <b>955214</b>). Players compare it to Silent Hill.</p>") +
      egg("Ghost Ship and the Cursed Knife", "St. Lucia Lighthouse, Little Hardin Island · 10 PM–4 AM",
        "<p>Climb the lighthouse after 10 PM to watch a ghost fight. Then read the journal in the Ghost's House nearby (10 PM–4 AM), take a boat east, and around 1:30 AM dive to a small sunken boat off the island's east point for the <b>Cursed Knife</b>. Carry the knife up the lighthouse to summon the ghost ship.</p>") +
      egg("Pet cemetery", "Woods south of Grayson, Lummox County, near SR 73",
        "<p>Find the altar and scan it with WAiNK. It logs as a Curiosity and references <i>Pet Sematary</i>. (Listed by Dexerto; location from a single guide.)</p>")
    },
    { id: "cryptids", title: "Cryptids and creatures", body:
      egg("Skunk Ape", "Gullet Marsh and Cottonmouth Lake, Grassrivers · Chapter 1+",
        "<p>Read a Skunk Ape flyer (one is in Key Lento) to add <b>Kirk</b> as a contact, then do his night-only mission <i>Search for the Skunk Ape</i> and follow the creature to a totem shrine. A Weazel News report then plays on the TV at Jason's house. His strand continues with <i>Help Kirk Find Mr. Mangrove</i> (night): Kirk lends you the Mister Mangrove Laird 350 and you keep it. A phone in a swamp cabin with two bodies holds a Skunk Ape attack video.</p>") +
      egg("The giant crab", "Abandoned research outpost, Pelican Valley / Gullet Marsh",
        "<p>A nod to the 2006 \"giant enemy crab\" meme. Switch on the power box, read the paper in the left room and use its last word as the computer password, then look away from the screen and the crab attacks. Open the house safe with <b>0072</b> and the boat shack with <b>0212</b> for the <b>Crabshack VF5</b> and marked bills (GTABase: $8,000 in the shack; payouts reported by players vary).</p>") +
      egg("Cool Dog on a jet ski", "Open sea, e.g. off Gambit Bay / Key Lento",
        "<p>Swim well out to sea and wait until you hear barking. A dog on a neon jet ski leads you to a secluded island where you find a wallet with <b>$1,218</b> and sunglasses (Red Bull). GTABase also pins a Dog Island north of the Zephyr Islands (night) where you can play fetch with the dogs.</p>") +
      egg("Red Hulk", "McKittrick Farm, Frogswater, Kelly County (NE of the Starlet Motel)",
        "<p>Take the <i>Pilot Wanted</i> flyer from the Starlet Motel office in Chapter 2 to meet farmer Kyle McKittrick. After his Chapter 3 text, <i>Buddy? (Check on Kyle)</i> finds him turned into a red-skinned brute. Kill him for $5,000, or spare him and take an optional hug that hurts.</p>")
    },
    { id: "hunts", title: "Deadly detours", body:
      egg("Hyde Island manhunt", "Island at the very top of the map, north of Lummox County · Chapter 1+",
        "<p>Boat over to Hyde Island (or help the couch lady in La Perle at night and get kidnapped there) and walk inland. You're tranquilliser-darted and wake in a container, hunted (a <i>Saw</i> / <i>Manhunt</i> riff). Loot the shacks, ambush the night-vision hunter and escape on the boat on the west side. Reward: <b>$20,000</b> and the <b>Island Poacher FF-50</b> unique rifle.</p>") +
      egg("Mile Zero Air Station", "Far SW of Mariana County, at the end of the Keys bridges",
        "<p>Hit the Mile Zero Air Station Southeast stunt jump to get inside. Rhino tanks park in the south of the base and P-996 Lazer jets sit in the hangars on the airfield. Taking a tank gives a wanted level, and fighting from it pops the hidden trophy <b><i>Challenging Tank</i></b>.</p>") +
      egg("Mushroom trip", "Orange shipping container near Lake Tallaloko, Lummox County",
        "<p>Lick the mushroom on the workbench to start a hallucinogenic sequence.</p>")
    },
    { id: "nods", title: "Nods to past Rockstar games", body:
      egg("The literal Easter egg", "Top of a tall radio mast (GTABase: Bluegrass, near Hamlet; Red Bull: the tallest radio tower in Vice-Dale County)",
        "<p>Climb the ladders to a bird's nest of eggs. Take one and throw it with the power gauge fully charged, and a secret cutscene plays. It's a callback to the egg in 2002's Vice City. The platform is also a BASE jump start.</p>") +
      egg("Vice City 2002 portal", "Starts at the Badger R&amp;D radio tower, Key Lento · 12 LPL power substations",
        "<p>Visit the 12 LPL substations; each has a letter and a lever or button, and together they spell the Vice City cheat <b>LIFE IS PASSING ME BY</b>. Finish at Reactor 2 inside the Tortoise Head power station east of Hamlet between 7 PM and 6 AM. The portal takes you to a PS2-style Malibu Club, and you come back with <b>Tommy Vercetti's Hawaiian shirt and motorcycle</b>. Rockstar hasn't commented.</p>") +
      egg("Movie-car tribute", "Villa garage, Neptune Circle, Vespucci Island",
        "<p>A bright-green <b>Maibatsu Penumbra FF</b> styled after Paul Walker's Mitsubishi Eclipse from the first Fast &amp; Furious. No tracker, so you can just drive it away.</p>") +
      egg("Michael's boat and ringtone", "Moored at Jason's house, Key Lento",
        "<p>The boat Michael loses in GTA V's <i>Father/Son</i>; its navigation screen shows a Los Santos map. A <i>Wind Chimes</i> ringtone is in your phone settings. In Chapter 1 only, a side table by the back door of Jason's house holds a former Liberty City gangster's memoir about 2008 (a GTA IV nod).</p>") +
      egg("Dexter's apartment and kill room", "Washington Island near Top Fun Drones, Vice Beach; a garage in Key Lento",
        "<p>The Vice Beach apartment can't be entered, but a kill kit is in a rooftop toolbox and a boat like the <i>Slice of Life</i> is moored at the jetty. A garage in Key Lento is a full kill room: plastic wrap, knives, hammers and a chainsaw.</p>") +
      egg("Mario &amp; Luigi hats", "Ruins by a train tunnel in Lummox County",
        "<p>Break the Mario-style floating block to unlock Mario and Luigi hats.</p>") +
      egg("Monument of Leonidan Supremacy", "Manifest Canyon, Kelly County",
        "<p>A pillar, a globe and four horses with symbols. Near it the controller vibrates and beeps in a Morse-like pattern. Players report that looking at the globe through a lens during a lightning storm, or flying into the globe, does something; no one has a full solution. Stone circles on Mount Kalaga look related. It's this game's Mount Chiliad.</p>") +
      egg("Belville simulation garage", "Belville, Leonard County",
        "<p>Break into the garage of the house first seen in a GTA San Andreas: The Definitive Edition image in 2021. Inside are handwritten notes from a man convinced he lives in a video game, with the number 6 everywhere.</p>") +
      egg("Smaller nods", "All over the state",
        ul(["A Western novel about New Austin at Jacob's Tavern in Millport, and an Arthur Morgan-style hat at a Port Gellhorn yard sale (Red Dead)",
            "Bar gossip about a Mount Chiliad bunker with jetpacks; a Body Copy magazine featuring Fabien LaRouche (GTA V)",
            "A Love Fist sticker at the Starlet Motel and an 'Ocean View' sign (Vice City)",
            "A piano in a Rialto Islands garage and a keyboard at the Tisha-Wocka Flea Market that play the GTA Vice City and GTA IV themes",
            "A Tommy Vercetti garden gnome mooning rubber ducks near the Starlet Motel sign; an old Italian man at an Ambrosia vineyard talking about his gangster past at 75",
            "Grove Street in Hamlet; a Bugstar van at a fumigation tent in Capri; a Vamonos-style pest-control front in Capri (Breaking Bad)",
            "A Scarface scene by Bobby Hurricane's on Shore Drive, Ocean Beach; a #SendBeer sign spelled in cans on Mariana Island; an 'ASS MAN' plate in the Hamlet impound yard"]))
    },
    { id: "more", title: "More oddities on the map", body:
      egg("Fountain of Youth", "Gazebo fountain, Capri",
        "<p>A quick drink fills health, stamina and Focus to their temporary max.</p>") +
      egg("Old Goliath tree carving", "Ambrosia",
        "<p>With a knife in your inventory, interact with the tree to carve \"J+L\" in a heart for a big relationship boost. The nearby Ammu-Nation sells knives.</p>") +
      egg("Invincible stalker", "Tower in Key Lento",
        "<p>Watch a passer-by from the top of the tower and they come after you. They can't be shot, and they kill you.</p>") +
      egg("Foggy-road ghost", "Short road in Lummox County · around 3 AM",
        "<p>Fog rolls over one stretch of road and a ghost appears. You can stay in your car.</p>") +
      egg("Lucia possessed", "Abandoned factory by Temner Technologies, Capri",
        "<p>An abandoned factory with a paranormal scene.</p>") +
      egg("Bird cult", "Southwest Mariana County",
        "<p>A demonic star-bird shrine in one building and \"Don't trust the birds\" written in the one across.</p>") +
      egg("Locked-up bear", "Building near Tucker's Tower, Kelly County",
        "<p>Run into the side door to release a brown bear. Save first.</p>")
    },
    { id: "stashes", title: "Hidden cash stashes", body: secret(table(["Stash", "Where", "Value"], [
      ["Crab lab", "Pelican Valley", "Safe (code 0072) plus marked bills in the shack; amounts vary by report"],
      ["Cool Dog's island", "Open sea", "Wallet with $1,218"],
      ["Marbelle Hotel safe", "Crosstown basement", "Contents vary by report"],
      ["Crashed plane", "Grassrivers, south of Hamlet", "Cocaine and a map"],
      ["Cocaine Yacht shark attack", "Open sea west of Watson Bay", "Floating cocaine"],
      ["Exploding beached whale", "Gulf coast below Gellhorn International Raceway", "Cocaine bricks and a gun"]
    ]) + "<p>Not yet confirmed by a second source: a teddy-bear warehouse stash in South Vice-Dale and a cash compartment at Donnie's radio tower.</p>", "Cash stash locations") },
    { id: "unconfirmed", title: "Unconfirmed leads", body: secret(ul([
      "A demon ritual: knock out a passer-by and lay them on a pentagram in a warehouse north of Capri, near Tortoise Lake",
      "Talking parrots after a brawl at a Keys liquor store, hinting at a generator with cash (a nod to San Andreas)",
      "A ghost woman at the windshield after your car stalls at night near Grayson",
      "A child's voice in the tall grass near the Leonard County broadcast tower between 11 PM and 4 AM (GTABase pin)"
    ]), "Unconfirmed leads") }
  ]
});
