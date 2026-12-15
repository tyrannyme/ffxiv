import type { EncounterGuide } from "../types";

/**
 * Encounter identity and action IDs are verified against current game data and BossMod; visible
 * priority is synthesized from current guides.
 */
export const WORQOR_ZORMOR_GUIDE = {
  schemaVersion: 3,
  id: "worqor-zormor-en-generated-1",
  dutyId: "cfc:824",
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
      id: "ryoqor-terteh",
      order: 10,
      kind: "boss",
      name: "Ryoqor Terteh",
      bossNameId: 12699,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Ryoqor Terteh"],
            nameIds: [12699],
          },
        ],
      },
      cards: [
        {
          id: "ryoqor-frozen-adds",
          type: "lead",
          placement: "lead",
          mechanicName: "Fluffle Up → Cold Feat",
          command: "Stand in the frozen add's later AoE, then swap",
          see: "Two of the add casts freeze after Ryoqor tethers them",
          detail:
            "The unfrozen Rorrloh or Qorrloh Teh resolve first. Use the delayed frozen add's danger zone as the first safe spot, then move into the space the unfrozen adds just cleared.",
          cues: ["sequence", "adds"],
          castActionIds: [36265, 36266, 36270, 36271],
          castBar: {
            abilityName: "Fluffle Up",
            followupAbilityNames: ["Cold Feat"],
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
        {
          id: "ryoqor-snowscoop-spread",
          type: "mechanic",
          placement: "support",
          mechanicName: "Snowscoop",
          command: "Use the second line set, then move into the first",
          see: "Snowballs at the arena edge prepare two line volleys",
          detail:
            "Sparkling Sprinkling marks every player during this sequence. Keep your spread circle away from the party while moving between the two line sets.",
          cues: ["lane", "spread"],
          castActionIds: [36275, 36278, 36713],
          castBar: {
            abilityName: "Snowscoop",
            followupAbilityNames: ["Sparkling Sprinkling"],
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "kahderyor",
      order: 20,
      kind: "boss",
      name: "Kahderyor",
      bossNameId: 12703,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Kahderyor"],
            nameIds: [12703],
          },
        ],
      },
      cards: [
        {
          id: "kahderyor-crystal-shots",
          type: "lead",
          placement: "lead",
          mechanicName: "Wind Shot / Earthen Shot",
          command: "Wind: stack inside crystals. Earth: spread outside.",
          see: "Each player receives a marker while crystal debris remains",
          detail:
            "Wind Shot pairs player donuts with the crystals' safe inner circles, so share one crystal safe spot. Earthen Shot makes the crystals dangerous nearby and gives each player a circle, so spread away from debris and allies.",
          cues: ["donut", "spread"],
          castActionIds: [36284, 36296, 36283, 36295],
          castBar: {
            abilityName: "Wind Shot",
            alternateAbilityNames: ["Earthen Shot"],
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
        {
          id: "kahderyor-gaze-in-out",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sharpened Sights",
          command: "Resolve the circle or donut, then look away",
          see: "A gaze ring starts closing toward Kahderyor",
          detail:
            "Stalagmite Circle is a point-blank AoE; Cyclonic Ring is a donut. Once in the matching safe space, turn away before the gaze reaches the boss.",
          cues: ["donut", "sequence"],
          castActionIds: [36287, 36288, 36289, 36297],
          castBar: {
            abilityName: "Sharpened Sights",
            followupAbilityNames: ["Stalagmite Circle", "Cyclonic Ring"],
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
      ],
    },
    {
      id: "gurfurlur",
      order: 30,
      kind: "boss",
      name: "Gurfurlur",
      bossNameId: 12705,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Gurfurlur"],
            nameIds: [12705],
          },
        ],
      },
      cards: [
        {
          id: "gurfurlur-stonework",
          type: "lead",
          placement: "lead",
          mechanicName: "Stonework",
          command: "Read the tablet before choosing your safe square",
          see: "An elemental tablet appears at the edge of the arena",
          detail:
            "Water knocks from its side, earth expands in square waves and then spreads players, and wind knocks from the center into tornadoes. In the water-and-earth combination, let water push you into the first earth square after it clears.",
          cues: ["knockback", "sequence"],
          castActionIds: [36301, 36302, 36303, 36304, 36305, 36306, 36307, 36310, 39074],
          castBar: {
            abilityName: "Stonework",
            sourceIds: ["icy-veins", "game8", "nowff14", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "nowff14", "bossmod"],
          },
        },
        {
          id: "gurfurlur-arcane-stomp",
          type: "mechanic",
          placement: "support",
          mechanicName: "Arcane Stomp",
          command: "Intercept every orb before it reaches Gurfurlur",
          see: "Orbs begin moving inward from the arena edge",
          detail:
            "Each orb grants a damage-up stack to whichever actor collects it. Take the orbs yourself rather than allowing the boss to be empowered before Enduring Glory.",
          cues: ["adds", "raidwide"],
          castActionIds: [36319, 36321, 36322, 36320],
          castBar: {
            abilityName: "Arcane Stomp",
            followupAbilityNames: ["Enduring Glory"],
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cfc-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Worqor Zormor Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/worqor-zormor-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      revision: "2024-06-30",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Worqor Zormor",
      url: "https://ffxiv.consolegameswiki.com/wiki/Worqor_Zormor",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "Worqor Zormor strategy and map",
      url: "https://game8.jp/ff14/621917",
      kind: "article",
      author: "Game8",
      revision: "2026-03-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "nowff14",
      title: "Worqor Zormor dungeon guide",
      url: "https://nowff14.blogspot.com/2024/07/FF14-Worqor-Zormor.html",
      kind: "article",
      revision: "2024-08-29",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Worqor Zormor modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Dungeon/D02WorqorZormor",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
