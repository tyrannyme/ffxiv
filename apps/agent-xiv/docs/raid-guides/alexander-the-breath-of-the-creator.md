# Alexander - The Breath of the Creator

## Stable identity

- **Exact duty:** Alexander - The Breath of the Creator — CFC 187; normal raid, level 60, minimum item level 230, territory 581, banner image 112189.
- **Encounter:** Lamebrix Strikebocks. The local `BNpcName` candidate used for tracking is row **5180**. Do not substitute the unrelated duplicate row 7748.
- **Tracking:** `single-boss`, target trigger on BNpcName 5180; objective indexes are deliberately omitted. Local AutoDuty route confirms one boss after the exhaust-duct interactions, but does not establish combat truth.
- **Variant boundary:** This is A10N only, never CFC 191 / Alexander - The Breath of the Creator (Savage).

## Prioritized claims

| Priority | Recognizable tell                      | Reaction                                                   | Consequence / confidence                                                        | Evidence                                            |
| -------- | -------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------- | --------------------------------------------------- |
| Lead     | Lamebrix jumps to a central button     | North: center; middle: between buttons; south: leave tiles | Floor hazards bind or hit the wrong lane; east/west tiles are electrified. High | Console Games Wiki; Tiercel Noire; Cavendish Quests |
| Support  | Green ring or red arrow above the boss | Green: in; red: out                                        | Respectively donut and point-blank circle. High                                 | Console Games Wiki; Tiercel Noire; Cavendish Quests |
| Support  | Spiky Prey tether                      | Marked player runs away; party clears the line             | Proximity line damages the marked player and anyone in its path. High           | Console Games Wiki; Cavendish Quests                |

The steamroller add and Illuminati Handcannon are documented by only one of the selected sources or lack enough detail for reaction-first wording, so they are omitted from this sparse guide.

## Cast and geometry audit

- No published card has a `castBar` or `castActionIds`. Authoring packet action parsing found no
  verified A10 action rows, and external evidence establishes visual tells rather than exact
  player-visible cast names.
- No arena visual: the sources describe north/middle/south buttons and east/west electric sides, but do not establish the renderer's full orientation and coordinate frame to the required standard.
- No duty-information objective indexes were locally verified.

## Sources and local evidence

- [Console Games Wiki — Alexander - The Breath of the Creator](https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Breath_of_the_Creator), revision `oldid 1335433`, retrieved 2026-08-09.
- [Tiercel Noire — Condensed Raid Guides V: Mhach + Alexander](https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/3939753/), retrieved 2026-08-09.
- [Cavendish Quests — Alexander Normal](https://cavendishquests.wordpress.com/instances/raids/alexander-normal/), retrieved 2026-08-09.
- Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition` 187 and `BNpcName` 5180.
- Local AutoDuty revision `b0547001a582587ded977d08cb4c54fce7d42df7`: `Paths/(581) Alexander - The Breath of the Creator.json`.

## Still to check in the game

- Confirm the target trigger fires only for the normal-duty Lamebrix actor at current client version.
- Confirm each button's on-screen timing and the safest middle-button positioning with a live run or video frame review.
- Confirm whether the steamroller add remains relevant at current item level and whether it warrants a future high-consequence card.
