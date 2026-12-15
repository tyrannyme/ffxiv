import type { EncounterGuide } from "../types";

/**
 * Covers the Extreme, level synced. Normal-mode advice is intentionally not reused: Phoenix Down,
 * Scarlet Hymn, and Incandescent Interlude have stricter party assignments here, while an unsynced
 * group can outgear much of the rotation.
 */
export const HELLS_KIER_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "hells-kier-extreme-en-generated-1",
  dutyId: "cfc:597",
  locale: "en",
  variant: "level-synced",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "assignments",
  },
  sections: [
    {
      id: "assignments",
      order: 5,
      kind: "prep",
      name: "Before pull",
      cards: [
        {
          id: "assign-phoenix-down-pairs",
          type: "duty-note",
          placement: "reference",
          when: "Before pull",
          severity: "wipe-risk",
          command: "Assign each DPS a Lady, safe spot, and partner.",
          see: "Four Scarlet Lady corpses lie in the center",
          detail:
            "This is the synced Extreme Phoenix Down assignment: each DPS kills their small plume, revives only their assigned Lady, then takes it to their agreed safe spot for their support partner to help kill.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "hungrychad"],
          },
        },
      ],
    },
    {
      id: "suzaku",
      order: 10,
      kind: "boss",
      name: "Suzaku",
      bossNameId: 7702,
      watch: {
        enterWhen: [{ type: "target", names: ["Suzaku"], nameIds: [7702] }],
      },
      cards: [
        {
          id: "phoenix-down-ladies",
          type: "lead",
          placement: "lead",
          mechanicName: "Phoenix Down → Rekindle",
          command: "Revive only your Lady; kill it within 15 seconds.",
          see: "Small plumes spawn by the large feathers, then DPS gain Rekindle",
          detail:
            "Kill the assigned small plume and place your Rekindle on only your assigned corpse. Drag that Lady clear of feather AoEs to the assigned safe spot and kill it with your partner. A surviving Lady casts Ashes to Ashes and wipes the party.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "hungrychad", "game-data"],
          },
        },
        {
          id: "eternal-flame-dance",
          type: "mechanic",
          placement: "support",
          mechanicName: "Eternal Flame dance",
          command: "Take a circle; face every arrow before its orb arrives.",
          see: "Eight lotus circles appear with arrows and incoming light orbs",
          detail:
            "Turn your character for all ten arrows. Each miss adds four Scarlet Melody units, making the following Scarlet Fever raidwide stronger and potentially fatal.",
          cues: ["sequence", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "final-fantasy-insider", "game-data"],
          },
        },
        {
          id: "scarlet-hymn-rotate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Scarlet Hymn",
          command: "Stand beside the first quadrant; enter after it erupts.",
          see: "Colored rune quadrants form and a phoenix approaches matching icons",
          detail:
            "Read the icon order, not a fixed clockwise rule: the pattern can rotate either direction or alternate opposites. The just-erupted quadrant is safe until its next eruption; stay clear of the center hole and outer edge.",
          cues: ["sequence", "knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "hungrychad", "game-data"],
          },
        },
        {
          id: "incandescent-interlude-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Incandescent Interlude",
          command: "Unmarked players take towers; marked players stay out.",
          see: "Four cardinal towers appear with Rekindle markers and Ruthless Refrain",
          detail:
            "Pre-position near center. The unmarked half takes the cardinal towers after the knockback; Rekindle-marked players must avoid towers and spread to their assigned safe spots. An empty tower damages the party, while tower resistance down makes marked players unsafe inside.",
          cues: ["knockback", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "hungrychad", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Patch 4.4 Notes",
      url: "https://eu.finalfantasyxiv.com/lodestone/topics/detail/70df23d56f34c6616e72133cdf7baed4c601a293",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 4.4",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki-extreme",
      title: "Hells' Kier (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Hells%27_Kier_%28Extreme%29",
      kind: "wiki",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hungrychad",
      title: "Suzaku (Extreme) Guide – Final Fantasy XIV",
      url: "https://www.hungrychad.com/2020/01/final-fantasy-xiv-suzaku-extreme-guide.html",
      kind: "article",
      author: "HungryChad",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "final-fantasy-insider",
      title: "Suzaku FFXIV Guide",
      url: "https://finalfaninsider.com/game-guides/suzaku-ffxiv-guide/",
      kind: "article",
      author: "Candela Maldonado",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
