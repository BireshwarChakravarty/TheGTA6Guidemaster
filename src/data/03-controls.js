chapter({
  id: "controls", num: 3, title: "Controls & Core Systems", short: "Controls",
  kicker: "Default PS5 layout, hidden inputs, and how the game works",
  intro: "GTA VI layers a lot onto the pad: partner commands, Focus, sound-tracking and autopilot. Learn the inputs below and the opening hours get much smoother.",
  sections: [
    { id: "layout", title: "Default PS5 control layout", body:
      "<p>Three schemes: <b>Default</b>, <b>Classic</b> (GTA V style) and <b>Left-Handed</b> (sticks, triggers and bumpers swap sides; face buttons and D-pad stay put). The tables show Default, with the Classic button where it differs. Many D-pad buttons do one thing on a tap and another on a hold.</p>" +
      "<h4>On foot</h4>" + table(["Action", "Default scheme", "Classic scheme"], [
        ["Run", btn("L3"), btn("✕")],
        ["Jump / climb / vault / slide over a bonnet", btn("✕"), btn("□")],
        ["Crouch (tap) / Rest (hold)", btn("○"), btn("L3")],
        ["Melee", btn("□"), btn("○")],
        ["Interact (doors, pick-ups, enter vehicle)", btn("△"), "same"],
        ["Aim / Shoot", btn("L2") + " / " + btn("R2"), "same"],
        ["Talk to people / whistle", "Hold " + btn("L2") + " (weapon holstered)", "same"],
        ["Take or leave cover", btn("R1"), "same"],
        ["Holster (tap) / Loadout and weapon wheel (hold)", btn("L1"), "same"],
        ["Phone (tap) / WAiNK camera-scanner (hold)", btn("↑"), "same"],
        ["Radio (tap) / Radio menu (hold)", btn("←"), "same"],
        ["Detonate explosives (tap) / Partner menu (hold)", btn("→"), "same"],
        ["Switch Jason / Lucia", "Hold " + btn("→") + ", then " + btn("R1"), "same"],
        ["Objective and minimap (tap) / Quick Navigation (hold)", btn("↓"), "same"],
        ["Map / Pause", btn("Touchpad") + " / " + btn("Options"), "same"],
        ["Focus", btn("L3") + " + " + btn("R3") + " (can be moved to the Touch Pad in Accessibility)", "same"],
        ["Inspect surroundings", btn("L2") + " + " + btn("R3"), "same"],
        ["Look behind", "Hold " + btn("R3"), "same"],
        ["Check a vehicle's engine (at the bonnet)", btn("L1"), "same"],
        ["Shove a vehicle / clear out a trunk", "Hold " + btn("□"), "same"],
        ["Grab an enemy / stealth takedown while grabbing", "Hold " + btn("R2") + " / tap " + btn("□"), "same"],
        ["Screenshot / clip", btn("Create"), "same"]
      ]) +
      "<h4>Aiming, throwing and the weapon wheel</h4>" + table(["Action", "Button"], [
        ["Scope zoom in / out", btn("↑") + " / " + btn("↓")],
        ["Switch shoulder", btn("←")],
        ["Zoom / show throw path", btn("R3")],
        ["Quick-swap weapon", btn("△")],
        ["Quick throw", "Hold " + btn("R1")],
        ["Throw explosive / pull the pin and cook it", btn("R2") + " / hold " + btn("R2")],
        ["Weapon wheel (hold " + btn("L1") + "): switch Weapons / Items tabs", btn("R1")],
        ["Weapon wheel: quick-use the two consumable slots (health, adrenaline)", btn("□") + " / " + btn("△")]
      ]) +
      "<h4>Melee</h4>" + table(["Action", "Default scheme", "Classic scheme"], [
        ["Lock on / strafe", "Hold " + btn("L2"), "same"],
        ["Punch or kick (hold for a heavy attack)", btn("□"), btn("○")],
        ["Grapple (then " + btn("□") + " to follow up)", "Hold " + btn("R2"), "same"],
        ["Block (hold) / counter or dodge (tap)", btn("✕"), btn("□")]
      ]) +
      "<h4>Cars, motorbikes and boats</h4>" + table(["Action", "Default scheme", "Classic scheme"], [
        ["Accelerate / brake and reverse", btn("R2") + " / " + btn("L2"), "same"],
        ["Handbrake", btn("✕"), "same"],
        ["Horn / nitrous", btn("L3"), "same"],
        ["Headlights (tap) / duck to hide (hold)", btn("○"), btn("□")],
        ["Hit with door / kick (on bikes)", btn("□"), btn("○")],
        ["Shoot (drive-by) / middle finger", btn("R1"), "same"],
        ["Draw sidearm / pick a vehicle weapon (hold)", btn("L1"), "same"],
        ["Yell at pedestrians", btn("R3"), "same"],
        ["Phone (tap) / vehicle interaction (hold)", btn("↑"), "same"],
        ["Indicate left (tap) / vehicle menu, including radio (hold)", btn("←"), "same"],
        ["Indicate right (tap) / partner menu (hold)", btn("→"), "same"],
        ["Objective (tap) / Quick Navigation and camera options (hold)", btn("↓"), "same"],
        ["Exit / stop then exit (hold) / jump out (double-tap)", btn("△"), "same"]
      ]) +
      "<h4>Planes and helicopters</h4>" + table(["Action", "Button"], [
        ["Pitch and roll (planes)", "Left stick"],
        ["Throttle up / down (helicopters: climb / descend)", btn("R2") + " / " + btn("L2")],
        ["Yaw (turn) left / right", btn("□") + " / " + btn("○")],
        ["Landing gear", btn("L3")],
        ["Shoot / pick a weapon (hold)", btn("R1") + " / " + btn("L1")],
        ["Radio (tap) / vehicle menu (hold)", btn("←")],
        ["Exit", btn("△")]
      ]) +
      "<h4>Bicycle, swimming and parachute</h4>" + table(["Action", "Default scheme", "Classic scheme"], [
        ["Bicycle: pedal / brake", btn("R2") + " / " + btn("L2"), "same"],
        ["Bicycle: sprint", btn("✕"), "same"],
        ["Bicycle: bunnyhop", btn("○"), btn("□")],
        ["Bicycle: kick / bell / dismount", btn("□") + " / " + btn("L3") + " / " + btn("△"), btn("○") + " / " + btn("L3") + " / " + btn("△")],
        ["Swim faster", btn("L3"), btn("✕")],
        ["Dive / dive deeper", "Hold " + btn("R1"), "same"],
        ["Surface", btn("✕"), btn("□")],
        ["Aim and strafe underwater", "Hold " + btn("L2"), "same"],
        ["Dive in from the edge (hold for a trick dive)", btn("✕"), "same"],
        ["Parachute: open / steer / brake left and right / detach", btn("✕") + " / left stick / " + btn("L2") + " and " + btn("R2") + " / " + btn("△"), "same"]
      ]) + xbOnly("<p>On Xbox the map is on the View button, and the View button can be set to open the map or change the camera (Controller tab).</p>")
    },
    { id: "hidden-inputs", title: "Inputs most players miss", body:
      ul([
        "<b>Focus</b>: press " + btn("L3") + "+" + btn("R3") + ". It slows time, points toward unusual noises, highlights valuables and nearby enemies, marks lethal (red) and non-lethal (yellow) hit points, and shows where police are. Unmarked random events and leads often show up this way.",
        "<b>Partner menu</b> (hold " + btn("→") + "): switch to your partner with " + btn("R1") + " and give them commands. In chases your partner can take the wheel while you shoot. The full command list is not yet documented.",
        "<b>Auto-drive</b>: set a waypoint, get in a car, hold " + btn("↓") + " (Quick Navigation) and press " + btn("Options") + " to switch to the cinematic camera, then hold " + btn("○") + ". Your character drives to the waypoint and obeys traffic lights, so it's slow in jams. " + btn("R2") + "/" + btn("L2") + " change speed; hold " + btn("○") + " again to take back control. With the Auto Drive setting on Restricted (default) it only works on roads.",
        "<b>Duck</b>: hold " + btn("○") + " in a stationary car to hide from a search. It also works if you jump into a parked car on foot.",
        "<b>Slide over car bonnets</b> with " + btn("✕") + " when fleeing on foot.",
        "<b>Loadout</b> (hold " + btn("L1") + "): put on or take off accessories to change your look, which clears the <i>Appearance</i> heat icon. Healing items are used from here too.",
        "Shoot police tyres to slow a chase and shoot at helicopters to make them back off. Some gates and door controls open when shot."
      ])
    },
    { id: "switching", title: "Jason, Lucia, and switching", body:
      ul([
        "The opening hours mostly lock you to one character. Later you play both, often together.",
        "<b>Weapons are partly shared.</b> A gun one of them buys is available to both, but each keeps their own mods and equipped loadout. Whether ammo and healing items are shared is not yet documented, so check both characters before a big job.",
        "Many missions and some strangers are character-locked. " + sp(2, "Bret's hunting is Jason only") + "; " + sp(3, "Andy's Cellerica strand is Lucia only") + "; " + sp(4, "Pilot Pete is Jason only and Shayna is Lucia only") + ".",
        "Lost your personal car? In Chapter 1, call Joey (Coastal Auto Care, Key Lento) and he repairs and returns it for free. From Chapter 2 the Scooter Bros app delivers registered cars to you for a fee."
      ])
    },
    { id: "body", title: "Health, fitness, food and Focus", body:
      ul([
        "<b>Gym</b>: buy a membership at a gym's front desk (one membership covers both characters; Jason's Key Lento home gym works early). Weights build strength, treadmills, bikes, running, swimming and kayaking build cardio, and your physique changes. Finish the full workout or progress doesn't lock in, and you have to keep training to keep it. Track progress in the <b>Fitness</b> phone app. How many gyms exist is not yet documented.",
        "<b>Food and drink</b> heal you and give temporary stamina and Focus boosts that wear off. Coffee and tea refill Focus faster. Overeating adds weight; regular exercise offsets it.",
        "<b>Healing</b>: Zombix pills (reportedly less effective if spammed), Adrenaline shots (a temporary boost; they also fill Focus), food and drink, first-aid kits found in the world (used on pickup), sleep, and slow regeneration out of combat. Use carried items from the loadout (hold " + btn("L1") + ", then " + btn("□") + " or " + btn("△") + ").",
        "<b>Focus</b> powers slow-motion <i>Combat Focus</i>, highlights interactables, and tracks police (cops don't appear on the minimap). Concentration activities raise max Focus: shooting ranges, golf putting, pool and fishing. GamerFuzion found repeating the Beginner challenge at Rodgers Ranch &amp; Shooting Range (Kelly County, $5 waiver) the fastest. Combat refills it based on your Criminal Profile (non-lethal takedowns for Professional/Hardened, headshots for Violent/Psycho).",
        "Showering at a safehouse clears bloodstains, which police use to recognise you (it also restores Focus)."
      ])
    },
    { id: "money-systems", title: "Cash, BuckMe and the $20k rule", body:
      ul([
        "You can carry at most <b>$20,000 in cash</b>. Anything over that can't be picked up.",
        "Shops take pocket cash only up to $999 per purchase. Pricier buys come out of your <b>BuckMe</b> bank balance automatically.",
        "Deposit at any <b>ATM</b> (the app's ATM Finder shows the nearest). Being Wasted or Busted costs all your pocket cash, a small BuckMe fee, any <b>weapons you don't own</b>, and usually the stash bag you're carrying.",
        "Owned weapons are recovered from your personal vehicle's trunk or any Ammu-Nation locker.",
        "<b>Family Savings</b> (inside BuckMe) is shared by Jason and Lucia. Deposits <b>cannot be withdrawn</b> but can never be lost. Savings goals raise your checking limit (which otherwise holds back new pay once full) and add discounts. The cap is $2,000,000, and filling it is part of the best ending. See <a href=\"#endings\">Endings</a>."
      ])
    },
    { id: "vehicles-upkeep", title: "Vehicles: fuel, damage and keeping cars", body:
      ul([
        "Cars have a <b>fuel gauge</b> and an <b>engine condition</b> you can check at the bonnet (" + btn("L1") + "). Gas stations offer refuel and repair (a fill-up takes about 10 seconds). EVs recharge at charging points.",
        "Stolen cars with a standard or advanced tracker can't be modded until you <b>register</b> them. Moses's garage registers untracked cars in Chapter 2; Pay 'n' Spray takes standard trackers from Chapter 3; advanced trackers need Randy. Registered cars need a parking spot, so buy garages.",
        "Keyless luxury cars can't be hotwired and need the <b>Key Cloner</b> app (unlocked in Chapter 3" + sp(3, " via Randy's <i>Clonin' Keys, Makin' Gs</i>") + "). Other locked cars can be opened with a Slim Jim or by smashing the window (which can set off the alarm).",
        "Scan a car with WAiNK (hold " + btn("↑") + ", then hold " + btn("R1") + ") before you steal it to see its lock, alarm and tracker, its value and registration cost, and which tool you need.",
        "The <b>Scooter Bros</b> app (from Chapter 2) delivers your registered car to you for a fee (about $100 per request, more from impound). GTA+ members get Scooter Bros Premium; its exact perks are not yet documented."
      ])
    },
    { id: "phone-apps", title: "Phone apps", body:
      table(["App", "What it does"], [
        ["BuckMe", "Bank account, ATM deposits, and Family Savings. Some story payouts arrive here (" + sp(2, "for example a $10,000 payment after <i>Afternoon Delight</i>") + ")."],
        ["RydeMe (often misspelled RideMe)", "Unlocks with your BuckMe account. Book a rideshare to anywhere a car can reach, charged to your bank by distance. There is no map fast-travel, so this is the fast travel. Once aboard, hold " + btn("L2") + " to talk to the driver and press " + btn("△") + " to skip the trip for an extra $100 (this also advances the clock). Don't attack your driver or you get suspended from the app."],
        ["Contacts › Paradise Taxi / Joey", "Paradise Taxi is available after the first mission and takes you almost anywhere a car can reach (not remote keys or deep swamp) for pocket cash; skipping also costs $100. Joey (Chapter 1) repairs and returns your personal car for free."],
        ["WAiNK", "Camera/scanner. Hold " + btn("↑") + " to open it directly, then hold " + btn("R1") + " to scan (on foot). Scan vehicles, animals, landmarks, curiosities and street art. 100% needs 200 of 277 base-model vehicles and 100 WAiNK locations scanned, and scans unlock several cheats."],
        ["Scooter Bros", "Manages your registered cars and delivers one to you for a fee (from Chapter 2, after Moses)"],
        ["Vice City Real Estate", "Buy the 8 garages (from Chapter 2" + sp(2, ", after <i>Daily Driver</i>") + "; about $160,000 total)"],
        ["Key Cloner", "Installed from the phone's Settings in Chapter 3. Clones keys for keyless supercars" + sp(3, "; needed for Randy's Wish List") + ". Cloning opens a car but doesn't remove its tracker."],
        ["Fitness", "Strength and cardio progress from workouts"],
        ["Messages", "Texts from contacts and your partner. Your partner's messages and time spent together feed the relationship level."]
      ]) + tip("Your own character can also drive you to a waypoint for free with auto-drive (see above). GTA+ adds RydeMe premium membership, free scooter and bike rentals and Leonida metro benefits.")
    }
  ]
});
