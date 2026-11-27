chapter({
  id: "wanted", num: 8, title: "Wanted Level & Heat", short: "Wanted",
  kicker: "Six stars, heat markers, and how to vanish",
  intro: "The police system is the biggest change from GTA V. Crimes must be <b>reported</b>, police track what they know about you through <b>heat markers</b>, and cops don't appear on the minimap. Sources: GTABase, Alcast, GameLeap and Mobalytics.",
  sections: [
    { id: "states", title: "Star states", body: table(["What you see", "What it means"], [
      ["Stars flashing", "Cops responding. Leave <i>now</i> and you may avoid them entirely."],
      ["Hollow stars", "Suspect unknown: they know a crime happened, not who did it"],
      ["Solid white stars", "In pursuit. They can see you and know who you are."],
      ["Stars flashing again", "Visual lost. They're searching your last known area."],
      ["Red stars + red zone on the map", "<b>Heat</b>: the area around your last known location is hot. Stay out of it until it cools."]
    ]) + "<p>The scale goes up to <b>6 stars</b>. Witnesses, alarms and stolen cars with advanced trackers all report crimes.</p>" },
    { id: "markers", title: "Heat markers and how to clear each one", body: table(["Marker", "Clear it by"], [
      ["Appearance recognised", "Swap accessories via the item wheel, change hairstyle at a barber, or wear a mask"],
      ["Vehicle recognised", "Respray at Pay 'n' Spray (some tracked cars are refused) or switch vehicles"],
      ["Outfit recognised", "Change clothes. Keep a spare outfit in your trunk; you can also lift clothes from some stores while wanted."],
      ["Visible weapon", "Holster with " + btn("L1") + ". Long guns can't be hidden, so drop them or stow them in a trunk."],
      ["Partner recognised", "Split up Jason and Lucia"],
      ["Recorded by CCTV", "Shoot the camera on site"],
      ["Recorded by cloud CCTV", "Can't be destroyed, so the alarm will eventually go off. Get far away."],
      ["Blood or dye-pack stains", "Shower at a safehouse"]
    ]) },
    { id: "escape", title: "Ways to lose the cops", body: ol([
      "Break line of sight and get out of the search radius. Don't flee in a straight line; use back streets and go off-road.",
      "<b>Hide</b>: duck in a parked car (hold " + btn("○") + "), get into bushes or woodland, climb ladders, or go through unlocked doors. Your map arrow shows hidden vs known.",
      "<b>Water</b>: driving off a bridge into the water is the community's favourite instant escape.",
      "<b>Tunnels</b>: the train tunnel north of Ambrosia (Kelly County) shakes off pursuers.",
      "Clear every heat marker, then lie low until the red zone fades. Re-entering it and committing another crime brings everything back.",
      "Use Focus (" + btn("L3") + "+" + btn("R3") + ") to see where cops are.",
      "K9 units track relentlessly, so keep moving. Shoot tyres to stop cars, and shoot at helicopters to make them retreat."
    ]) + warn("Killing cops escalates the response and drags your Criminal Profile toward Violent. Incapacitate or suppress instead.") },
    { id: "trophies-cheats", title: "Related trophies and cheats", body: ul([
      "<i>Hot Together</i>: lose a 4-star wanted level with your partner.",
      "<i>Retail Therapy</i>: rob 3 shops back-to-back with your partner without losing your wanted level.",
      "Cheats: <i>Raise Heat Level</i> (lose 3 stars 25 times) and <i>Raise Wanted Level</i> (50 times). The <i>Migraine</i> filter needs 6 minutes surviving at 6 stars.",
      "Patch 01.002.002 fixed a bug where you couldn't lose your wanted level."
    ]) }
  ]
});
