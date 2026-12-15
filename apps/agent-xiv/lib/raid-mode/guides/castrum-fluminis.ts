import type { EncounterGuide } from "../types";

/** Reaction-first guide for Stormblood's level 70 story trial. */
export const CASTRUM_FLUMINIS_GUIDE = {
  schemaVersion: 3,
  id: "castrum-fluminis-en-generated-1",
  dutyId: "cfc:537",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "tsukuyomi",
      order: 10,
      kind: "boss",
      name: "Tsukuyomi",
      bossNameId: 7225,
      watch: {
        enterWhen: [{ type: "target", names: ["Tsukuyomi"], nameIds: [7225] }],
        phases: [
          {
            id: "tsukuyomi-opening",
            order: 1,
            name: "Tsukuyomi",
            enterWhen: [{ type: "target", names: ["Tsukuyomi"], nameIds: [7225] }],
          },
          {
            id: "specters",
            order: 2,
            name: "Suffering",
            enterWhen: [{ type: "cast", actionIds: [11207] }],
          },
          {
            id: "tsukuyomi-return",
            order: 3,
            name: "Tsukuyomi",
            enterWhen: [{ type: "cast", actionIds: [11246] }],
          },
        ],
      },
      cards: [
        {
          id: "zashiki-asobi-fan-order",
          type: "lead",
          placement: "lead",
          mechanicName: "Zashiki-asobi",
          command: "Wait by a late fan, then move into the center.",
          see: "A center fan appears, then fans circle the arena",
          detail:
            "The fans explode in their spawn order. Stand near a late edge fan, avoid each marked circle, and take the center once its first explosion clears.",
          cues: ["sequence"],
          castActionIds: [11205],
          castBar: {
            abilityName: "Zashiki-asobi",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
        {
          id: "midnight-haze-kill-pair",
          type: "mechanic",
          placement: "support",
          mechanicName: "Midnight Haze",
          command: "Kill both clouds before they meet.",
          see: "Two tethered cloud adds spawn on opposite sides",
          detail:
            "They must die before they collide or finish To Ashes. Spread damage across both while they move together, then finish them promptly.",
          cues: ["adds"],
          castActionIds: [11201, 11204],
          castBar: {
            abilityName: "Midnight Haze",
            followupAbilityNames: ["To Ashes"],
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
        {
          id: "specters-suffering-gauge",
          type: "mechanic",
          placement: "support",
          mechanicName: "Suffering",
          command: "Burn each specter immediately.",
          see: "Nightbloom stuns the party and spectral enemies appear",
          detail:
            "The Suffering gauge rises throughout this phase. Clear every wave quickly; a full gauge wipes, and its final damage scales with its value.",
          cues: ["adds", "raidwide"],
          castActionIds: [11207],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
        {
          id: "selenomancy-change-sides",
          type: "mechanic",
          placement: "support",
          mechanicName: "Selenomancy",
          command: "Change color before five stacks.",
          see: "The platform splits into light and dark halves",
          detail:
            "Stay on the new color until its next moon-stack tick to reset your old stacks. Change around three stacks so another mechanic does not trap you on a lethal side.",
          cues: ["sequence"],
          castActionIds: [11213],
          castBar: {
            abilityName: "Selenomancy",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
        {
          id: "lunacy-stack-all-hits",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lunacy",
          command: "Stack and stay stacked for every hit.",
          see: "A player receives the stack marker",
          detail:
            "Lunacy hits repeatedly, including two quick follow-ups after a brief pause. Keep the party together until the sequence ends.",
          cues: ["stack", "sequence"],
          castActionIds: [11228],
          castBar: {
            abilityName: "Lunacy",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
        {
          id: "dark-bright-blade-safe-side",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Dark Blade / Bright Blade",
          command: "Move to the sword's safe side.",
          see: "Tsukuyomi readies a dark or bright sword cleave",
          detail:
            "Each blade covers slightly more than half the arena. Read which side its wide cleave will strike and leave that side before it resolves.",
          cues: ["cleave"],
          castActionIds: [11226, 11227],
          castBar: {
            abilityName: "Dark Blade",
            alternateAbilityNames: ["Bright Blade"],
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Castrum Fluminis",
      url: "https://ffxiv.consolegameswiki.com/wiki/Castrum_Fluminis",
      kind: "wiki",
      revision: "oldid 1435558",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Castrum Fluminis — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/castrum-fluminis",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV client sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/master/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
