# Raid guide research

One note per duty, with the evidence behind the guide of the same name in [`lib/raid-mode/guides`](../../lib/raid-mode/guides/). Read a note when you want to change that guide, or when you doubt it.

A note records:

- **identity:** the duty, territory, boss, and action IDs the guide tracks, and where they were verified
- **claims:** each mechanic that was considered, how a player sees it, what to do, and whether it made the guide
- **cast audit:** which cast bars are real and useful, and which were left out
- **conflicts:** where sources disagree, and which one the guide follows
- **still to check in the game:** what nobody has confirmed in a live duty yet

The notes and guides are in our own words, and every note links its sources. Most of the mechanics knowledge comes from the [Console Games Wiki](https://ffxiv.consolegameswiki.com/), [Icy Veins](https://www.icy-veins.com/ffxiv/), [Thonky](https://www.thonky.com/final-fantasy-xiv/), [Eorzean Tavern](https://eorzeantavern.com/), and [Gamer Escape](https://ffxiv.gamerescape.com/). The IDs and cast times come from [ffxiv-datamining](https://github.com/xivapi/ffxiv-datamining), [XIVAPI](https://v2.xivapi.com/), and [BossMod](https://github.com/awgil/ffxiv_bossmod).

Almost all of the guides were written with AI from those sources and have not been checked by a player yet. Each guide says so in its `origin` and `reviewState`, and the app shows it. A correction from someone who has run the duty is the most useful contribution you can make.

"CFC" is the duty's row in the game's `ContentFinderCondition` sheet. "Authoring packet" is the output of `pnpm guides:packet --cfc <id>`. [Raid guide authoring](../raid-guide-authoring.md) explains how a guide is made.

The Vault and Origenics have a guide but no note here. Their sources are listed in the guide itself.
