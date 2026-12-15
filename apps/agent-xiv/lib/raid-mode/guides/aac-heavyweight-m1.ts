import type { EncounterGuide } from "../types";

/** Sparse reaction guide for AAC Heavyweight M1 (normal), Vamp Fatale. */
export const AAC_HEAVYWEIGHT_M1_GUIDE = {
  schemaVersion: 3,
  id: "aac-heavyweight-m1-en-generated-1",
  dutyId: "cfc:1068",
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
      id: "vamp-fatale",
      order: 10,
      kind: "boss",
      name: "Vamp Fatale",
      bossNameId: 14300,
      watch: {
        enterWhen: [{ type: "target", names: ["Vamp Fatale"], nameIds: [14300] }],
      },
      cards: [
        {
          id: "coffinmaker-advance",
          type: "lead",
          placement: "lead",
          mechanicName: "Coffinmaker",
          command: "Dodge the lines and kill Coffinmaker before it advances.",
          see: "Coffinmaker lands on the north row after Sadistic Screech",
          detail:
            "Its row is lethal and Dead Wake moves it one row forward. Coffinfiller covers telegraphed columns while the safe space shrinks; burn the add before it consumes the remaining tiles.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
        },
        {
          id: "half-moon-cross",
          type: "mechanic",
          placement: "support",
          mechanicName: "Half Moon",
          command: "Start opposite the kicked orb, then cross for the second cleave.",
          see: "Vamp Fatale kicks her orb toward one side of the arena",
          detail:
            "The orb shows the first half-room cleave. The follow-up immediately hits the opposite half, so move into the first-cleared side after the first strike.",
          cues: ["cleave", "sequence"],
          castBar: {
            abilityName: "Half Moon",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
        },
        {
          id: "vamp-stomp-bat-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Vamp Stomp",
          command: "Move through the bats' exploding circles in their shown order.",
          see: "A central circle and bats appear around the arena",
          detail:
            "After the central hit, its expanding ring triggers bat circles in waves: middle bats first, then the next group, then the outside. Use each cleared area for the next wave.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Vamp Stomp",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
        },
        {
          id: "aetherletting-spread-cross",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aetherletting",
          command: "Spread your marker at the edge, then dodge the marked cross.",
          see: "Four players receive spread markers amid circle telegraphs",
          detail:
            "The spread hits leave glowing patches that later fire either a + or X line pattern. Place them apart at the edge without standing in a circle, then read the cracks and move clear.",
          cues: ["spread", "sequence"],
          castBar: {
            abilityName: "Aetherletting",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
        },
        {
          id: "plummet-towers-flails",
          type: "mechanic",
          placement: "support",
          mechanicName: "Plummet + Barbed Burst",
          command: "Soak each tower, then kill its Fatal Flail before Barbed Burst.",
          see: "Pairs of towers appear while sawblades cross the narrow arena",
          detail:
            "At least one player must take each tower. It spawns a Fatal Flail; finish it before its long Barbed Burst cast while continuing to avoid the moving sawblades.",
          cues: ["adds", "sequence"],
          castBar: {
            abilityName: "Barbed Burst",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "AAC Heavyweight M1 Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/aac-heavyweight-m1-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2025-12-19",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-wiki",
      title: "AAC Heavyweight M1",
      url: "https://ffxiv.consolegameswiki.com/wiki/AAC_Heavyweight_M1",
      kind: "wiki",
      revision: "oldid=1493646",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod RM09VampFatale normal CFC module",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/master/BossMod/Modules/Dawntrail/Raid/RM09VampFatale.cs",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
