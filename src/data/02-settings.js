chapter({
  id: "best-settings", num: 2, title: "Best PS5 Settings", titleXbox: "Best Xbox Settings", short: "Settings",
  kicker: "Change these before your first mission",
  intro: "GTA VI has no graphics menu, so the real gains come from your console and TV setup, the camera, and aim. The Settings tabs are Control Scheme, Controller, Gameplay, Display, UI, Camera, Audio and Account; every option can also be set on the first-start screens. Defaults below are what launch guides recorded; where they disagree it is flagged. Recommended values are starting points.",
  sections: [
    { id: "quick-preset", title: "Quick preset: the 12 changes that matter most", body:
      ol([
        "<b>Display › Motion Blur Strength</b> (0–10): 3 (default) → <b>0–1</b>. This is the biggest clarity win at 30 fps. A few reviewers prefer more blur because it hides judder, so try both.",
        "<b>Camera › Camera Shake</b>: On (default) → <b>Off</b>. Turn <b>Weapon Sway</b> off too if aiming makes you queasy.",
        "<b>Camera › Camera Bob</b>: 10 (default) → <b>2–5</b>, or the lowest setting if you feel motion-sick.",
        "<b>Camera › Cinematic Kill Shot / Vehicle Crash Frequency</b>: 3 (default) → the <b>lowest</b> setting, so you stay in control.",
        "<b>Gameplay › Targeting</b>: <b>Partial</b> (default). <b>Aim Assist Strength</b>: <b>4</b> (default, the top of the 0–4 slider); lower it if the pull feels intrusive.",
        "<b>Shooting Assist, Drive-By Assist, Quick Draw</b>: keep <b>On</b> (all on by default).",
        "<b>Controller › Look/Aim Sensitivity</b>: 7 (default, slider 0–14). Try look <b>8–10</b> and aim <b>5–7</b>, then raise look acceleration (default 7) for a snappier feel.",
        "<b>Controller › Stick deadzones</b>: start at default, lower the right stick toward 2 until you see drift, then back off one step.",
        "<b>Gameplay › Movement Speed</b> (Walk, Fast Walk, Jog, Run): <b>Run</b>.",
        "<b>UI › Minimap</b>: Dynamic (default) → <b>On</b>. Map Blip, Minimap Blip and In-World Marker size: <b>Large</b>. Street Names (off by default): <b>On</b>.",
        "<b>UI › Projectile Arc</b> (off by default): <b>On</b>. <b>Audio › GPS Voice</b> (off by default): <b>On</b>.",
        "<b>Audio</b>: keep Dialogue at 10 and drop Music/SFX to 7–8 (all volumes default to 10). Turn <b>Tinnitus Reduction</b> (off by default) <b>On</b>."
      ])
    },
    { id: "system-tv", title: "Console and TV setup", body:
      xbOnly("<h4>Xbox Series X|S</h4>" + ul([
        "<b>Settings › General › TV &amp; display options</b>: Resolution 4K UHD (Series X) and Refresh rate 120 Hz if your TV supports it. GTA VI still runs at 30 fps.",
        "<b>Video modes</b>: tick <i>Allow auto-low-latency mode</i>, <i>Allow variable refresh rate</i>, <i>Allow 4K</i> and <i>Allow HDR10</i>. Leave Dolby Vision for gaming off unless your TV is calibrated for it.",
        "Run <b>Calibrate HDR for games</b> (General › TV &amp; display options) before the in-game HDR calibration.",
        "Some reviewers report that 120 Hz output with VRR on Series X smooths out the dropped frames. It does not raise the 30 fps cap.",
        "<b>Series S</b> renders at 720p (upscaled to 1080p) with more frame drops than Series X and PS5. Lowering motion blur matters even more there.",
        "Headsets: set spatial sound (Windows Sonic or Dolby Atmos) to match your headset.",
        "<b>TV Game Mode</b> on and motion smoothing off for combat. If your TV has HGiG, turn it on before running the HDR calibration. Use an HDMI 2.1 port if your TV has one."
      ])) + psOnly("<h4>PS5 and PS5 Pro</h4>" + ul([
        "<b>HDR</b>: On When Supported. Run <i>Settings › Screen and Video › Video Output › Adjust HDR</i> first, then the in-game calibration (Display tab).",
        "<b>Resolution</b>: Automatic. <b>120 Hz output</b>: Automatic. Harmless, but the game is still 30 fps.",
        "<b>VRR</b> and <b>ALLM</b>: Automatic. VRR does little for a game capped at 30 fps, but it does no harm.",
        "<b>3D Audio</b> (Settings › Sound › 3D Audio (Headphones)): on, with a personalised profile, if you play on headphones.",
        "<b>TV Game Mode</b>: On. Use it for shootouts and driving to keep input lag low. Use an HDMI 2.1 port if your TV has one.",
        "<b>Motion smoothing</b> (TruMotion, Auto Motion Plus, Motionflow): Off for action. It makes 30 fps look smoother for sightseeing, at the cost of noticeable lag."
      ])) + conflict("OutputLag and a KeenGamer feature suggest turning on TV motion smoothing (which needs ALLM/Game Mode off on many TVs) to make 30 fps feel smoother. FDay Talk, games.gg and most TV-setup guides say keep Game Mode on and smoothing off. For combat-heavy play, Game Mode wins.")
    },
    { id: "display", title: "Display tab", body:
      table(["Setting", "Default", "Recommended"], [
        ["HDR calibration / Brightness", "—", "Calibrate to your TV's real limits; brightness until the logo is barely visible"],
        ["Safe Zone", "—", "Adjust only if the HUD is cut off at the screen edges"],
        ["Motion Blur Strength (0–10)", "3", "0–1 for the clearest image"],
        ["Player Status / Hit / Awareness Effects Intensity", "5 (the maximum)", "3–5. Lower if low-health, hit or police-chase effects block your view."],
        ["Flashbang", "Bright", "Dark if bright flashes bother you"],
        ["Dismemberment", "See note below", "Your taste (no performance effect)"],
        ["Blood &amp; Gore Intensity (Low / Medium / High)", "High", "Your taste (no performance effect)"],
        ["High Contrast Shaders", "Off", "On if you lose enemies in clutter. It colours characters by group, with Fill Opacity and player-colour options."],
        ["Focus Trail Colorblind Mode", "Off", "On if you're colourblind"],
        ["Brightness Reduction", "Off", "On only if flashes or bright light bother you"]
      ]) + conflict("Dismemberment: allthings.how lists it as On by default, Playday as Off. Check your menu.") +
      "<p>There is no resolution, frame-rate, FOV, film grain, depth-of-field or chromatic aberration option on any console.</p>"
    },
    { id: "hdr", title: "HDR calibration, step by step", body:
      "<p>Do these in order: TV first, then the console, then the game. Each step depends on the one before it.</p>" +
      ol([
        "<b>TV:</b> Game Mode on, motion smoothing off, HGiG on if your TV has it (it lets the console and game control tone mapping). Use an HDMI 2.1 port if you have one, and leave the TV's own brightness / black level at its default.",
        psIn("<b>PS5:</b> Settings › Screen and Video › Video Output › HDR: On When Supported, then <b>Adjust HDR</b> (three screens: raise each until the symbol just disappears).") +
        xbIn("<b>Xbox:</b> Settings › General › TV &amp; display options › Video modes: tick Allow HDR10, then <b>Calibrate HDR for games</b>. Leave Dolby Vision for gaming off unless your TV is calibrated for it."),
        "<b>In game</b> (Pause › Settings › Display › HDR Calibration): set <b>Paper White</b> first, because it changes how bright everything is, including the real peak.",
        "Then set <b>Max Brightness</b> to your TV's real peak: roughly 800–1,000 nits on LG C-series OLEDs, 1,500+ on bright mini-LED sets. Going far above your TV's peak clips the sun, neon and headlights into flat white.",
        "Finally <b>Brightness</b>: raise it until the logo on the calibration screen is barely visible."
      ]) +
      table(["Setting", "Starting point", "Adjust if…"], [
        ["Paper White", "40–50 in a dark room, about 50 or a little higher in a bright room", "Night scenes look grey or washed out → lower it"],
        ["Max Brightness", "Your TV's measured peak (check RTINGS for your model)", "The sky at sunset is a flat white blob → lower it"],
        ["Brightness", "Logo barely visible", "Shadows are crushed → raise it a step"]
      ]) +
      conflict("Paper White values differ a lot between guides: Power Up Gaming and leonidagameguide suggest 40–50 for a dark room, PixelNitro 25, GameBoost about 35, and others quote 120–200 nits. One test found Paper White 30 roughly halved real peak output. Treat the table as a starting point and judge by eye; the step order and \"match your TV's peak\" rule are what every source agrees on.") +
      tip("Quick test: look at a sunset over Vice Beach and a night street in Little Cuba. If both keep detail (glowing sky, readable dark corners), you're done.")
    },
    { id: "camera", title: "Camera tab", body:
      table(["Group", "Setting (default)", "Recommended"], [
        ["On Foot", "Height (Medium; Low / Medium / High), Horizontal and Vertical Follow Speed (10)", "Medium or High. Leave follow speed at 10."],
        ["Land &amp; Water Vehicles", "Height for all vehicles (Medium); Driver Horizontal/Vertical Follow Speed (10) and Follow Delay (0); Passenger Follow Speed (4) and Follow Delay (10)", "Medium-High helps you see over traffic in chases"],
        ["Comfort", "Camera Preferences (On), Weapon Sway (On), Camera Shake (On), Camera Bob (10), Phone Display (Default or First Person)", "Shake <b>Off</b>, Bob <b>2–5</b>, Weapon Sway Off if aiming feels floaty"],
        ["Aircraft", "Horizontal/Vertical Follow Speed (5), Follow Roll (On), Follow Roll Speed (5), Roll Deadzone Range (10)", "Follow Roll <b>Off</b> if the tilt makes you queasy"],
        ["Underwater", "Horizontal Follow Speed (2)", "Raise it if the camera lags while diving"],
        ["Cinematic", "Cinematic Kill Shot Frequency (3), Cinematic Vehicle Crash Frequency (3), Idle Camera (On)", "Kill Shot and Crash at the lowest setting"]
      ]) + ul([
        "There is <b>no first-person mode</b> at launch, on foot or in vehicles (Rockstar North's Rob Nelson). Aiming with some scoped weapons goes first-person, and <i>Phone Display › First Person</i> makes the phone first-person.",
        "There are three third-person distances (near, medium, far)."
      ]) + conflict("Sources disagree on how you change camera distance in play: one guide says hold " + btn("↓") + " on foot (or " + btn("←") + " in a vehicle) and pick it from the camera options shown bottom right; others only describe the Height settings above.")
    },
    { id: "aim", title: "Controls and aim", body:
      table(["Setting", "Default", "Recommended"], [
        ["Control Scheme (Default / Classic / Left-Handed)", "Default", "Classic if you want GTA V muscle memory: run " + btn("✕") + ", jump " + btn("□") + ", melee " + btn("○") + ", crouch " + btn("L3") + ". Left-Handed swaps the sticks, triggers and bumpers."],
        ["Targeting (Lock-On / Partial / Free Aim)", "Partial", "Partial. Free Aim for challenge, Lock-On for accessibility (Lock-On adds Lock-On Time and Target Switch options)."],
        ["Aim Assist Strength (0–4)", "4", "3–4"],
        ["Shooting Assist / Drive-By Assist / Quick Draw", "On", "On. Quick Draw: hold " + btn("L2") + " and press " + btn("R2") + " to draw your last weapon."],
        ["Cover Selection", "Camera &amp; Movement", "Camera &amp; Movement (the camera direction helps pick cover)"],
        ["Holster in Vehicle", "—", "Automatic puts guns away after a short time in a vehicle; Manual keeps them out"],
        ["Look &amp; Aim Sensitivity, horizontal and vertical (0–14)", "7", "Look 8–10, Aim 5–7"],
        ["Look &amp; Aim Acceleration", "7", "8–9 for faster turns"],
        ["Aim Response Curve (four presets, incl. Standard, Linear, Precision)", "Standard", "Standard. Try Linear or Precision later."],
        ["Inverted controls: Look, Movement, 3D Map Rotation, Aircraft Movement", "Off", "Your preference (many pilots invert Aircraft Movement)"],
        ["Stick deadzones (left, right)", "4 or 5 (see note)", "About 2 each. Never so low that the camera drifts."],
        ["Accessible Combat / Reduced Vehicle Damage", "Off", "Leave off for your first run. Accessible Combat lowers enemy health and the damage you take, and is the nearest thing to a difficulty setting."]
      ]) + conflict("Deadzone default: MeowDB and FDay Talk say 4, Playday says 5 (on a 0–10 slider). Aim Assist range: most guides say 0–4, games.gg says 0–5. Sensitivity: games.gg suggests look 9 / aim 7, Dexerto look 8 / aim 5. Start in the middle and adjust after the first shootout.") +
      xbOnly("<h4>Xbox Wireless Controller</h4>" + ul([
        "There are no adaptive triggers, light bar or controller speaker on Xbox. The Controller tab has <b>Vibration &amp; Haptics Strength</b> and a <b>View Button</b> option (map or camera).",
        "The map is on " + btn("Touchpad") + " by default. Phone, radio and partner commands stay on the D-pad.",
        "Elite / Elite Series 2 owners: map paddles to " + btn("L3") + " (run) and " + btn("○") + " (crouch / duck) so you never leave the right stick."
      ])) + psOnly("<h4>DualSense</h4>" + ul([
        "Controller tab: <b>Vibration &amp; Haptics Strength</b> (0–10, default 10), <b>Adaptive Triggers Resistance</b> and <b>Adaptive Triggers Vibration</b> (both on by default), <b>Adaptive Speed Limiter</b>, <b>Light Bar Effect</b> and <b>Touch Pad Button</b> (Map). Leave triggers on for weapon feel; lower them for long sessions.",
        "Audio tab: <b>Controller Speaker</b> is on by default (it switches off when headphones are plugged in). Turn on <b>Controller Cop Scanner</b> (off by default) to hear police radio from the pad."
      ]))
    },
    { id: "gameplay-ui-audio", title: "Gameplay, UI, Audio and Accessibility", body:
      "<h4>Gameplay</h4>" + ul([
        "Movement Speed (Walk / Fast Walk / Jog / Run): <b>Run</b>. Combat Movement Speed (Walk / Fast Walk / Run; there is no Jog): Fast Walk or Run. The faster of the two applies. Stand &amp; Sprint (stand up when you sprint from a crouch): Off by default.",
        "Auto Drive: <b>Restricted</b> (default) only works on roads in safe situations. <b>Unrestricted</b> also starts off-road; your character heads back to the nearest road and may clip trees or animals."
      ]) +
      "<h4>UI</h4>" + ul([
        "Language: 12 options. UI Text Size: Small (default), Medium, Large, Extra Large. Medium or Large is easier on a TV.",
        "Subtitles: Off / Mission Only / On (set on first start). Closed Captions for non-speech and environmental sounds. Turn on Speaker Names and a Background (both off by default) and pick a larger size.",
        "Color Adjustments: Off (default), Protan, Deutan, Tritan.",
        "Navigation: Minimap and Compass (each On / Dynamic / Off), GPS route and turn indicators, Street Names, in-world, door and interaction markers.",
        "Reticle: style, size, hit markers and a <b>Persistent Center Dot</b> (off by default; turn it on if you get motion-sick). Combat: Projectile Arc, Threat Indicators and Damage Region Highlights (both on by default).",
        "Prompt Visibility (1–10, default 7), HUD element and notification toggles, and Units (distance, weight, temperature, 12/24-hour clock; they follow your region by default). Mute minor progress notifications once you know the systems."
      ]) +
      "<h4>Audio</h4>" + ul([
        "Volume sliders (default 10): Master, SFX, UI, Dialogue, Music, Media. Keep Dialogue at max.",
        "Mono Audio (for one earbud), Tinnitus Reduction (On; it cuts the ringing after flashbangs and explosions), GPS Voice (Off by default; four options).",
        "Mute Licensed Music: On when streaming or recording. It lowers the risk of copyright claims but is not a guarantee. This replaced the \"streamer mode\" mentioned in previews.",
        "Vehicle Radio: Default (resumes the previous driver's station), On or Off. Pick Off if you hate the radio starting every time you get in.",
        "Narration: Screen Narration (off by default) reads most menus aloud; Audio Descriptions narrate cutscenes. Both are English only." + psIn(" If narration persists after turning it off, check <i>Settings › Accessibility › Screen Reader</i> on the PS5.")
      ]) +
      "<h4>Accessibility (Gameplay › Accessibility)</h4>" + table(["Option", "Choices"], [
        ["Tap Assist", "Off (default), 2x, 3x, 4x, Hold. One press counts as several taps, or mashing becomes a hold."],
        ["Hold Delay", "Off (default), +25% to +250%. Stops accidental holds."],
        ["Hold Assist", "Off (default), 2x, 3x, 4x. Holds finish 2–4 times faster."],
        ["Focus input", btn("L3") + " + " + btn("R3") + " (default) or Touch Pad. Touch Pad may disable other touch-pad actions."],
        ["Directional Button Actions / Loadout", "Hold (default) or Hold &amp; Release"],
        ["Aiming / Interact / Nitrous", "Hold or Press"],
        ["Fishing", "Rotate, Hold, Pull. <b>Hold</b> is the least tiring."],
        ["Simplified Mini Games", "Off by default. Simplifies exercising, hotwiring and basketball."],
        ["Auto Drive", "Restricted (default) / Unrestricted. Only works in the cinematic camera."],
        ["Auto Equip Helmet", "Puts a helmet on for motorbikes and bicycles and takes it off when you dismount"],
        ["Accessible Combat / Reduced Vehicle Damage", "Off by default. Lower enemy health and damage taken / lower damage to your vehicle."]
      ]) + "<p>Rockstar's official accessibility list also covers inversion for underwater swimming, reduced screen effects, colourblind modes, adjustable minimap and icon sizes, GPS turn indicators with voice or tone, and individual HUD toggles. The bottom of the Settings screen has Restore Default options.</p>"
    }
  ]
});
