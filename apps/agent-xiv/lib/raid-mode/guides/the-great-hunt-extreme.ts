import type { EncounterGuide } from "../types";

/**
 * Reaction-first guide for CFC 475 only: the four-player Extreme Rathalos
 * trial. The normal-mode guide is CFC 474 and has different party and
 * Fireball rules.
 */
export const THE_GREAT_HUNT_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-great-hunt-extreme-en-generated-1",
  dutyId: "cfc:475",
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
      id: "rathalos-extreme",
      order: 10,
      kind: "boss",
      name: "Rathalos",
      bossNameId: 7221,
      watch: {
        enterWhen: [{ type: "target", names: ["Rathalos"], nameIds: [7221] }],
      },
      cards: [
        {
          id: "watch-facing-and-hold-left-flank",
          type: "lead",
          placement: "lead",
          mechanicName: "Rathalos's wind-ups",
          command: "Watch his facing; hold the left flank when close.",
          see: "Rathalos turns toward a player, raises his tail, or rears up",
          detail:
            "Rathalos ignores enmity and picks targets independently. Sidestep any charge path; leave the rear for his two counterclockwise tail sweeps; move to a flank or behind for the frontal bite, Mangle, and Sweeping Flames. Staying at the left flank minimizes the grounded tail-sweep risk.",
          cues: ["cleave", "lane"],
          castActionIds: [10323, 10326, 10339],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["official-blog", "cgwiki", "hungrychad", "bossmod"],
          },
        },
        {
          id: "three-carts-respawn-now",
          type: "mechanic",
          placement: "support",
          mechanicName: "Three-cart limit",
          command: "Avoid a third KO; respawn immediately if you cart.",
          see: "A player is KO'd",
          detail:
            "This four-player Extreme duty ends immediately at three total KOs. Choosing to return lets the player rejoin at full health without Weakness, so do not wait for a raise unless the immediate situation makes that safer.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad"],
          },
        },
        {
          id: "garula-mount-hide-behind-corpse",
          type: "mechanic",
          placement: "support",
          mechanicName: "Garula → King of the Skies",
          command: "Mount Rathalos, kill Garula, then hide behind its corpse.",
          see: "Garula enters as Rathalos becomes mountable",
          detail:
            "One player completes the Active Time Maneuver while the party kills and faces Garula away. Its cleave can hit the mounted player. When Rathalos leaves, use the Garula corpse as line-of-sight cover for King of the Skies or the party wipes.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            tank: "Pick up Garula immediately and face its cleave away from the party and mount.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "scalebound-use-mega-potions",
          type: "mechanic",
          placement: "support",
          mechanicName: "Scalebound",
          command: "Use Mega Potions before low HP becomes lethal.",
          see: "The arena burns and Rathalos takes flight",
          detail:
            "In the flying phase, ordinary healing received becomes zero; each player has only ten Mega Potions. Shields still work, and healers can Esuna Burns or poison, but cannot restore party HP through Scalebound.",
          cues: ["poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["official-blog", "cgwiki", "hungrychad"],
          },
        },
        {
          id: "down-counter-tail-window",
          type: "mechanic",
          placement: "support",
          mechanicName: "Down Counter",
          command: "Use GCD attacks; burst the tail when Rathalos falls.",
          see: "The flying-phase Down Counter fills and Rathalos is knocked down",
          detail:
            "Only global-cooldown attacks fill the gauge. Rathalos is durable in the air but vulnerable while down; breaking the exposed tail removes about 30% of his maximum HP and ends that down window immediately.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "flying-fireball-stack-and-move",
          type: "mechanic",
          placement: "support",
          mechanicName: "Fireball trio",
          command: "Stack for each Fireball, then leave its flame puddle.",
          see: "A stack marker appears during flying phase",
          detail:
            "Extreme Fireball is three consecutive shared hits, unlike the grounded marked-player Fireball. Share each impact, move clear of the persistent Burns puddle, and use a Mega Potion as needed; a tank may instead solo with planned mitigation.",
          cues: ["stack", "poison"],
          castActionIds: [10335, 11530],
          castBar: {
            abilityName: "Fireball",
            sourceIds: ["cgwiki", "bossmod", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "eorzean-tavern", "bossmod", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "official-blog",
      title: "The Great Hunt is On",
      url: "https://na.finalfantasyxiv.com/blog/002441.html",
      kind: "official",
      author: "FINAL FANTASY XIV Community Team",
      revision: "Patch 4.36",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Great Hunt (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Great_Hunt_(Extreme)",
      kind: "wiki",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hungrychad",
      title: "Rathalos (Extreme) Guide – Final Fantasy XIV",
      url: "https://www.hungrychad.com/2020/01/final-fantasy-xiv-rathalos-extreme-guide.html",
      kind: "article",
      author: "Chad",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Great Hunt (Extreme) Guide – Rathalos EX Mechanics",
      url: "https://eorzeantavern.com/great-hunt-extreme/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Great Hunt (Extreme)",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Extreme/Ex5Rathalos.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 475, Rathalos, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
