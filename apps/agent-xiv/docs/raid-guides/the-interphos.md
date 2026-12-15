# The Interphos

## Stable identity

- **CFC 984** — The Interphos; normal Dawntrail trial, level 100, item level 670; territory `1202`; banner image `112566`.
- Single-boss tracking. `Queen Eternal` is the only encounter target. Local `BNpcName` candidates are `13029` and `13611`; both are retained as target fallbacks because the packet cannot distinguish their live forms.
- No Duty Information objective index has been verified. No arena visual: platform transformations and player elevation make a static orientation unsafe.

## Prioritized, publishable claims

| Mechanic           | Player-visible cue              | Action                                                                                            | Confidence / evidence   |
| ------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------- | ----------------------- |
| Aethertithe        | Green grid distorts into a cone | Leave the distorted cone; it pulls in and kills. The three positions resolve in variable order.   | High; Thonky, Icy Veins |
| Legitimate Force   | Raised hand glows               | Move out of its half, then re-read the second hit; it can strike the same side twice.             | High; Thonky, Icy Veins |
| Castellation       | Walls with high and low gaps    | Take an opening matching the current floating/grounded elevation; re-check after gravity changes. | High; Thonky, Icy Veins |
| Absolute Authority | Flare arrows then red triangles | Separate Flares, pair triangles, stop for the movement check, and face away from healer gazes.    | High; Thonky, Icy Veins |
| Dynastic Diadem    | Post-cutscene cast              | Take the front-center safe circle; prepare for Royal Banishment's pulsing damage and cones.       | High; Thonky, Icy Veins |

## Cast audit

All published reaction cards use a named cast as a useful cue. Exact normal-mode action IDs come from local `Action.csv`: Aethertithe `36604`; Legitimate Force `36638–36641`; Castellation `36613`; Absolute Authority `36619` / `36626`; Dynastic Diadem `40058`. Cast-bar presentation is corroborated by both normal-mode guides, not inferred from IDs.

## Sources

1. [Eorzea Database — Queen Eternal](https://na.finalfantasyxiv.com/lodestone/playguide/db/npc/enemy/fe4cfcea1c8/), retrieved 2026-08-09. Official encounter identity.
2. [Thonky — The Interphos trial guide](https://www.thonky.com/final-fantasy-xiv/duties/the-interphos), retrieved 2026-08-09. Normal-mode visual tells, movement, and final phase.
3. [Icy Veins — The Interphos trial guide](https://www.icy-veins.com/ffxiv/the-interphos-trial-guide), Lyra, updated 2024-07-01; retrieved 2026-08-09. Independent normal-mode mechanic and priority corroboration.
4. Local `.repos/ffxiv-datamining/csv/en/{ContentFinderCondition,BNpcName,Action}.csv`, revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`. Identity and normal action IDs.

## Conflicts and checks left

- Source descriptions differ on the health threshold before the cinematic (30%, 33.3%, or 50% in broad phase labels); the guide deliberately does not publish a threshold or phase trigger.
- Confirm in live normal mode which Queen Eternal `BNpcName` row appears before and after the cinematic, target watcher behavior through the cinematic, cast-bar visibility for every listed cue, and whether any current patch changed the platform/height behavior.
