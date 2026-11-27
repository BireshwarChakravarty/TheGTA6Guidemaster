chapter({
  id: "activities", num: 12, title: "Activities & Things to Do", short: "Activities",
  kicker: "Races, stunts, hunting, golf and how much of each 100% needs",
  intro: "The Progress menu tracks nine activity types. Filter the map by <b>Activities</b> (blue dumbbell icon). Trying each type once earns <i>Master of None</i>, and 50 activities with your partner unlocks the <i>Videotape</i> filter.",
  sections: [
    { id: "list", title: "Every activity, with its 100% requirement", body: table(["Activity", "Total", "Needed for 100%", "Notes / reward"], [
      ["Street races", "40", "30 wins", "20 different wins → <i>Earn Cash, Not Kudos</i>. 10 wins at Gellhorn Raceway, Thrillbilly Mud Club and Boone Speedway unlocks the Repair Vehicle cheat."],
      ["Race Challenges", "13", "10 golds", "Medal-based"],
      ["Top Fun drone time trials", "42 (14 locations)", "All 42", "The 3rd race at each spot unlocks after beating par on the first two. Win at every location → <i>Top Fun</i>."],
      ["Stunts", "397 (130 jumps, 202 bridges, 40 knife flights, 25 base jumps)", "300", "250 → <i>Cunning Stunts</i> (silver). 50 jumps → Unlimited Nitrous cheat."],
      ["Shooting ranges", "42 challenges (Griffin Shooting Range north of the airport; Rodgers Ranch, Port Gellhorn)", "42 golds", "Buy the $5 Waiver Pass from the clerk. All golds → <i>The Shootist</i>. 25 bronze/silver/gold → ammo cheats."],
      ["Basketball", "100 hoops", "90", "Score once at each. It also trains Focus."],
      ["Pool", "7 opponents", "5", "Fixed bars, taverns and cafés"],
      ["Golf", "3 mini courses (King Gator, Frontier, Dino Golf) + 2 full courses", "2 mini", ""],
      ["Video games", "4 (Tenebrae Lux, Street Trash III, Time Jackers Rewind, Bang For Your Buck arcade)", "4", "Finishing an arcade game → <i>Stick Fiddler</i>"],
      ["Fishing", "Hotspots across the state", "—", "Cal's bet → <i>Baited My Tackle</i>. 100 fish → Fisheye filter. About +10 Focus per catch."],
      ["Hunting (Jason)", "15 Target Decks for Bret Vogel", "15", "Lummox County. A unique animal → <i>Fair Game</i>."],
      ["Meditation", "18 sessions at 10 spots (both characters)", "15", "All spots → <i>Positive Mental Attitude</i>. 50 meditations → Fast Forward filter."],
      ["Gym workouts", "8 gym memberships", "—", "100 workouts → Body Armor cheat"],
      ["Challenges", "8 tabs × 10 (Survival, Combat, Fitness, Shopping, Exploration, Vehicle, Sports, Criminal)", "70", "50 → <i>One Last Thing</i>. They unlock the vehicle-spawn cheats; all of them unlock the P-996 Lazer jet."]
    ]) },
    { id: "nightlife", title: "Nightlife, dates and free-roam fun", body: ul([
      "Clubs (The Vault, The Jack of Hearts), strip clubs, bars and TV and console games at the safehouse.",
      "Dates and activities with your partner raise the relationship meter.",
      "Dirt-bike and mud racing at the Thrillbilly Mud Club; airboats in Grassrivers; jet skis and diving in the Keys.",
      "Skydiving and BASE jumps: 50 from 300 ft+ unlock the Parachute cheat.",
      "Random events: listen for them with " + btn("L3") + "+" + btn("R3") + ". Robbing an Illegal Operation from every gang earns <i>Pest Control</i>.",
      "Explore all of Leonida for <i>The Goodtime State</i>.",
      "Scan animals with WAiNK or binoculars. 100% needs 100 animal studies of 255."
    ]) }
  ]
});
