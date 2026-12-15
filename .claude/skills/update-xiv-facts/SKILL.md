---
name: update-xiv-facts
description: Bring every Final Fantasy XIV fact in this repository up to date with the live game - raid guides, fish, fixed times, weekly limits, the sites Agent XIV reads and what players are told. Use after a game patch, or when asked to refresh, recheck or update the game facts.
---

# Update the game facts

Find out what changed in the game since the last run, correct what this repository says about it, and prove it. It is maintenance: no new features, no redesign.

[last-run.md](last-run.md) says which patch each group was last checked for, and what was left open. Start from it and finish by updating it.

## What counts as proof

In this order. Use the highest one that can answer.

1. **The game's own files**, read from an updated install, and the running game.
2. **Square Enix**: the Lodestone's patch notes, its play guide and its notices.
3. **The code of tools that read the game**, such as FFXIVClientStructs and GatherBuddy, at a commit you name.
4. **Two sources that don't copy each other**: wikis, guide sites, players' trackers.

Your memory is never proof. It is older than the game, and it sounds just as sure when it's wrong. The same goes for notes in this repository and for `apps/agent-xiv`.

When sources disagree, the higher one wins. When equals disagree and nothing can settle it, the fact doesn't ship: leave it out, or mark it as disputed the way `fish.tsv` does. Never average two answers or pick the one that sounds better.

A page that won't open isn't a source. A search result's preview only counts as a second source, and you say so.

## 1. See what changed

1. Read `AGENTS.md`, `CONTRIBUTING.md` and `last-run.md`. Check `git status`: other people's uncommitted work stays untouched.
2. Find the game's current version: `ffxivgame.ver` next to the `sqpack` folder, and the newest patch on the Lodestone. If the installed game is older than the live one, stop and say it has to be updated first. Everything below would be checked against the wrong game.
3. Read the patch notes of **every** patch since the last run, small ones included. Balance changes and new duties often come in those.
4. Check that Dalamud and FFXIVClientStructs support the version. If they don't yet, do what the files alone can answer and list the rest as waiting.
5. Write down what the patches changed that touches a group below. That list decides where to look closely. The automatic checks run for every group anyway, because patch notes leave things out.

If nothing changed since the last run, run the automatic checks and the site checks, update the record, and stop there.

## 2. Check each group

Look first and change nothing yet. For every group, write down what is right, what is wrong with its proof, and what you couldn't check.

### Raid guides: names and numbers

`plugins/AgentXiv/guides/*.json`

Build `plugins/AgentXiv/DevHost` and run it with `guides <sqpack folder> plugins/AgentXiv/guides`, on Windows or in Wine. It compares every duty, level, item level, boss, cast and ID with the game's files, and lists the duties that have no guide, with `no guide` before each. Go through every difference. Some are fine, such as one section that covers a group of bosses: `last-run.md` lists the known ones, so only new ones need work.

### Raid guides: the advice

The check above can't tell whether the advice is right. For each duty that a patch changed:

- compare every card with the patch notes and two current guides
- fix the wrong card, and only that card, in your own words
- update its sources, with the date you read them

For a new duty, write a guide only when two sources that don't copy each other agree on its mechanics. In the first weeks of a hard fight they often don't, so list it as waiting. New and changed guides stay `unreviewed`: only somebody who has run the duty can say more.

The AI can also write a guide for a player, with `save_raid_guide`. Those are on the player's computer and not part of this.

Then pick ten guides at random that no patch touched, and check their advice the same way. Old mistakes don't show up in patch notes. If more than two of the ten are wrong, say so clearly in the report, because the other guides need the same look.

### Fish

`plugins/AgentXiv/Game/fish.tsv`, made by `scripts/update-fish.mjs`. Never edit the table by hand.

1. Take the newest commit of the source, and set the commit and the checksum in the script.
2. Compare the fish that changed, and all new ones, with GatherBuddy at its newest commit.
3. Update the list of disputed fish in the script, and the GatherBuddy commit next to it. Try the old ones again too: some have been settled.
4. Read the diff. A patch adds fish and fixes some. If hundreds of old rows change, the source changed its format and the script has to follow.

### Boats, weather and timed nodes

`plugins/AgentXiv/Game/Almanac.cs` and `EorzeaClock.cs`

Most of this comes from the game's files. `DevHost check <sqpack folder>` prints the forecasts and boats next to published ones, and asks the tools a few questions. Check the parts that are written in the code:

