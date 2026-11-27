chapter({
  id: "start", num: 1, title: "Start Here", short: "Start",
  kicker: "Launch facts, editions, PS5 vs PS5 Pro",
  intro: "Grand Theft Auto VI launched on 19 November 2026 for PS5 and Xbox Series X|S. This chapter covers what you bought, what is in the box, and how the game runs on your console.",
  sections: [
    { id: "facts", title: "The game at a glance", body:
      table(["", ""], [
        ["Release", "19 November 2026, midnight local time (a rolling regional unlock; New Zealand went first)"],
        ["Platforms", "PS5, PS5 Pro, Xbox Series X|S. No PC version has been announced."],
        ["Mode", "Single-player only at launch. GTA Online for GTA VI has no date yet."],
        ["Setting", "The state of Leonida (Rockstar's Florida), centred on Vice City, in 2026"],
        ["Protagonists", "Jason Duval and Lucia Caminos, playable as a couple; you switch between them"],
        ["Story length", "Roughly 60–80 hours for the story; about 200 hours for the Platinum"],
        ["Install size", "Up to about 212 GB depending on console. Patch 01.002.002 added about 604 MB on PS5."],
        ["Pre-load / physical", "Digital pre-load opened 10 November. Physical copies shipped 12 November; the box holds a download code, not a disc."],
        ["Price", "Standard $79.99 / €79.99. Ultimate $99.99 / €99.99 (digital only)."]
      ], "kv") +
      tip("Free up about 250 GB before installing. Patches and the save cache need space on top of the base install.")
    },
    { id: "editions", title: "Editions and bonuses", body:
      "<h4>Standard Edition, $79.99</h4><p>Base game plus the early-purchase bonus. Physical or digital.</p>" +
      "<h4>Ultimate Edition, $99.99 (digital only)</h4>" + ul([
        "'95 Grotti Cheetah, the Shitzu Squalo watercraft, the Ganado Retro Build, and Jason's safehouse Dinka Enduro bike and Crest Kayak",
        "'67 Vapid Dominator Buggy plus the Paradise Garage in Watson Bay",
        "His-and-hers Hawk &amp; Little Morgan Revolvers, plus personalised Girardi ES9 (Jason) and Klose K17 (Lucia) pistols",
        "Vice City outfits, tattoos and Goodtime Gear apparel",
        "Extra content: the PTT Youngin$ Compound raid and a Classic Car Collection commission from Wyman",
        "Exclusive shops: Rideout Customs, Sara's Unisex Salon, Stock 305, Electric Fang Tattoo (50+ tattoos by FAILE) and One-Eyed Willie's mod shop at Lake Leonida"
      ]) + "<p>Standard owners can buy the Ultimate Upgrade at any time.</p>" +
      "<h4>Vintage Vice City Pack (pre-orders and anything bought before 20 November 2026)</h4>" + ul([
        "'55 Vapid Stanier plus a garage on Shore Court, Ocean Beach. The garage has a weapon locker and a fence drop-off, which makes it very useful early.",
        "Vintage outfits and hairstyles for Jason and Lucia",
        "\"Channel The Original Kingpin\" palm-tree weapon pattern",
        "One free month of GTA+ for digital pre-orders"
      ])
    },
    { id: "ps5-vs-pro", title: "PS5 vs PS5 Pro performance", body:
      "<p>There are <b>no graphics modes</b>. There is no Performance/Quality toggle and no 60 fps option on any console. Rockstar has said a performance mode is not coming.</p>" +
      table(["", "PS5", "PS5 Pro"], [
        ["Frame-rate target", "30 fps", "30 fps"],
        ["Real-world", "Mostly 30, with dips to the high 20s and worst cases in the low 20s", "Near-locked 30, with brief dips to about 24 in big explosions"],
        ["Internal resolution", "About 1440p", "About 1440p"],
        ["Upscaling", "Rockstar TAA to 4K output", "PSSR, close to native 4K"],
        ["Ray tracing", "Reflections and global illumination", "Adds ray-traced shadows"]
      ]) + xbOnly('<p class="note note-conflict"><b>Xbox</b> Series X and S also target 30 fps with no graphics modes. Series X is broadly comparable to the base PS5; Series S runs at a noticeably lower resolution with more frame-time dips (launch reviews).</p>') + "<p>Pro enhancements switch on automatically, with no menu toggle. Figures are from Digital Foundry analysis as cited by Gamehood, OutputLag and Red Bull.</p>"
    },
    { id: "reception", title: "Reviews and launch numbers", body:
      ul([
        "<b>Metacritic 99</b> from 150+ reviews (PS5), tied with Ocarina of Time for the highest ever. The lowest critic score is 90. GTA IV scored 98; GTA V and RDR2 scored 97.",
        "The user score sits around 5.6–5.7 because of mass zero-score review bombing. Verified buyers rate it far higher.",
        "Sensor Tower estimates about 19 million copies and roughly $1.8B in the first day. These are estimates, not official Take-Two figures.",
        "Streaming peaked at about 7.9 million concurrent live viewers (3.3M on Twitch), with about 125 million hours watched in 24 hours.",
        "Common criticisms are the 30 fps cap, weaker Series S performance, and a slow middle stretch in the story."
      ])
    },
    { id: "patches", title: "Patches", body:
      table(["Version", "Date", "What changed"], [
        ["1.002.001 (PS5)", "16 Nov 2026", "Pre-launch day-one update"],
        ["01.002.002 (PS5 and Pro, about 604 MB)", "23 Nov 2026 (staged rollout)", "Fixed several crashes; weather getting stuck; autosave failing; story and unlock phone calls not triggering; being unable to lose a Wanted Level; the gym deadlift bar; partners not handing over bags, so fences buy again"]
      ]) + psOnly("<p>To force the update on PS5, highlight GTA VI on the home screen, press " + btn("Options") + ", then choose <i>Check for Update</i>.</p>") + xbOnly("<p>On Xbox (update 1.0.2.2, about 1.6 GB): open <i>My games &amp; apps</i>, highlight GTA VI, press " + btn("Options") + ", then <i>Manage game and add-ons › Updates</i>.</p>") +
      warn("Some story softlocks are still open after 01.002.002, in Chapters 3 and 4. Details (with spoiler masks) and workarounds are in <a href=\"#buzz\">Social Buzz &amp; Fixes</a>.")
    }
  ]
});
