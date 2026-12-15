import type { EncounterGuide } from "../types";

/**
 * Current duty identity, target IDs, and objective order are game-data backed; live tracking
 * behavior still needs confirmation.
 */
export const DUN_SCAITH_GUIDE = {
  schemaVersion: 3,
  id: "dun-scaith-en-generated-1",
  dutyId: "cfc:220",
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
      id: "deathgaze-hollow",
      order: 10,
      kind: "boss",
      name: "Deathgaze Hollow",
      bossNameId: 5507,
      watch: {
        objectiveIndex: 0,
        enterWhen: [{ type: "target", names: ["Deathgaze Hollow"], nameIds: [5507] }],
      },
      cards: [
        {
          id: "deathgaze-void-death",
          type: "lead",
          placement: "lead",
          mechanicName: "Void Death",
          command: "Run from the center until the pull ends.",
          see: "A red-black void zone opens at the ship's center",
          detail:
            "It pulls twice before the central explosion kills players still caught inside. Surecast or Arm's Length can negate the pull, but do not stop after the first pull.",
          cues: ["push"],
          castBar: {
            abilityName: "Void Death",
            sourceIds: ["console-wiki", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pocket-guide", "ravens-reminders"],
          },
        },
        {
          id: "deathgaze-void-aero-iv",
          type: "mechanic",
          placement: "support",
          mechanicName: "Void Aero IV",
          command: "Stand behind an ice crystal for the knockback.",
          see: "Ice crystals land on one side before a ship-wide knockback",
          detail:
            "The knockback can throw you off the unrailed deck. Put the crystal between yourself and Deathgaze; knockback immunity is the fallback if you cannot reach one.",
          cues: ["knockback"],
          castBar: {
            abilityName: "Void Aero IV",
            sourceIds: ["console-wiki", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pocket-guide", "ravens-reminders"],
          },
        },
        {
          id: "deathgaze-void-death-iv",
          type: "mechanic",
          placement: "support",
          mechanicName: "Void Death IV",
          command: "Leave every dark floor square.",
          see: "Deathgaze begins Void Death IV as gray squares cover the deck",
          detail:
            "The squares are harmless beforehand, then kill anyone standing on one when the cast finishes.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Void Death IV",
            sourceIds: ["console-wiki", "pocket-guide"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pocket-guide", "ravens-reminders"],
          },
        },
      ],
    },
    {
      id: "ferdiad-hollow",
      order: 20,
      kind: "boss",
      name: "Ferdiad Hollow",
      bossNameId: 5509,
      watch: {
        objectiveIndex: 2,
        enterWhen: [{ type: "target", names: ["Ferdiad Hollow"], nameIds: [5509] }],
      },
      cards: [
        {
          id: "ferdiad-debilitator-flameflow",
          type: "lead",
          placement: "lead",
          mechanicName: "Debilitator and Flameflow",
          command: "Flip puddles to the opposite debuff color.",
          see: "Everyone gets a fire or water resistance-down debuff and colored puddles appear",
          detail:
            "With Fire Resistance Down, make every puddle blue; with Water Resistance Down, make every puddle red. Flameflow's raid damage rises for every puddle left wrong.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pocket-guide", "ravens-reminders"],
          },
        },
        {
          id: "ferdiad-wormhole",
          type: "mechanic",
          placement: "support",
          mechanicName: "Wormhole",
          command: "Blue tether: away. Yellow tether: underneath.",
          see: "A colored Atomos tethers to a blue ball or yellow ring",
          detail:
            "Use the other Atomos of that same color: avoid its large blue-circle attack, or stand under its yellow-donut attack. With two tethers, use the safe gap between blue circles; a yellow tether still points to its same-color partner.",
          cues: ["donut", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pocket-guide", "ravens-reminders"],
          },
        },
      ],
    },
    {
      id: "scathach",
      order: 30,
      kind: "boss",
      name: "Scathach",
      bossNameId: 5515,
      watch: {
        objectiveIndex: 4,
        enterWhen: [{ type: "target", names: ["Scathach"], nameIds: [5515] }],
      },
      cards: [
        {
          id: "scathach-shadow-links",
          type: "lead",
          placement: "lead",
          mechanicName: "Shadow Links",
          command: "Stop moving until the dark floor clears.",
          see: "The message says shadows gather and the floor turns dark",
          detail:
            "Movement, including movement attacks, calls up shadow hands that slow and bleed you. Resume only after the floor clears.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pocket-guide", "ravens-reminders"],
          },
        },
        {
          id: "scathach-connla",
          type: "mechanic",
          placement: "support",
          mechanicName: "Connla",
          command: "Take Connla away from Scathach and kill it.",
          see: "A proximity hit leaves a Connla add near Scathach",
          detail:
            "If Connla reaches Scathach, they tether and her damage increases; leaving the add alive can wipe the raid.",
          cues: ["adds", "proximity"],
          roleNotes: {
            tank: "Pick up Connla and keep it separated from Scathach.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pocket-guide", "ravens-reminders"],
          },
        },
        {
          id: "scathach-cocoon-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cocoon of Light",
          command: "Kill the adds and fill each tower.",
          see: "Scathach becomes a cocoon as adds and floor towers appear",
          detail:
            "The adds must die before Scathach emerges, and each tower needs a player to prevent raid-wide damage.",
          cues: ["adds", "stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pocket-guide", "ravens-reminders"],
          },
        },
      ],
    },
    {
      id: "diabolos",
      order: 40,
      kind: "boss",
      name: "Diabolos",
      bossNameId: 2564,
      watch: {
        objectiveIndex: 5,
        enterWhen: [{ type: "target", names: ["Diabolos"], nameIds: [2564] }],
      },
      cards: [
        {
          id: "diabolos-lifegate",
          type: "lead",
          placement: "lead",
          mechanicName: "Lifegate and Deathgates",
          command: "Burn Lifegate; kill every Deathgate immediately.",
          see: "Diabolos leaves and a central Lifegate appears with side Deathgates",
          detail:
            "The Lifegate must be defeated repeatedly to stop the wipe. Deathgates summon adds if ignored, so switch to them as they spawn before returning to the Lifegate.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pocket-guide", "ravens-reminders"],
          },
        },
      ],
    },
    {
      id: "diabolos-hollow",
      order: 50,
      kind: "boss",
      name: "Diabolos Hollow",
      bossNameId: 5526,
      watch: {
        objectiveIndex: 6,
        enterWhen: [{ type: "target", names: ["Diabolos Hollow"], nameIds: [5526] }],
      },
      cards: [
        {
          id: "diabolos-hollow-diabolic-gate",
          type: "lead",
          placement: "lead",
          mechanicName: "Diabolic Gate",
          command: "Enter the glowing gate and kill Shadow Dahak.",
          see: "A large central Diabolic Gate opens with a glowing circle",
          detail:
            "Send a group through while the rest kill the outside Deathgates. Failure to kill the add inside wipes the raid; the portal arena's outer edge is lethal.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pocket-guide", "ravens-reminders"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-wiki",
      title: "Dun Scaith",
      url: "https://ffxiv.consolegameswiki.com/wiki/Dun_Scaith",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "Dun Scaith (Normal)",
      url: "https://ffxiv.guide/hw/dun-scaith",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ravens-reminders",
      title: "Dun Scaith",
      url: "https://ravensreminders.com/tldrguide/dun-scaith/",
      kind: "article",
      author: "Raven's Reminders",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and InstanceContentTextData",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
