import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Sigmascape V2.0 (O6N). The painting interaction is the encounter's decisive
 * reaction check; routine raidwides are deliberately secondary to preserve a sparse first surface.
 */
export const SIGMASCAPE_V2_GUIDE = {
  schemaVersion: 3,
  id: "sigmascape-v2-en-generated-1",
  dutyId: "cfc:287",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "demon-chadarnook",
      order: 10,
      kind: "boss",
      name: "Demon Chadarnook",
      bossNameId: 7097,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Demon Chadarnook"],
            nameIds: [7097],
          },
        ],
      },
      cards: [
        {
          id: "chadarnook-possession-canvas",
          type: "lead",
          placement: "lead",
          mechanicName: "Possession",
          command: "Paint the canvas before each tethered painting.",
          see: "Chadarnook moves to center and tethers a corner painting",
          detail:
            "Use the Chocobo Brush duty action while standing on that painting's canvas during Possession. Fire gives everyone resistance; earth gives everyone a flying mount; water makes a boulder to hide behind; wind gives one player a mount to move Easterlies.",
          cues: ["sequence"],
          castActionIds: [10243, 10246],
          castBar: {
            abilityName: "Possession",
            sourceIds: ["consolegameswiki", "seagm"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "ffxiv-pocket", "seagm", "game-data"],
          },
        },
        {
          id: "chadarnook-water-boulder",
          type: "mechanic",
          placement: "support",
          mechanicName: "Water possession",
          command: "Make the boulder, then hide behind it.",
          see: "Possession tethers the Water painting",
          detail:
            "One player paints the water canvas close to the attack, then everyone uses its boulder as cover from Demonic Wave. Do not make it too early: the boulder expires.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Possession",
            sourceIds: ["consolegameswiki", "seagm"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "ffxiv-pocket", "seagm"],
          },
        },
        {
          id: "chadarnook-wind-easterlies",
          type: "mechanic",
          placement: "support",
          mechanicName: "Wind possession",
          command: "Blow Easterlies away from the party.",
          see: "Possession tethers the Wind painting",
          detail:
            "One player paints the wind canvas, mounts, and uses its pet action to push the Easterlies toward the edge. Everyone else groups away from them until their large circles resolve.",
          cues: ["adds", "sequence"],
          castBar: {
            abilityName: "Possession",
            sourceIds: ["consolegameswiki", "seagm"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "ffxiv-pocket", "seagm"],
          },
        },
        {
          id: "chadarnook-double-possession-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Double Possession",
          command: "Paint fire or water before taking a mount.",
          see: "Possession tethers two paintings at once",
          detail:
            "The earth and wind canvases mount their user, which disables Paint. In combinations, get fire resistance or create the water boulder first; then take the flying or wind-control mount.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Possession",
            sourceIds: ["consolegameswiki", "ffxiv-pocket", "seagm"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "ffxiv-pocket", "seagm"],
          },
        },
        {
          id: "chadarnook-demonic-pain-distance",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Demonic Pain",
          command: "Run from the boss until your tether turns purple.",
          see: "A bright pink tether links Chadarnook to you",
          detail:
            "The tether darkens purple at a safe distance. Resolve it there to reduce the hit and avoid the Vulnerability Up from staying close.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "ffxiv-pocket", "seagm"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "consolegameswiki",
      title: "Sigmascape V2.0",
      url: "https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V2.0",
      kind: "wiki",
      revision: "oldid 1335639",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-pocket",
      title: "Omega: Sigmascape V2.0 (Normal)",
      url: "https://ffxiv.guide/sb/o6",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "seagm",
      title: "FFXIV: Sigmascape V2.0 Normal Text Guide",
      url: "https://news.seagm.com/ffxiv-sigmascape-v2-0-normal-text-guide/",
      kind: "article",
      author: "Yong Chi Winn",
      revision: "2018-02-06",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
