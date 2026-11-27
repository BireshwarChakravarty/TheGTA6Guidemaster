chapter({
  id: "controls", num: 3, title: "Controls & Core Systems", short: "Controls",
  kicker: "Default PS5 layout, hidden inputs, and how the game works",
  intro: "GTA VI layers a lot onto the pad: partner commands, Focus, sound-tracking and autopilot. Learn the inputs below and the opening hours get much smoother.",
  sections: [
    { id: "layout", title: "Default PS5 control layout", body:
      table(["Action", "Default scheme", "Classic scheme"], [
        ["Run / sprint", btn("L3") + " (click again to sprint)", btn("✕")],
        ["Jump / climb / vault", btn("✕"), btn("□")],
        ["Crouch / duck in car (to hide from cops)", btn("○"), btn("L3")],
        ["Melee", btn("□"), btn("○")],
        ["Aim / Shoot", btn("L2") + " / " + btn("R2"), "same"],
        ["Take cover", btn("R1"), "same"],
        ["Weapon wheel / holster", btn("L1") + " (tap to holster)", "same"],
        ["Interact / enter vehicle", btn("△") + " (double-tap to exit and leave the engine running)", "same"],
        ["Phone", "D-pad " + btn("↑"), "same"],
        ["Radio", "Hold " + btn("←") + ", then " + btn("L1") + "/" + btn("R1") + " to change station", "same"],
        ["Partner commands", "Hold " + btn("→"), "same"],
        ["Objective / quick navigation / cinematic autopilot", "Hold " + btn("↓"), "same"],
        ["Map", "Touchpad (" + btn("R2") + "/" + btn("L2") + " zoom, " + btn("✕") + " sets a destination)", "same"],
        ["Focus / locate sounds", btn("L3") + " + " + btn("R3"), "same"],
        ["Look behind", btn("R3"), "same"],
        ["Handbrake", btn("✕") + " (in vehicles)", "same"],
        ["Auto-drive to waypoint", "Hold " + btn("○") + " while driving", "same"],
        ["Screenshot / clip", btn("Create"), "same"]
      ])
    },
    { id: "hidden-inputs", title: "Inputs most players miss", body:
      ul([
        "<b>Locate sounds</b>: press " + btn("L3") + "+" + btn("R3") + " to point toward nearby noises. Unmarked random events and side-mission leads usually show up this way.",
        "<b>Partner wheel</b> (hold " + btn("→") + "): tell your partner to create a distraction, take the wheel, Wait In, Follow Me, or sell your stash for you (for slightly less than selling it yourself).",
        "<b>Autopilot</b>: hold " + btn("↓") + " in a car for a cinematic camera that drives you to the waypoint. It obeys traffic laws, so it's slow in jams.",
        "<b>Duck</b>: hold " + btn("○") + " in a parked car to hide from a search. It works on foot behind cover too.",
        "<b>Slide over car bonnets</b> with " + btn("✕") + " when fleeing on foot.",
        "<b>Item wheel</b>: take off hats and glasses to change your look, which clears an <i>Appearance</i> heat marker.",
        "Shoot locks and gates open; shoot police tyres; shoot at helicopters to make them back off."
      ])
    },
    { id: "switching", title: "Jason, Lucia, and switching", body:
      ul([
        "The opening hours mostly lock you to one character. Later you play both, often together.",
        "<b>Inventories are separate.</b> A gun one of them buys is available to both, but <b>mods, ammo and healing items are per character</b>. Check both before a big job.",
        "Many missions and some strangers are character-locked. " + sp(2, "Bret's hunting is Jason only") + "; " + sp(3, "Andy's Cellerica strand is Lucia only") + "; " + sp(4, "Pilot Pete is Jason only and Shayna is Lucia only") + ".",
        "Each character has their own personal vehicle, which can always be recovered by calling Joey at Coastal Auto Care."
      ])
    },
    { id: "body", title: "Health, fitness, food and Focus", body:
      ul([
        "<b>Gym</b>: join a gym (8 gym memberships exist) for strength and cardio. Your physique changes. Skip workouts and you lose muscle and max health. Track fitness in the <b>Fitness</b> phone app.",
        "<b>Food</b> temporarily raises max health. <b>Drinks</b> raise max stamina and Focus. Overeating adds body fat; regular exercise offsets it.",
        "<b>Healing items</b>: Zombix (less effective if spammed), EpiPen, Painkillers, Trauma Kit.",
        "<b>Focus</b> powers slow-motion <i>Combat Focus</i>, highlights interactables, and tracks police (cops don't appear on the minimap). The fastest way to train it is <b>fishing (about +10 per catch)</b>, then basketball. Meditation spots help too.",
        "Showering at a safehouse clears blood and dye-pack stains that make police recognise you."
      ])
    },
    { id: "money-systems", title: "Cash, BuckMe and the $20k rule", body:
      ul([
        "You can carry at most <b>$20,000 in cash</b>. Anything over that can't be picked up.",
        "Shops take pocket cash only up to $999 per purchase. Pricier buys come out of your <b>BuckMe</b> bank balance automatically.",
        "Deposit at any <b>ATM</b>. Being Wasted or Busted costs your pocket cash, a small BuckMe fee, any <b>weapons you don't own</b>, and usually the stash bag you're carrying.",
        "Owned weapons are recovered from your personal vehicle's trunk or any Ammu-Nation locker.",
        "<b>Family Savings</b> (inside BuckMe) is a joint, interest-earning account. Deposits <b>cannot be withdrawn</b>, and it matters for the ending. See <a href=\"#endings\">Endings</a>."
      ])
    },
    { id: "vehicles-upkeep", title: "Vehicles: fuel, damage and keeping cars", body:
      ul([
        "Cars have a <b>fuel gauge</b> and an <b>engine-condition</b> meter. Gas stations do light maintenance; auto shops do heavy repairs. EVs recharge at charging stations.",
        "A stolen car has a tracker that blocks mods until you <b>register</b> it (Pay 'n' Spray or the Scooter Bros app). Registration needs a free parking spot, so buy garages.",
        "Keyless luxury cars need the <b>Key Cloner</b> app (unlocked in Chapter 3" + sp(3, " via <i>Clonin' Keys</i>") + "). Older cars can be broken into with a Slim Jim or by smashing the window.",
        "Scan a car with WAiNK before you steal it to see its alarm and tracker level.",
        "The <b>Scooter Bros</b> app delivers your repaired car to you for a fee. Premium membership gives 3 free deliveries a day."
      ])
    },
    { id: "phone-apps", title: "Phone apps", body:
      table(["App", "What it does"], [
        ["BuckMe", "Bank account, ATM deposits, and Family Savings. Some story payouts arrive here (" + sp(2, "for example a $10,000 payment after <i>Afternoon Delight</i>") + ")."],
        ["RydeMe (often written RideMe)", "Book a rideshare to anywhere a car can reach, charged to your bank. There is no instant fast-travel button, so this is the fast travel. Tip $5 (up to twice) for a faster driver; pay $100 to skip the trip entirely."],
        ["Contacts › Paradise Taxi / Joey", "Paradise Taxi takes you almost anywhere for pocket cash. Joey repairs or delivers your personal vehicle. Answering your partner's calls affects your relationship, so don't ignore them."],
        ["WAiNK", "Camera/scanner. Hold " + btn("↑") + " to open it directly, then hold " + btn("R1") + " to scan (on foot). Scan vehicles, animals, landmarks, curiosities and street art. Counts toward 100% and several cheats."],
        ["Scooter Bros", "Register stolen cars for delivery and storage, and have your car delivered to you"],
        ["Vice City Real Estate", "Buy the 8 garages (from Chapter 2" + sp(2, ", after <i>Daily Driver</i>") + "; about $160,000 total)"],
        ["Key Cloner", "Clone keys for keyless supercars (Chapter 3" + sp(3, "; needed for Randy's Wish List") + ")"],
        ["Fitness / Health", "Workouts, body shape, calories and progression. Miss the workout window too often and you drop a level."],
        ["WhatUp, News, Snapmatic, Reminders", "Messages from contacts, Leonida news, photos, and missed calls and notifications"]
      ]) + tip("Public transit stops are a cheaper travel option than RideMe.")
    }
  ]
});
