chapter({
  id: "beginner", num: 4, title: "Beginner Tips", short: "Tips",
  kicker: "What players wish they'd known in the first 10 hours",
  intro: "Gathered from Reddit threads, launch-week YouTube and TikTok guides, GameSpot, Inven Global and early-access reviews. Most of the pain in GTA VI comes from losing cash, missing the few missables, and fighting the slower pace of the early chapters.",
  sections: [
    { id: "golden-rules", title: "Ten rules for your first playthrough", body:
      ol([
        "<b>Save manually before every chapter finale and big job.</b> There's no mission replay menu, and launch autosaves were unreliable until patch 01.002.002.",
        "<b>Bank your cash.</b> You carry at most $20,000 and lose it all on Wasted or Busted. Deposit at an ATM after every score.",
        "<b>Expect a slow start.</b> Chapters 1–2 pay peanuts. Real money arrives in Chapter 3 " + sp(3, "with fences Tyrone and Yasmani") + ", then " + sp(4, "repeatable bank vaults in Chapter 4") + ".",
        "<b>Play it clean.</b> Your Criminal Profile tracks <i>how</i> you commit crimes. Killing cops and civilians drags it toward Psycho, and <b>Irredeemable is permanent</b> and locks you out of the best ending.",
        "<b>Answer Lucia's (or Jason's) calls.</b> Ignoring your partner lowers the relationship meter, and the relationship has real consequences later.",
        "<b>Start paying into Family Savings early.</b> The joint account matters a lot later. Aim for the $2,000,000 cap over the whole game, and remember deposits can't be withdrawn.",
        "<b>Stealth first, guns last.</b> Enemies flank and spread out, and ammo is scarce early. Suppressors delay the police response.",
        "<b>Train Focus by fishing.</b> About +10 per catch is the fastest gain, and Cal's fishing bet also earns a trophy.",
        "<b>Buy garages as soon as they unlock</b> (Chapter 2, " + sp(2, "after <i>Daily Driver</i>") + "). Every spot lets you keep one more stolen car.",
        "<b>Use " + btn("L3") + "+" + btn("R3") + " constantly</b> to locate sounds. Random events, stashes and leads hide behind noises."
      ])
    },
    { id: "missables", title: "Missables to grab", body:
      table(["What", "When", "Why it matters"], [
        ["<b>Positive Mental Attitude</b> meditation", "Chapter 1, the morning after <i>Down to Earth</i>: follow Lucia to the balcony and accept her meditation", "Possibly needed for the meditation trophy. Jason's house meditation spot is lost after Chapter 1."],
        ["Donnie's H&amp;L .38 (legendary pistol)", "Chapter 1, " + sp(1, "during <i>Don Gone</i>: check the trunk of Donnie's car <b>before</b> you destroy it. Also take the $1,200 stash bag."), "One-time unique weapon"],
        ["Get Shirley's Rum / Steal the Scooter", "Chapter 1 only (Shirley)", "Disappear after Chapter 1. Shirley's Rum has about $1,300 hidden in a white wall vent by a yellow generator."],
        [sp(3, "Race Against Yago"), "Chapter 3, time-limited (hourglass icon)", "Missable optional mission"],
        [sp(4, "This is a Free Call From… (Shayna)"), "Chapter 4, Lucia only, time-limited", "Missable optional mission"],
        ["Jason's house magazines", "Key Lento, Chapter 1", "The first 5 of the 30 magazines needed for 100%"]
      ]) + "<p>Time-limited tasks show an <b>hourglass</b>. Leave them too long and they vanish. Main story missions always wait for you. Nothing on the 100% checklist is permanently missable.</p>"
    },
    { id: "survival", title: "Combat and survival", body:
      ul([
        "Crosshair colours: <b>white</b> = hit, <b>yellow</b> = will incapacitate, <b>red</b> = kill. Shooting limbs incapacitates, which keeps your profile cleaner.",
        "Use <b>suppression fire</b> to pin groups, then flank. Tight rooms are death traps because enemies coordinate.",
        "You can carry 2 concealed handguns and 2 visible long guns. Long guns can't be hidden from police: stow them in a trunk.",
        "Stock up on Zombix and Trauma Kits, and remember each character has their own supply.",
        "<b>Combat Focus</b> (slow-mo): fill Focus before a fight. Taking down 5 enemies in one use earns <i>Gunslinger</i>.",
        "Legendary (gold-named) weapons are yours forever, even after death, and can be re-collected at Ammu-Nation."
      ])
    },
    { id: "travel", title: "Getting around faster", body:
      ul([
        "No fast-travel button. Use <b>RydeMe</b> (pay $100 to skip the trip), Paradise Taxi, or public transit.",
        "Hold " + btn("○") + " while driving to auto-drive to the waypoint, or hold " + btn("↓") + " for the cinematic autopilot. Your partner can drive too.",
        "Keep an <b>SUV</b> for durability and loot space, and a <b>truck</b> for ripping ATMs off walls in Yasmani's ATM jobs.",
        "Use <b>Scooter Bros</b> to have your car delivered (Premium: 3 free deliveries a day).",
        "Airports have planes and helicopters (see the <i>Catch Me If You Can</i> trophy at VCIA gates E3/E4)."
      ])
    },
    { id: "community", title: "Community tips (Reddit, TikTok, YouTube)", body:
      ul([
        "<b>Lose the cops instantly</b>: drive off a bridge into the water. It's one of the most-shared Reddit tips. Diving and swimming away breaks pursuit fast.",
        "<b>The Ambrosia train tunnel</b> north of Ambrosia in Kelly County shakes off police. GTABase recommends it for the <i>Hot Together</i> trophy.",
        "Scan every new car with WAiNK as you pass. The 100% list needs 200 base-model vehicles, and it unlocks cheat vehicles.",
        "<b>Free tuner car early</b>: Nixstah's TikTok (2.3M views) shows a hidden movie-tribute car you can grab from the start. " + ssec("It's the green Maibatsu Penumbra (Paul Walker tribute) in a villa garage on Vespucci Island.") + " See <a href=\"#secrets\">Secrets</a>.",
        "If Jason won't stop sweating after " + sp(3, "the nightclub mission") + ", a full strength workout at a gym clears the bug.",
        "Turn on the controller Cop Scanner and Street Names, and turn off motion blur. These are the most-repeated settings tips across YouTube guides.",
        "Use " + btn("Create") + " right after a crazy moment to clip it. Vertical 9:16 clips of 60–75 seconds did best on TikTok at launch."
      ])
    }
  ]
});
