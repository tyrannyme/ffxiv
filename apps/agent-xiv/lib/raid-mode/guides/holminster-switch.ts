import type { EncounterGuide } from "../types";

/**
 * Identity and action geometry are checked against the current local game sheets and BossMod;
 * player-facing priority is synthesized from independent dungeon guides.
 */
export const HOLMINSTER_SWITCH_GUIDE = {
  schemaVersion: 3,
  id: "holminster-switch-en-generated-1",
  dutyId: "cfc:676",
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
      id: "forgiven-dissonance",
      order: 10,
      kind: "boss",
      name: "Forgiven Dissonance",
      bossNameId: 8299,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["forgiven dissonance", "Forgiven Dissonance"],
            nameIds: [8299],
          },
        ],
      },
      cards: [
        {
          id: "dissonance-brazen-bull",
          type: "lead",
          placement: "lead",
          mechanicName: "Brazen Bull → Thumbscrew → Wooden Horse",
          command: "Use the orb-cross gap, then dodge to the boss's side",
          see: "Four orbs appear as Brazen Bull casts from the arena center",
          detail:
            "The orbs fire crossing lines. Thumbscrew then charges toward the remaining safe space, followed by a huge cone toward center; move again to either side of the boss for Wooden Horse.",
          cues: ["sequence", "lane"],
          castActionIds: [15817, 15814, 15815, 15822, 15819],
          castBar: {
            abilityName: "Brazen Bull",
            followupAbilityNames: ["Thumbscrew", "Wooden Horse"],
            sourceIds: ["pocket-guide", "cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki", "twinfinite", "bossmod"],
          },
        },
      ],
    },
    {
      id: "tesleen-the-forgiven",
      order: 20,
      kind: "boss",
      name: "Tesleen, the Forgiven",
      bossNameId: 8300,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Tesleen, the Forgiven"],
            nameIds: [8300],
          },
        ],
      },
      cards: [
        {
          id: "tesleen-fevered-flagellation",
          type: "lead",
          placement: "lead",
          mechanicName: "Fevered Flagellation",
          command: "Spread out; keep every numbered charge lane clear",
          see: "Each player receives a 1–4 marker above their head",
          detail:
            "Tesleen charges players in number order and hits anyone in each path. A loose diamond around her keeps the lanes separate; do not run through a later target's lane.",
          cues: ["sequence", "spread"],
          castActionIds: [15829, 15830],
          castBar: {
            abilityName: "Fevered Flagellation",
            sourceIds: ["pocket-guide", "cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki", "twinfinite", "bossmod"],
          },
        },
        {
          id: "tesleen-exorcise",
          type: "mechanic",
          placement: "support",
          mechanicName: "Exorcise",
          command: "Stack together in the open edge of the arena",
          see: "One player receives a stack marker as four center circles appear",
          detail:
            "Share the line stack while avoiding the four circles. The impacts leave Bleeding puddles, so choose a clear edge and move out afterward.",
          cues: ["stack", "poison"],
          castActionIds: [15826, 15827, 15828],
          castBar: {
            abilityName: "Exorcise",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "twinfinite", "bossmod"],
          },
        },
      ],
    },
    {
      id: "philia",
      order: 30,
      kind: "boss",
      name: "Philia",
      bossNameId: 8301,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Philia"],
            nameIds: [8301],
          },
        ],
      },
      cards: [
        {
          id: "philia-chain-down",
          type: "lead",
          placement: "lead",
          mechanicName: "Chain Down → Aethersup",
          command: "Kill the Iron Chain before the cone fires",
          see: "A crosshair marks a non-tank, then they become Fettered",
          detail:
            "Swap to the Iron Chain immediately to free the marked player. Aethersup repeatedly blasts a broad cone at the Fettered player and leaves a damaging area with Vulnerability Up.",
          cues: ["adds", "sequence"],
          castActionIds: [17052, 15848, 15849],
          castBar: {
            abilityName: "Chain Down",
            followupAbilityNames: ["Aethersup"],
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "bossmod"],
          },
        },
        {
          id: "philia-knout",
          type: "mechanic",
          placement: "support",
          mechanicName: "Left / Right Knout",
          command: "Move to Philia's opposite side",
          see: "Philia raises the arm named by the next Knout",
          detail:
            "The named side is covered by an over-half-room arc. Being hit stuns and knocks you in front of Philia, so use the arm tell rather than the boss's facing alone.",
          cues: ["cleave"],
          castActionIds: [15846, 15847],
          castBar: {
            abilityName: "Left Knout",
            alternateAbilityNames: ["Right Knout"],
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
        {
          id: "philia-fierce-beating",
          type: "mechanic",
          placement: "support",
          mechanicName: "Fierce Beating",
          command: "Follow the rotation through the safe wedge",
          see: "Philia moves to center as outward circles and a rotating tail cone begin",
          detail:
            "Stay out of Philia's center puddle, then keep moving around the arena as the paired circles travel outward and the rear cone rotates. Re-evaluate after each pulse instead of standing in the last safe spot.",
          cues: ["sequence", "cleave"],
          castActionIds: [15834, 15836, 15835, 15837, 15839, 15838, 15840, 15841],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "twinfinite", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "pocket-guide",
      title: "Holminster Switch (Normal)",
      url: "https://ffxiv.guide/shb/holminster-switch",
      kind: "community",
      revision: "accessed 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Holminster Switch",
      url: "https://ffxiv.consolegameswiki.com/wiki/Holminster_Switch",
      kind: "wiki",
      revision: "accessed 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "twinfinite",
      title: "FFXIV Shadowbringers: Holminster Switch Dungeon Guide",
      url: "https://twinfinite.net/guides/ffxiv-shadowbringers-holminster-switch-dungeon-guide/",
      kind: "article",
      author: "Zhiqing Wan",
      revision: "2019-06-30",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Holminster Switch modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Shadowbringers/Dungeon/D01Holminster",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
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
