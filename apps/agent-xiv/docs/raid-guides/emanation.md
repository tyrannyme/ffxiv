# Emanation

## Stable identity

- Content Finder Condition 263: **Emanation**; Stormblood normal trial, level 67,
  territory 719. The packet reports banner image 112243.
- The sole targetable encounter is Lakshmi, `BNpcName` 6385. It is modeled as a
  `single-boss` guide; no Duty Information objective index was verified.
- The guide deliberately has no arena visual. The sources establish edge placement
  and center knockback but not an independently verified north/entry coordinate frame.

## Prioritized claims

| Priority  | Tell                                                        | Player action                                                           | Evidence                                          | Confidence |
| --------- | ----------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------- | ---------- |
| Lead      | Lakshmi leaves and blows a kiss                             | Activate Vril late enough to cover the cutscene-ending Alluring Embrace | Console Games Wiki; Thonky                        | High       |
| Support   | Lakshmi centers and the platform glows during Divine Denial | Use Vril and stay off the rim; reduced knockback can still ring-out     | Console Games Wiki; Thonky; Action 8521 (5s cast) | High       |
| Support   | Cross lines or circular player markers                      | Put the assigned shape at an empty edge; avoid overlaps                 | Console Games Wiki; Thonky                        | High       |
| Reference | Orange inward-arrow marker                                  | Stack to share the hit                                                  | Console Games Wiki; Thonky                        | Medium     |

Vril replenishment is promoted to Prep because consuming a second orb while already
holding a charge can deny it to another player. Initial Dreaming Kshatriya are not a
card: killing them one at a time is useful, but less reaction-critical than Vril and
the visible normal-mode markers.

## Cast audit and tracking

- The local Action sheet has several same-named Lakshmi actions, but the CFC 263
  packet cannot bind a particular action row to normal mode. IDs are therefore
  intentionally omitted rather than guessed.
- Thonky explicitly identifies `Divine Denial` as the cast that follows Lakshmi's
  center/platform-glow cue, so it receives `castBar` treatment from practitioner
  evidence. `Alluring Embrace` is keyed to departure/kiss and cutscene, while
  `Alluring Arm` and `the Pall of Light` are keyed to their player markers; none
  receives a cast bar merely because a similarly named Action row exists.
- `Lakshmi` name ID 6385 is from the deterministic CFC 263 packet; tracking enters
  from its target name/ID only. No phase trigger is claimed.

## Sources

1. [Console Games Wiki: Emanation](https://ffxiv.consolegameswiki.com/wiki/Emanation), retrieved 2026-08-09. Normal-mode summary, Vril/orb behavior, center knockback, initial adds, and player marker categories.
2. [Thonky: Emanation trial guide](https://www.thonky.com/final-fantasy-xiv/duties/emanation), retrieved 2026-08-09. Cutscene timing for Vril, Divine Denial visual cue, Alluring Arm marker behavior, and Hand of Beauty placement.
3. Local `.repos/ffxiv-datamining/csv/en/Action.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. Action names and cast times; published upstream as [xivapi/ffxiv-datamining](https://github.com/xivapi/ffxiv-datamining).
4. Authoring packet: `pnpm guides:packet -- --cfc 263 --format md`, generated 2026-08-09.
   CFC/territory identity and Lakshmi `BNpcName` candidate.

## Conflicts and checks left

- Extreme guides describe a much larger Vril economy and additional Chanchala mechanics;
  they are intentionally excluded from this normal guide.
- Live-test the precise timing window for the cutscene Vril and the post-cutscene
  Divine Denial/orb sequence. Confirm whether Duty Information exposes an objective
  row, and confirm that BNpcName 6385 is the live normal-mode target.
