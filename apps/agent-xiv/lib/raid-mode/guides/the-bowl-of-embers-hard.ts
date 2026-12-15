import type { EncounterGuide } from "../types";

/**
 * Covers the level 50 hard-mode trial. Nail priority is deliberately kept on the single boss
 * surface because no reliable live nail spawn signal is available for phase tracking.
 */
export const THE_BOWL_OF_EMBERS_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-bowl-of-embers-hard-en-generated-1",
  dutyId: "cfc:59",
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
      id: "ifrit",
      order: 10,
      kind: "boss",
      name: "Ifrit",
      bossNameId: 1185,
      watch: {
        enterWhen: [{ type: "target", names: ["Ifrit"], nameIds: [1185] }],
      },
      cards: [
        {
          id: "infernal-nails-target-swap",
          type: "lead",
          placement: "lead",
          mechanicName: "Infernal Nails",
          command: "Swap to the Nails. Destroy all four before Hellfire.",
          see: "Four Infernal Nails appear at about 50% boss health",
          detail:
            "This is the fight's DPS check. Any Nail still alive makes Hellfire kill the party; with all four destroyed, expect heavy party-wide damage and recover promptly.",
          cues: ["adds", "raidwide"],
          castActionIds: [1357],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "bossmod"],
          },
        },
        {
          id: "crimson-cyclone-charges",
          type: "mechanic",
          placement: "support",
          mechanicName: "Crimson Cyclone",
          command: "Get out of each charge lane; follow the opening.",
          see: "Ifrit lands at the arena edge in a sprinting pose; later, copies line up",
          detail:
            "The left-most Ifrit charges first when copies appear. Move through the lane it vacates, then use each newly opened space for the remaining charges.",
          cues: ["lane", "sequence"],
          castActionIds: [457],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "bossmod"],
          },
        },
        {
          id: "late-radiant-plume-safe-patch",
          type: "mechanic",
          placement: "support",
          mechanicName: "Zone-wide Radiant Plume",
          command: "Stack in the small clear patch by Ifrit.",
          see: "Red Plume circles cover nearly the entire arena after Hellfire",
          detail:
            "The late Plume leaves a small safe area close to Ifrit. Do not use an old outer/inner Plume position; identify the clear patch as the circles appear.",
          cues: ["sequence"],
          castActionIds: [1356, 1359],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "ffxivinfo", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Bowl of Embers (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Bowl_of_Embers_%28Hard%29",
      kind: "wiki",
      revision: "oldid 1439247",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Ifrit (Hard) Trial",
      url: "https://www.ffxivinfo.com/trials/ifrit-hard",
      kind: "article",
      author: "FFXIV Info",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Bowl of Embers (Hard)",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T05IfritH/T05IfritH.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
