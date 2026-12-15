import type { EncounterGuide } from "../types";

/** Reaction-first guide for the level 50 Extreme trial, not Normal, Hard, or Unreal. */
export const THE_HOWLING_EYE_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-howling-eye-extreme-en-generated-1",
  dutyId: "cfc:65",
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
      id: "garuda",
      order: 10,
      kind: "boss",
      name: "Garuda",
      bossNameId: 1644,
      watch: {
        enterWhen: [{ type: "target", names: ["Garuda"], nameIds: [1644] }],
      },
      cards: [
        {
          id: "spiny-plume-shield-timing",
          type: "lead",
          placement: "lead",
          mechanicName: "Spiny Plume → Shield",
          command: "Leave Spiny alive until Garuda vanishes.",
          see: "A Spiny Plume appears alongside Razor Plumes",
          detail:
            "Kill the Razor Plumes first. Once Garuda vanishes, kill Spiny, step out of its death blast, then get inside the shield it leaves; without that shield, Garuda's return attack wipes the party.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "spiny-thermal-low-swap",
          type: "mechanic",
          placement: "support",
          mechanicName: "Thermal Low",
          command: "Swap Spiny's aggro at two stacks.",
          see: "Spiny's target reaches two Thermal Low stacks",
          detail:
            "Keep the third stack from landing: it triggers Super Cyclone, a lethal raidwide. This is separate from the later kill timing—do not finish Spiny early.",
          cues: ["tankbuster", "adds"],
          roleNotes: {
            tank: "Provoke Spiny at two stacks; the other tank stops holding its enmity.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "ffxivinfo", "bossmod"],
          },
        },
        {
          id: "sisters-separate-and-focus",
          type: "mechanic",
          placement: "support",
          mechanicName: "Chirada and Suparna",
          command: "Separate the sisters, then burn one at a time.",
          see: "Chirada and Suparna enter together",
          detail:
            "Each tank takes one and keeps them apart before the party commits to its assigned focus target. The sisters take less damage while close together. Do not rely on a fixed kill order: current references disagree, but agree that separation and a single focus are required.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Take one sister each and keep their positions separated.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "ffxivinfo", "bossmod"],
          },
        },
        {
          id: "satin-plume-first",
          type: "mechanic",
          placement: "support",
          mechanicName: "Satin Plume",
          command: "Kill Satin Plume before the other plumes.",
          see: "A Satin Plume appears with the plume wave",
          detail:
            "If it remains alive, it sleeps the whole party; clear it before returning to Razor Plumes or Garuda.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "monoliths-reckoning",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Monoliths → Reckoning",
          command: "Keep damage and plumes off the stone pillars.",
          see: "The four stone pillars remain in the early arena",
          detail:
            "Their survival is the party's protection for Reckoning. If too many are destroyed, its unavoidable damage wipes the group.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "ffxivinfo", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Howling Eye (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Howling_Eye_(Extreme)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Garuda Extreme Guide – The Howling Eye (FFXIV)",
      url: "https://eorzeantavern.com/the-howling-eye-extreme/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Garuda (Extreme) Trial",
      url: "https://www.ffxivinfo.com/trials/garuda-extreme",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Howling Eye (Extreme)",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Extreme/Ex2Garuda",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 65 and BNpcName 1644",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
