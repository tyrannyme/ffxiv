import type { EncounterGuide } from "../types";

/**
 * Covers the post-6.1 four-player duty. Legacy eight-player cannon and mass-pull strategies are
 * intentionally excluded.
 */
export const CASTRUM_MERIDIANUM_GUIDE = {
  schemaVersion: 3,
  id: "castrum-meridianum-en-generated-1",
  dutyId: "cfc:15",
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
      id: "the-black-eft",
      order: 10,
      kind: "boss",
      name: "The Black Eft",
      bossNameId: 557,
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["The Black Eft"], nameIds: [557] }],
      },
      cards: [
        {
          id: "black-eft-magitek-ray",
          type: "lead",
          placement: "lead",
          mechanicName: "High-powered Magitek Ray",
          command: "Leave the boss's front before the cast ends.",
          see: "The Black Eft glows and aims forward without a floor telegraph",
          detail:
            "This is a long, narrow frontal line with no standard ground marker. The tank should keep the boss pointed away from the party; everyone should still read its facing when the cast begins.",
          cues: ["lane", "cleave"],
          castActionIds: [28773],
          castBar: {
            abilityName: "High-powered Magitek Ray",
            sourceIds: ["xivapi-actions", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzea-tavern", "xivapi-actions", "bossmod"],
          },
        },
        {
          id: "black-eft-request-assistance",
          type: "mechanic",
          placement: "support",
          mechanicName: "Request Assistance",
          command: "Grab the adds; burn every wave with AoE.",
          see: "Imperial soldiers enter around the arena",
          detail:
            "The boss calls several waves, with magitek colossi joining later waves. The tank should collect them so the party can cleave them down before the next raidwide.",
          cues: ["adds"],
          roleNotes: {
            tank: "Pick up each new wave before it reaches the healer.",
          },
          castActionIds: [28774],
          castBar: {
            abilityName: "Request Assistance",
            sourceIds: ["xivapi-actions", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzea-tavern", "xivapi-actions", "bossmod"],
          },
        },
        {
          id: "black-eft-incendiary-support",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Incendiary Support",
          command: "Mitigate and heal through all three hits.",
          see: "A three-hit party-wide attack begins",
          cues: ["raidwide"],
          roleNotes: {
            healer: "Do not treat the first hit as the end of the attack.",
          },
          castActionIds: [29268, 29269],
          castBar: {
            abilityName: "Incendiary Support",
            sourceIds: ["xivapi-actions", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzea-tavern", "xivapi-actions", "bossmod"],
          },
        },
      ],
    },
    {
      id: "magitek-vanguard-f1",
      order: 20,
      kind: "boss",
      name: "Magitek Vanguard F-1",
      bossNameId: 2116,
      watch: {
        objectiveIndex: 3,
        enterWhen: [
          {
            type: "target",
            names: ["Magitek Vanguard F-1"],
            nameIds: [2116],
          },
        ],
      },
      cards: [
        {
          id: "vanguard-hypercharge-ring",
          type: "lead",
          placement: "lead",
          mechanicName: "Hypercharge",
          command: "Move into the narrow ring around the boss.",
          see: "The boss moves center as an inner circle and outer donut form",
          detail:
            "The only safe band is just outside the inner circle and inside the outer donut. Do not stand directly under the boss or retreat to the arena edge.",
          cues: ["donut"],
          castActionIds: [28780, 28781, 28782],
          castBar: {
            abilityName: "Hypercharge",
            sourceIds: ["xivapi-actions", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzea-tavern", "xivapi-actions", "bossmod"],
          },
        },
        {
          id: "vanguard-thermobaric-strike",
          type: "mechanic",
          placement: "support",
          mechanicName: "Thermobaric Strike",
          command: "Run to the corner opposite the flare.",
          see: "A proximity flare appears in one corner",
          detail:
            "Distance reduces Thermobaric Charge damage. Start moving during the boss's cast rather than waiting for the corner flare to resolve.",
          cues: ["proximity"],
          castActionIds: [28778, 28779],
          castBar: {
            abilityName: "Thermobaric Strike",
            followupAbilityNames: ["Thermobaric Charge"],
            sourceIds: ["xivapi-actions", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzea-tavern", "xivapi-actions", "bossmod"],
          },
        },
      ],
    },
    {
      id: "livia-sas-junius",
      order: 30,
      kind: "boss",
      name: "Livia sas Junius",
      bossNameId: 2118,
      watch: {
        objectiveIndex: 5,
        enterWhen: [
          {
            type: "target",
            names: ["Livia sas Junius"],
            nameIds: [2118],
          },
        ],
      },
      cards: [
        {
          id: "livia-infinite-reach",
          type: "lead",
          placement: "lead",
          mechanicName: "Infinite Reach",
          command: "Wait on a later set, then follow cleared space.",
          see: "Four line-and-circle patterns appear one after another",
          detail:
            "The four sets resolve in the order they appeared. Stand on a later telegraph, move into the first set as it clears, then keep following the newly cleared space.",
          cues: ["sequence", "lane"],
          castActionIds: [28791, 28793, 28794],
          castBar: {
            abilityName: "Infinite Reach",
            sourceIds: ["xivapi-actions", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzea-tavern", "xivapi-actions", "bossmod"],
          },
        },
        {
          id: "livia-roundhouse",
          type: "mechanic",
          placement: "support",
          mechanicName: "Roundhouse",
          command: "Move out, then return to center.",
          see: "A center circle appears before circles fill the outer edge",
          detail:
            "Leave the first point-blank circle, then step into the center as soon as it resolves so the delayed outer circles miss you.",
          cues: ["sequence"],
          castActionIds: [28786, 29163, 28787],
          castBar: {
            abilityName: "Roundhouse",
            sourceIds: ["xivapi-actions", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzea-tavern", "xivapi-actions", "bossmod"],
          },
        },
        {
          id: "livia-thermobaric-combinations",
          type: "mechanic",
          placement: "support",
          mechanicName: "Thermobaric Strike combinations",
          command: "Take the open edge or lane, then swap inward.",
          see: "Two or four outer proximity flares appear with another pattern",
          detail:
            "Two flares: take an edge gap left by Stunning Sweep, then move inward after the circles resolve. Four flares: stand between Angry Salamander's lines, then move to center after the cross resolves.",
          cues: ["proximity", "sequence"],
          castActionIds: [29357, 29356, 28789, 29164, 28790, 28795, 28797],
          castBar: {
            abilityName: "Thermobaric Strike",
            followupAbilityNames: ["Stunning Sweep", "Angry Salamander"],
            sourceIds: ["xivapi-actions", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzea-tavern", "xivapi-actions", "bossmod"],
          },
        },
        {
          id: "livia-artificial-boost",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Artificial Boost",
          command: "Burst the boss; heal and mitigate every pulse.",
          see: "Livia reaches low health and gains a defense boost",
          detail:
            "Artificial Plasma becomes a repeated multi-hit raidwide until Livia dies. Save enough healing and mitigation to cover the sequence while the party finishes her.",
          cues: ["raidwide"],
          castActionIds: [29354, 29352, 29353],
          castBar: {
            abilityName: "Artificial Boost",
            followupAbilityNames: ["Artificial Plasma"],
            sourceIds: ["xivapi-actions", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzea-tavern", "xivapi-actions", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "xivapi-cfc",
      title: "XIVAPI v2: ContentFinderCondition row 15",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/15?fields=Name,ContentType.Name,ClassJobLevelRequired,ItemLevelRequired,Image,TerritoryType",
      kind: "game-data",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-bnpc",
      title: "XIVAPI v2: Castrum Meridianum BNpcName rows",
      url: "https://v2.xivapi.com/api/sheet/BNpcName?rows=557,2116,2118&fields=Singular",
      kind: "game-data",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-actions",
      title: "XIVAPI v2: included Castrum Meridianum Action rows",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=28033,28773,28774,28778,28779,28780,28781,28782,28786,28787,28789,28790,28791,28793,28794,28795,28797,29163,29164,29268,29269,29352,29353,29354,29356,29357&fields=Name,Cast100ms",
      kind: "game-data",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Castrum Meridianum",
      url: "https://ffxiv.consolegameswiki.com/wiki/Castrum_Meridianum",
      kind: "wiki",
      revision: "oldid 1435561",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Castrum Meridianum — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/castrum-meridianum",
      kind: "article",
      author: "Thonky",
      revision: "post-patch 6.1 guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzea-tavern",
      title: "Castrum Meridianum Dungeon Guide — Bosses, Mechanics & Unlock",
      url: "https://eorzeantavern.com/castrum-meridianum/",
      kind: "article",
      author: "Eorzea Tavern",
      revision: "retrieved current four-player version",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Castrum Meridianum modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D13CastrumMeridianum",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
