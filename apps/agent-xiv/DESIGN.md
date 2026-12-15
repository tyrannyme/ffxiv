# Agent XIV design

The app is precise, calm and monochrome. The conversation is the product; everything around it stays quiet. It is a local app for one person, so there is no marketing hero, no social proof and no vendor logos.

## Type

- Geist Sans for the interface. Geist Mono only for code, paths and ids.
- `app/layout.tsx` sets the font variables on `<html>`; `app/globals.css` maps them to `--font-sans` and `--font-mono`.
- Body text and the composer are 14 to 16 px with a comfortable line height. Headings use weight and tracking, not size.
- `tabular-nums` for times, counts and timers. Use `…`, curly quotes, and `text-balance` or `text-pretty` where it helps.

## Colour

Tokens are in `app/globals.css` (`:root` and `.dark`). Change a token before adding a one-off colour.

- Neutral backgrounds, hairline borders, near-black or near-white primary. The sidebar belongs to the same family.
- The gold brand colour is for the send button, the new-conversation button and the Raid Mode button.
- Red is for errors and destructive actions. Every state also has a cue that isn't colour.
- Raid Mode uses the game's own marker colours, and only for what they mean in the game.
- Prefer spacing and weight over cards, rings, nested panels and shadows. No glass, glow or decorative gradients.

## Shape and density

- `--radius` is 0.5rem. Use `rounded-md` and `rounded-lg`; the composer is the rounder exception.
- Headers are 48 px high. Touch targets are at least 44 px on phones and 24 px elsewhere.
- The reading column and the composer are at most `max-w-3xl` wide.

## Layout

- Desktop: conversation list on the left, conversation on the right. On phones the list is a sheet.
- Messages: “You” on the right, “Agent XIV” on the left. Tool calls are readable but quieter than the answer.
- Empty conversation: one line, one short sentence and a few suggestions.
- The URL holds the state worth linking to (`?thread=`, `?mode=raid`, the duty and its view). There is a skip link to `#main-content`.

## Behaviour

- Respect `prefers-reduced-motion`. Animate `transform` and `opacity`, never `transition: all`.
- Keep visible `:focus-visible` rings. Icon-only buttons have an `aria-label`; decorative icons are `aria-hidden`.
- Announce loading and status changes with polite live regions.
- Destructive actions ask first.
- Game pictures are downloaded by `pnpm sync` and may be missing. Show them with `components/game-image.tsx` and give it a fallback of the same size: a lucide icon or the job abbreviation.

## Words

- Active voice, second person, specific labels: “New conversation”, “Delete conversation”.
- Errors say what failed and what to try next.
- `translate="no"` on the product name and on technical names.

## Where things are

| What | File |
| --- | --- |
| Fonts | `app/layout.tsx` |
| Tokens and base styles | `app/globals.css` |
| Theme | `app/providers.tsx` |
| Conversation list and shell | `app/_components/threaded-agent-chat.tsx`, `thread-panel.tsx` |
| Conversation and composer | `app/_components/agent-chat.tsx`, `agent-chat-ui.tsx` |
| Messages | `app/_components/agent-message.tsx` |
| Pictures and cards in answers | `components/generative-ui/` |
| Raid Mode | `app/_components/raid-mode*.tsx`, `app/_components/raid-mode/` |
| Building blocks | `components/ui/` (shadcn, Base UI) and `components/ai-elements/` |

Use an existing shadcn or AI Elements component before writing a new one.
