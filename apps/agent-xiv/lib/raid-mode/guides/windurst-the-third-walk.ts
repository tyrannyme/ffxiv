import type { EncounterGuide } from "../types";

/** Covers Windurst: The Third Walk's alliance-wipe checks. */
export const WINDURST_THE_THIRD_WALK_GUIDE = {
  schemaVersion: 3,
  id: "windurst-the-third-walk-en-generated-1",
  dutyId: "cfc:1117",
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
      id: "shantotto-the-demon",
      order: 10,
      kind: "boss",
      name: "Shantotto the Demon",
      bossNameId: 14778,
      watch: {
        enterWhen: [{ type: "target", names: ["Shantotto the Demon"], nameIds: [14778] }],
      },
      cards: [
        {
          id: "diagrammatic-doorway-follow-ley-line-order",
          type: "lead",
          placement: "lead",
          mechanicName: "Diagrammatic Doorway",
          command: "Memorize the tether order; follow each ley line.",
          see: "Shantotto tethers to several ley lines before jumping",
          detail:
            "Each tethered ley line resolves a donut in that shown order. Stay with Shantotto through the jumps, then leave the final ley line for Localized Blizzard and spread for the following player circles.",
          cues: ["sequence", "donut"],
          castActionIds: [50200, 50201, 50202, 50203, 50204],
          castBar: {
            abilityName: "Diagrammatic Doorway",
            followupAbilityNames: ["Circumscribed Fire", "Localized Blizzard"],
            sourceIds: ["icy-veins", "nowff14"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "nowff14", "bossmod"],
          },
        },
        {
          id: "aero-dynamics-use-cliffs-as-stoppers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aero Dynamics",
          command: "Use a cliff to stop your marked knockback.",
          see: "A countdown and directional arrow appear after stone cliffs rise",
          detail:
            "Set up against the north or south stone cliffs before the push. The wrong landing can send you over the edge; move promptly afterward for Groundbreaking Quake's surviving gap.",
          cues: ["knockback", "sequence"],
          castActionIds: [50198, 50199, 50382],
          castBar: {
            abilityName: "Aero Dynamics",
            sourceIds: ["icy-veins", "nowff14"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "nowff14", "bossmod"],
          },
        },
      ],
    },
    {
      id: "alexander-resurrected",
      order: 20,
      kind: "boss",
      name: "Alexander Resurrected",
      bossNameId: 14529,
      watch: {
        enterWhen: [{ type: "target", names: ["Alexander Resurrected"], nameIds: [14529] }],
      },
      cards: [
        {
          id: "perfect-defense-kill-systems-and-swap-off-reflect",
          type: "lead",
          placement: "lead",
          mechanicName: "Perfect Defense",
          command: "Kill all four systems; swap off reflective ones.",
          see: "Alexander becomes invulnerable and four Gordius Systems spawn",
          detail:
            "This is the alliance damage check: defeat every Gordius System before its gauge fills. A system's Karmic Shielding temporarily makes it immune and reflects damage, so change targets until that effect ends.",
          cues: ["adds", "raidwide"],
          castActionIds: [50149, 50686],
          castBar: {
            abilityName: "Perfect Defense",
            followupAbilityNames: ["Karmic Shielding"],
            sourceIds: ["icy-veins", "nowff14"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "nowff14", "bossmod"],
          },
        },
        {
          id: "radiant-sacrament-step-into-first-columns",
          type: "mechanic",
          placement: "support",
          mechanicName: "Radiant Sacrament",
          command: "Wait by a late column, then step into it.",
          see: "Square floor telegraphs begin resolving down columns",
          detail:
            "The first columns fire before returning. Start beside a late, untelegraphed column and move into the first cleared squares rather than crossing the active grid.",
          cues: ["sequence"],
          castActionIds: [50140, 50141],
          castBar: {
            abilityName: "Radiant Sacrament",
            sourceIds: ["icy-veins", "nowff14"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "nowff14", "bossmod"],
          },
        },
      ],
    },
    {
      id: "promathia",
      order: 30,
      kind: "boss",
      name: "Promathia",
      bossNameId: 14779,
      watch: {
        enterWhen: [{ type: "target", names: ["Promathia"], nameIds: [14779] }],
      },
      cards: [
        {
          id: "false-genesis-kill-your-receptacle-then-help",
          type: "lead",
          placement: "lead",
          mechanicName: "False Genesis",
          command: "Kill your Memory Receptacle, then help other islands.",
          see: "The arena splits into three islands and Memory Receptacles spawn",
          detail:
            "Each island must finish its add before the shared gauge reaches 100. Use the appearing light to reach an unfinished island after yours dies; stand against the corner rails for Empty Seed's knockback.",
          cues: ["adds", "knockback"],
          castActionIds: [50343, 50349],
          castBar: {
            abilityName: "False Genesis",
            followupAbilityNames: ["Empty Seed"],
            sourceIds: ["icy-veins", "nowff14"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "nowff14", "bossmod"],
          },
        },
        {
          id: "infernal-deliverance-fill-each-tower-then-leave",
          type: "mechanic",
          placement: "support",
          mechanicName: "Infernal Deliverance",
          command: "Fill every tower, then leave its puddle fast.",
          see: "Three shared towers appear over the heavy puddles",
          detail:
            "Spread the alliance across all towers. Their locations explode immediately afterward, and the lingering puddles apply Heavy, so run clear as soon as the soak resolves.",
          cues: ["stack", "sequence"],
          castActionIds: [50334, 50335, 50565],
          castBar: {
            abilityName: "Infernal Deliverance",
            sourceIds: ["icy-veins", "nowff14"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "nowff14", "bossmod"],
          },
        },
      ],
    },
    {
      id: "shinryu-paradox-and-hollow-king",
      order: 40,
      kind: "boss",
      name: "Shinryu Paradox / Hollow King",
      bossNameId: 14729,
      watch: {
        enterWhen: [{ type: "target", names: ["Shinryu Paradox"], nameIds: [14729] }],
        phases: [
          {
            id: "shinryu-paradox",
            order: 10,
            name: "Shinryu Paradox",
            enterWhen: [{ type: "target", names: ["Shinryu Paradox"], nameIds: [14729] }],
          },
          {
            id: "hollow-king",
            order: 20,
            name: "Hollow King",
            enterWhen: [{ type: "target", names: ["Hollow King"], nameIds: [14730] }],
          },
        ],
      },
      cards: [
        {
          id: "cataclysmic-vortex-obey-the-symbol",
          type: "lead",
          placement: "lead",
          mechanicName: "Cataclysmic Vortex",
          command: "Obey the symbol: stop, move, look away, or look.",
          see: "A timed pause, play, gaze, or question-mark gaze marker appears",
          detail:
            "Pause means stop moving and acting; play means keep moving; gaze means look away; a question-mark gaze means face the boss. A failure reduces HP to 1 and is especially lethal for tanks.",
          cues: ["sequence"],
          castActionIds: [49121, 49123],
          castBar: {
            abilityName: "Cataclysmic Vortex",
            sourceIds: ["icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
        {
          id: "cosmic-breath-and-tail-change-platforms",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cosmic Breath / Cosmic Tail",
          command: "Drop for Breath; take the lift for Tail.",
          see: "Cosmic Breath or Cosmic Tail appears on Shinryu's cast bar",
          detail:
            "Breath strikes the upper platform, while Tail strikes the lower one. Use the holes to drop and the portal devices to return; retarget the boss after changing floors.",
          cues: ["sequence"],
          castActionIds: [49105, 49106, 49107, 49108, 49109, 49110],
          castBar: {
            abilityName: "Cosmic Breath",
            alternateAbilityNames: ["Cosmic Tail"],
            sourceIds: ["icy-veins", "nowff14"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "nowff14", "bossmod"],
          },
        },
        {
          id: "celestial-trail-one-tower-per-debuff",
          type: "mechanic",
          placement: "support",
          mechanicName: "Celestial Trail",
          command: "Soak one tower only; let debuffed players skip.",
          see: "Several front towers appear as Hollow King begins Celestial Trail",
          detail:
            "Every tower needs a player, but its debuff prevents taking another in succession. Claim an open tower once, then leave later towers to players without the debuff.",
          cues: ["stack", "sequence"],
          castActionIds: [49139, 49140, 49142, 49143],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "Windurst: The Third Walk Alliance Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/windurst-the-third-walk-alliance-raid-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "nowff14",
      title: "FF14 Windurst: The Third Walk guide",
      url: "https://nowff14.blogspot.com/2026/04/FF14-EOV3.html",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod Dawntrail alliance encounter modules",
      url: "https://github.com/awgil/ffxiv_bossmod",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining game sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
