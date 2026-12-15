import type { EncounterGuide } from "../types";

/** Covers Sophia (Normal); deliberately sparse around binary failures. */
export const CONTAINMENT_BAY_P1T6_GUIDE = {
  schemaVersion: 3,
  id: "containment-bay-p1t6-en-generated-1",
  dutyId: "cfc:183",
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
      id: "sophia",
      order: 10,
      kind: "boss",
      name: "Sophia",
      bossNameId: 5199,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Sophia"],
            nameIds: [5199],
          },
        ],
      },
      cards: [
        {
          id: "sophia-quasar",
          type: "lead",
          placement: "lead",
          mechanicName: "Quasar",
          command: "Move to the lighter side before the platform tilts",
          see: "Quasar casts as orange and blue meteors tether to both scales",
          detail:
            "Orange weighs 1 and blue weighs 3. The platform slides toward the heavier scale, so use the opposite side and leave room before the edge.",
          cues: ["knockback", "sequence"],
          castBar: {
            abilityName: "Quasar",
            sourceIds: ["gameranbu", "bossmod-unreal", "action-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["final-fantasy-insider", "gameranbu", "bossmod-unreal"],
          },
        },
        {
          id: "sophia-sin-and-punishment",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sin and Punishment",
          command: "Pair one black marker with one white marker",
          see: "Black and white circles appear over party members",
          detail:
            "Make two opposite-color pairs and keep the pairs apart. Failing the pair check applies a damaging debuff.",
          cues: ["stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gameranbu", "bossmod-unreal"],
          },
        },
        {
          id: "sophia-daughter-beam",
          type: "mechanic",
          placement: "support",
          mechanicName: "Light Dew",
          command: "Find the daughter and move out of her beam lane",
          see: "Sophia's lower face disappears, then appears at an arena edge",
          detail:
            "The daughter's straight beam covers a broad lane and can overlap the later scale movement. Keep the camera wide enough to find her.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["final-fantasy-insider", "gameranbu", "bossmod-unreal"],
          },
        },
        {
          id: "sophia-demiurges",
          type: "mechanic",
          placement: "support",
          mechanicName: "Demiurges",
          command: "Kill the healer, then lancer, then paladin",
          see: "Cloudy Heavens makes Sophia untargetable and the three Demiurges appear",
          detail:
            "The healer's healing and confusion are the immediate priority; keep the lancer's ice puddle to an edge before finishing the paladin.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["final-fantasy-insider", "bossmod-unreal"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "duty-data",
      title: "FFXIV game data: Containment Bay P1T6 and Sophia",
      url: "https://beta.xivapi.com/api/1/sheet/ContentFinderCondition/183",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "action-data",
      title: "FFXIV game data: Sophia Quasar action",
      url: "https://beta.xivapi.com/api/1/sheet/Action/32161",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gameranbu",
      title: "Sophia (Normal) strategy and timeline",
      url: "https://gameranbu.jp/ff14/e0cfb9fa73ca0c785966",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "final-fantasy-insider",
      title: "Warring Triad Guide: Sophia Battle (Normal)",
      url: "https://finalfaninsider.com/game-guides/warring-triad-guide/",
      kind: "article",
      author: "Candela Maldonado",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod-unreal",
      title: "BossMod: Sophia Unreal encounter implementation",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Unreal/Un3Sophia",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
