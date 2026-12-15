# Kugane Ohashi

Generated 2026-08-09 for CFC 595. This is an unreviewed, sparse, reaction-first guide.

## Stable identity and tracking

- `ContentFinderCondition` 595: **Kugane Ohashi**; territory 806; normal trial; level 70; item level
  365; image 112320. The authoring packet revision is.
- Local `BNpcName` contains multiple Yojimbo rows (`6089`, `7570`, and `9066`), but the CFC packet
  cannot attribute any row to this trial. It also finds no BossMod CFC module or action IDs. The
  guide deliberately uses only defensive target-name watches for Yojimbo and Gilgamesh; it does not
  claim a `bossNameId`.
- **Tracking: `phased-single-boss`.** Yojimbo becomes Gilgamesh in the same encounter. The initial
  Yojimbo and post-reveal Gilgamesh target names provide phase signals without pretending they are
  verified sheet identities. Objective indexes are omitted.

## Prioritized claims

| Priority | Player cue | Action | Consequence | Evidence | Confidence |
| --- | --- | --- | --- | --- |
| Lead | Tanks and healers tether, then become targetable Iron Chains. | Kill chains before Hells' Gate; chained players move away and stack. | Hells' Gate kills anyone still chained. | Console Games Wiki; Eorzean Tavern | High |
| High | Four Inoshikacho butterflies land on players. | Loosely stack first; then spread from their circles. | Large hits can kill lower-health players. | Console Games Wiki; Eorzean Tavern | High |
| High | Icewind lines and personal Gekko circles overlap. | Use the new Icewind gaps; keep each donut's center. | Overlap damage or leaving the personal center is punishing. | Console Games Wiki; Eorzean Tavern | High |
| High | Both tanks receive Flares and Embodiments appear. | Separate adds and burn them before the gauge fills. | The follow-up raidwide scales with Divine Epicness. | Console Games Wiki; Eorzean Tavern | High |

Tiny Song, Dragon's Head, Electrogenetic Force, Masamune, and Epic Stormsplitter are retained in the
research record but omitted from this guide: the selected cards cover the instant-kill chain
deadline, early placement, an overlap pattern, and the add-phase failure condition.

## Cast audit and geometry

- No card has `castBar` treatment. The packet provided no trial action IDs; neither practitioner
  source independently establishes a particular English cast bar as the useful reaction cue for the
  selected cards. `Enchain`, `Hells' Gate`, and named follow-ups are kept as mechanic labels only.
- The sources agree that the arena is a long bridge, but do not establish a normalized coordinate
  frame, player entry edge, or the orientation of each moving pattern. No arena diagram is published.

## Sources

1. [Console Games Wiki — Kugane Ohashi](https://ffxiv.consolegameswiki.com/wiki/Kugane_Ohashi),
   oldid 1437490, retrieved 2026-08-09. Detailed current strategy for all four phases, including
   Inoshikacho, Icewind/Gekko, Embodiments, and Iron Chains/Hells' Gate.
2. [Eorzean Tavern — Kugane Ohashi Guide](https://eorzeantavern.com/kugane-ohashi/), retrieved
   2026-08-09. Independent confirmation of the encounter phases, butterfly placement, overlap,
   add, chain, and delayed-safe-space mechanics.
3. Local `ffxiv-datamining` revision `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: CFC 595, territory,
   banner, and the unresolved Yojimbo `BNpcName` candidates.
4. Local AutoDuty route revision `b0547001a582587ded977d08cb4c54fce7d42df7`: one encounter stop in
   territory 806; route data provides no target identity or mechanic truth.

## Conflicts and checks left

- The sources vary in phase boundaries (the wiki places the add transition at roughly 40%, while the
  other source uses a four-phase overview). They agree on the actual add and chain responses; no
  numeric-health threshold is published.
- A live synced Duty Finder run must confirm the exact target names displayed before and after the
  reveal, whether each fallback watch advances exactly once, and which `BNpcName` row(s) appear in
  territory 806. Replace name-only watching only after that evidence exists.
- Confirm current cast-bar names and action IDs before adding cast treatment; verify bridge
  orientation and safe-lane timing from current video before publishing a diagram.
