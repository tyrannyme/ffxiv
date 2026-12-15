# Working in this repository

Mods for Final Fantasy XIV: Dalamud plugins in `plugins/` and apps in `apps/`. [README.md](README.md) says what each one does and [CONTRIBUTING.md](CONTRIBUTING.md) how to add one.

## Commands

Run them from the root.

| Command | What it does |
| --- | --- |
| `pnpm check` | Format, lint, types and tests for the apps |
| `pnpm format` | Fixes formatting |
| `pnpm app` | Starts Agent XIV on `127.0.0.1:7414` |
| `pnpm sync` | Downloads game data and pictures for Agent XIV |
| `dotnet build plugins/plugins.slnx` | Builds every plugin |
| `pnpm build:site` | Makes ffxiv.tyranny.me in `site/dist` from `site/` and the published releases |

## Rules

- Never commit game art, game data, or anything from `.eve/`, `data/` or `.repos/`.
- Every check must pass without the game and without `pnpm sync`.
- Examples, tests and screenshots use made-up characters. No real character, world or Free Company.
- A plugin's internal name never changes after release: Dalamud stores its settings under it. New mods are named Tyr plus what they do.
- Read and change game state on the framework thread. Window pointers are only safe inside the game's own callback for that window.
- Nothing accepts a duty for the player.
- The main README and each mod's README are for players: plain words, no build steps, no API or version talk. That goes in CONTRIBUTING.md or a file next to the README. Agent Bridge is for programmers, so its page stays technical.
- The AI never decides what happens on the player's computer. Its tools are compiled in and listed in `plugins/AgentXiv/Tests/approved-tools.txt`. None runs a program, and none takes a path, file name, address or command. Our code may read and write files, and picks them itself. Names and IDs from the model are matched with known ones, and what is passed on is the known one. Tools that go online use fixed sites.

## The player plays the game

Agent XIV knows things and shows things. It doesn't play for you, because a game that plays itself isn't worth playing.

**Never:**
- move the player: no walking, teleporting or travel
- get items for the player: no gathering, crafting, buying or looting
- fight for the player
- solve fight mechanics for the player: no moving to the safe spot, and no markers on the ground that show it
- chat for the player

**Fine:**
- finding out anything, from the game or the web
- putting a flag on the map
- Raid Mode, in the browser: what a cast does and what the guide says about it
- organizing the inventory

Anything else that acts inside the game is decided case by case by the project's owner, before it's built. `Tests/approved-tools.txt` is the list of what has been approved.

## Agent XIV

- It serves one person on one computer. It listens on loopback only, and has no accounts, sync or hosted storage.
- `.eve/agent-xiv.sqlite` holds the list of chats and `.eve/.workflow-data` the conversations. Both are needed to restore a chat, and deleting a chat must remove it from both.
- [DESIGN.md](apps/agent-xiv/DESIGN.md) covers the interface. Use the components in `components/ui` and `components/ai-elements` before writing a new one.
- Next.js and Eve change often. Read the docs of the installed version in `node_modules/next/dist/docs` and `node_modules/eve/docs` before you use an API.

## Where to look things up

| Need | Read |
| --- | --- |
| Dalamud services, plugin setup, plugins worth reading | [docs/research/dalamud.md](docs/research/dalamud.md) |
| Game events, log message IDs, ntfy delivery | [docs/research/game-event-notifications.md](docs/research/game-event-notifications.md) |
| Wikis, databases and APIs | [docs/research/information-sources.md](docs/research/information-sources.md) |
| How Agent XIV works | [apps/agent-xiv/docs/architecture.md](apps/agent-xiv/docs/architecture.md) |
| Writing a raid guide | [apps/agent-xiv/docs/raid-guide-authoring.md](apps/agent-xiv/docs/raid-guide-authoring.md) |

`scripts/prepare-reference-repos.sh` clones other plugins into `.repos/` to read. Don't edit, build or run anything in there.
