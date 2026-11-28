chapter({
  id: "start", num: 1, title: "Start Here", short: "Start",
  kicker: "Launch facts, editions, PS5 vs PS5 Pro",
  intro: "Grand Theft Auto VI launched on 19 November 2026 for PS5 and Xbox Series X|S. This chapter covers what you bought, what is in the box, and how the game runs on your console.",
  sections: [
    { id: "facts", title: "The game at a glance", body:
      table(["", ""], [
        ["Release", "19 November 2026, midnight local time in each region (a rolling unlock, so the earliest time zones got it first)"],
        ["Platforms", "PS5 (with PS5 Pro enhancements) and Xbox Series X|S. Rockstar has not announced a PC release date; reports point to 2027."],
        ["Mode", "Single-player only (store listings call it \"a single-player experience\"). No online mode has been announced or dated."],
        ["Setting", "The state of Leonida (Rockstar's Florida), centred on Vice City, in the present day"],
        ["Protagonists", "Jason Duval and Lucia Caminos, playable as a couple; you switch between them"],
        ["Story length", "Reviewer runs reached the credits in 42–115 hours; Rockstar North's Rob Nelson took about 80 hours including optional story goals. The Platinum is estimated at about 200 hours."],
        ["Install size", "Up to 212 GB depending on console (Rockstar). Patch 01.002.002 is about 604 MB on PS5 and 1.6 GB on Xbox."],
        ["Pre-load / physical", "Digital pre-load opened 10 November (midnight local on PS5; Xbox opened at midnight GMT). Physical copies have been on sale since 12 November; the box holds a download code, not a disc."],
        ["Price", "Standard $79.99 / €79.99. Ultimate $99.99 / €99.99 (digital only). GTA+ costs $7.99 a month."]
      ], "kv") +
      tip("Free up about 250 GB before installing. Patches and the save cache need space on top of the base install.")
    },
    { id: "editions", title: "Editions and bonuses", body:
      "<h4>Standard Edition, $79.99</h4><p>Base game plus the early-purchase bonus if bought before 20 November. Physical (code in a box) or digital.</p>" +
      "<h4>Ultimate Edition, $99.99 (digital only)</h4>" + ul([
        "'95 Grotti Cheetah, the Shitzu Squalo watercraft, the Ganado Retro Build, and Jason's safehouse Dinka Enduro bike and Crest Kayak",
        "'67 Vapid Dominator Buggy plus Wyman's Paradise Garage in north-east Watson Bay",
        "His-and-hers Hawk &amp; Little Morgan Revolvers, plus personalised Girardi ES9 (Jason) and Klose K17 (Lucia) pistols",
        "Vice City outfits, tattoos and Goodtime Gear apparel",
        "Extra content: the PTT Youngin$ Compound raid and a Classic Car Collection commission from Wyman",
        "Exclusive shops: Rideout Customs (mod shop), Sara's Unisex Salon, Stock 305 (clothing), Electric Fang Tattoo in Stockyard (50+ tattoos designed by FAILE) and One-Eyed Willie's off-road mod shop at Lake Leonida"
      ]) + "<p>Standard owners can buy the Ultimate Upgrade at any time.</p>" +
      "<h4>Vintage Vice City Pack (pre-orders and anything bought before 20 November 2026)</h4>" + ul([
        "'55 Vapid Stanier plus the Shore Court garage near Ocean Beach, Vice City. A free early garage means one more stolen car you can keep.",
        "Vintage outfits and hairstyles for Jason and Lucia",
        "\"Channel The Original Kingpin\" palm-tree weapon pattern",
        "One free month of GTA+ for digital pre-orders"
      ])
    },
    { id: "ps5-vs-pro", title: "PS5 vs PS5 Pro performance", body:
      "<p>There are <b>no graphics modes</b>: no Performance/Quality toggle and no 60 fps or 40 fps option on any console. Rockstar's 10 November Newswire post says the game targets 30 fps \"while pushing both platforms to their absolute limits\". No performance mode has been promised.</p>" +
      table(["", "PS5", "PS5 Pro"], [
        ["Frame-rate target", "30 fps", "30 fps"],
        ["Real-world (Digital Foundry)", "Mostly 30, with minor dips in normal play (driving through the city) and sustained dips in stress tests; worst cases reported at 23–24 fps", "Near-flawless 30; the lowest dip was 24 fps in the heaviest stress tests"],
        ["Internal resolution", "About 1440p", "About 1440p"],
        ["Upscaling", "Rockstar's own TAA to 4K output", "PSSR, close to native 4K"],
        ["Ray tracing", "Ray-traced global illumination (built into the lighting, can't be turned off)", "Adds ray-traced shadows, which remove the base console's blocky shadow artefacts"]
      ]) + xbOnly('<p class="note note-conflict"><b>Xbox</b> Series X: about 1440p upscaled to 4K with Rockstar\'s TAA, 30 fps target, generally held, with dips in busy chases and firefights (one reported low of 22 fps). Series S: 720p upscaled to 1080p with AMD FSR, often in the mid-to-high 20s in traversal and combat; Digital Foundry advised playing elsewhere if you can. No graphics modes on either.</p>') + "<p>Pro enhancements switch on automatically, with no menu toggle. Resolution and upscaler figures were given by Rockstar's technology leads (via Wccftech/VGC); frame-rate figures are from Digital Foundry's launch analysis.</p>"
    },
    { id: "reception", title: "Reviews and launch numbers", body:
      ul([
        "<b>Metacritic 99</b> from 150+ reviews (PS5; Xbox Series X is also 99 from a smaller pool), tied with Ocarina of Time for the highest ever. Nearly every review is 98–100; the lowest listed is an 80 (ScreenHub). GTA IV scored 98; GTA V and RDR2 scored 97.",
        "The PS5 user score sits at about 5.7 (\"Mixed or Average\") from over 128,000 ratings. Many user reviews were posted before launch by people who could not have played it.",
        "Sensor Tower estimates about 19 million copies and roughly $1.84B by the morning of launch (including pre-orders), with about 75% on PlayStation. These are estimates, not official Take-Two figures.",
        "Streaming peaked at about 7.9 million concurrent live viewers across Twitch, YouTube and Kick (about 3.3M on Twitch alone, a record for a game), with about 125 million hours watched (Streams Charts).",
        "Common criticisms are the 30 fps cap, weaker Series S performance, and a slow middle stretch in the story."
      ])
    },
    { id: "patches", title: "Patches", body:
      table(["Version", "Date", "What changed"], [
        ["01.002.000", "13 Nov 2026 (about 1.07 GB PS5, 2.18 GB Xbox)", "Pre-launch update; no patch notes published"],
        ["01.002.001", "16 Nov 2026 (about 602 MB PS5, 1.6 GB Xbox)", "Pre-launch day-one update; no patch notes published. PS5 got it in stages."],
        ["01.002.002 (Xbox 1.0.2.2)", "23 Nov 2026 (about 604 MB PS5, 1.6 GB Xbox; PS5 staged rollout over about 6 hours)", "Fixed several crashes; weather getting stuck; autosave failing; story and unlock phone calls not triggering; being unable to lose a Wanted Level; the gym deadlift bar; partners not handing over bags, so fences buy again"]
      ]) + psOnly("<p>To force the update on PS5, highlight GTA VI on the home screen, press " + btn("Options") + ", then choose <i>Check for Update</i>.</p>") + xbOnly("<p>On Xbox: open <i>My games &amp; apps</i>, highlight GTA VI, press " + btn("Options") + ", then <i>Manage game and add-ons › Updates</i>.</p>") +
      warn("Some story softlocks are still open after 01.002.002, in Chapters 3 and 4. Details (with spoiler masks) and workarounds are in <a href=\"#buzz\">Social Buzz &amp; Fixes</a>.")
    }
  ]
});
