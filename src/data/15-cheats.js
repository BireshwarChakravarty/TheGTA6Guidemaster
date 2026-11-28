function cheats(rows) { return table(["Cheat", "Effect", "Unlock requirement", "Code (hold " + btn("L1") + ", press " + btn("R1") + ", then D-pad)"], rows.map(function (r) { return ["<b>" + r[0] + "</b>", r[1], r[2], pad(r[3])]; }), "cheats"); }
var V = "L U R D L ";
chapter({
  id: "cheats", num: 15, title: "Cheat Codes", short: "Cheats",
  kicker: "All 61 cheats, how to unlock them, and every code for PS5 and Xbox",
  intro: "Cheats are earned, not free: the Cheats page appears in the Progress menu <b>after you finish the story</b>, and each cheat has its own unlock requirement. Entering a code for a cheat you haven't unlocked does nothing. The D-pad sequences are identical on PS5 and Xbox Series X|S. Codes are from GTABase's PS5 and Xbox lists, cross-checked against GTABoom, GameSpot, VICE, Beebom and Insider Gaming (Nov 2026).",
  sections: [
    { id: "how", title: "How to enter a cheat", body: ol([
      "Press " + btn("↑") + " on the D-pad to bring up the phone.",
      "<b>Hold " + btn("L1") + " and press " + btn("R1") + "</b>, then keep holding the bumpers and enter the D-pad sequence.",
      "Re-enter a code to turn that cheat off. Some cheats conflict: activating Attack Force turns Unlimited Focus off, and vice versa."
    ]) + warn("Entering any cheat <b>disables trophies and saving</b> for the rest of that session, and anything you do afterwards (including cheat money) is lost when you quit. Make a manual save before you start, then quit and reload it to earn trophies again. Cheats are single-player only.") },
    { id: "player", title: "Player cheats", body: cheats([
      ["$250,000", "Instantly adds $250,000 (lost when you quit, as saving is off)", "Finish the story", "U R D L U L D R"],
      ["Drunk", "You and your partner get drunk", "Spend $2,500 on alcohol", "U L R U U L R U L R"],
      ["Raise Heat Level", "Raises heat across the map", "Lose a 3-star wanted level 25 times", "L D R D U D U"],
      ["Raise Wanted Level", "Raises your wanted level", "Lose a 3-star wanted level 50 times", "L D R D U R U"],
      ["Unlimited Focus", "Focus never drains", "Finish the story", "D U U D U D U D U R"],
      ["No Fall Damage", "Immune to falls", "Survive a 40 ft freefall 20 times", "D U U U U U U U D"],
      ["Parachute", "Adds a parachute", "50 skydives or BASE jumps from 300 ft+", "R U L U R U L U R"],
      ["Body Armor", "Full armour", "Complete 100 workouts", "D U L U U U U U D D"],
      ["Repair Vehicle", "Fully repairs your vehicle", "Win 10 races (Gellhorn Raceway, Thrillbilly Mud Club, Boone Speedway)", "R D D R D R R D"],
      ["Unlimited Nitrous", "Infinite nitrous and fuel", "Complete 50 stunt jumps", "R D D R D R R L"]
    ]) },
    { id: "combat", title: "Combat cheats", body: cheats([
      ["Max Ammo", "Fills all ammo", "25 bronze+ shooting-range medals", "D U R D L L U U D L"],
      ["Infinite Ammo", "Ammo never runs out", "25 silver+ medals", "D U R D L L U D D D"],
      ["No Reload", "Infinite ammo, no reloading", "25 gold medals", "D U R D L L U D D U"],
      ["All Explosive Weapons", "Every explosive with full ammo", "Throw 100 grenades", "R U L U R U L U L"],
      ["Incendiary Ammo", "All rounds ignite", "Burn 100 enemies", "D U R D L D U R D D"],
      ["Exploding Bottles", "Bottles explode when damaged", "Throw 100 Molotovs", "D U L L R D D U L"],
      ["Explosive Shotgun", "Mason &amp; Keen Shortstraw with explosive shells", "Hit 100 enemies with explosive damage", "D U R D L D U R D L"],
      ["Hauners H-AT", "Adds the H-AT launcher", "Destroy 100 vehicles", "R U L U R U L U U"],
      ["Attack Force", "Bullets and punches launch targets", "Finish the story", "D U L L R D D U D"],
      ["Exploding Balls", "Sports balls explode on impact", "20 enemies hit with explosive damage", "D U L L R D D U R"],
      ["Vehicle Force", "Collisions launch targets", "Kill 25 enemies with a vehicle", "D U L L R D L U D"]
    ]) },
    { id: "spawns", title: "Vehicle spawn cheats (all start ← ↑ → ↓ ←)", body: cheats([
      ["Interstate Ambulance", "Spawns it", "Discover it in the Progress menu", V + "R R R"],
      ["Airboat 09", "Spawns it", "5 Survival challenges", V + "D U R"],
      ["Bravado Banshee", "Spawns it", "All Combat challenges", V + "R U L"],
      ["Tuff BMX", "Spawns it", "5 Fitness challenges", V + "L U R"],
      ["Maibatsu Boomazoom", "Spawns it", "5 Shopping challenges", V + "L U L"],
      ["Nagasaki Carbon RS", "Spawns it", "All Exploration challenges", V + "L U U"],
      ["'65 Vapid Dominator", "Spawns it", "All Fitness challenges", V + "R L R"],
      ["Progen Emerus", "Spawns it", "All Vehicle challenges", V + "R U R"],
      ["Inflatable Flamingo", "Spawns it", "Destroy 50 cocaine flamingos", V + "D U D"],
      ["MTL Pumper", "Spawns it", "Discover it in the Progress menu", V + "R R U"],
      ["Vapid Stanier G2 Taxi", "Spawns it", "5 Sports challenges", V + "R R L"],
      ["Hauners P-996 Lazer", "Spawns the jet", "Complete ALL challenges", V + "U U D"],
      ["HVY Bulldozer", "Spawns it", "Discover it in the Progress menu", V + "R R D"],
      ["Lapwing Mallard", "Spawns it", "5 Vehicle challenges", V + "U U U"],
      ["Brimstone Golfer", "Spawns it", "All Sports challenges", V + "R U D"],
      ["Hauners Rhino Tank", "Spawns it", "All Survival challenges", V + "R L U"],
      ["Maibatsu Sanchez", "Spawns it", "5 Criminal challenges", V + "L R U"],
      ["Nagasaki Sea Sparrow", "Spawns it", "5 Exploration challenges", V + "U U R"],
      ["Speeder 700 GT", "Spawns it", "5 Combat challenges", V + "D U U"],
      ["Truffade Thrax", "Spawns the fastest car", "All Shopping challenges", V + "R U U"],
      ["Western Zombie Bobber", "Spawns it", "All Criminal challenges", V + "L U D"]
    ]) },
    { id: "world", title: "Environment cheats", body: cheats([
      ["Move Time Forward", "Skips ahead", "Find 10 collectible watches", "D R U D R U U"],
      ["Pause Time of Day", "Freezes the clock", "Find 20 collectible watches", "D R U D R U L"],
      ["Cycle Weather", "Steps through weather", "Finish the story", "D R U D R U R"]
    ]) },
    { id: "filters", title: "Screen-filter cheats (all start ↓ ↓ ↑ → → ↑ ← ←)", body: cheats([
      ["Golden Hour", "Golden tint, widescreen", "Hold hands with your partner for 4 hours", "D D U R R U L L U U"],
      ["Powdered Sugar", "White world with sparkles", "Scan all space debris with WAiNK", "D D U R R U L L U R"],
      ["Pinhole", "Pinhole-camera look", "Clear 25 gang operations with your partner", "D D U R R U L L U D"],
      ["Neon Jungle", "Neon highlights", "Discover all 16 Girlypop vehicles", "D D U R R U L L U L"],
      ["Yesteryear", "Black-and-white CRT TV", "Discover the Ridgway", "D D U R R U L L R U"],
      ["Cataclysm", "Murky smoke", "Discover Martha's Vamos", "D D U R R U L L R R"],
      ["Videotape", "VHS look", "50 activities with your partner", "D D U R R U L L R D"],
      ["Dark Mirror", "Black, upside-down world", "Earn $500,000 selling vehicles", "D D U R R U L L R L"],
      ["Migraine", "Blurred and distorted", "Survive 6 minutes at 6 stars", "D D U R R U L L D U"],
      ["Dollhouse", "Vivid colours, narrow frame", "Spend 8 hours with your partner", "D D U R R U L L D R"],
      ["Bubblegum", "Purple and yellow with sparkle", "All 24 Vice City Flamingos cards", "D D U R R U L L D D"],
      ["Fast Forward", "Motion blur, fast clouds", "Complete 50 meditations", "D D U R R U L L D L"],
      ["Fisheye", "Fisheye lens", "Catch 100 fish", "D D U R R U L L L U"],
      ["Faded Glory", "Colour CRT TV", "Rob 50 stores with your partner", "D D U R R U L L L R"],
      ["Pixel Art", "Pixelated", "Earn $250,000 selling collectibles", "D D U R R U L L L D"],
      ["Hellscape", "Red-orange heat haze", "Steal 100 cop vehicles", "D D U R R U L L L L"]
    ]) + conflict("Migraine was the last code found: GTABase and GTABoom list it, while some guides still show it as TBA. Insider Gaming gives different unlock requirements for four cheats ($250,000: earn $250,000 fencing goods; Unlimited Focus: 100 headshots; Attack Force: 100 melee kills or knockouts; Cycle Weather: reveal the whole map) and lists All Explosive Weapons ending in → instead of ←. GTABase, GameSpot, VICE, Beebom and GTABoom agree with the table above.") }
  ]
});
