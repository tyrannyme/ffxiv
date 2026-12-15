import type { EncounterGuide } from "../types";

/**
 * Duty, target, and action identities are verified against current game sheets; mechanic priority
 * is synthesized from practitioner guides.
 */
export const THE_TAM_TARA_DEEPCROFT_GUIDE = {
  schemaVersion: 3,
  id: "the-tam-tara-deepcroft-en-generated-1",
  dutyId: "cfc:2",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T10:30:31.000Z",
  tracking: {
    mode: "sequence",
  },
  sections: [
    {
      id: "void-soulcounter",
      order: 10,
      kind: "boss",
      name: "Void Soulcounter",
      bossNameId: 455,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Void Soulcounter"],
            nameIds: [455],
          },
        ],
      },
      cards: [
        {
          id: "soulcounter-enthunder",
          type: "lead",
          placement: "lead",
          mechanicName: "Enthunder",
          command: "Stun Enthunder before it finishes.",
          see: "The Soulcounter opens with an Enthunder cast",
          detail:
            "Stopping the opening buff prevents added lightning damage on its auto-attacks. At level 16, use a stun such as Low Blow or Leg Sweep; Paladin can also use Shield Bash.",
          castActionIds: [430],
          castBar: {
            abilityName: "Enthunder",
            sourceIds: ["game-data", "cgwiki", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "pocket-guide"],
          },
        },
      ],
    },
    {
      id: "galvanth-the-dominator",
      order: 20,
      kind: "boss",
      name: "Galvanth the Dominator",
      bossNameId: 73,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Galvanth the Dominator"],
            nameIds: [73],
          },
        ],
      },
      cards: [
        {
          id: "galvanth-tethered-imps",
          type: "lead",
          placement: "lead",
          mechanicName: "Inconspicuous Imps",
          command: "Kill tethered imps before returning to Galvanth.",
          see: "An imp tethers to Galvanth and attacks stop dealing damage",
          detail:
            "Each tethered imp makes Galvanth invulnerable. Later waves include other adds, but only the imps maintain the shield; the final wave has two imps.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "pocket-guide"],
          },
        },
        {
          id: "galvanth-mind-blast",
          type: "mechanic",
          placement: "support",
          mechanicName: "Mind Blast",
          command: "Leave melee range before Mind Blast resolves.",
          see: "Galvanth begins a point-blank Mind Blast cast",
          detail: "The hit inflicts Paralysis, which can interrupt your actions.",
          castActionIds: [362],
          castBar: {
            abilityName: "Mind Blast",
            sourceIds: ["game-data", "cgwiki", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "pocket-guide"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone-duty",
      title: "Eorzea Database: The Tam-Tara Deepcroft",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/29e71c3b0a0/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T10:30:31.000Z",
    },
    {
      id: "xivapi-cfc",
      title: "XIVAPI: ContentFinderCondition 2",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/2?fields=Name,ContentType,ItemLevelRequired,ClassJobLevelRequired,TerritoryType,Image",
      kind: "game-data",
      revision: "c3f948214b90e498",
      retrievedAt: "2026-08-09T10:30:31.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: BNpcName and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T10:30:31.000Z",
    },
    {
      id: "cgwiki",
      title: "The Tam-Tara Deepcroft",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Tam-Tara_Deepcroft?oldid=1490651",
      kind: "wiki",
      revision: "oldid 1490651",
      retrievedAt: "2026-08-09T10:30:31.000Z",
    },
    {
      id: "icy-veins",
      title: "The Tam-Tara Deepcroft Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/the-tam-tara-deepcroft-dungeon-guide",
      kind: "article",
      author: "Hana",
      revision: "2022-04-21",
      retrievedAt: "2026-08-09T10:30:31.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Tam-Tara Deepcroft (Normal)",
      url: "https://ffxiv.guide/arr/the-tam-tara-deepcroft",
      kind: "article",
      author: "FFXIV Pocket Guide",
      revision: "Patch 2.0 guide",
      retrievedAt: "2026-08-09T10:30:31.000Z",
    },
    {
      id: "autoduty",
      title: "AutoDuty: The TamTara Deepcroft path",
      url: "https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%281037%29%20The%20TamTara%20Deepcroft.json",
      kind: "code",
      author: "AutoDuty contributors",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T10:30:31.000Z",
    },
  ],
} as const satisfies EncounterGuide;
