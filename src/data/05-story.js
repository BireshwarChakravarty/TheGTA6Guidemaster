/* Story walkthrough. Each story chapter is masked until the viewer's progress reaches it. */
function missions(rows) {
  return table(["#", "Mission", "Play as", "Notes"], rows.map(function (r, i) { return [String(i + 1), "<b>" + r[0] + "</b>", r[1] || "", r[2] || ""]; }), "missions");
}
chapter({
  id: "story", num: 5, title: "Story Walkthrough", short: "Story",
  kicker: "Every main mission, in order, with tips and choices",
  intro: "The story runs across five chapters (about 60–80 hours). Each chapter below stays hidden until your Spoiler Shield says you've reached it. Mission order follows OutputLag (verified on the launch build) and PowerPyx. Some missions run in parallel, so your order may differ slightly.",
  sections: [
    { id: "how-it-works", title: "How the story is structured", body:
      ul([
        "There are five chapters, each ending in a finale. A trophy pops for finishing each one, sometimes a mission or two after the finale.",
        "Optional story missions and time-limited tasks (hourglass icon) sit between main missions. Main missions always wait. Hourglass tasks expire.",
        "Some missions offer <b>choices</b> that shift your Criminal Profile or your relationship. They're flagged below as <i>Choice</i>.",
        "Contacts unlock side strands as you go. The <a href=\"#strangers\">Strangers</a> chapter lists them by the chapter they appear in.",
        "<b>Save manually before every finale.</b> There is no replay menu."
      ])
    },
    { id: "chapter-1", title: "Chapter 1", ch: 1, body:
      spb(1,
      "<p>22 main missions, mostly as Jason, in the Leonida Keys.</p>" +
      missions([
        ["Prologue", "Lucia", "Opens at Hamlet Correctional"],
        ["Gone Fishing", "Jason", "Trophy: <i>Just Like Paradise</i>. Check Jason's mailbox afterwards for $20 + $120."],
        ["Gear Up", "Jason", "Pick up another gun"],
        ["Just a Scratch", "Jason", "Fix your car. One respray is free; restoring the stock engine costs $100. Can swap order with Lab Fees."],
        ["Lab Fees", "Jason", "Collect Brian's rent. Search the shelves of the hidden lab: one run took Jason from $17 to about $600. Brian's lockup (code <b>7700</b>) becomes a drop-off for narcotics, jewellery and marked bills."],
        ["Unwanted Attention", "Jason", "For Cal. Get in with the scissor lift on the right side (or climb a wall and container), open the gate from the booth, then find the <b>red Imponte Phoenix on the tow truck</b>: lower the hook and hotwire it. Keep damage low or the mission fails. Afterwards, remove your hat and glasses via the item wheel. $150 is in Brian's garage."],
        ["Pipework", "Jason", "Collect Mandy's rent. The Provoke/Defuse choice has no lasting effect."],
        ["Hey Arnold!", "Jason", "<b>Choice:</b> shoot Arnold (Jason becomes <i>Hardened</i>, with a reported $20,000 payout) or spare him (keeps your profile clean, and Brian later texts a $10,000 patch-up)."],
        ["Island Dreams", "Jason", "Work for Kenton. Use the harpoon gun on the shark to save Dobbs (a positive choice)."],
        ["Feng Shui", "Jason", "Starts once you've bought the long gun, done the house repairs and fixed the Ganado at Joey's. Place furniture in the order TV, coffee table, couch, chair. If it stalls in the console game, pause and choose Exit Game. Unlocks Cal's fishing bet."],
        ["Coming Home", "Jason", "Lucia's release. Keep her clothes bag <b>in the Ganado</b>. Carrying it into a shop or getting arrested loses it."],
        ["Clean Up After Donnie", "Jason", "Donnie's drop. Can be done before or after Buck Me."],
        ["Buck Me", "Jason", "Opens the bank account ($100 welcome bonus) and ATM deposits. Shops only take pocket cash up to $999."],
        ["Down to Earth", "Jason", "The next morning, follow Lucia to the balcony and <b>accept the meditation</b> (the trophy may need it)."],
        ["Clear Skies", "Jason", "Join Donnie on a job. Can swap with Day Release."],
        ["Day Release", "Jason &amp; Lucia", "Meet Mattia &amp; Kat. Ride the jet ski together and hold hands for the balcony jump (both raise the relationship)."],
        ["Swamped", "Jason", "<b>Choice:</b> tell Lucia what you learned. Keeping quiet hurts the relationship when she finds out."],
        ["Don Gone", "Jason", "<b>Grab Donnie's H&amp;L .38 and the $1,200 stash bag from his car's trunk</b> before destroying it."],
        ["Recalibration", "Jason &amp; Lucia", "If Lucia won't follow or freezes, fail on purpose and retry from the checkpoint."],
        ["Tourist Trap", "Jason &amp; Lucia", "Take up Mattia's offer"],
        ["Home Sweet Home", "Lucia", ""],
        ["Discharge Time", "Lucia", "Chapter finale. Trophy: <i>Paradise Lost</i>."]
      ]) +
      "<h4>Chapter 1 side content</h4>" + ul([
        "<b>Missable:</b> Get Shirley's Rum and Steal the Scooter (Shirley). About $1,300 is hidden in a white wall vent by a yellow generator.",
        "Optional: groceries, Buy Flowers, Buy Lucia a Necklace, Get the Chop, Find the Lost Drugs, Clock Out. These are small relationship and cash boosts.",
        "Deposit Cash Into BuckMe and Save for the Future: start Family Savings now.",
        "New contacts: Kenton (dive sites), Cal (fishing bet), Kirk (Skunk Ape flyers), Dr. Merle, Freddie."
      ]), "Chapter 1 mission list")
    },
    { id: "chapter-2", title: "Chapter 2", ch: 2, body:
      spb(2,
      "<p>Lucia leads, then the pair team up, around Port Gellhorn and Kelly County. <b>Save manually before each mission.</b> Several launch bugs live here.</p>" +
      missions([
        ["Girls' Trip", "Lucia", "Missions 1–3 can be done in any order"],
        ["Ambulance Chaser", "Lucia", ""],
        ["Moses", "Lucia", "Unlocks Moses at Watkins Auto Parts, who buys untracked stolen cars"],
        ["Slam Dunk", "Lucia", "With Dunk. If the painkiller objective stalls, phone Dunk yourself or reload a manual save."],
        ["Breakfast Run", "Jason &amp; Lucia", "A robbery spree (waffle house, liquor stores, thrift store, Food Mart) worth $82–$2,214. Trophy: <i>Trust</i>."],
        ["Afternoon Delight", "Jason &amp; Lucia", "Pays $10,000 via BuckMe the following in-game day"],
        ["Checking Out", "Jason &amp; Lucia", "Chapter finale. If it won't start after Afternoon Delight, sleep or advance a day and reload."]
      ]) +
      "<p>Linking missions (PowerPyx): What's in the Bag?, Take Care of Jason, Overnight Charges, Just Moved In, New Look, How Do I Look?, Painkiller Supplier, <b>Daily Driver</b> (steal the Crawler for Moses, which unlocks garage purchases), Coffee Break, Behind on Payments, Prepare for Vice City.</p>" +
      "<h4>Chapter 2 optional jobs</h4>" + ul([
        "<b>Hit Kingpin Bowling</b>: about $2,500 from the yard and office safe, plus $160 bundles in the lanes. The stash bag sold to Dunk for $2,340, and there's a Crowex Octane Orca watch.",
        "<b>Hit Avery Pawn</b>: smash the glass cases for jewellery.",
        "Billy: Thrillbillies (Thrillbilly Mud Club) and Twist Wrist, Smash, Grab ($2,000 and a dirt bike).",
        "Kyle at McKittrick Farm; Bret Vogel's <i>Veteran Hunted</i> (Jason); Alvan West's missing tourists; Impounded Vehicle; Pick Up a Gun."
      ]), "Chapter 2 mission list")
    },
    { id: "chapter-3", title: "Chapter 3", ch: 3, body:
      spb(3,
      "<p>Vice City opens up. This is the longest chapter, with 24 main missions, and where the real money starts.</p>" +
      missions([
        ["Welcome to Vice City", "Both", ""],
        ["Dealer's Choice", "Jason", "With Dre'Quan"],
        ["Dubious Provenance", "Both", "Its second half arrives later"],
        ["Mami Knows Best", "Lucia", ""],
        ["Boobie Time", "Jason", "Can come before Tyrone or after Here, Kitty Kitty"],
        ["Tyrone", "Jason", "Unlocks Tyrone's strand"],
        ["Here, Kitty Kitty", "Jason", ""],
        ["Meet the Heders", "Both", ""],
        ["Car Service", "Lucia", ""],
        ["Top Billing", "Both", ""],
        ["First Impressions", "Both", ""],
        ["Crosstown Traffic", "Lucia / Jason", "Split mission"],
        ["Credit Check", "Both", "Unlocks the dye-pack jammer, the bank jobs and payday loan robberies. Bumper to Bumper (Yago) fits in after this."],
        ["Caught Slipping", "Both", ""],
        ["Sinfrontera National Bank", "Both", ""],
        ["Security Expert", "Both", ""],
        ["Company Property", "Both", ""],
        ["Safe Word", "Both", "<b>Choice:</b> say <i>no</i> to the director. Saying yes costs relationship points."],
        ["The Missing Link", "Lucia", "With Andrea"],
        ["Ride or Die", "Jason", "With Dre'Quan"],
        ["Cooties", "Both", ""],
        ["Hidden Charges", "Both", ""],
        ["Bricked Up", "Both", ""],
        ["The Cartel Heist", "Both", "Chapter finale. Trophies: <i>Break the Bank</i> and the Chapter 3 trophy."]
      ]) +
      "<p>Also in this chapter: Send Money to Lorena (×2), Encrypted Hard Drive, <b>Clonin' Keys</b> (Key Cloner app), <b>Makin' GS</b> (steal the Zorrusso for Randy), Raul's Next Job, Heist Planning, and South Leonida Real Estate (Lucia).</p>" +
      warn("Known softlock: Jason greyed out after <i>Missing Persons</i> (324+ reports, no fix yet). Keep a rotating manual save from before it.") +
      "<h4>Chapter 3 optional</h4>" + ul([
        "Yasmani's Jewelry Jobs ($10,000–$25,000 per store); Yago's street races; <b>Race Against Yago (missable)</b>; Mall Rats (solo); Brother to Brother (Jason); Buddy? (Kyle); Get Your Wheels."
      ]), "Chapter 3 mission list")
    },
    { id: "chapter-4", title: "Chapter 4", ch: 4, body:
      spb(4,
      "<p>About 25 main missions. Several threads run in parallel, so the order shifts. Watch for the time-limited optional calls.</p>" +
      missions([
        ["Ocean Beach", "Jason (with Lucia)", "Hidden trophy <i>In The Beginning…</i> involves a cocktail with a view on Ocean Beach"],
        ["Another Life", "Lucia, then Jason", ""],
        ["Pool Day", "Both", "Meet Eddie Acosta"],
        ["Company Cars", "Both", "<b>Pick the Pfister Comet S2 for Jason</b>, the fastest sports car, for free"],
        ["Lawyer Up", "Both", "Meet Abe Gonzalez"],
        ["Heavy Lifting", "Both", "Bring Raul the hard drive"],
        ["Party Hard", "Both", "Pay Abe's Fee follows"],
        ["Photo/Shoot", "Both", "Unlocks Randy's Advanced Tracker Removal after the Mamba GT delivery. Known bug: Raul not calling afterwards."],
        ["Making Gainz", "Lucia", "Then Blood Sweat and Gear"],
        ["Too Much Baggage", "Jason", ""],
        ["Watch It", "Jason", "With Dre'Quan"],
        ["Amateur Hour", "Lucia", "Then Call Nate"],
        ["Cash Injections", "Lucia", ""],
        ["Dirty Work", "Jason (Lucia on camera)", ""],
        ["Adventures in Babysitting", "Jason", "Then Rafa's Kidnapping"],
        ["Fresh Evidence", "Jason", ""],
        ["Child's Play", "Lucia; Jason protects Andres", "Trophy: <i>Family Matters</i>"],
        ["Power Play", "Lucia, then Jason", ""],
        ["Close Surveillance", "Jason", "Can swap with Delivery Method"],
        ["Delivery Method", "Jason", ""],
        ["Team Building", "Lucia", ""],
        ["Fully Catered", "Jason", "Known crash at the delivery cutscene. Workaround: reload a save three missions earlier, change the order, and rush to the truck."],
        ["Headliners", "Lucia, then Jason", "Trophy: <i>DWNFALL</i>"],
        ["VCIA Takedown", "Both", "Trophy: <i>Hi-Jacked</i>. Tie Up Loose Ends follows."],
        ["Sunset", "Both", "After Call Valentina Back"],
        ["Starting From Zero", "Both", "Chapter finale"]
      ]) +
      "<h4>Chapter 4 optional</h4>" + ul([
        "<b>That's Where The Money Is…</b> (Yasmani) unlocks <b>repeatable bank vault robberies</b>, the best money in the game.",
        "It's A Date!; Bad Driver! (find Felipe, for Andrea); Attend Eddie Acosta's Party (solo); Dre'Quan's Gift.",
        "<b>This is a Free Call From…</b> (Lucia, Shayna): time-limited and missable.",
        "Pilot Pete's airdrop strand (Jason)."
      ]), "Chapter 4 mission list")
    },
    { id: "chapter-5", title: "Chapter 5", ch: 5, body:
      spb(5,
      "<p>The final stretch: 8–10 missions. Make sure your relationship, profile and savings are where you want them <b>before</b> the point of no return.</p>" +
      missions([
        ["Bird in the Hand", "Both", ""],
        ["Taking Liberties", "Both", ""],
        ["Doggie Bag", "Lucia (Jason and Vinny on pickup)", ""],
        ["Unfinished Business", "Both", "PowerPyx only"],
        ["VC Baby", "Both", ""],
        ["Operation Savage Glory", "Both", "Trophy: <i>Snow Storm</i>"],
        ["Honest Abe", "Both", "Then Pay Abe's Fee"],
        ["Protective Custody", "Both", "The point of no return runs straight to the credits"],
        ["The End of the Road", "Both", "Final mission with the final choices. Gold trophy <i>You Gotta Know When to Get Off</i>."]
      ]) + "<p>Ending requirements and every outcome are in <a href=\"#endings\">Relationship &amp; Endings</a>, masked separately.</p>", "Chapter 5 mission list")
    }
  ]
});