- the 144 boats and where their table starts, against two trackers, for both lines and for at least two days
- the kinds of zones that have weather (`WeatherUses`), and the kinds of gathering points (`NodeKind`): a patch can add a new kind
- the forecast for five zones, one of them from the newest patch, against a weather site

### Fixed times

`plugins/AgentXiv/Game/FixedTimes.cs`

Every line names two sources. Open both and compare the day, hour, length and repeat, and what is said to reset. Look for new daily or weekly content that belongs there. Check that times still hold across daylight saving: they are in UTC.

Put the date of this check in the comment at the top of the file.

### Limits and what the player has left

`plugins/AgentXiv/Game/OpenTasks.cs` and `Game/State/OpenTasksReader.cs`

- The limits written as text: 12 Allied Society quests, 12 custom deliveries, 100 levequest allowances, 9 seals. Read them from the game's files if they have them now.
- New roulettes, hunt bills, customers and weekly content: are they read, or missing?
- What the tool says can't be read, such as raid loot and Cactpot tickets: can it be now?
- What is read from memory can move with every patch, and then it's wrong without an error. Compare each line with the game's own window. This needs the running game.

### Numbers written in the code

These come from the game's files but are written as numbers, so a new kind is missed without an error:

- `GameFiles.cs`: the role of each job in `FindRole`, and the regions with a market in `Regions`. Ask for every job and compare its role
- `FixedTimes.cs`: the drawing of the Jumbo Cactpot for each region
- `ItemTools.cs`: the order of the crafters and gatherers, which is Garland Tools' own
- `FightNames.cs` and `DevHost/GuideCheck.cs`: the kinds of duties that can have a guide
- `Zones.cs`: the map marker for an aetheryte. Ask for the nearest aetheryte in a zone from the newest patch
- `web/src/raid/duty-panel.tsx`: the list of expansions, and the levels in the examples on the start page

### Items, gear, prices and news

`plugins/AgentXiv/Game/ItemTools.cs`, `GearTool.cs` and `NewsTool.cs`

For each site, ask for something from the **newest** patch, not only something old:

- Garland Tools: how to get a new item
- Universalis: a price for a new item on one world in each region
- xivgear.app: which jobs have a current set, and which patch it is for. Some jobs have none, and then the AI looks on the web and says so
- lodestonenews.com and the Lodestone: the newest post and the next maintenance

If a site stopped, changed its answers or is a patch behind, say which. Replacing one is a decision for the owner.

### What the AI is told

`plugins/AgentXiv/instructions.md` and the tools' descriptions

Every name, place and rule in them has to be true in the current patch. A line that the game's files or a tool can answer goes.

### XIV ntfy

`plugins/XivNtfy`

Its alerts depend on the game's log messages and windows. The numbers and names are in `Triggers.cs`. Compare each number with the text of that row in the `LogMessage` sheet, and each window's name with FFXIVClientStructs.

### What players read

The READMEs, the changelogs' newest entries, the plugins' descriptions and `site/`. Look for "still to come" that has come, and for anything the plugins do differently now.

## 3. Fix

- One commit for each group, with the patch in its message.
- Change the fact, its source and its test together. If a wrong fact got past a test, add the test that would have caught it.
- When a fact written in the code is also in the game's files, read it from there instead. Then nobody has to update it again.
- No game data or pictures from the game in the repository.
- Everything in `AGENTS.md` holds, above all "The player plays the game".

## 4. Prove it

1. Run every check in `CONTRIBUTING.md`, and the guide check again.
2. Build Agent XIV Dev with `pnpm build:dev`. It refuses while the player is in a duty. Leave it then, and try later.
3. Ask Agent XIV ten questions whose answers this run could have changed, each from a different group where possible. At least three are about the newest patch. Compare each answer with the proof, not with what the tool returned.
4. An answer that is wrong means the run isn't finished. Find out whether the fact, the tool or the instructions are at fault.

## 5. Record and release

Update `last-run.md`: the patch and date for each group you checked, the sources, the differences that are known to be fine, and what is waiting. A group you didn't check keeps its old patch and date.

If players get something from it, write it in the changelog in their words and release it as `CONTRIBUTING.md` describes. Facts that only matter after a patch shouldn't wait for other features.

## 6. Report

Keep it short, most important first:

- **Was wrong, now fixed**: what it said, what is true, and the proof
- **New in the game**: what was added, such as duties, fish and jobs
- **Couldn't check**: what, why, and what it needs
- **For the owner**: decisions only they can make, and the lines to compare in the running game
- how many of the ten random guides and of the ten questions were right

Say "checked" only for what you compared with its proof in this run.
