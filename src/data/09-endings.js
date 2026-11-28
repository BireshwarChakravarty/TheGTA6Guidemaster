chapter({
  id: "endings", num: 9, title: "Relationship, Profile & Endings", short: "Endings",
  kicker: "The three meters that decide how it all ends",
  intro: "Three systems run quietly all game and decide your ending. The meters themselves aren't spoilers, so they're explained first. The endings are masked behind the <b>Finished the story</b> level of your Spoiler Shield.",
  sections: [
    { id: "relationship", title: "Relationship meter (Jason & Lucia)", body:
      "<p>Check it in the Jason &amp; Lucia tab of the pause menu (touchpad), or hold " + btn("→") + " during play. There are four levels, low to high:</p>" +
      '<div class="ladder"><span>Running on Empty</span><span>Not So Hot</span><span>Crazy in Love</span><span class="top">Hot Together</span></div>' +
      conflict("GTABase and Insider Gaming call level 2 <i>Not So Hot</i>; VGC and Playday call it <i>Partners in Crime</i>.") +
      ul([
        "<b>Raise it</b> with main missions and robberies done together, activities (gym, basketball, pool), gifts, groceries, fixing up the house early on, holding hands, and answering your partner's calls and texts. Some story choices count too.",
        "<b>Lower it</b> by ignoring calls and texts, spending long stretches apart, abandoning your partner while travelling together, plus a few story choices (flagged as <i>Choice</i> in the <a href=\"#story\">Story Walkthrough</a>).",
        "Rockstar has said the romance is optional: they stay criminal partners either way. It still matters for the ending: the best ending needs <b>Hot Together</b>.",
        "Related cheats (unlocked after the story): <i>Golden Hour</i> (4 hours holding hands) and <i>Dollhouse</i> (8 hours together)."
      ]) },
    { id: "profile", title: "Criminal Profile (per character)", body:
      "<p>This tracks <i>how</i> you commit crimes, not how many. Jason and Lucia each have their own. It's shown at the top of each character's page in the Jason &amp; Lucia tab of the pause menu; hold " + btn("→") + " for a quick view.</p>" +
      '<div class="ladder ladder-down"><span class="top">Professional</span><span>Hardened</span><span>Violent</span><span>Psycho</span><span class="bad">Irredeemable</span></div>' +
      ul([
        "Clean jobs, stealth, non-lethal takedowns (limb shots) and leaving civilians alone keep you <b>Professional</b>. Robbing a store without tripping the alarm and leaving before police arrive helps.",
        "Headshots, finishing off downed enemies, and killing cops, civilians or animals push you down. Some story choices move it too.",
        "<b>Staying at Psycho too long locks you into Irredeemable permanently</b> on that save. The only fix is reloading an older save.",
        "There's no direct way to lower it quickly. Play clean for a while and it recovers (except from Irredeemable)."
      ]) + warn("If you plan a chaos session, make a manual save first and load it afterwards.") },
    { id: "savings", title: "Family Savings", body: ul([
      "This is the joint account inside the BuckMe app. Only transfers into it count, and <b>deposits can't be withdrawn</b>.",
      "It earns interest and can't be lost to death or arrest. The balance carries past the Chapter 1 point of no return and through the whole story. Deposit a slice of every big score.",
      "The top goal is <b>$2,000,000</b>, the figure that matters for the endings.",
      "Bank vault robberies are the fastest way there. See <a href=\"#money\">Money Guide</a>."
    ]) + conflict("GTABase lists the goals as $5,000 · $15,000 · $100,000 · $2,000,000. PowerPyx lists $5,000 · $10,000 · $100,000 · $500,000 · $1,000,000 · $2,000,000.") },
    { id: "checklist", title: "Before the point of no return", ch: 5, body: spb(5,
      "<p>The game asks you to confirm before the point of no return. For the best outcome, have <b>all three</b> of these in place first:</p>" +
      ol(["Relationship at <b>Hot Together</b>", "<b>Both</b> characters at <b>Professional</b>", "Family Savings at the <b>$2,000,000</b> goal"]) +
      "<p>Budget for Pay Abe's Fee ($150,000) in Chapter 5, and move spare pocket cash into Family Savings: cash on hand is lost when the ending starts.</p>" +
      "<p>After the credits the game returns you to just before the finale, so you can replay it for other endings.</p>", "Finale prep") },
    { id: "all-endings", title: "All 8 endings", ch: 6, body: spb(6,
      "<p>GTABase documents 8 endings. Other guides count differently because they list each savings or relationship variant separately: PowerPyx lists 12 (and says 13+), Beebom 14. OutputLag only treats three bridge endings as confirmed.</p>" +
      "<h4>How the finale branches (GTABase)</h4>" + ol([
        "<b>The talk</b>: with a poor relationship, the couple talks at the start of <i>Protective Custody</i> and can break up there. A poor relationship also means the finale ends at Giorgio Gallo's tower, not the bridge.",
        "<b>The truck</b>: Méndez is down at the end of <i>Protective Custody</i>. <b>Shoot</b> (" + btn("R2") + ") is offered at once; wait about a minute and <b>Take Deal</b> (" + btn("✕") + ") appears. Taking the deal sends you after Gallo's files on the 40th floor of his tower.",
        "<b>Shooting</b> while still together leads to <i>The End of the Road</i>: Cal's place in the Keys, a waterfront high-rise, then the run to a plane at South Point airfield (about 25 minutes).",
        "<b>The bridge</b>: <i>Swim for It</i> (" + btn("△") + ") or <i>No Surrender</i> (" + btn("R2") + "). After Swim for It, if Jason says \"Don't draw your weapon\", you're on a survival path. Press <b>Exit</b> (" + btn("△") + ")."
      ]) +
      table(["#", "Ending", "Type", "How to get it"], [
        ["1", "Méndez's Deal", "Bad", "Take Deal while still a couple. Méndez double-crosses them."],
        ["2", "Defend Jason", "Bad", "Relationship in a bad state, shoot Méndez, then press Defend Jason (" + btn("R2") + ") at the tower. Both die."],
        ["3", "The Sacrifice", "Bad", "As 2, but press Stay Down (" + btn("□") + "). Jason dies; Lucia takes the deal."],
        ["4", "Jason Escapes with Rocco", "Good", "Break up, both Professional, at least $500,000 saved, then Take Deal. Lucia surrenders; Jason escapes with Rocco the dog."],
        ["5", "Failed Escape", "Bad", "Swim for It with a Violent, Psycho or Irredeemable profile and let the Exit prompt run out. Both are killed."],
        ["6", "No Surrender", "Bad", "Choose No Surrender at the roadblock. Both die whatever your profile. $2,000,000 saved only adds a post-credits scene."],
        ["7", "Jason Takes the Fall", "Good", "Swim for It, Hot Together, clean profiles, <b>under $2,000,000</b>, then Exit. Lucia escapes; Jason goes to prison."],
        ["8", "Two Years Later", "Best", "Swim for It, <b>Hot Together</b>, <b>both Professional</b>, <b>$2,000,000 saved</b>, then Exit. After Abe texts, Lucia's banking app shows $2.5M going out, Jason is released, and the family drives off together."]
      ]) +
      conflict("PowerPyx and Beebom map the tower endings differently: PowerPyx ties Stay Down / Defend Jason to the penthouse path after Take Deal and lists an extra both-survive variant; Beebom sends Take Deal to a swamp ending in Grassrivers. All agree that Swim for It with Hot Together, a Professional profile and $2,000,000 saved is the best ending.") +
      "<p>Trophies: <i>You Gotta Know When to Get Off</i> (Gold, any ending). <i>Actions Speak Louder</i> (hidden Bronze, \"Choices made (for better or worse)\") is tied to Criminal Profile actions, not to a particular ending.</p>", "Ending spoilers") }
  ]
});
