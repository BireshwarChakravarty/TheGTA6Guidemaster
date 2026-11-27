chapter({
  id: "vehicles", num: 10, title: "Vehicles", short: "Vehicles",
  kicker: "Fastest cars, free supercars, and keeping what you steal",
  intro: "There are no dealerships in GTA VI. You steal, register and store. Speed ratings below are the in-game 1–10 stat bars as reported by Beebom, GameSpot and KeenGamer; sites differ slightly.",
  sections: [
    { id: "fastest", title: "Fastest cars ranked", body: table(["#", "Car", "Class", "Speed / Accel / Handling", "How to get it"], [
      ["1", "<b>Truffade Thrax</b>", "Super", "8.7 stock · about 124 mph upgraded", "Free on a trailer at <b>Boone Speedway</b>; " + sp(3, "Randy's Wish List (Mansion Thrax, Dalton Island spa)") + "; or the post-story cheat (all Shopping challenges)"],
      ["1★", "Andrew Node's modified Thrax", "Super", "9.2 speed", "Garage of Andrew Node's mansion, southern Starfish Island"],
      ["2", "<b>Progen Emerus</b>", "Super", "8.3 / 8.3 / 8.4 (9+ upgraded)", "Rare spawn in upscale Vice City; the Seaspray Emerus sits in a garage in Capri; or the cheat (all Vehicle challenges)"],
      ["3", "<b>Pegassi Vitello</b>", "Super", "8.2 / 8.4 / 8.2", "Key Cloner: villa garage on Flamingo Pinkway (Waning Sands); pale-green mansion in NW Capri; Starfish Island mansion garage. Dante's Vitello (8.6/8.9/8.6) is the best all-rounder."],
      ["4", "Piccia Furia", "Super", "7.8 / 8.2 / 7.3", "Key Cloner: yellow mansion garage, Palladia Lane (Peacock Estates); southern-peninsula mansion in Capri"],
      ["5", "Bravado Gauntlet Hellfire", "Muscle", "7.8 / 7.8", "All Grade Scrapyard, SE Hamlet, just east of Boone Speedway"],
      ["6", "Pfister Comet S2", "Sports", "7.7 / 8.0 / 7.6", sp(4, "Free: choose it for Jason in <i>Company Cars</i>")],
      ["7", "Pegassi Tempesta", "Super", "7.6 / 7.8", "Cabin west of Lake Tallaloko; Eden Grove Mariana Hotels (Vice Beach); a NE 3rd St repossession tow around 1 PM. A VCPD interceptor version exists too."]
    ]) },
    { id: "special", title: "Special and rare finds", body: ul([
      "A movie-tribute tuner in a Vespucci Island villa garage. " + ssec("It's a green Maibatsu Penumbra FF nodding to Paul Walker's Eclipse from the first Fast &amp; Furious."),
      "A golden supercar under the balcony at the Crimsonpalms Condominiums near Washington Island.",
      "A gold luxury saloon in the garage after clearing the San4San Studio location.",
      "<b>281 Standout Vehicles</b> in 25 sets (Alcast). Discovering all 16 <b>Girlypop</b> vehicles unlocks the Neon Jungle filter, the <b>Ridgway</b> unlocks Yesteryear, and <b>Martha's Vamos</b> unlocks Cataclysm.",
      "Edition cars: the Vintage pack's '55 Vapid Stanier; the Ultimate Edition's '95 Grotti Cheetah, '67 Dominator Buggy, Ganado Retro and Shitzu Squalo.",
      "Planes, tanks and jets: Mile Zero Air Station (Mariana County) and VCIA. " + ssec("Taking a Rhino tank gives the hidden trophy <i>Challenging Tank</i>; stealing a plane at VCIA gates E3/E4 gives <i>Catch Me If You Can</i>.")
    ]) },
    { id: "keeping", title: "Stealing, registering and storing", body: ol([
      "<b>Scan first</b> with WAiNK (hold " + btn("R1") + ") to see condition, alarms and tracker level.",
      "Older cars: break in with a Slim Jim or smash the window. Keyless luxury cars need the <b>Key Cloner</b> app (Chapter 3).",
      "Lose any heat, then <b>register</b> it (Pay 'n' Spray or the Scooter Bros app). Registering 10 gives <i>On the Spot</i>. Trackers block mods until registered.",
      "Registration needs a free parking spot. There are <b>12 garages</b>: 4 story-given and 8 bought in the Vice City Real Estate app (about $160,000 total, from Chapter 2). That's 16 spots plus your 2 personal vehicles. Buying all 8 gives <i>Little Boxes</i>.",
      "Or sell instead: Moses for untracked everyday cars (Chapter 2); Randy for high-end Wish List cars (Chapter 3). $500,000 from selling vehicles unlocks the <i>Dark Mirror</i> filter."
    ]) + tip("If bought garages vanish from the map (a known bug), open the real estate app and tap <i>view on map</i>, and they reappear.") },
    { id: "shops", title: "Shops on the map", body: table(["Type", "Count"], [
      ["Mod shops", "14"], ["Pay 'n' Spray", "19"], ["Ammu-Nation", "24"], ["Clothing stores", "67"], ["Footwear", "17"], ["Hair &amp; beauty", "18"], ["Tattoo studios", "11"], ["Electronics", "15"]
    ]) + "<p>Spending $100,000 across shops unlocks <i>Treat Yo Self</i>. Discovering 100 vehicles gives <i>Whip It Good</i>; 100% needs 200 base models (of 277 scannable).</p>" }
  ]
});
