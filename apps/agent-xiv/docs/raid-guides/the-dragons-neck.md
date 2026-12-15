# The Dragon's Neck

Retrieved 2026-08-09. This note is scoped exactly to CFC 81, the level 50 normal trial, and not
to the Gold Saucer Typhon events, Masked Carnivale, or later Ultros/Typhon appearances.

## Identity and tracking

- Authoring packet: CFC 81 is **The Dragon's Neck**, territory 142, trial/normal, level 50, minimum
  item level 80, banner 112075. AutoDuty has one encounter route entry: `Ultros & Typhon`.
- The packet has no combined `BNpcName` row. Local `BNpcName` data identifies Typhon as 3046 and
  Ultros as 3047; both names are watched in a single section. This deliberately uses
  `single-boss` tracking: both targetable enemies share one encounter surface, so tracking does
  not swap the guide as target priority changes.
- No Duty Information objective index, BossMod CFC module, or exact instance action ownership was
  available in the packet. No `castActionIds` are published.

## Evidence matrix

| Priority | Tell                                                         | Reaction                                                       | Consequence                                                              | Evidence                                           | Confidence |
| -------- | ------------------------------------------------------------ | -------------------------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------------------------- | ---------- |
| Lead     | DPS become imps; Typhon casts **Severe Snort** in the center | Take Ultros's Aqua Breath for Wet Plate, then Imp Punch Typhon | Eight empowered punches strip Invigorate and prevent the large knockback | Console Games Wiki, FFXIV Info, local Action names | High       |
| Support  | Typhon centers for Snortsault and repeated Snorts            | Start central and run back inward through every push           | Edge starts commonly lead to falling out                                 | Console Games Wiki, FFXIV Info                     | High       |
| Support  | A player is knocked beyond the round platform                | Re-enter; do not let all eight be out together                 | Everyone outside simultaneously fails the duty                           | Console Games Wiki, FFXIV Info                     | High       |

## Cast audit

- **Severe Snort** is the sole published `castBar`. Console Games Wiki explicitly says Typhon
  begins casting it after gaining Invigorate, and the local Action row records the exact English
  name. It is the decisive cue to spend Wet Plate stacks, not a decorative cast name.
- **Imp Song** is named in local actions and the sources, but the actionable cue is the DPS
  transformation and subsequent Aqua Breath, so it is not a separate cast card.
- **Snortsault**, **Snort**, **Fungah**, **Fungahhh**, and **4-tonze Weight** are not given cast
  bars. Sources describe some as instant or telegraphed floor effects, and this guide does not
  claim a visible cast presentation merely from their Action rows.

## Editorial decisions and checks left

- The imp interaction leads because it is the duty's unique, mandatory control mechanic. Generic
  Fungah facing, Fireball circles, and 4-tonze Weight floor telegraphs are omitted; they are familiar
  reactions and lower value than the party-failure mechanics.
- No arena visual is authored. The arena is circular, but a reviewed north/entry frame and reliable
  orientation for each wind cone were not verified.
- Sources differ on phrasing and timing for the imp rounds (including the number of Aqua Breath
  opportunities), but agree on eight Wet-Plate-enhanced punches. The guide says two stacks per DPS
  only for a standard four-DPS party.
- A live test should confirm whether every current level-synced run still presents Severe Snort as a
  normal cast bar; exact target tracking IDs in the live bridge; knockback-immunity behavior; and
  whether current damage permits skipping either imp round.

## Sources

- [Console Games Wiki: The Dragon's Neck](https://ffxiv.consolegameswiki.com/wiki/The_Dragon%27s_Neck)
- [FFXIV Info: The Dragon's Neck Trial](https://www.ffxivinfo.com/trials/the-dragons-neck)
- Local FFXIV data snapshot `76998d66d140c7232ea13d753dc602d5d4dd3cbc`: `ContentFinderCondition`,
  `BNpcName`, and `Action` sheets.
- Local AutoDuty snapshot `b0547001a582587ded977d08cb4c54fce7d42df7`:
  `Paths/(142) The Dragon's Neck.json`.
