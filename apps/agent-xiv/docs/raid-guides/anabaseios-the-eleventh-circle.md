# Anabaseios: The Eleventh Circle

## Scope and stable identity

- Assigned duty only: **Anabaseios: The Eleventh Circle** (normal), CFC 940.
- Current local `ContentFinderCondition`: territory 1151, raid/normal, level 90,
  minimum item level 615, banner image 112528.
- Single encounter: Themis. `BNpcName` 12388 is the normal-duty candidate and is
  used for the target watch. `illusory Themis` is 12389; it is not a tracking target.
- Tracking is `single-boss`; the packet has no verified Duty Information objective
  index. No arena visual is published: the sources establish relative movement but
  not a stable north/entry coordinate frame.

## Prioritized normal-mode claims

| Priority | Reaction cue                             | Player action                                                              | Evidence                                              | Confidence |
| -------- | ---------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------- | ---------- |
| Lead     | Divisive Ruling line + staff element     | Dark: step into the resolved line; light: leave the hitbox                 | Icy Veins; MTQcapture; normal action rows 33203–33204 | High       |
| High     | Dark and Light circles and player debuff | Stand in the circle opposite your debuff through Emissary's Will           | Icy Veins; MTQcapture; rows 33219–33223               | High       |
| High     | Dismissal Ruling + element               | Take the center knockback, then dark in / light out                        | Icy Veins; MTQcapture; rows 33272–33273               | High       |
| High     | Upheld Ruling + element                  | Dark tank clears party then party moves in; light party stacks then leaves | Icy Veins; MTQcapture; rows 33209–33210               | High       |
| Medium   | Shadowed Messengers clones               | Light line first, then occupy the dark line; stay near edge                | Icy Veins; MTQcapture; row 33236                      | High       |
| Medium   | Eunomia / Dike / Styx                    | Plan party mitigation and healing; tanks mitigate Dike                     | Icy Veins; MTQcapture; rows 33250–33251 and 33243     | High       |

`Dineis` and `Blinding Light` are omitted from the guide: their basic targeted-
AoE response is lower value than the element-dependent and failure-prone cards above.

## Cast audit

All published mechanic cards name a normal-mode action with a useful, player-visible
cast cue. Game data corroborates the exact names/normal action rows; Icy Veins and the
normal-mode MTQcapture guide corroborate the reaction purpose. Sequential cast names
are preserved only where the player needs the chain (`Dark and Light → Sigils of
Discord → Emissary's Will`; `Shadowed Messengers → Divisive Ruling`).

## Conflict handling and exclusions

- Do not use `P11S`, `Jury Overruling`, `Upheld Overruling`, `Divisive Overruling`,
  tether assignments, towers, or Savage mitigation/tank-swap plans. They are not
  normal-mode evidence for this guide.
- The authoring packet has no BossMod CFC module or parsed action list because only the Savage
  module exists. Its data is not used as normal-mode mechanic evidence.

## Sources

1. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`:
   `ContentFinderCondition`, `BNpcName`, and `Action` sheets.
2. [Icy Veins: The Eleventh Circle Normal Raid Guide](https://www.icy-veins.com/ffxiv/the-eleventh-circle-normal-raid-guide), Lyra, 2023-05-19.
3. [MTQcapture: Anabaseios: The Eleventh Circle Raid Guide - FFXIV 6.4](https://www.youtube.com/watch?v=pxAWxNDxw2k), 2023-05-28 (normal-mode video guide).

## Still to check in the game

- Confirm the normal Themis `BNpcName` 12388 and target watch in a live CFC 940 run.
- Confirm the cast-bar presentation and action-row variant for every listed cast in
  the current client; game rows alone cannot prove cast-bar visibility.
