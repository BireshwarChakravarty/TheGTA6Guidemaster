/* Story walkthrough. Each story chapter is masked until the viewer's progress reaches it. */
function missions(rows) {
  return table(["#", "Mission", "Play as", "Notes"], rows.map(function (r, i) { return [String(i + 1), "<b>" + r[0] + "</b>", r[1] || "", r[2] || ""]; }), "missions");
}
chapter({
  id: "story", num: 5, title: "Story Walkthrough", short: "Story",
  kicker: "Every main mission, in order, with tips and choices",
  intro: "The story runs across a prologue and five chapters. Each chapter below stays hidden until your Spoiler Shield says you've reached it. Mission order follows GTABase's numbered mission list, cross-checked with Dexerto, gta.wiki and PowerPyx. Several missions unlock at the same time, so your order may differ; where sources disagree it's noted.",
  sections: [
    { id: "how-it-works", title: "How the story is structured", body:
      ul([
        "There are five chapters, each ending in a finale. Each chapter has a trophy, which usually pops as the <i>next</i> chapter starts rather than on the finale itself.",
        "Short linking tasks (deposit cash, see someone, go somewhere) and time-limited tasks (hourglass icon) sit between main missions. Main missions always wait. Hourglass tasks can expire.",
        "Some missions offer <b>choices</b> that shift your Criminal Profile or your relationship. They're flagged below as <i>Choice</i>.",
        "Contacts unlock side strands as you go. The <a href=\"#strangers\">Strangers</a> chapter lists them by the chapter they appear in.",
        "<b>Save manually before every finale.</b> There is no mission replay menu."
      ])
    },
    { id: "chapter-1", title: "Chapter 1", ch: 1, body:
      spb(1,
      "<p><b>Chapter 1: Just Like Paradise.</b> 22 main missions (counting the Prologue), mostly as Jason, in the Leonida Keys.</p>" +
      missions([
        ["Prologue", "Lucia", "Opens at Hamlet Correctional"],
        ["Gone Fishing", "Jason", "Trophy: <i>Just Like Paradise</i>. Unlocks Jason's house in Key Lento. Check his mailbox afterwards for small cash from Donnie and Brian (reported $20 and $120)."],
        ["Gear Up", "Jason", "Buy a long gun. Gear Up, Just a Scratch, Lab Fees and Unwanted Attention unlock together, so guides list them in different orders."],
        ["Just a Scratch", "Jason", "Fix your car. The first repair and respray are free; OutputLag reports $100 to restore the stock engine."],
        ["Lab Fees", "Jason", "Collect Brian's rent at the boutique and loot the hidden acid lab. Brian's lockup becomes a fence for narcotics, jewellery and marked bills. Payout reports vary (about $600 by mail, or a small payment now plus a later one)."],
        ["Unwanted Attention", "Jason", "For Cal: take the Phoenix out of the police impound. Keep damage low or the mission can fail. Afterwards change your hat and glasses (item wheel) or car so police stop recognising you. Unlocks the police scanner app; $150 is in Brian's garage (some guides say $350)."],
        ["Pipework", "Jason", "Collect Mandy's rent. Interrupting her or letting her talk gives the same result. Shirley calls on the way (<i>Get Shirley's Rum</i>, missable)."],
        ["Hey Arnold!", "Jason", "<b>Choice:</b> kill Arnold (logged as Hardened per GTABase; PowerPyx says Violent) or let him go (logged as Restrained, and much later Brian texts a $10,000 bonus for patching things up). Arnold is gone for good either way and the story continues the same."],
        ["Island Dreams", "Jason", "Work for Kenton ($400). Saving Dobbs from the shark only changes the final cutscene dialogue. Unlocks Kenton's dive sites."],
        ["Feng Shui", "Jason", "The call comes once you've bought the long gun, fixed the Ganado and done the house repairs. If the console game stalls, pause and choose Exit Game. Unlocks Lucia's prep errands and Cal's fishing challenge."],
        ["Coming Home", "Jason", "Lucia's release. <b>Do the prep errands first</b> (groceries, flowers, necklace, the chop, Lucia's clothes): they disappear after this mission and doing them all starts the relationship high. Keep the clothes bag in the Ganado; carrying it into a shop or getting arrested loses it."],
        ["Clean Up After Donnie", "Jason", "Donnie's drop. Can be done before or after Buck Me."],
        ["Buck Me", "Jason", "Opens the BuckMe bank account ($100 welcome bonus), ATM deposits and Family Savings. Shops only take pocket cash up to $999."],
        ["Down to Earth", "Jason", "Needs both Buck Me and Clean Up After Donnie. The next morning Lucia offers to meditate on the balcony (<i>Meditate with Lucia</i>): <b>accept</b>. It counts toward the <i>Positive Mental Attitude</i> trophy and Jason's house spot is gone after Chapter 1."],
        ["Clear Skies", "Jason", "Join Donnie on a job. GTABase, PowerPyx and gta.wiki put it after Day Release; either order works."],
        ["Day Release", "Jason &amp; Lucia", "Meet Mattia &amp; Kat. Going with Jason after the yacht scene and holding hands raise the relationship."],
        ["Swamped", "Jason", "Opens after Day Release, Clear Skies and the <i>Building a Life</i> task. <b>Choice:</b> tell Lucia about Brian's plans. Keeping quiet costs a relationship boost."],
        ["Don Gone", "Jason", "<b>Open the trunk before you destroy Donnie's car:</b> his H&amp;L .38 revolver and a stash bag (reported $1,200) are inside and lost with the car."],
        ["Recalibration", "Jason", "Last free roam before the point of no return. If Lucia won't follow or freezes, fail on purpose and retry from the checkpoint."],
        ["Tourist Trap", "Jason &amp; Lucia", "<b>Point of no return:</b> you lose the Key Lento house, the pocket cash you carry and every Chapter 1-only errand. Family Savings is kept. Make a separate manual save first."],
        ["Home Sweet Home", "Lucia", "The house stash burns, so spend or bank it beforehand."],
        ["Discharge Time", "Jason &amp; Lucia", "Chapter finale. The <i>Paradise Lost</i> trophy pops when Chapter 2's first mission starts."]
      ]) +
      "<p>Linking tasks GTABase counts in this chapter: Deposit Cash Into BuckMe, Save for the Future (start Family Savings now) and Building a Life.</p>" +
      "<h4>Chapter 1 side content</h4>" + ul([
        "<b>Missable:</b> Get Shirley's Rum and Steal the Scooter (Shirley), gone once Tourist Trap starts. Shirley's robbery target has about $1,300 hidden in a wall vent by a generator.",
        "<b>Missable:</b> <i>Ring the Bell!</i> (Cal texts after Day Release). Drive Cal home afterwards to unlock the Rusty Anchor T-shirt and cap; GTABase says skipping it locks them for good.",
        "Optional: groceries, Buy Flowers, Buy Lucia a Necklace, Get the Chop, Get Lucia's Clothes, Find the Lost Drugs, Clock Out, If the Clothes Fit. Small relationship and cash boosts.",
        "New contacts: Kenton (dive sites), Cal (fishing challenge), Kirk (Skunk Ape and tree effigies)."
      ]), "Chapter 1 mission list")
    },
    { id: "chapter-2", title: "Chapter 2", ch: 2, body:
      spb(2,
      "<p><b>Chapter 2: Paradise Lost.</b> 11 main missions. Lucia leads while Jason recovers at the Starlet Motel, then the pair team up around Port Gellhorn and Kelly County. <b>Save manually before each mission.</b></p>" +
      missions([
        ["What's in the Bag?", "Lucia", "Opens the chapter; the <i>Paradise Lost</i> trophy pops here"],
        ["Ambulance Chaser", "Lucia", ""],
        ["Just Moved In", "Lucia", ""],
        ["Girls' Trip", "Lucia", "<b>Choice</b> at the car wash: Defuse (keeps you Professional) or Provoke/Attack the Kolts (starts a fight). Vicki repays the $50 via BuckMe."],
        ["Moses", "Lucia", "Unlocks Moses at his garage, who buys untracked stolen cars, plus the Slim Jim and the Scooter Bros app"],
        ["Daily Driver", "Lucia", "Steal the Crawler for Moses ($1,250, +$500 in good condition). Unlocks garage purchases."],
        ["Slam Dunk", "Lucia", "With Dunk. Toughest fight of the chapter: bring armour and Zombix. If the painkiller objective stalls, phone Dunk yourself or reload a manual save. PowerPyx places it before Daily Driver."],
        ["Breakfast Run", "Jason &amp; Lucia", "A robbery spree worth a reported $82–$2,214. Trophy: <i>Trust</i>."],
        ["Coffee Break", "Jason &amp; Lucia", "Bret's Target Decks (hunting, <i>Fair Game</i> trophy) open after this"],
        ["Afternoon Delight", "Jason &amp; Lucia", "<b>Choice:</b> Help or Don't Help in the club. Same payout: $10,000 from Vicki via BuckMe the next in-game day."],
        ["Checking Out", "Jason &amp; Lucia", "Chapter finale. If it won't start after Afternoon Delight, sleep or advance a day and reload. The <i>T**s Ass Drug Money</i> trophy pops as Chapter 3 starts."]
      ]) +
      "<p>Linking tasks between them (GTABase and PowerPyx): Take Care of Jason / Play Nurse, Overnight Charges, New Look, How Do I Look?, Painkiller Supplier (GTABase: Got Pills?), Behind on Payments, Prepare for Vice City.</p>" +
      "<h4>Chapter 2 optional jobs</h4>" + ul([
        "<b>Hit Kingpin Bowling</b>: safe cash, a stash bag, a luxury watch and the Gutterball shotgun, plus the <i>Let's Go Bowling</i> trophy. Reported totals vary (about $2,500 plus a $2,340 stash bag in one run). Not missable: it returns in Chapter 3.",
        "<b>Hit Avery Pawn</b>: smash the glass cases for jewellery.",
        "Billy: Thrillbillies (Thrillbilly Mud Club) and Twist Wrist, Smash, Grab ($2,000 and a dirt bike). His strand continues in Chapter 3.",
        "Kyle at McKittrick Farm; Bret Vogel's <i>Veteran Hunted</i> (Jason), then Bret's Target Decks; Alvan West's missing tourists; Impounded Vehicle; Pick Up a Gun."
      ]), "Chapter 2 mission list")
    },
    { id: "chapter-3", title: "Chapter 3", ch: 3, body:
      spb(3,
      "<p><b>Chapter 3: T**s Ass Drug Money.</b> Vice City opens up. This is the longest chapter, with 26 main missions, and where the real money starts.</p>" +
      missions([
        ["Welcome to Vice City", "Both", ""],
        ["Dealer's Choice", "Jason", "With Dre'Quan"],
        ["Meet the Heders", "Both", "PowerPyx places it after Boobie Time"],
        ["Dubious Provenance", "Both", "Halifax's antiques strand. Answer the optional <i>Call Halifax</i> objective before Chapter 3 ends, or Parts 2–3 and their cash disappear."],
        ["Mami Knows Best", "Lucia", "With Mia"],
        ["Tyrone", "Jason", "Unlocks Tyrone's strand"],
        ["Here, Kitty Kitty", "Jason", ""],
        ["Car Service", "Lucia", "Steal a car for Raul"],
        ["Top Billing", "Both", ""],
        ["Boobie Time", "Jason", ""],
        ["First Impressions", "Both", "Meet Raul"],
        ["Caught Slipping", "Both", ""],
        ["Crosstown Traffic", "Lucia / Jason", "Split mission"],
        ["Credit Check", "Both", "$6,000. Unlocks the dye-pack jammer, the small bank jobs and payday loan robberies. Bumper to Bumper (Yago) fits in after this."],
        ["Clonin' Keys, Makin' Gs", "Both", "Steal the Zorrusso for Randy; gives you the Key Cloner for cars with advanced trackers"],
        ["Sinfrontera National Bank", "Both", "Scope out the bank"],
        ["Security Expert", "Both", "Heist Planning follows"],
        ["Ride or Die", "Jason", "With Dre'Quan"],
        ["Company Property", "Both", ""],
        ["The Missing Link", "Lucia", "With Andrea. PowerPyx places it after Safe Word."],
        ["Safe Word", "Both", "<b>Choice:</b> refuse the director's offer and go for the safe. Taking part costs relationship points. Opening the practice safe gives $1,500 and Gil's Kalinga .50."],
        ["Cooties", "Lucia", "Shoot the music video"],
        ["South Leonida Real Estate", "Lucia", "With Mia. Placement varies: Dexerto lists it right after Mami Knows Best, PowerPyx just before the finale."],
        ["Hidden Charges", "Both", "Prep the explosives"],
        ["Bricked Up", "Both", ""],
        ["The Cartel Heist", "Both", "Chapter finale. Trophy: <i>Break the Bank</i>. The Chapter 3 trophy (<i>Vice City, Baby!</i>) pops a couple of missions into Chapter 4."]
      ]) +
      "<p>Also in this chapter: Send Money to Lorena and Send More Money to Lorena, Encrypted Hard Drive, Raul's Next Job and Heist Planning.</p>" +
      warn("Keep a rotating manual save in this chapter. Several long story chains run here and there is no mission replay.") +
      "<h4>Chapter 3 optional</h4>" + ul([
        "Yasmani's Jewelry, ATM and Payday Loan jobs; Randy's Wish List cars.",
        "Yago's street races, including <b>Race Against Yago</b> (hourglass, can expire), then Brother to Brother (Jason).",
        "Billy: Mall Rats, then The Impaler and Hometown Heroes ($10,000 and <i>The Lone Rider</i> trophy).",
        "Buddy? (Kyle); Get Your Wheels; Papa Audacity's stunt strand; the Cellerica strand (Lucia)."
      ]), "Chapter 3 mission list")
    },
    { id: "chapter-4", title: "Chapter 4", ch: 4, body:
      spb(4,
      "<p><b>Chapter 4: Vice City, Baby.</b> About 25 main missions. Several threads run in parallel, so the order shifts. Watch for the time-limited optional calls.</p>" +
      missions([
        ["Ocean Beach", "Both", "Room 701 at the hotel becomes your base, with new outfits in the wardrobe"],
        ["Another Life", "Lucia", ""],
        ["Pool Day", "Both", "Pilot Pete calls shortly after (Jason's plane strand)"],
        ["Company Cars", "Both", "One free car each. <b>The Pfister Comet S2 has the best base stats.</b>"],
        ["Lawyer Up", "Both", "Meet Abe Gonzalez"],
        ["Party Hard", "Both", "Work personal security. Pay Abe's Fee follows."],
        ["Heavy Lifting", "Both", "Bring Raul the hard drive. PowerPyx places it before Party Hard."],
        ["Photo/Shoot", "Both", "$6,000. Unlocks Randy's Advanced Tracker Removal after the Mamba GT delivery."],
        ["Making Gainz", "Lucia", "Then Blood Sweat and Gear"],
        ["Too Much Baggage", "Jason", "Scope out the airport"],
        ["Watch It", "Jason", "With Dre'Quan"],
        ["Cash Injections", "Lucia", "With Nate (PowerPyx: after Amateur Hour and Call Nate)"],
        ["Amateur Hour", "Lucia", ""],
        ["Dirty Work", "Both", "Deal with Raina"],
        ["Adventures in Babysitting", "Jason", "Then Rafa's Kidnapping"],
        ["Fresh Evidence", "Jason", ""],
        ["Power Play", "Both", "Help Kordell's crew"],
        ["Child's Play", "Both", "Rescue Rafa. Trophy: <i>Family Matters</i>."],
        ["Headliners", "Both", "Trophy: <i>DWNFALL</i>. PowerPyx places it after Fully Catered."],
        ["Close Surveillance", "Jason", "Can swap with Delivery Method"],
        ["Delivery Method", "Jason", "Help Andrea"],
        ["Team Building", "Lucia", ""],
        ["Fully Catered", "Both", "Steal a catering truck, by stealth or loud"],
        ["VCIA Takedown", "Both", "Trophy: <i>Hi-Jacked</i>. Tie Up Loose Ends follows."],
        ["Sunset", "Both", "After Call Valentina Back"],
        ["Starting From Zero", "Both", "Chapter finale. Trophy: <i>Top Of The World, Ma</i>."]
      ]) +
      "<h4>Chapter 4 optional</h4>" + ul([
        "<b>That's Where The Money Is…</b> (Yasmani) unlocks <b>repeatable bank vault robberies</b>, the best money in the game, and Yasmani's Tail the Security Van tips.",
        "It's A Date!; Bad Driver! (find Felipe, for Andrea); Attend Eddie Acosta's Party; Dre'Quan's Gift.",
        "<b>This is a Free Call From…</b> (Lucia, Shayna): time-limited and missable.",
        "Pilot Pete (Jason): The Last Mile: Passing the Torch, The Last Mile: Backseat Pilot, Pete's Deliveries: Southpoint Airfield and Avery Allen &amp; Co. (either order), then Deliver Packages. The later jobs pay $20,000 each. gta.wiki uses different names for the last three."
      ]), "Chapter 4 mission list")
    },
    { id: "chapter-5", title: "Chapter 5", ch: 5, body:
      spb(5,
      "<p><b>Chapter 5: Top of the World, Ma.</b> The final stretch: 7 to 9 main missions depending on the source. Make sure your relationship, profile and savings are where you want them <b>before</b> the point of no return.</p>" +
      missions([
        ["Bird in the Hand", "Both", ""],
        ["Taking Liberties", "Both", ""],
        ["Doggie Bag", "Lucia", "Unlocks with VC Baby; do them in either order (Dexerto and gta.wiki list VC Baby first)"],
        ["VC Baby", "Both", ""],
        ["Operation Savage Glory", "Both", "Trophy: <i>Snow Storm</i>"],
        ["Honest Abe", "Both", "Cutscene at Abe's office"],
        ["Unfinished Business", "Both", "Last free roam before the finale. Pay Abe's Fee ($150,000) follows. Put spare cash into Family Savings: cash in your pocket is lost when the ending starts."],
        ["Protective Custody", "Both", "Point of no return: this and the final mission play back to back"],
        ["The End of the Road", "Both", "Final mission with the final choices. Gold trophy <i>You Gotta Know When to Get Off</i> (any ending)."]
      ]) + "<p>Ending requirements and every outcome are in <a href=\"#endings\">Relationship &amp; Endings</a>, masked separately.</p>" +
      sp(6, "<p><b>After the credits:</b> the game returns you to just before the finale with both characters playable, so you can finish side content or replay the finale for another ending. Cheats and the 100% checklist unlock.</p>"), "Chapter 5 mission list")
    }
  ]
});
