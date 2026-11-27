chapter({
  id: "endings", num: 9, title: "Relationship, Profile & Endings", short: "Endings",
  kicker: "The three meters that decide how it all ends",
  intro: "Three systems run quietly all game and decide your ending. The meters themselves aren't spoilers, so they're explained first. The endings are masked behind the <b>Finished the story</b> level of your Spoiler Shield.",
  sections: [
    { id: "relationship", title: "Relationship meter (Jason & Lucia)", body:
      "<p>Check it in the pause menu (touchpad), or hold " + btn("→") + ". There are four levels, low to high:</p>" +
      '<div class="ladder"><span>Running on Empty</span><span>Not So Hot</span><span>Crazy in Love</span><span class="top">Hot Together</span></div>' +
      ul([
        "<b>Raise it</b> with dates and activities together, gifts, groceries, fixing up the house, holding hands, answering your partner's calls, and some story choices.",
        "<b>Lower it</b> by ignoring calls and neglecting your partner, plus a few story choices (flagged as <i>Choice</i> in the <a href=\"#story\">Story Walkthrough</a>).",
        "Rockstar has said the romance is optional: they stay criminal partners either way. It still matters for the ending.",
        "Related cheats: <i>Golden Hour</i> (4 hours holding hands) and <i>Dollhouse</i> (8 hours together)."
      ]) },
    { id: "profile", title: "Criminal Profile (per character)", body:
      "<p>This tracks <i>how</i> you commit crimes, not how many. It's shown at the top of the pause menu page.</p>" +
      '<div class="ladder ladder-down"><span class="top">Professional</span><span>Hardened</span><span>Violent</span><span>Psycho</span><span class="bad">Irredeemable</span></div>' +
      ul([
        "Clean jobs, stealth, non-lethal takedowns and leaving civilians alone keep you <b>Professional</b>. One reviewer stayed Professional after 300+ kills, so <i>who</i> you hurt matters more than the count.",
        "Killing cops and civilians and causing chaos pushes you down. Some story choices move it too.",
        "<b>Staying at Psycho too long locks you into Irredeemable permanently</b> on that save. The only fix is reloading an older save.",
        "There's no direct way to lower it quickly. Play clean for a while and it recovers (except from Irredeemable)."
      ]) + warn("If you plan a chaos session, make a manual save first and load it afterwards.") },
    { id: "savings", title: "Family Savings", body: ul([
      "This is the joint account inside the BuckMe app. Only transfers into it count, and <b>deposits can't be withdrawn</b>.",
      "Goal markers sit at <b>$5,000 · $15,000 · $100,000 · $2,000,000</b>. It earns interest.",
      "It carries through the whole story. Deposit a slice of every big score.",
      "Bank vault robberies are the fastest way to the cap. See <a href=\"#money\">Money Guide</a>."
    ]) },
    { id: "checklist", title: "Before the point of no return", ch: 5, body: spb(5,
      "<p>The final missions warn you before the point of no return. For the best outcome, have <b>all three</b> of these in place first:</p>" +
      ol(["Relationship at <b>Hot Together</b>", "<b>Both</b> characters at <b>Professional</b>", "Family Savings at the <b>$2,000,000</b> cap"]) +
      "<p>After the credits the game returns you to just before the finale, so you can replay it for other endings.</p>", "Finale prep") },
    { id: "all-endings", title: "All 8 endings", ch: 6, body: spb(6,
      "<p>GTABase documents 8 endings. Other sites count the $2,000,000 post-credits variants separately (5 to 13+).</p>" +
      "<h4>How the finale branches</h4>" + ol([
        "<b>The talk</b>: with a poor relationship, the couple can break up at the start of <i>Protective Custody</i>, and the finale then ends at Giorgio Gallo's tower.",
        "<b>The truck</b>: Méndez kneels against a tyre. <b>Shoot</b> (" + btn("R2") + ") or wait about a minute for <b>Take Deal</b> (" + btn("✕") + ").",
        "<b>Shooting</b> while still together leads to <i>The End of the Road</i>: Cal's place in the Keys, a waterfront high-rise, then the run to a plane at South Point airfield (about 25 minutes).",
        "<b>The bridge</b>: <i>Swim for It</i> (" + btn("△") + ") or <i>No Surrender</i> (" + btn("R2") + "). After Swim for It, if Jason says \"Don't draw your weapon\", you're on a survival path. Press <b>Exit</b> (" + btn("△") + ")."
      ]) +
      table(["#", "Ending", "Type", "How to get it"], [
        ["1", "Méndez's Deal", "Bad", "Take Deal while still a couple. A double-cross in Giorgio Gallo's 40th-floor office."],
        ["2", "Defend Jason", "Bad", "Relationship broken, shoot Méndez, then press Defend Jason at the tower. Both die."],
        ["3", "The Sacrifice", "Bad", "As 2, but press Stay Down. Jason dies; Lucia takes the prosecutor's deal."],
        ["4", "Jason Escapes with Rocco", "Good", "Break up, both Professional, at least $500,000 saved, then Take Deal. Lucia surrenders; Jason escapes with Rocco the dog."],
        ["5", "Failed Escape", "Bad", "Swim for It with a Violent, Psycho or Irredeemable profile and don't press Exit. Both are killed."],
        ["6", "No Surrender", "Bad", "Choose No Surrender at the roadblock. Savings only change the post-credits scene."],
        ["7", "Jason Takes the Fall", "Good", "Swim for It, Hot Together, clean profiles, <b>under $2,000,000</b>, then Exit. Lucia escapes; Jason goes to prison."],
        ["8", "Two Years Later", "Best", "Swim for It, <b>Hot Together</b>, <b>both Professional</b>, <b>$2,000,000 saved</b>, then Exit. Abe moves $2.5M, Jason is released, and the family drives off together."]
      ]) + "<p>Trophies: <i>You Gotta Know When to Get Off</i> (Gold, any ending) and <i>Actions Speak Louder</i> (hidden).</p>", "Ending spoilers") }
  ]
});
