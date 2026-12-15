import type { EncounterGuide } from "../types";

/**
 * Covers the Extreme, level synced. Zoraal Ja stays the sole targetable encounter; the
 * distorted-arena changes are mechanics, not separately tracked bosses.
 */
export const EVERKEEP_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "everkeep-extreme-en-generated-1",
  dutyId: "cfc:996",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "party-plan",
  },
  sections: [
    {
      id: "party-plan",
      order: 5,
      kind: "prep",
      name: "Before pull",
      cards: [
        {
          id: "assign-squares-partners-and-tanks",
          type: "duty-note",
          placement: "lead",
          when: "Before pull",
          severity: "important",
          command: "Assign squares, partners, and tank-buster swaps.",
          see: "The party is preparing for a 4×4 tile arena",
          detail:
            "Agree on a square for Chasm of Vollok, support/DPS partners for Drum of Vollok, and whether Bitter Whirlwind is swapped or invulned. These are party assignments, not universal positions.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki"],
          },
        },
      ],
    },
    {
      id: "zoraal-ja",
      order: 10,
      kind: "boss",
      name: "Zoraal Ja",
      bossNameId: 12882,
      watch: {
        enterWhen: [{ type: "target", names: ["Zoraal Ja"], nameIds: [12882] }],
      },
      cards: [
        {
          id: "multidirectional-divide-half",
          type: "lead",
          placement: "lead",
          mechanicName: "Multidirectional Divide → Forward/Backward Half",
          command: "Dodge the cross, then take the sword-safe quarter.",
          see: "Cross lines erupt as Zoraal Ja readies a glowing sword",
          detail:
            "First leave every marked line. For Forward Half, go in front on the glowing-sword side; for Backward Half, go behind on the unlit-sword side. The later casts use the same visual read.",
          cues: ["lane", "sequence"],
          castActionIds: [37794, 37755, 37756, 37757, 37758, 39322, 39323, 39324, 39325],
          castBar: {
            abilityName: "Multidirectional Divide",
            followupAbilityNames: ["Forward Half", "Backward Half"],
            sourceIds: ["icy-veins", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
        {
          id: "vollok-sync-safe-tiles",
          type: "mechanic",
          placement: "support",
          mechanicName: "Vollok → Sync",
          command: "Find a tile safe from both linked platforms.",
          see: "Sword tiles appear on outer platforms; blue links point inward",
          detail:
            "Sync copies the two linked outer-platform sword patterns onto the central grid. Read both copied patterns, then also respect the following Half Full cleave; do not use the outer bleeding edge as a safe spot.",
          cues: ["sequence"],
          castActionIds: [37719, 37721],
          castBar: {
            abilityName: "Sync",
            sourceIds: ["icy-veins", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
        {
          id: "forged-track-read-gateways",
          type: "mechanic",
          placement: "support",
          mechanicName: "Forged Track",
          command: "Read every gateway line; take its remaining safe tile.",
          see: "Warped swords travel through blue, fire, and wind gateways",
          detail:
            "Blue creates a normal line, fire expands it across three tiles, and wind knocks back one tile. Use knockback immunity for wind only when your party's plan calls for it; spread to your assigned square immediately after.",
          cues: ["lane", "knockback"],
          castActionIds: [37727],
          castBar: {
            abilityName: "Forged Track",
            sourceIds: ["icy-veins", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
        {
          id: "projection-of-triumph-read-traveling-rows",
          type: "mechanic",
          placement: "support",
          mechanicName: "Projection of Triumph",
          command: "Read the traveling rows; move for each sword hit.",
          see: "Donut and point-blank markers travel toward the 4×4 sword grid",
          detail:
            "A ring row resolves as donuts when it reaches swords, while the orb row resolves as point-blank circles. Keep reading the next incoming row; a Half mechanic can overlap the later explosions.",
          cues: ["donut", "sequence"],
          castActionIds: [37770],
          castBar: {
            abilityName: "Projection of Triumph",
            sourceIds: ["icy-veins", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
        {
          id: "projection-of-turmoil-assigned-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Projection of Turmoil",
          command: "Resolve Projection stacks in the agreed order.",
          see: "A stack-marker line moves south while everyone has Projection",
          detail:
            "Crossing the line detonates that player's Projection as shared damage and gives a vulnerability. Let one assigned player meet the line with the party, then move with it before the next assigned stack; keep clear of any overlapping Half cleaves.",
          cues: ["stack", "sequence"],
          castActionIds: [39560],
          castBar: {
            abilityName: "Projection of Turmoil",
            sourceIds: ["icy-veins", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
        {
          id: "drum-of-vollok-partner-knockback",
          type: "mechanic",
          placement: "support",
          mechanicName: "Drum of Vollok",
          command: "Stack with your partner; aim their knockback safely.",
          see: "One role group receives two-person enumeration markers",
          detail:
            "The marked player needs one partner. The unmarked partner is knocked away relative to the marker, so choose the side that lands safely and do not use the same tornado twice afterward.",
          cues: ["stack", "knockback"],
          castActionIds: [37774],
          castBar: {
            abilityName: "Drum of Vollok",
            sourceIds: ["icy-veins", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
        {
          id: "dutys-edge-stay-stacked",
          type: "mechanic",
          placement: "support",
          mechanicName: "Duty's Edge",
          command: "Stack in the line and mitigate all four hits.",
          see: "A linear stack marker targets one player",
          detail:
            "This is a four-hit magical stack with increasing damage. Keep the line together through the full sequence, then heal before the next paired mechanic.",
          cues: ["line-stack", "raidwide"],
          castActionIds: [37748],
          castBar: {
            abilityName: "Duty's Edge",
            sourceIds: ["icy-veins", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
        {
          id: "burning-chains-break-pairs",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Burning Chains",
          command: "Separate from your tethered partner to break it.",
          see: "Supports and DPS are linked by fire chains",
          detail:
            "Move apart far enough to break your own tether without crossing another player's planned path. The role group that did not use the previous tornado may need it to reach the other platform first.",
          cues: ["sequence"],
          castActionIds: [37781],
          castBar: {
            abilityName: "Burning Chains",
            sourceIds: ["icy-veins", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
        {
          id: "regicidal-rage-tethers",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Regicidal Rage",
          command: "Tanks take the tethers apart from the party.",
          see: "Two tank tethers appear during the cross-line mechanic",
          detail:
            "Each tether is heavy damage. Tanks claim one each, keep apart from one another and the party, and mitigate while still respecting the Multidirectional Divide lines.",
          cues: ["tankbuster", "lane"],
          castActionIds: [39227],
          castBar: {
            abilityName: "Regicidal Rage",
            sourceIds: ["icy-veins", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
        {
          id: "bitter-whirlwind-swap-or-invuln",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Bitter Whirlwind",
          command: "Swap each hit, or invuln the full three-hit buster.",
          see: "Zoraal Ja begins casting Bitter Whirlwind",
          detail:
            "The buster applies vulnerability and hits three times. Use the party's pre-agreed tank swaps, or have one tank use an invulnerability while healers cover the full sequence.",
          cues: ["tankbuster"],
          castActionIds: [39229],
          castBar: {
            abilityName: "Bitter Whirlwind",
            sourceIds: ["icy-veins", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Everkeep (Extreme) Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/everkeep-extreme-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2024-07-01",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Everkeep (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Everkeep_(Extreme)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Everkeep (Extreme)",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Extreme/Ex2ZoraalJa",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
