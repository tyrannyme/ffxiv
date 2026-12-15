import type { EncounterGuide } from "../types";

/**
 * Sparse synced-Extreme callouts. This is deliberately not a Castrum Fluminis
 * guide: the story trial is CFC 537, while this duty is CFC 538.
 */
export const THE_MINSTRELS_BALLAD_TSUKUYOMIS_PAIN_GUIDE = {
  schemaVersion: 3,
  id: "the-minstrels-ballad-tsukuyomis-pain-en-generated-1",
  dutyId: "cfc:538",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "synced-extreme-note",
  },
  sections: [
    {
      id: "synced-extreme-note",
      order: 10,
      kind: "prep",
      name: "Synced Extreme",
      cards: [
        {
          id: "extreme-not-normal",
          type: "duty-note",
          placement: "reference",
          when: "Before pulling",
          severity: "wipe-risk",
          command: "Use this for synced Extreme, not normal or an unsync burn.",
          see: "Duty name: The Minstrel's Ballad: Tsukuyomi's Pain",
          detail:
            "This is the level 70, item level 350 Extreme trial (CFC 538), not story-mode Castrum Fluminis (CFC 537). An unrestricted high-level party can skip much of the rotation; synced groups must plan Nightfall, the Suffering adds, and moon-color mechanics.",
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki"],
          },
        },
      ],
    },
    {
      id: "tsukuyomi",
      order: 20,
      kind: "boss",
      name: "Tsukuyomi",
      bossNameId: 7225,
      watch: {
        enterWhen: [{ type: "target", names: ["Tsukuyomi"], nameIds: [7225] }],
      },
      cards: [
        {
          id: "nightfall-read-weapon",
          type: "lead",
          placement: "lead",
          mechanicName: "Nightfall",
          command: "Gun: stack. Spear: split tanks, healers, and DPS.",
          see: "Tsukuyomi draws a gun or spear and speaks a matching line",
          detail:
            "Gun is Lead of the Underworld, an unmarked line stack. Spear is Steel of the Underworld: three cleaves target a tank, healer, and DPS, so each role group must be separate. The next opening Nightfall uses the opposite weapon.",
          cues: ["line-stack", "cleave"],
          castActionIds: [11196, 11197],
          castBar: {
            abilityName: "Nightfall",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
        },
        {
          id: "suffering-burn-tethers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Suffering adds",
          command: "Burn tethered adds first; do not let Suffering reach 100.",
          see: "Yotsuyu is in the center with a Suffering gauge and tethered specters",
          detail:
            "Tanks gather the untethered packs for AoE while damage focuses the Matriarch/Patriarch, then Asahi, because they attack Yotsuyu. When Zenos becomes targetable, kill him quickly; Dispersivity repeatedly damages the party and rapidly fills the gauge.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees"],
          },
        },
        {
          id: "selenomanacy-reset-color",
          type: "mechanic",
          placement: "support",
          mechanicName: "Supreme Selenomancy",
          command: "Cross to the opposite color immediately.",
          see: "The floor splits black and white and you receive four color stacks",
          detail:
            "White applies Moonlit and black applies Moonshadowed; five stacks are fatal. Use the opposite floor to reset, respect Lunar Halo donuts, then place Moonfall meteors apart. When the floor becomes one color, enter a meteor puddle of the opposite color for the required Veil before Antitwilight or Perilune.",
          cues: ["donut", "spread"],
          castActionIds: [11952, 11222, 11217, 11223, 11224],
          castBar: {
            abilityName: "Supreme Selenomancy",
            followupAbilityNames: ["Lunar Halo", "Moonfall", "Antitwilight"],
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
        },
        {
          id: "bright-dark-moon-distance",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bright Blade / Dark Blade",
          command: "Bright: go right. Dark: go left. Then match moon range.",
          see: "Tsukuyomi takes on Full Moon or New Moon before a blade cast",
          detail:
            "Bright Blade covers her left and front, so move to her right; Dark Blade covers her right and front, so move left. Stay close for New Moon and far for Full Moon to avoid the paired moon damage. This is an in-fight left/right call, not a north/south diagram.",
          cues: ["cleave", "donut"],
          castActionIds: [11226, 11227],
          castBar: {
            abilityName: "Bright Blade",
            alternateAbilityNames: ["Dark Blade"],
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
        },
        {
          id: "torment-swap",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Torment Unto Death",
          command: "Face it away; swap tanks after the hit.",
          see: "Tsukuyomi begins Torment Unto Death on the active tank",
          detail:
            "It is a conal tankbuster that applies a long vulnerability debuff. Keep non-tanks out of its front, mitigate, then swap; its damage type changes later, but the swap requirement does not.",
          cues: ["tankbuster", "cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition, BNpcName, and Action sheets",
      url: "https://github.com/xivdev/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Minstrel's Ballad: Tsukuyomi's Pain",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Tsukuyomi%27s_Pain",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "clees",
      title: "The Minstrel's Ballad: Tsukuyomi's Pain",
      url: "https://clees.me/guides/tsukuyomi-ex/",
      kind: "article",
      author: "CleeS",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
