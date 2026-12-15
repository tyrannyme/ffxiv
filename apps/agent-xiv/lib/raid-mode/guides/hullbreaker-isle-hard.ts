import type { EncounterGuide } from "../types";

/**
 * Target identities are grounded in the current data sheets; live objective advancement and target
 * selection remain unreviewed.
 */
export const HULLBREAKER_ISLE_HARD_GUIDE = {
  schemaVersion: 3,
  id: "hullbreaker-isle-hard-en-generated-1",
  dutyId: "cfc:172",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "sequence",
  },
  sections: [
    {
      id: "sanguine-sirens",
      order: 10,
      kind: "boss",
      name: "Sanguine Sirens",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: [
              "Sanguine Sirens targirl",
              "Sanguine Sirens lodeswoman",
              "Sanguine Sirens gunner",
              "battle coeurl",
            ],
            nameIds: [4907, 4908, 4909, 4910],
          },
        ],
      },
      cards: [
        {
          id: "sanguine-sirens-coeurl",
          type: "lead",
          placement: "lead",
          mechanicName: "Battle Coeurl tether",
          command: "Kill the tethered coeurl first",
          see: "A Battle Coeurl tethers to the healer in later waves",
          detail:
            "The tether reduces the healer's output while the coeurl gains damage. Switch immediately, then return to the wave and keep dodging the line and cannon AoEs.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "game-data"],
          },
        },
      ],
    },
    {
      id: "ymir",
      order: 20,
      kind: "boss",
      name: "Ymir",
      bossNameId: 4911,
      watch: {
        enterWhen: [{ type: "target", names: ["Ymir"], nameIds: [4911] }],
      },
      cards: [
        {
          id: "ymir-megavolt",
          type: "lead",
          placement: "lead",
          mechanicName: "Megavolt",
          command: "Take the red flag into a slime patch",
          see: "A red flag marker appears while slime patches are on the floor",
          detail:
            "The slime fetters you, but that fetter is the protection from Megavolt's lightning. Do not enter it before the marker appears.",
          cues: ["poison"],
          castActionIds: [6118],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "game-data"],
          },
        },
        {
          id: "ymir-flash-freeze",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flash Freeze",
          command: "Cluster ice circles, then slide away together",
          see: "The floor turns slippery and ice-circle markers appear",
          detail:
            "Place the circles close without overlapping so the delayed Icebergs leave one large safe area, then slide away before they explode.",
          cues: ["sequence", "spread"],
          castActionIds: [6119],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "game-data"],
          },
        },
      ],
    },
    {
      id: "grand-storm-marshal-slafyrsyn",
      order: 30,
      kind: "boss",
      name: "Grand Storm Marshal Slafyrsyn",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Grand Storm Marshal Slafyrsyn", "Mistbeard"],
          },
        ],
      },
      cards: [
        {
          id: "slafyrsyn-grenado-shot",
          type: "lead",
          placement: "lead",
          mechanicName: "Grenado Shot",
          command: "Esuna the Heavy; the marked player runs out",
          see: "A crosshair marks a player and severe Heavy is applied",
          detail:
            "The marked player needs movement to escape the incoming hit. If Esuna cannot land in time, heal them to full before it resolves.",
          cues: ["proximity"],
          castActionIds: [6135],
          roleNotes: {
            healer: "Watch for the crosshair and Esuna immediately.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "game-data"],
          },
        },
        {
          id: "slafyrsyn-poison-mist",
          type: "mechanic",
          placement: "support",
          mechanicName: "Poison Mist",
          command: "Split for blue potion chests; leave bomb chests",
          see: "Everyone is poisoned and several treasure chests appear",
          detail:
            "The poison cannot be Esuna'd. One blue potion chest cures one player; opening a bomb chest instead deals raidwide damage.",
          cues: ["poison", "spread"],
          castActionIds: [6136],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Hullbreaker Isle (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Hullbreaker_Isle_%28Hard%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Hullbreaker Isle (Hard) Dungeon Guide",
      url: "https://eorzeantavern.com/dungeons/heavensward/hullbreaker-isle-hard/",
      kind: "article",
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
      id: "autoduty",
      title: "AutoDuty path: Hullbreaker Isle (Hard)",
      url: "https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28557%29%20Hullbreaker%20Isle%20%28Hard%29.json",
      kind: "code",
      author: "AutoDuty contributors",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
