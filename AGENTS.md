# Working in this repository

Mods for Final Fantasy XIV: Dalamud plugins in `plugins/`. [README.md](README.md) says what each one does and [CONTRIBUTING.md](CONTRIBUTING.md) how to add one.

## Commands

Run them from the root.

| Command | What it does |
| --- | --- |
| `pnpm check` | Format, lint, types and tests for Agent XIV's page |
| `pnpm format` | Fixes formatting |
| `dotnet build plugins/plugins.slnx` | Builds every plugin |
| `pnpm build:dev` | Builds Agent XIV Dev, which runs next to the installed plugin |
| `pnpm build:site` | Makes ffxiv.tyranny.me in `site/dist` from `site/` and the published releases |

## Rules

- Never commit game art, game data, or anything from `.repos/`.
- Every check must pass without the game.
- Examples, tests and screenshots use made-up characters. No real character, world or Free Company.
- A plugin's internal name never changes after release: Dalamud stores its settings under it. New mods are named Tyr plus what they do.
- Read and change game state on the framework thread. Window pointers are only safe inside the game's own callback for that window.
- Nothing accepts a duty for the player.
- The main README and each mod's README are for players: plain words, no build steps, no API or version talk. That goes in CONTRIBUTING.md or a file next to the README.
- The AI never decides what happens on the player's computer. Its tools are compiled in and listed in `plugins/AgentXiv/Tests/approved-tools.txt`. None runs a program, and none takes a path, file name, address or command. Our code may read and write files, and picks them itself. Names and IDs from the model are matched with known ones, and what is passed on is the known one. Tools that go online use fixed sites.

## The player plays the game

Agent XIV knows things and shows things. It doesn't play for you, because a game that plays itself isn't worth playing.

**Never:**
- move the player: no walking and no travel. The one exception is below
- get items for the player: no gathering, crafting, buying or looting
- fight for the player
- solve fight mechanics for the player: no moving to the safe spot, and no markers on the ground that show it
- chat for the player
- talk to people, use objects, or press anything in the game's windows, such as Yes

**Fine:**
- finding out anything, from the game or the web
- putting a flag on the map
- a button that teleports to an aetheryte, which only the player can press
- a button that shows an outfit on the character in the game's fitting window, which only the player can press. It puts nothing on, and glamouring it stays with the player
- a button that puts an outfit on the glamour plate the player has open at a glamour dresser, which only the player can press. It never saves the plate: that stays with the player
- buttons that join a Duty Finder queue, leave it, or open the Duty Finder at a duty, which only the player can press. Commence stays with the player
- Raid Mode, in the browser: what a cast does and what the guide says about it
- organizing the inventory when the player asks: moving items between the bags, the armoury chest and the saddlebags, and nothing else. What is worn stays on. Gear that may be needed leaves the armoury chest only after the player named it or said yes to the plan. No discarding, using, selling, desynthesizing, repairing, glamour or materia, and no retainers or company chest
- putting on gear when the player asks, also instead of what they wear. Never by itself, in combat or in a duty, and it never changes a gear set
- remembering what the player says about their items and what they work towards, in files on their computer
- targeting someone when the player asks, but never in combat
- playing an emote when the player asks, without the line it writes in the chat
- switching to one of the player's gear sets when they ask, but never in combat or in a duty, and not when a piece of it is missing

Anything else that acts inside the game is decided case by case by the project's owner, before it's built. `Tests/approved-tools.txt` is the list of what has been approved.

## Agent XIV

- It is a plugin, in `plugins/AgentXiv`: C# that runs in the game, and the page in `web/`. It serves one person on one computer, on loopback only, and has no accounts, sync or hosted storage.
- `plugins/AgentXiv/instructions.md` is what the AI is told. A line stays only if answers get worse without it. What the game's files or a tool can answer isn't written there.
- `plugins/AgentXiv/web/DESIGN.md` says how the page looks, moves and talks. Read it before changing the page.

## Where to look things up

Check facts in the source, not in notes: the game's files, the code of Dalamud and FFXIVClientStructs, and [dalamud.dev](https://dalamud.dev/). `scripts/prepare-reference-repos.sh` clones those and other plugins into `.repos/` to read. Don't edit, build or run anything in there.

After a game patch, follow [the skill that updates the game facts](.claude/skills/update-xiv-facts/SKILL.md).
