# Check a raid guide, card by card

For every guide: an old one, one that a patch touched, and one that an AI just wrote. Nobody's memory is proof, and a mistake in here kills the player who trusts it.

In December 2026 the first 20 guides were checked this way. 43 of 115 cards were wrong, and 15 of those would have got somebody killed. All of them sounded right.

## How they were wrong

- **The safe side the wrong way round.** "Scythe: out", but the attack is a donut and only the spot under the boss is safe. The shape is in the game's `Action` sheet.
- **"Avoid it" for what hits the whole floor.** Then the answer is something else: stand on its side, cleanse it, break it.
- **The next hit forgotten.** The first safe spot is hit right after, or the knockback that follows throws you out of it. The timeline in cactbot has the order.
- **Two hits in the wrong order.**
- **Another difficulty.** Facts or cast IDs from the extreme version in the normal one. The card then shows up at the wrong moment, or never.
- **One guide's habit told as a rule.** Where a party stands by agreement isn't what the fight demands.
- **What kills is missing.** The guide is true, and its reader dies to what it left out.

And this is what a second checker still found after the first one:

- **The same cast in another situation.** Raid Mode shows a card when a cast with its ID or its name starts. Look up every time the timeline has that cast, and every other cast with that name. When the advice is wrong there, the card needs `cases`.
- **How far a knockback goes.** The right direction doesn't help when you fly off the far end. Say whether to start close or far away.
- **Circles that leave a vulnerability.** Two of those on one player kill. Plain ones don't.
- **"It kills you" without proof.** A source says so, or it's a fall, Doom or a wipe. Otherwise it hurts.
- **The same cast number on two cards of a boss.** The page shows the first one only.
- **A boss without a section.** The Puppets' Bunker had none for The Compound. Compare the sections with every boss in BossMod and cactbot, the small ones of alliance raids too.
- **Too late.** The order to move belongs before the hit it's about, not after.

## What to have open

`node .claude/skills/update-xiv-facts/guide-proof.mjs` puts it together for each duty: the files of BossMod and cactbot, every cast with its time, shape and size from the game, the casts in the guide that this code doesn't know, and the wiki's text. Read one more written guide that doesn't copy the wiki, see [sources.md](sources.md), and what the patch notes say about the duty.

## Check

A card is confirmed when the game's data or the code of BossMod or cactbot has what it says. Where neither covers the duty, two written guides that don't copy each other do it.

1. Go through each claim of each card: name, what it looks like, what to do, why, the note for each role, the cast IDs. Look above all for in or out, left or right, near or far, stack or spread, look at or away, who takes it, how many hits, and which phase.
2. Right: leave it alone. Wrong, or nothing proves it: change only those words.
3. Go through every mechanic of the fight. One that can kill somebody or wipe the group, or that the group has to do together, gets a card if it has none. Plain hits on everyone, plain tank hits and slow circles on the floor don't: fewer good cards beat complete ones.
   Check the boss too: a section opens when the player targets what its `watch` names, so that has to be who the player fights. BossMod says it as `NameID` in `ModuleInfo`. In AAC Heavyweight M2 it was the name of the pair, which nobody can target, and no card came up.
4. When nothing proves which side is safe, don't write a side. When nothing proves the mechanic, write no card, and list it as open.
5. Write the short sentences (`glance`) from what is confirmed now. The limits are in `web/src/raid/glance.test.ts`.
6. Somebody else checks a sample: a different agent, with the guide and the sources, and without the first one's reasons. A new card goes wrong the same way as an old one.
7. When every card was compared, set `checkedOn` in the guide to that day, and the day and revision of each source you read. Leave it out when a card couldn't be checked. `reviewState` is for players who did the duty.

Work through the guides yourself, six at a time, and commit after each batch. Write down, for every card, what proved it. `the-navel-hard.json` is the example.

For step 6, start one agent, and wait for it before the next. Give it this page, the guides of the batch and the folder with the proof. Never start several at once unless the owner asks for that. After a patch, take the guides the patch touched, then say how many others are left and let the owner choose.
