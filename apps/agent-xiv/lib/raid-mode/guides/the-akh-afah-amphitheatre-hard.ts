import type { EncounterGuide } from "../types";

/**
 * Covers the level 50 story trial, intentionally excluding the separate Extreme and Unreal
 * encounters.
 */
export const THE_AKH_AFAH_AMPHITHEATRE_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-akh-afah-amphitheatre-hard-en-generated-1",
  dutyId: "cfc:79",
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
      id: "shiva",
      order: 10,
      kind: "boss",
      name: "Shiva",
      bossNameId: 2994,
      watch: {
        enterWhen: [{ type: "target", names: ["Shiva"], nameIds: [2994, 9353] }],
      },
      cards: [
        {
          id: "shiva-sword-stance-icebrand",
          type: "lead",
          placement: "lead",
          mechanicName: "Sword Stance: Icebrand",
          command: "Tank: face her away and mitigate immediately.",
          see: "Shiva equips a sword and shield",
          detail:
            "Icebrand follows the stance switch without a cast bar. In Hard mode it is not a shared hit: anyone in front of Shiva can be killed, so keep her pointed away from the party throughout sword stance.",
          cues: ["tankbuster", "cleave"],
          castActionIds: [2454],
          roleNotes: {
            tank: "Turn Shiva away before the immediate Icebrand and use mitigation.",
            healer: "Be ready for a tank hit; do not stand in front to share Icebrand.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "tavern", "game-data"],
          },
        },
        {
          id: "shiva-ice-soldiers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ice Soldiers → Diamond Dust",
          command: "Gather and kill all four soldiers before Diamond Dust.",
          see: "Shiva moves to the center and four Ice Soldiers appear",
          detail:
            "Keep Shiva faced away while the off-tank gathers the soldiers for party damage. If a soldier remains when Shiva leaves, Diamond Dust wipes the party; with them dead, prepare for its heavy raidwide damage after Deep Freeze.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            tank: "Off-tank: gather the soldiers while the main tank keeps Shiva faced away.",
            healer: "Prepare party recovery for Diamond Dust once the adds are dead.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "tavern", "game-data"],
          },
        },
        {
          id: "shiva-permafrost",
          type: "mechanic",
          placement: "support",
          mechanicName: "Permafrost",
          command: "Stop moving until Thin Ice ends.",
          see: "The floor freezes and you gain Thin Ice",
          detail:
            "Any movement slides you a long distance. Do not slide into the arena edge: after Diamond Dust it traps you in an Ice Boulder; attack that boulder to free a party member.",
          cues: ["push"],
          castActionIds: [2457],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "tavern", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Akh Afah Amphitheatre (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Akh_Afah_Amphitheatre_(Hard)",
      kind: "wiki",
      revision: "oldid 1439230",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Akh Afah Amphitheatre (Hard) — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/akh-afah-amphitheatre-hard",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tavern",
      title: "The Akh Afah Amphitheatre (Hard) Trial Guide",
      url: "https://eorzeantavern.com/the-akh-afah-amphitheatre-hard/",
      kind: "article",
      author: "Eorzean Tavern",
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
