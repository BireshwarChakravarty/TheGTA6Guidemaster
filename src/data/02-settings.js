chapter({
  id: "best-settings", num: 2, title: "Best PS5 Settings", titleXbox: "Best Xbox Settings", short: "Settings",
  kicker: "Change these before your first mission",
  intro: "GTA VI has no graphics menu, so the real gains come from your PS5 and TV setup, the camera, and aim. The menu tabs are Control Scheme, Controller, Gameplay, Display, UI, Camera, Audio and Account. Values are starting points; guides disagree on a few, and those spots are flagged.",
  sections: [
    { id: "quick-preset", title: "Quick preset: the 12 changes that matter most", body:
      ol([
        "<b>Display › Motion Blur Strength</b>: 3 (default) → <b>0–1</b>. This is the biggest clarity win at 30 fps.",
        "<b>Camera › Camera Shake</b>: <b>Off</b>.",
        "<b>Camera › Camera Bob</b>: 10 (default) → <b>3–5</b>, or <b>0</b> if you feel motion-sick.",
        "<b>Camera › Cinematic Kill Shot / Vehicle Crash Frequency</b>: <b>0–1</b>.",
        "<b>Gameplay › Targeting</b>: <b>Partial</b> (default). Aim Assist Strength <b>4</b>.",
        "<b>Shooting Assist, Drive-By Assist, Quick Draw</b>: keep <b>On</b>.",
        "<b>Look/Aim Sensitivity</b>: 7 (default, max 14). Try look <b>8–10</b> and aim <b>5–7</b>, then raise acceleration for a snappier feel.",
        "<b>Stick deadzones</b>: start at default, then lower the right stick toward 2 until you see drift, and back off one step.",
        "<b>Gameplay › Movement Speed</b>: Walk → <b>Run</b>.",
        "<b>UI › Minimap</b>: Always (not Dynamic). Blip size and in-world markers: <b>Large</b>. Street Names: <b>On</b>.",
        "<b>UI › Projectile Arc</b>: <b>Always</b>. GPS Voice: <b>On</b>.",
        "<b>Audio</b>: keep Dialogue high and drop Music/SFX to 7–8. Turn Tinnitus Reduction <b>On</b>."
      ])
    },
    { id: "system-tv", title: "Console and TV setup", body:
      xbOnly("<h4>Xbox Series X|S</h4>" + ul([
        "<b>Settings › General › TV &amp; display options</b>: Resolution 4K UHD (Series X) and Refresh rate 120 Hz if your TV supports it. GTA VI still runs at 30 fps.",
        "<b>Video modes</b>: tick <i>Allow auto-low-latency mode</i>, <i>Allow variable refresh rate</i>, <i>Allow 4K</i> and <i>Allow HDR10</i>. Leave Dolby Vision for gaming off unless your TV is calibrated for it.",
        "Run <b>Calibrate HDR for games</b> (the Xbox HDR Game Calibration app) before the in-game HDR sliders.",
        "<b>Series S</b> renders at a lower resolution with more frame-time dips than Series X and PS5 (launch reviews). Lowering motion blur matters even more there.",
        "<b>TV Game Mode</b> on and motion smoothing off for combat. The same TV advice as PS5 applies."
      ])) + psOnly("<h4>PS5 and PS5 Pro</h4>" + ul([
        "<b>HDR</b>: On. Run <i>PS5 Settings › Screen and Video › Adjust HDR</i> first, then the in-game calibration (Max Brightness, Black Levels, Paper White).",
        "<b>Resolution</b>: Automatic. <b>120 Hz output</b>: Automatic. Harmless, but the game is still 30 fps.",
        "<b>VRR</b>: On. PS5 VRR only works above 48 fps, so it does nothing at 30 fps, but it does no harm.",
        "<b>TV Game Mode</b>: On. Use it for shootouts and driving to keep input lag low.",
        "<b>Motion smoothing</b> (TruMotion, Auto Motion Plus, Motionflow): Off for action. OutputLag notes that turning ALLM off and enabling smoothing makes 30 fps look smoother for sightseeing, at the cost of noticeable lag."
      ])) + conflict("OutputLag suggests disabling ALLM so you can use motion smoothing. Red Bull and Gamehood both say keep Game Mode on and smoothing off. For combat-heavy play, Game Mode wins.")
    },
    { id: "display", title: "Display tab", body:
      table(["Setting", "Default", "Recommended"], [
        ["Brightness Calibration", "—", "Until the Rockstar logo is barely visible"],
        ["Motion Blur Strength", "3", "0–2 (0 for the clearest image)"],
        ["Player Status / Hit / Awareness Effects Intensity", "5", "3–5. Lower if effects block your view."],
        ["Flashbang", "Bright", "Dark/Dim (label varies by guide)"],
        ["Dismemberment, Blood &amp; Gore", "On / High", "Your taste"],
        ["High Contrast Shaders", "Off", "On if you lose enemies in clutter (enemies red, allies blue)"],
        ["Focus Trail Colorblind Mode", "Off", "On if you're colourblind"],
        ["Brightness Reduction", "Off", "On only if flashes bother you"]
      ]) + "<p>There is no FOV slider, film grain, depth-of-field or chromatic aberration toggle. The vignette and TAA ghosting can't be turned off.</p>"
    },
    { id: "camera", title: "Camera tab", body:
      ul([
        "Camera Shake <b>Off</b>; Camera Bob <b>0–5</b>; Follow Roll <b>Off</b> if the tilt makes you queasy.",
        "Height (On Foot / All Vehicles): Low, Medium (default) or High. Medium-High helps you see over traffic.",
        "Follow speed sliders for On Foot, Driver, Passenger, Aircraft and Underwater: raise horizontal follow speed if the camera lags in corners.",
        "Cinematic Kill Shot and Vehicle Crash Frequency (default 3): <b>0–1</b> so you stay in control.",
        "There is <b>no first-person mode</b> at launch, on foot or in vehicles. Only the phone is first-person. Hold the D-pad to pick one of three camera distances."
      ])
    },
    { id: "aim", title: "Controls and aim", body:
      table(["Setting", "Default", "Recommended"], [
        ["Control Scheme", "Default", "Classic if you want run on " + btn("✕") + " and crouch on " + btn("L3") + "; Left-Handed available"],
        ["Targeting", "Partial", "Partial. Free Aim for challenge, Lock-On for accessibility."],
        ["Aim Assist Strength", "4", "3–5"],
        ["Shooting / Drive-By Assist, Quick Draw", "On", "On"],
        ["Look &amp; Aim Sensitivity", "7 (max 14)", "Look 8–10, Aim 5–7"],
        ["Look &amp; Aim Acceleration", "7", "8–9 for faster turns"],
        ["Aim Response Curve", "Standard", "Standard. Precision suits snipers."],
        ["Deadzones", "4", "Right ~2, left ~2. Never so low that the camera drifts."],
        ["Touchpad", "Map", "Map"],
        ["Accessible Combat / Reduced Vehicle Damage", "Off", "Leave off for your first run. Both change the balance a lot."]
      ]) + conflict("OutputLag puts sensitivity at 9–10; Red Bull keeps look at 7 and drops aim to 5–6. Start in the middle and adjust after the first shootout.") +
      xbOnly("<h4>Xbox Wireless Controller</h4>" + ul([
        "There are no adaptive triggers or DualSense haptics on Xbox. The Controller tab offers vibration strength instead; impulse-trigger rumble follows it.",
        "The touchpad map shortcut maps to " + btn("Touchpad") + ". Phone, radio and partner commands stay on the D-pad.",
        "Elite / Elite Series 2 owners: map paddles to " + btn("✕") + " (sprint) and " + btn("○") + " (duck/hide) so you never leave the right stick.",
        "Controller speaker and cop-scanner options are PS5-only."
      ])) + psOnly("<h4>DualSense</h4>" + ul([
        "Controller tab: vibration/haptic strength, adaptive trigger resistance and vibration. No guide recommends values; leave triggers at default for weapon feel and lower them for long sessions.",
        "<b>Controller Speaker</b> is on by default. Turn on <b>Controller Cop Scanner</b> to hear police radio chatter from the pad, which is a nice immersion touch."
      ]))
    },
    { id: "gameplay-ui-audio", title: "Gameplay, UI, Audio and Accessibility", body:
      "<h4>Gameplay</h4>" + ul([
        "Movement Speed: <b>Run</b>. Combat Movement: Fast Walk, or Jog for faster repositioning. Stand &amp; Sprint: Off.",
        "Auto Drive: <b>Restricted</b> (default). Unrestricted drives recklessly.",
        "Vehicle Radio: set to Off if you hate the radio starting every time you get in."
      ]) +
      "<h4>UI</h4>" + ul([
        "Subtitles on, widest box, speaker names on, background on; text size Medium or Large.",
        "Minimap always visible; GPS route and turn indicators on; street names on; 24-hour clock and metric units if you prefer (Units settings cover ft/m, °F/°C and lb/kg).",
        "Mute minor progress notifications once you know the systems."
      ]) +
      "<h4>Audio</h4>" + ul([
        "Sliders: SFX, UI, Dialogue, Music, Media. Keep Dialogue at max.",
        "Tinnitus Reduction: On. Mute Licensed Music: only when streaming or recording.",
        "Screen Narration: Off, unless you want the menu read out. If it persists, check <i>PS5 Settings › Accessibility › Screen Reader</i>."
      ]) +
      "<h4>Accessibility</h4>" + ul([
        "Tap Assist turns button-mashing into holds or single presses. Hold Assist and Hold Delay are tunable.",
        "Fishing input: <b>Hold</b> is the least tiring. Simplified Mini Games is available.",
        "Auto Equip Helmet on bikes."
      ])
    }
  ]
});
