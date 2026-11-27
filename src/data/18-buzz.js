chapter({
  id: "buzz", num: 18, title: "Social Buzz & Fixes", short: "Buzz",
  kicker: "What went viral, what's broken, and how to fix it",
  intro: "The launch week across TikTok, YouTube, Instagram, Twitch and Reddit, plus the bug tracker. View counts are from launch week (TikFuel, 20 Nov) and have grown since.",
  sections: [
    { id: "viral", title: "What went viral", body: ul([
      "<b>\"GTA 6 Airports Are Insane\"</b> (@aaronrheins, TikTok): 12.9M views. Surprise-moment clips dominated.",
      "<b>Scooter theft gone wrong</b> (Andrew M): 613K likes and 190K shares. Funny fails got the most shares.",
      "<b>Nixstah's hidden movie-car guide</b>: 2.3M views and 161K saves. \"Where to find\" guides got the most saves.",
      "<b>Deflay's early money guide</b>: 211K saves.",
      "<b>Vice City Files: \"10 things to know\"</b>: 1.5M views.",
      "Streamers: IShowSpeed led 125M+ hours watched in 24 hours across Twitch, YouTube and Kick. TmarTn2 (6.2M) and MrDaft (3.4M) had top clips.",
      "Mandy, a side character missing from the marketing, became a launch-day talking point.",
      "Physics glitches went viral too: a boat wedged under a bridge, a truck launched across the map, and flying cars (compared to Cyberpunk's launch)."
    ]) + tip("If you clip your own moments: press " + btn("Create") + " right after, go vertical 9:16, put the hook in the first second, and use #gta6 plus one specific tag. Rockstar allows gameplay uploads but takes down posts of the ending, cutscenes posted alone, and big reveals.") },
    { id: "bugs", title: "Known bugs and workarounds", body: table(["Bug", "Status", "Workaround"], [
      [sp(3, "Jason greyed out after <i>Missing Persons</i> (Chapter 3 softlock)"), "Open, 324+ reports", "No fix yet. Load a manual save from before it; some players restarted."],
      [sp(4, "Crash at the <i>Fully Catered</i> delivery cutscene"), "Open, 193+ reports", "Reload a save three missions back, play in a different order, and rush to the truck."],
      [sp(4, "Raul doesn't call after <i>Photo/Shoot</i> / <i>Heavy Lifting</i>"), "Open", "Wait in-game days and sleep; patch 01.002.002 fixed some missing calls"],
      [sp(2, "<i>Checking Out</i> won't start after <i>Afternoon Delight</i>"), "Open", "Sleep or advance a day, then reload"],
      [sp(3, "Jason won't stop sweating after the nightclub mission"), "Workaround", "Do a full strength workout at a gym as Jason"],
      ["Bought garages missing from the map", "Workaround", "Real estate app › view on map"],
      ["Stash bag vanishes after a cutscene or car switch", "Open", "Sell or deposit bags promptly"],
      ["Gym deadlift bar won't fill", "Fixed in 01.002.002", "Update"],
      ["Weather stuck on sunny", "Fixed in 01.002.002 (mixed reports)", "Update"],
      ["Can't lose wanted level", "Fixed in 01.002.002", "Update"],
      ["PS5 crash CE-108255-1", "Open", "No reliable fix. Keep system software updated, rebuild the database, and save often."]
    ]) + "<p>Live tracker: gta6bugs.com. Report issues at support.rockstargames.com.</p>" },
    { id: "community", title: "Community consensus", body: ul([
      "<b>Loved:</b> the world density, the Jason and Lucia dynamic, the police system, the radio, and Easter-egg depth.",
      "<b>Complaints:</b> locked 30 fps, a slow early-game economy, a long middle stretch, and Series S performance.",
      "<b>Review bombing:</b> a 99 critic score against a ~5.6 user score; the gap is driven by zero-score bombs.",
      "<b>Most-asked questions</b> (Reddit and YouTube comments): 60 fps (no), first person (no), GTA Online (no date), PC (no date), the best ending (see <a href=\"#endings\">Endings</a>)."
    ]) }
  ]
});
