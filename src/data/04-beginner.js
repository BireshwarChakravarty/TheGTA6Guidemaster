chapter({
  id: "beginner", num: 4, title: "Beginner Tips", short: "Tips",
  kicker: "What players wish they'd known in the first 10 hours",
  intro: "Gathered from GTABase, PowerPyx, games.gg and other launch guides, plus community threads where labelled. Most of the pain in GTA VI comes from losing cash, missing the few missables, and fighting the slower pace of the early chapters.",
  sections: [
    { id: "golden-rules", title: "Ten rules for your first playthrough", body:
      ol([
        "<b>Save manually before every chapter finale and big job.</b> There's no mission replay menu, and launch autosaves were unreliable until patch 01.002.002.",
        "<b>Bank your cash.</b> You carry at most $20,000 and lose it all on Wasted or Busted. Deposit at an ATM after every score.",
        "<b>Expect a slow start.</b> Chapters 1–2 pay peanuts. Real money arrives in Chapter 3 " + sp(3, "with fences Tyrone and Yasmani") + ", then " + sp(4, "repeatable bank vaults in Chapter 4") + ".",
        "<b>Play it clean.</b> Your Criminal Profile (Professional, Hardened, Violent, Psycho, Irredeemable) tracks <i>how</i> you commit crimes. Killing cops, murdering defenceless civilians and killing pets drag it toward Psycho. Stay violent long enough and you become <b>Irredeemable, which is permanent</b>; your profile also affects which ending you get.",
        "<b>Look after the relationship.</b> Time together outside missions, messages, outings and paired jobs raise Jason and Lucia's relationship level; neglect drags it down. It has four tiers, from Running on Empty up to Hot Together.",
        "<b>Start paying into Family Savings early.</b> Each savings goal raises your checking limit and most add a discount (BuckeDry at $10,000 gives 20% off RydeMe). Aim for the $2,000,000 cap over the whole game, and remember deposits can't be withdrawn.",
        "<b>Stealth first, guns last.</b> Killing raises the police response and pushes your profile toward Violent. Wounding (yellow hits) and non-lethal takedowns keep things calmer.",
        "<b>Train Focus early.</b> Shooting ranges, golf putting, pool and fishing raise max Focus; repeating a short shooting-range challenge is the fastest. Beating Cal in his fishing challenge earns the <i>Baited My Tackle</i> trophy.",
        "<b>Buy garages as soon as they unlock</b> (Chapter 2, " + sp(2, "after <i>Daily Driver</i>") + "). Every spot lets you keep one more stolen car.",
        "<b>Use Focus (" + btn("L3") + "+" + btn("R3") + ") constantly.</b> It points toward unusual noises and highlights valuables, so random events, stashes and leads are easier to find."
      ])
    },
    { id: "missables", title: "Missables to grab", body:
      table(["What", "When", "Why it matters"], [
        ["<b>Positive Mental Attitude</b> meditation", "Chapter 1, the morning after <i>Down to Earth</i>: follow Lucia to the balcony and accept her meditation", "Possibly needed for the meditation trophy (18 spots). The balcony session closes when Chapter 1 ends."],
        ["Donnie's H&amp;L .38 (unique revolver)", "Chapter 1, " + sp(1, "during <i>Don Gone</i>: open the trunk of Donnie's car <b>before</b> you destroy it (the gas can you need is in there too)."), "One-time unique weapon; it doesn't appear anywhere else"],
        ["Get Shirley's Rum / Steal the Scooter", "Chapter 1 only (Shirley)", "Close for good " + sp(1, "when you start <i>Tourist Trap</i>") + ". During Shirley's Rum, open the vent at Three Sheets Liquor for hidden cash."],
        [sp(3, "Race Against Yago"), "Chapter 3, time-limited (hourglass icon)", "Missable optional mission"],
        [sp(3, "This is a Free Call From… (Shayna)"), "Chapter 3 (can still appear in Chapter 4), Lucia only, time-limited", "Missable optional mission, not needed for 100%"],
        ["Jason's house magazines", "Key Lento, Chapter 1", "Count toward the 30 of 34 Magazines, Books &amp; Comics needed for 100%. Others sit in story buildings that lock after their mission, so grab what you see."],
        ["$5,000 in Family Savings", "Chapter 1, " + sp(1, "before you start <i>Tourist Trap</i>"), "You lose Jason's Key Lento house and your pocket cash at that point; banked savings are safe"]
      ]) + "<p>Time-limited tasks show an <b>hourglass</b>. Leave them too long and they vanish. Main story missions always wait for you. Nothing on the 100% checklist is permanently missable.</p>"
    },
    { id: "survival", title: "Combat and survival", body:
      ul([
        "Hit markers: <b>white</b> = hit, <b>yellow</b> = incapacitated, <b>red</b> = killed. In Focus, yellow points (arms, legs, knees, elbows) incapacitate and red points (head, heart) kill. Non-lethal play keeps your profile cleaner.",
        "Fight from cover, pin groups with suppressing fire, then flank. Lone rushes into tight rooms go badly.",
        "You can carry 2 concealed handguns and 2 visible long guns (one on your back, one in hand). Police react to visible weapons: stow long guns in a trunk before you walk around town.",
        "Stock up on Zombix and Adrenaline. Food, drink and sleep heal too, and first-aid kits in mission areas heal on pickup.",
        "<b>Combat Focus</b> (slow-mo): fill Focus before a fight. Taking down 5 enemies in one use earns <i>Gunslinger</i> (gang thugs count; cops and civilians reportedly don't).",
        "Weapons you own (bought or unique) are never lost for good. After death or arrest, re-collect them from your personal vehicle's trunk or any Ammu-Nation locker. Guns picked up from enemies are lost."
      ])
    },
    { id: "travel", title: "Getting around faster", body:
      ul([
        "No map fast-travel. Use <b>RydeMe</b> (bank-charged; skip the trip for an extra $100) or Paradise Taxi (pocket cash; also $100 to skip).",
        "Auto-drive is free: set a waypoint, hold " + btn("↓") + ", press " + btn("Options") + " for the cinematic camera, then hold " + btn("○") + ". Your partner can also take the wheel in chases.",
        "Keep a tough, roomy car for loot runs and a fast motorbike for escapes through Downtown traffic.",
        "Use <b>Scooter Bros</b> to have a registered car delivered (about $100).",
        "Airports have planes and helicopters. For the <i>Catch Me If You Can</i> trophy, steal a jet parked at a VCIA boarding gate (E3/E4 are easiest) and fly about 1 km from the airport."
      ])
    },
    { id: "community", title: "Community tips (Reddit, TikTok, YouTube)", body:
      ul([
        "<b>Losing the cops</b>: police remember your appearance, outfit, vehicle, visible weapon and whether you're together. Leave the red search zone, then clear each heat icon (change accessories or clothes, respray or swap cars, split up). Diving into water is a popular community tip, but guide sites haven't confirmed it works in GTA VI.",
        "<b>The Ambrosia train tunnel</b> north of Ambrosia in Kelly County shakes off police and helicopters; police don't follow along the tracks. GTABase recommends it for the <i>Hot Together</i> trophy (lose 4 stars with your partner).",
        "Scan every new car with WAiNK as you pass. The 100% list needs 200 of 277 base-model vehicles.",
        "<b>Free tuner car early</b>: a widely shared launch-week find is a hidden movie-tribute car you can take as soon as you can explore. " + ssec("It's the green Maibatsu Penumbra FF (Paul Walker / Fast &amp; Furious tribute) in a villa garage on Vespucci Island; check the trunk for a Toy Story nod.") + " See <a href=\"#secrets\">Secrets</a>.",
        "Turn on Street Names" + psIn(" and the controller Cop Scanner") + ", and turn down motion blur. These are among the most-repeated settings tips in launch guides.",
        "Use " + btn("Create") + " right after a crazy moment to clip it."
      ])
    }
  ]
});
