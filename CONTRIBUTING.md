# Contributing

These are small mods for Final Fantasy XIV on PC. Each one does one job.

## What fits

- Bug fixes, with what you did in the game and what happened. `/xllog` usually has the reason.
- Corrections to a raid guide from someone who has run the duty. Nearly all of them are unchecked.
- Fixes after a game patch or a new Dalamud API version.
- Windows and macOS problems. Most testing happens on Linux.
- Docs that are wrong or out of date.

Open an issue before you write a new feature or a new mod. Out of scope: parsing other players' performance, anything that gives an advantage in PvP, and anything that needs an account or a server we run.

## Setup

For the plugins, install [XIVLauncher](https://goatcorp.github.io) and start the game once with Dalamud, so its libraries are on your PC. Add the [.NET 10 SDK](https://dotnet.microsoft.com/download). The [README](README.md#install-a-plugin) shows how to load a build in the game.

For Agent XIV, install [Node.js 24](https://nodejs.org) and [pnpm](https://pnpm.io/installation), then run `pnpm install`.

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
2. Copy `XivNtfy.csproj` and `XivNtfy.json` from [XIV ntfy](plugins/XivNtfy), rename both to match the folder, and change the texts. Keep the name once people use it: Dalamud stores settings under it.
3. Add a 512×512 `images/icon.png`.
4. Add the project to [`plugins/plugins.slnx`](plugins/plugins.slnx).
5. Write a short `README.md` that says what it does, how to set it up and what it can't do.
6. Add a row to the table in the [main README](README.md).

[SamplePlugin](https://github.com/goatcorp/SamplePlugin) shows what the code of a plugin looks like. Our [Dalamud notes](docs/research/dalamud.md) list the services you'll want.

An app goes in `apps/<name>/` with its own `package.json`. The workspace picks it up.

## Raid guides

[Raid guide authoring](apps/agent-xiv/docs/raid-guide-authoring.md) explains the format. Put the evidence in the duty's note in [`docs/raid-guides`](apps/agent-xiv/docs/raid-guides), write in your own words, and link your sources.

## Pull requests

- Keep each pull request to one change. Add a test when the change can be tested without the game.
- Don't commit game art or game data. The sync scripts download them.
- Don't include your character name, world or chat in screenshots, logs or examples.

Report vulnerabilities as [SECURITY.md](SECURITY.md) describes, not in a pull request.
