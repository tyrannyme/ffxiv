# Agent XIV

A chat app for Final Fantasy XIV that runs on your own PC. Ask it about the game, and it looks things up instead of guessing.

- **Items and prices.** Where something comes from, what it costs on your world's market board, and how old that price is.
- **Gear.** Current best-in-slot sets from Etro, with a link to each set.
- **Guides.** Raid Mode covers 298 duties. It follows you into the duty you enter, shows the next thing to watch for, and hides bosses you haven't met yet.
- **Your game.** With [Agent Bridge](../../plugins/AgentBridge) running, it sees your character, target and surroundings, and can target, emote, change gear, travel and walk when you ask.
- **News and lore.** From the Lodestone and the Console Games Wiki, with links.

Your chats stay on your PC. What you ask, and what the app looks up or sees in your game to answer it, goes to the model at OpenAI.

## Setup

You need [Node.js 24](https://nodejs.org), [pnpm](https://pnpm.io/installation), and a ChatGPT subscription. The app uses the [Codex CLI](https://github.com/openai/codex) sign-in, so run `codex login` once. Then, from the repository root:

```sh
pnpm install
pnpm sync
pnpm app
```

Open `http://127.0.0.1:7414`.

`pnpm sync` downloads what we can't put in the repository, because it belongs to Square Enix: about 460 MB of game tables and item sources, and 220 MB of icons and duty pictures. It takes a few minutes, and running it again only fetches what's new.

| Without | What happens |
| --- | --- |
| `pnpm sync` | Chat, guides, prices and wiki lookups work. Pictures show a plain stand-in, and the app can't search the item tables. |
| Agent Bridge, or the game | Everything that isn't about your own character works. You pick guides yourself. |
| vnavmesh and Lifestream | It can't walk or travel for you. |

It only answers requests from your own computer. Don't put it behind a tunnel or a reverse proxy: anyone who reached it could read your chats and act in your game.

If Docker is running, the agent framework builds a sandbox image of about 560 MB on the first start. Agent XIV gives the model no shell or file access, so it has no use for the image, and it works the same without Docker.

## Guides

The guides are our own short summaries. Nearly all were written with AI from the sources each one lists, and the app marks them as unreviewed. [The research notes](docs/raid-guides) have the evidence for each. Corrections from people who have run the duty are very welcome.

If a duty has no guide, ask for one in a chat. The app researches it and saves it on your PC.

## Back up your chats

Close the app and copy `apps/agent-xiv/.eve`. It holds the list of chats, the conversations, screenshots and the guides you had made.

## Commands

Run these in `apps/agent-xiv`.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the app and its agent, and reloads on changes |
| `pnpm build`, `pnpm start` | Builds and runs the production version. It needs a checkout without chats from `pnpm dev`, and refuses to start otherwise |
| `pnpm test`, `pnpm typecheck` | Tests and types |
| `pnpm sync:data`, `pnpm sync:icons`, `pnpm sync:banners` | One part of `pnpm sync` |
| `pnpm duties:sync` | Rebuilds the list of duties after a patch |
| `pnpm guides:missing`, `pnpm guides:packet`, `pnpm guides:registry`, `pnpm guides:validate` | Tools for [writing a guide](docs/raid-guide-authoring.md) |
| `pnpm raid-icons:manifest`, `pnpm raid-icons:search` | Rebuilds or searches the list of raid markers |

Set `AGENT_BRIDGE_URL` if you changed Agent Bridge's port, for example `AGENT_BRIDGE_URL=http://127.0.0.1:7921`.

[How it works](docs/architecture.md) explains the parts, and [DESIGN.md](DESIGN.md) how it should look.
