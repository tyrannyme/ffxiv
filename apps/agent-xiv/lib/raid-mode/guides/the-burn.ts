import type { EncounterGuide } from "../types";

/**
 * Covers the current Stormblood dungeon. Player-facing reactions are corroborated independently;
 * local sheets and BossMod verify the stable identity, action names, and encounter sequence.
 */
export const THE_BURN_GUIDE = {
  schemaVersion: 3,
  id: "the-burn-en-generated-1",
  dutyId: "cfc:585",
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
      id: "hedetet",
      order: 10,
      kind: "boss",
      name: "Hedetet",
      bossNameId: 7667,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Hedetet"],
            nameIds: [7667],
          },
        ],
      },
      cards: [
        {
          id: "hedetet-shardfall-dissonance",
          type: "lead",
          placement: "lead",
          mechanicName: "Shardfall → Dissonance",
          command: "Hide behind a crystal, then move to the boss",
          see: "Shardfall resolves while crystals surround Hedetet",
          detail:
            "The crystal blocks Shardfall. Dissonance follows as a donut, so leave the crystal and get under Hedetet before it resolves.",
          cues: ["sequence", "donut"],
          castActionIds: [12689, 12690],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "nyacchi", "bossmod"],
          },
        },
        {
          id: "hedetet-hailfire",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hailfire",
          command: "If marked, hide behind a crystal",
          see: "A player receives the Hailfire target marker",
          detail:
            "Use an intact crystal as line of sight. Crystals are also needed for Shardfall, so do not destroy one with a marked Shardstrike circle.",
          cues: ["line-stack"],
          castActionIds: [12692, 12693, 12697],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["tavern", "nyacchi", "bossmod"],
          },
        },
      ],
    },
    {
      id: "defective-drone",
      order: 20,
      kind: "boss",
      name: "defective drone",
      bossNameId: 7669,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["defective drone"],
            nameIds: [7669],
          },
        ],
      },
      cards: [
        {
          id: "defective-drone-full-throttle",
          type: "lead",
          placement: "lead",
          mechanicName: "Full Throttle lanes",
          command: "Move into a lane with no charge indicator",
          see: "The drone moves to the edge and machines show charge counts",
          detail:
            "Charged machines and the drone dash through their lanes. On the later pattern, also avoid the Rock Biter's wide line and kill the Repurposed Dreadnaught promptly.",
          cues: ["lane", "adds"],
          castActionIds: [11637, 11638, 11640],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "nyacchi", "bossmod"],
          },
        },
        {
          id: "defective-drone-residue",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aetherochemical Residue",
          command: "Drop your puddle at the edge, then leave it",
          see: "A player receives the sludge target marker",
          detail:
            "The impact leaves a persistent puddle that inflicts Sludge and Leaden; keep the center usable for charge lanes.",
          cues: ["poison"],
          castActionIds: [11636],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "bossmod"],
          },
        },
      ],
    },
    {
      id: "mist-dragon",
      order: 30,
      kind: "boss",
      name: "mist dragon",
      bossNameId: 7672,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["mist dragon"],
            nameIds: [7672],
          },
        ],
      },
      cards: [
        {
          id: "mist-dragon-vaporize",
          type: "lead",
          placement: "lead",
          mechanicName: "Vaporize / Cold Fog",
          command: "Kill Draconic Regards; do not hit the central mist",
          see: "The dragon becomes mist and three tethered Draconic Regards appear",
          detail:
            "Cold Fog grows from the center until the Regards are dead. Attacking the Mist Dragon's misty form causes a counterattack that traps the attacker in ice.",
          cues: ["adds", "sequence"],
          castActionIds: [12608, 12609, 12610],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "nyacchi", "bossmod"],
          },
        },
        {
          id: "mist-dragon-deep-fog",
          type: "mechanic",
          placement: "support",
          mechanicName: "Deep Fog",
          command: "Circle the edge; dodge when the dragon appears",
          see: "The arena fogs over and the dragon leaves the arena",
          detail:
            "Do not chase damage. The dragon makes two wide passes; its telegraph becomes visible only at close range. A hit can freeze you in an ice block.",
          cues: ["lane", "sequence"],
          castActionIds: [12615, 12616, 12617],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "nyacchi", "bossmod"],
          },
        },
        {
          id: "mist-dragon-touchdown",
          type: "mechanic",
          placement: "support",
          mechanicName: "Touchdown",
          command: "Free ice-blocked allies and leave the impact",
          see: "A ground proximity marker appears after the fog passes",
          detail:
            "Move to the opposite side of the marked landing point before the dragon returns.",
          cues: ["proximity"],
          castActionIds: [12618],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Burn",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Burn",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tavern",
      title: "The Burn Dungeon Guide",
      url: "https://eorzeantavern.com/the-burn/",
      kind: "article",
      author: "Eorzean Tavern",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "nyacchi",
      title: "The Burn guide (Japanese)",
      url: "https://www.nyacchi.com/the-burn/",
      kind: "article",
      author: "Nyacchi",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "The Burn",
      url: "https://ffxiv.gamerescape.com/wiki/The_Burn",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Burn modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Dungeon/D13TheBurn",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
