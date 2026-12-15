# Contributing

These are small mods for Final Fantasy XIV on PC. Each one does one job.

## What fits

- Bug fixes, with what you did in the game and what happened. `/xllog` usually has the reason.
- Corrections to a raid guide from someone who has run the duty. Nearly all of them are unchecked.
- Fixes after a game patch or a new Dalamud API version.
- Windows and macOS problems. Most testing happens on Linux.
- Docs that are wrong or out of date.

Agent XIV never plays the game for the player. Read [what it may do](AGENTS.md#the-player-plays-the-game) before you build something that acts in the game.

Open an issue before you write a new feature or a new mod. Out of scope: parsing other players' performance, anything that gives an advantage in PvP, and anything that needs an account or a server we run.

## Setup

For the plugins, install [XIVLauncher](https://goatcorp.github.io) and start the game once with Dalamud, so its libraries are on your PC. Add the [.NET 10 SDK](https://dotnet.microsoft.com/download).

For Agent XIV, install [Node.js 24](https://nodejs.org) and [pnpm](https://pnpm.io/installation), then run `pnpm install`.

| Where | What's there |
| --- | --- |
| [`plugins/`](plugins) | One folder per Dalamud plugin, in C#. `plugins.slnx` builds them all. |
| [`apps/`](apps) | One folder per app, in TypeScript. They share one pnpm workspace. |
| [`art/`](art) | The icons and banners, as drawings you can edit. |
| [`scripts/`](scripts) | Make releases and pictures, and download other plugins' source to read next to your own code. |

[Agent Bridge](plugins/AgentBridge) is only for people who write programs: it lets them read the game and act in it over HTTP. The Agent XIV app still needs it, and the Agent XIV plugin doesn't.

## Build and load a plugin

```sh
git clone https://github.com/tyrannyme/ffxiv.git
cd ffxiv
dotnet build plugins/XivNtfy/XivNtfy.csproj
```

Then, in the game:

1. Open `/xlsettings` → **Experimental** → **Dev Plugin Locations**, and add the full path of `plugins/XivNtfy/bin/Debug/XivNtfy.dll`.
2. Open `/xlplugins` → **Dev Tools** → **Installed Dev Plugins**, and turn it on.

Agent Bridge works the same way with `AgentBridge` in both paths. On Linux the game sees your files under `Z:\`, such as `Z:\home\you\ffxiv\plugins\…`.

To update, run `git pull` and build again.

### Work on Agent XIV while you use it

`pnpm build:dev` makes **Agent XIV Dev**, a copy that runs next to the one you installed. It has its own command (`/agentxivdev`), address (`127.0.0.1:7415`), settings and ChatGPT sign-in. The first time, it copies your chats from the installed one, and it never writes to those.

Add the full path of `plugins/AgentXiv/bin/Dev/AgentXivDev.dll` under **Dev Plugin Locations**, then turn the plugin on and switch on its automatic reload in `/xlplugins`. From then on each `pnpm build:dev` loads the new build in the game, and the open page refreshes itself.

[`Variant.cs`](plugins/AgentXiv/Variant.cs) has what differs. A release build can't make this copy.

## Run Agent XIV

Agent XIV is still an app next to the game. It's becoming a single plugin, in [`plugins/AgentXiv`](plugins/AgentXiv). The app needs a ChatGPT subscription signed in through the [Codex CLI](https://github.com/openai/codex).

```sh
pnpm install
pnpm sync   # downloads game data and pictures, about 700 MB
pnpm app    # opens on http://127.0.0.1:7414
```

[Its README](apps/agent-xiv) explains what works without the download and without the game.

## Checks

CI runs these on every pull request:

```sh
pnpm format:check   # pnpm format fixes it
pnpm lint
pnpm typecheck
pnpm test
dotnet build plugins/plugins.slnx
```

`pnpm check` runs the first four. None of them need the game or the downloaded game data.

Nothing here can test a plugin inside the game, so do that yourself and say in the pull request what you tried.

## Adding a plugin

1. Create `plugins/Tyr<What it does>/`, for example `plugins/TyrRetainers/`.
2. Copy `XivNtfy.csproj` and `XivNtfy.json` from [XIV ntfy](plugins/XivNtfy), rename both to match the folder, and change the texts and `IconUrl`. Keep the name once people use it: Dalamud stores settings under it.
3. Draw the icon in `art/` as SVG, add it to `scripts/draw-art.mjs` and run that. It makes the 512×512 `images/icon.png`. The site serves it at the address in `IconUrl`.
4. Add the project to [`plugins/plugins.slnx`](plugins/plugins.slnx).
5. Write a short `README.md` for players: what it does, how to set it up and what it can't do. Technical details go in a file of their own.
6. Add a `CHANGELOG.md`, and the name of the plugin to [`scripts/plugins.mjs`](scripts/plugins.mjs).
7. Add a short section to the [main README](README.md) that says what it does for a player.

[SamplePlugin](https://github.com/goatcorp/SamplePlugin) shows what the code of a plugin looks like. [dalamud.dev](https://dalamud.dev/) has the services you'll want.

An app goes in `apps/<name>/` with its own `package.json`. The workspace picks it up.

## Releasing a plugin

Players get only what CI built.

1. Set the version in the plugin's `.csproj`, and say what changed for a player in its `CHANGELOG.md`.
2. Push that to `main`, then push a tag with the plugin's name and version, such as `XivNtfy-v0.2.0`.
3. CI runs the checks, builds the plugin and drafts a release. Look at the draft.
4. Publish it. That updates [ffxiv.tyranny.me](https://ffxiv.tyranny.me), where Dalamud finds the new version.

[`site/`](site) is that page, and `pnpm build:site` makes it. The list that Dalamud reads, `repo.json`, comes from the published releases.

## Raid guides

Each duty has a file in [`plugins/AgentXiv/guides`](plugins/AgentXiv/guides). Copy the shape of one that is there, write in your own words, and list your sources in it. The tests check that the plugin can read it.

Names and IDs have to be the game's own. To check them all, build `plugins/AgentXiv/DevHost` and run it with `guides <sqpack folder> plugins/AgentXiv/guides`. The same program searches the game's sheets with `find`, which answers most questions about a fact.

## Pull requests

- Keep each pull request to one change. Add a test when the change can be tested without the game.
- Don't commit game art or game data. The sync scripts download them.
- Don't include your character name, world or chat in screenshots, logs or examples.

Report vulnerabilities as [SECURITY.md](SECURITY.md) describes, not in a pull request.
