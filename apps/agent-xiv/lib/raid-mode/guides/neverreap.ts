import type { EncounterGuide } from "../types";

/**
 * Duty and BNpcName identities are verified from the authoring packet; mechanic priority is
 * synthesized from current guides.
 */
export const NEVERREAP_GUIDE = {
  schemaVersion: 3,
  id: "neverreap-en-generated-1",
  dutyId: "cfc:33",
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
      id: "nunyenunc",
      order: 10,
      kind: "boss",
      name: "Nunyenunc",
      bossNameId: 3726,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Nunyenunc"],
            nameIds: [3726],
          },
        ],
      },
      cards: [
        {
          id: "nunyenunc-conceal",
          type: "lead",
          placement: "lead",
          mechanicName: "Conceal",
          command: "Search the mist for the shadow and kill it first",
          see: "Nunyenunc disappears and thick mist covers the arena",
          detail:
            "Run around the edge until Nunyenunc's Shadow becomes visible. Clear it before the feathers; the real boss returns once the shadow dies.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "cavendish"],
          },
        },
      ],
    },
    {
      id: "canu-vanu",
      order: 20,
      kind: "boss",
      name: "Canu Vanu",
      bossNameId: 3734,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Canu Vanu"],
            nameIds: [3734],
          },
        ],
      },
      cards: [
        {
          id: "canu-vanu-totem-chant",
          type: "lead",
          placement: "lead",
          mechanicName: "Totem Chant",
          command: "Carry every totem out of the purple field",
          see: "A purple circle appears around dropped totems",
          detail:
            "Spread the earlier totems out. Totems left inside when Totem Chant ends become adds and make Canu Vanu immune.",
          cues: ["adds"],
          castActionIds: [4110],
          castBar: {
            abilityName: "Totem Chant",
            sourceIds: ["cgwiki", "gamerescape", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "cavendish", "game-data"],
          },
        },
      ],
    },
    {
      id: "waukkeon",
      order: 30,
      kind: "boss",
      name: "Waukkeon",
      bossNameId: 3740,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["waukkeon", "Waukkeon"],
            nameIds: [3740],
          },
        ],
      },
      cards: [
        {
          id: "waukkeon-divine-gale-turbine",
          type: "lead",
          placement: "lead",
          mechanicName: "Divine Gale → Turbine",
          command: "Kill the Divine Gales, then move to Waukkeon",
          see: "Three Divine Gales appear and Waukkeon gains a shield",
          detail:
            "Turbine follows when the Gales die and knocks the party back. Stay away from the arena edge: falling is a permanent death in this fight.",
          cues: ["adds", "knockback"],
          castActionIds: [4116],
          castBar: {
            abilityName: "Turbine",
            sourceIds: ["gamerescape", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "cavendish", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Neverreap",
      url: "https://ffxiv.consolegameswiki.com/wiki/Neverreap",
      kind: "wiki",
      revision: "oldid 1488941",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "Neverreap",
      url: "https://ffxiv.gamerescape.com/wiki/Neverreap",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cavendish",
      title: "Heavensward Endgame Dungeons",
      url: "https://cavendishquests.wordpress.com/instances/dungeons/heavensward-endgame-dungeons/",
      kind: "article",
      author: "Cavendish Quests",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV Datamining: Content Finder, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
