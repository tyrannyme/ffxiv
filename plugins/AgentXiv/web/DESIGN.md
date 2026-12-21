# How Agent XIV looks and moves

Players use it beside the game, on a second monitor or after Alt+Tab. They have a few seconds, want an answer, and go back. The colors and sizes are in [globals.css](src/globals.css). This is what they are for.

## What it is

- **Your character's companion.** The character stands on top, and their role gives the app its only color: blue for tanks, green for healers, red for damage, teal for crafters and gatherers. Everything else is neutral, without a yellow cast.
- **What they want stands below it.** Up to five goals, one line each: how far, and the one thing that helps today. A row opens to the rest. A small target on the card of an item or of something to unlock makes it a goal.
- **What they wait for stands below that**, soonest first: what it is and how long until then. A row opens to the place and to the button that takes it off. When one comes true, the page says it for a minute. A bell stands where the game has no picture.
- **The answer comes first.** It stands on the page itself, in full-size text. Only what can be pressed, or what comes from the game, has a box.
- **The game's own pictures.** Items, jobs, duties and maps come from the player's files while it runs. None of them is in this repository, and nothing is generated.
- **Few things on screen.** What is rarely needed, such as the model, is small or one press away.
- Where T3 Code has the same thing (composer, waiting messages, scrolling, drafts), it behaves the same here.

## Answers have shapes

The AI writes words and links. The page makes the rest of them, from the game's data and never from the AI's numbers.

| In the answer | On the page |
| --- | --- |
| The full name of an item | Its icon in front. Three or more that follow each other stand in a row |
| `/item/<number>` on a line of its own | A card with what it costs, where it is and what you wear now |
| `/craft/<number>` or `/craft/<number>/<amount>` on a line of its own | A card with what is still missing to make it, and whether to buy, gather or craft each part |
| `/unlock/duty/<number>`, `/unlock/quest/<number>` or `/unlock/job/<number>` on a line of its own | What you need, where to start and the steps left to unlock it |
| A list in which every item starts with `/unlock/…`, or several of those on lines of their own | One card with a row for each: the AI says why, the game says how many quests are left and what comes first. A row opens to all the steps |
| `/duty/<number>`, `/duty/<number>.<number>` or `/duty/r<number>` for a roulette, with `-PCT` when it is for one job, on a line of its own | What to queue for, what is in the way, and what is on in the Duty Finder's settings. Join the queue joins it, and then the card shows the wait and who is still missing. Commence is only in the game |
| `/outfit/<pieces and dyes>` on a line of its own | An outfit from head to toe: where each piece is, its dyes, and what is missing. Try it on shows it on the character, Put it on a plate fills the glamour plate that is open and says what is different, Another one asks the AI |
| `/goal/<id>` on a line of its own | One thing the player wants: how far each part is, and what is left for it today |
| `/reminder/<id>` on a line of its own | What the player waits for: when that is, and where |
| `/closest/<numbers>` on a line of its own, with an `a` in front of an achievement's | What the player nearly has. What they can get now stands first, and the rest has a bar. A row opens to who has it and where, and its target makes it a goal |
| `/rotation/<id>` on a line of its own | An opener or a rotation, as rows of skills from left to right. Abilities are smaller and stand between the two they go between, a line marks the pull, and a row that repeats ends with an arrow back. The AI gives the order, and pointing at a skill shows what the game says about it |
| `/parties/<number>` on a line of its own | Parties that fit your job and gear, what their notes mean and why the others don’t fit |
| A list in which every item starts with `/story/<number>` | One card with those events, and where the story goes on. An event that the player hasn’t reached isn’t shown |
| A place with coordinates, or `/flag/…` | The game's flag. Pointing shows the map, pressing puts the flag on it |
| `/diary/<number>` on a line of its own | One time the player played: duties, levels, quests and what is new, with the time of each |
| `/teleport/<number>` | A button with the price |
| `/time/<seconds>` | The time on the player's clock, and how long until then |
| A tool's `facts.plan` | What would move, as icons. Lit moves, dim stays |
| A tool's `facts.change` | The bags before and after, with Put it back. An arrow folds it down to its title |

Anything that acts in the game starts with a press on a button that says what it does, with the game's own picture for it. A button that asks the AI has a plain icon. What keeps or saves something comes last. Nothing presses it for the player, and no key that could be hit while typing does.

## Motion

- Something happens within 100 ms of every press.
- Motion shows where a thing went: a message leaves the composer, items glide to their new slot. It ends in well under a second, and any press interrupts it.
- An answer arrives in finished pieces that fade in once. Never letter by letter.
- What is under the pointer never moves away. A part whose text changes while pointing has a fixed height.
- With reduced motion, things are simply where they belong.

## Waiting and trouble

- One line says what it is doing now, in plain words. The steps open under it.
- In the list of chats, a dot beats where the time was while a chat is being answered. With reduced motion it stands still.
- A problem says first what helps, then offers the button for it. What the player wrote is never lost.
- Texts sound like a friend who plays too: short, no rules, no apologies. Say what there is, not what can't be done.

## Raid Mode

It is the same app, always dark, read from the corner of the eye in a fight. One thing at a time, as large as the window allows. A cast fills the screen. It says before the pull when nobody has checked a guide, and hides what the player hasn't seen yet.

## Every change

- Works in light and dark, in a window 420 px wide, and with the keyboard alone.
- Text has a contrast of at least 4.5:1. Color is never the only sign.
- Icon buttons have a name, and focus is always visible.
- Names in examples and pictures are made up.
