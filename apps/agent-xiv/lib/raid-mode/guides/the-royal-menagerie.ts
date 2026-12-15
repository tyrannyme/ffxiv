import type { EncounterGuide } from "../types";

/**
 * Covers Stormblood's normal-mode final trial. The encounter remains one Shinryu surface: no
 * distinct, targetable phase actor is verified.
 */
export const THE_ROYAL_MENAGERIE_GUIDE = {
  schemaVersion: 3,
  id: "the-royal-menagerie-en-generated-1",
  dutyId: "cfc:239",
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
      id: "shinryu",
      order: 10,
      kind: "boss",
      name: "Shinryu",
      bossNameId: 5640,
      watch: {
        enterWhen: [{ type: "target", names: ["Shinryu"], nameIds: [5640] }],
      },
      cards: [
        {
          id: "tidal-wave-waterspout",
          type: "lead",
          placement: "lead",
          mechanicName: "Tidal Wave",
          command: "Run beside the waterspout before the knockback.",
          see: "A towering waterspout forms along an arena edge",
          detail:
            "The wave pushes away from the waterspout. Starting beside it sends you safely across instead of off the platform; Arm's Length or Surecast can prevent the push.",
          cues: ["knockback", "push"],
          castActionIds: [8075],
          castBar: {
            abilityName: "Tidal Wave",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern", "game-data"],
          },
        },
        {
          id: "elemental-water-choice",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hellfire / Judgment Bolt",
          command: "Hellfire: stand in water. Judgment Bolt: leave it.",
          see: "The Corrupted Aether gauge fills while water puddles remain",
          detail:
            "Water reduces Hellfire's raidwide damage but increases Judgment Bolt's. Check the exact elemental cast and choose the puddles accordingly.",
          cues: ["raidwide"],
          castActionIds: [8076, 8077],
          castBar: {
            abilityName: "Hellfire",
            alternateAbilityNames: ["Judgment Bolt"],
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern", "game-data"],
          },
        },
        {
          id: "tail-slap-tail-target",
          type: "mechanic",
          placement: "support",
          mechanicName: "Tail Slap",
          command: "Leave marked tiles, then burn Shinryu's tail.",
          see: "A line marker crosses final-phase platform tiles",
          detail:
            "The hit damages or destroys outer blue tiles. Once it resolves, Shinryu's tail is targetable; kill it promptly to damage Shinryu and preserve time on the shrinking arena.",
          cues: ["lane", "adds"],
          castActionIds: [8083],
          castBar: {
            abilityName: "Tail Slap",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern", "game-data"],
          },
        },
        {
          id: "diamond-dust-stop",
          type: "mechanic",
          placement: "support",
          mechanicName: "Diamond Dust",
          command: "Stop moving when the floor freezes.",
          see: "Diamond Dust freezes the final-phase platform",
          detail:
            "Movement on the icy floor can slide you off the platform. Stop movement and auto-attacks until the attack resolves, then reassess the remaining tiles and puddles.",
          cues: ["sequence"],
          castActionIds: [8078],
          castBar: {
            abilityName: "Diamond Dust",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Royal Menagerie",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Royal_Menagerie",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Royal Menagerie - Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-royal-menagerie",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Royal Menagerie Guide – Shinryu Trial Mechanics",
      url: "https://eorzeantavern.com/royal-menagerie/",
      kind: "article",
      author: "Eorzean Tavern",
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
