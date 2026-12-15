<p align="center"><img alt="The word ffxiv beside a blue aetheryte in a harbor city, its pedestal a crown that breaks into swallows" src=".github/banner.png" width="1280"></p>

# Final Fantasy XIV mods

Plugins and an app for Final Fantasy XIV on PC. Each one does one job, and you can use any of them on its own.

<p align="center">
  <a href="https://github.com/tyrannyme/ffxiv/actions/workflows/ci.yml"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/tyrannyme/ffxiv/ci.svg?variant=outline&amp;size=sm&amp;font=geist&amp;mode=dark"><img alt="CI status" src="https://shieldcn.dev/github/tyrannyme/ffxiv/ci.svg?variant=outline&amp;size=sm&amp;font=geist&amp;mode=light"></picture></a>
  <a href="#install-a-plugin"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/Dalamud-API%2015-3B82F6.svg?variant=secondary&amp;size=sm&amp;font=geist&amp;mode=dark"><img alt="Dalamud API 15" src="https://shieldcn.dev/badge/Dalamud-API%2015-3B82F6.svg?variant=secondary&amp;size=sm&amp;font=geist&amp;mode=light"></picture></a>
  <a href="LICENSE"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/license-MIT-71717A.svg?variant=secondary&amp;size=sm&amp;font=geist&amp;mode=dark"><img alt="MIT license" src="https://shieldcn.dev/badge/license-MIT-71717A.svg?variant=secondary&amp;size=sm&amp;font=geist&amp;mode=light"></picture></a>
</p>

## What's here

| Mod | What it does |
| --- | --- |
| [XIV ntfy](plugins/XivNtfy) | Sends a notification to your phone when the game needs you: a duty pop, a ready check, a tell, a lost connection. You can answer some of them from the phone. |
| [Agent Bridge](plugins/AgentBridge) | Lets programs on your own PC read the game and act in it, over a local HTTP API. |
| [Agent XIV](apps/agent-xiv) | A chat app that knows the game. It looks up items, prices and gear, shows a live guide for the duty you're in, and through Agent Bridge it can see and do things in your game. |

XIV ntfy and Agent Bridge are [Dalamud](https://dalamud.dev) plugins. Agent XIV runs on your PC and opens in your browser.

## Install a plugin

There are no downloads to install yet, so you build a plugin once and point the game at it. You need:

- [XIVLauncher](https://goatcorp.github.io) with Dalamud, started at least once
- the [.NET 10 SDK](https://dotnet.microsoft.com/download)

```sh
git clone https://github.com/tyrannyme/ffxiv.git
cd ffxiv
dotnet build plugins/plugins.slnx
```

Then, in the game:

1. Open `/xlsettings` → **Experimental** → **Dev Plugin Locations**, and add the full path of the plugin you want:
   - `plugins/XivNtfy/bin/x64/Debug/XivNtfy.dll`
   - `plugins/AgentBridge/bin/x64/Debug/AgentBridge.dll`
2. Open `/xlplugins` → **Dev Tools** → **Installed Dev Plugins**, and turn it on.

On Linux the game sees your files under `Z:\`, such as `Z:\home\you\ffxiv\plugins\…`.

To update, run `git pull` and build again. Dalamud reloads the plugin by itself.

## Run Agent XIV

You need [Node.js 24](https://nodejs.org), [pnpm](https://pnpm.io/installation) and a ChatGPT subscription signed in through the [Codex CLI](https://github.com/openai/codex).

```sh
pnpm install
pnpm sync   # downloads game data and pictures, about 700 MB
pnpm app    # opens on http://127.0.0.1:7414
```

[Its README](apps/agent-xiv) explains what works without the download and without the game.

## What the AI can do

Agent XIV is becoming a single plugin, in [`plugins/AgentXiv`](plugins/AgentXiv). There, the AI can look at your game when you ask: your character, what's around you, the game's chat and pictures of the screen. It can also walk, travel, target, emote and change gear for you.

It can't open, change or run anything on your computer. Its abilities are [one fixed list](plugins/AgentXiv/Tests/approved-tools.txt), and none of them takes a file name or a command.

## Work on them

| Where | What's there |
| --- | --- |
| [`plugins/`](plugins) | One folder per Dalamud plugin, in C#. `plugins.slnx` builds them all. |
| [`apps/`](apps) | One folder per app, in TypeScript. They share one pnpm workspace. |
| [`docs/research/`](docs/research) | Notes on Dalamud, game events and where to get game data. |
| [`scripts/`](scripts) | Download other plugins' source and the Dalamud API docs to read next to your own code. |

`pnpm check` runs the app's checks, and `pnpm build` builds everything.

A new mod gets its own folder in `plugins/` or `apps/`, and is named Tyr plus what it does. [CONTRIBUTING.md](CONTRIBUTING.md) has the steps.

## Contributing and security

[CONTRIBUTING.md](CONTRIBUTING.md) says what fits, how to test and what a pull request needs. Report suspected vulnerabilities as [SECURITY.md](SECURITY.md) describes, not in a public issue.

## License

[MIT](LICENSE). A few files come from other projects, and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) lists them.

This project isn't affiliated with or endorsed by Square Enix. FINAL FANTASY is a registered trademark of Square Enix Holdings Co., Ltd.
