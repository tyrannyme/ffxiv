# How Agent XIV works

Two processes run on your PC: the Next.js app on `127.0.0.1:7414`, which is the interface and stores the chats, and an [Eve](https://github.com/vercel/eve) agent, which talks to the model and runs the tools. The browser only talks to the app, which passes agent traffic on.

| Folder | What's there |
| --- | --- |
| `agent/` | The agent: its instructions, tools and skills |
| `app/` | Pages, API routes and the interface |
| `components/` | Shared building blocks, and the cards the agent can show |
| `lib/` | Game data, Agent Bridge, chats, guides |
| `lib/raid-mode/` | The guide format, the duty list and the guides |
| `scripts/` | Downloads and generated files |

## Chats

`.eve/agent-xiv.sqlite` is the list of chats. `.eve/.workflow-data` holds the conversations, which Eve can resume. A backup needs both. Deleting a chat removes it from both, and from the screenshots.

Several tabs can read a chat, but only one at a time can send. `lib/thread-send-leases.ts` hands that out.

`pnpm start` runs a production build and can't resume conversations from `pnpm dev`. Eve restarts unfinished work when it starts, so a production run over development data could end those conversations. `scripts/start.mjs` refuses to start in that case.

The production build remembers the agent's port, `7415`. Changing it only at start does nothing.

## Local only

`proxy.ts` refuses every request that didn't come from the app's own page on this computer, and the agent repeats the check on its own port. Agent Bridge does the same on the game's side. There is no sign-in, so this check is what protects your chats and your game.

## Cards in answers

The agent can answer with a card instead of text, such as a comparison, a checklist or a market board. It never writes HTML. It picks from the components in `lib/generative-ui/catalog.ts` and fills in their data, using [json-render](https://json-render.dev).

Showing a card takes two steps:

1. `check_ui` checks the whole draft: its structure, every component's data, and whether each icon exists and fits its label. It returns an exact error, or a receipt with the hash of the draft.
2. `present_ui` takes the same draft and the receipt, checks both again, and shows the card.

So a broken draft is repaired out of sight, and a draft changed after the check is refused. json-render checks the structure of a draft but not each component's data, so `lib/generative-ui/validation.ts` does that itself.

The catalog offers complete shapes ("comparison", "steps") instead of layout parts ("grid", "card"). Given layout parts, the model spent its effort on spacing and got it wrong. The old layout parts are still there so that old chats show correctly.

Icons come from `search_ffxiv_icons`. The model receives an ID and never a path, and an ID that isn't in the index is refused.

## Raid Mode

Raid Mode is a guide that keeps up with you. No model is involved while you play: the app polls Agent Bridge, finds the guide by the duty's `ContentFinderCondition` ID, and shows the section for the boss you target.

- **Duties are matched by ID**, never by name or zone. Names repeat across difficulties.
- **Guides are data** (`lib/raid-mode/schema.ts`). A card has a trigger, one short command, and the detail behind it.
- **It moves forward once** per boss. Losing your target or looking back at an earlier page doesn't make it jump.
- **If the bridge stops answering**, the guide stays and is marked as not live.
- **Bosses you haven't met are hidden** per character, until you meet them, have cleared the duty before, or choose to reveal them.
- **Guides made in a chat** are saved in `.eve/raid-guides`.

[Raid guide authoring](raid-guide-authoring.md) has the full rules for tracking and for writing.
