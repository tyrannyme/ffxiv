import type { EncounterGuide } from "../types";

/** Reaction-first guide for Euphrosyne's four sequential alliance encounters. */
export const EUPHROSYNE_GUIDE = {
  schemaVersion: 3,
  id: "euphrosyne-en-generated-1",
  dutyId: "cfc:911",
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
      id: "nophica",
      order: 10,
      kind: "boss",
      name: "Nophica",
      bossNameId: 12065,
      watch: {
        enterWhen: [{ type: "target", names: ["Nophica"], nameIds: [12065] }],
      },
      cards: [
        {
          id: "matrons-breath-match-ring",
          type: "lead",
          placement: "lead",
          mechanicName: "Matron's Breath",
          command: "Match the closing ring's shape at its tower.",
          see: "Blue circle and gold triangle rings close toward marked towers",
          detail:
            "Go to the tower whose shape matches the ring resolving next. The rings resolve in their visible closing order; the later version has a faster sequence.",
          cues: ["sequence"],
          castActionIds: [31775],
          castBar: {
            abilityName: "Matron's Breath",
            sourceIds: ["bossmod", "gamespot"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamespot", "bossmod"],
          },
        },
        {
          id: "floral-haze-forced-march",
          type: "mechanic",
          placement: "support",
          mechanicName: "Floral Haze + Giving Land",
          command: "Pre-position for your arrow, then let it march.",
          see: "A direction icon appears beside your name during Floral Haze",
          detail:
            "The forced march resolves during the flower/grass in-or-out sequence. Put your destination in the safe band before the timer expires; do not try to correct after the march begins.",
          cues: ["sequence", "donut"],
          castActionIds: [32235, 32792, 32794],
          castBar: {
            abilityName: "Floral Haze",
            followupAbilityNames: ["The Giving Land"],
            sourceIds: ["bossmod", "gamespot"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamespot", "bossmod"],
          },
        },
      ],
    },
    {
      id: "althyk-nymeia",
      order: 20,
      kind: "boss",
      name: "Althyk & Nymeia",
      bossNameId: 12062,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Althyk", "Nymeia"],
            nameIds: [12062, 12061],
          },
        ],
      },
      cards: [
        {
          id: "hydrostasis-aim-next-puddle",
          type: "lead",
          placement: "lead",
          mechanicName: "Hydrostasis",
          command: "Aim each knockback toward the next puddle.",
          see: "Numbered water puddles appear around the arena",
          detail:
            "The numbers are the impact order. Stand so each push sends you toward the next puddle, not the edge; Time and Tide can change the displayed order late in the mechanic.",
          cues: ["knockback", "sequence"],
          castActionIds: [31290],
          castBar: {
            abilityName: "Hydrostasis",
            followupAbilityNames: ["Time and Tide"],
            sourceIds: ["bossmod", "console-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamespot", "bossmod"],
          },
        },
        {
          id: "inexorable-pull-dark-streaks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Inexorable Pull",
          command: "Stand in a dark streak before the pull.",
          see: "Axioma leaves dark purple streaks across the arena",
          detail:
            "The roomwide pull launches players outside those streaks. Claim a streak early, then hold it through the resolution.",
          cues: ["push"],
          castActionIds: [31298],
          castBar: {
            abilityName: "Inexorable Pull",
            sourceIds: ["bossmod", "console-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamespot", "bossmod"],
          },
        },
      ],
    },
    {
      id: "halone",
      order: 30,
      kind: "boss",
      name: "Halone",
      bossNameId: 12064,
      watch: {
        enterWhen: [{ type: "target", names: ["Halone"], nameIds: [12064] }],
      },
      cards: [
        {
          id: "doom-spear-alliance-towers",
          type: "lead",
          placement: "lead",
          mechanicName: "Doom Spear",
          command: "Stack with your alliance in its glowing tower.",
          see: "Three towers spawn with alliance stack markers",
          detail:
            "Each tower needs its own alliance. Follow your alliance's marker rather than crowding the nearest tower; the towers resolve one after another.",
          cues: ["stack", "sequence"],
          castActionIds: [32941],
          castBar: {
            abilityName: "Doom Spear",
            sourceIds: ["bossmod", "gamespot"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamespot", "bossmod"],
          },
        },
        {
          id: "lochos-safe-quarter",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lochos",
          command: "Find the quarter missed by both spear lanes.",
          see: "Two outside spear lines telegraph across the arena",
          detail:
            "The two lane patterns overlap, leaving one quarter safe. Stay near center until both directions are readable, then move into that quarter.",
          cues: ["lane"],
          castActionIds: [32090],
          castBar: {
            abilityName: "Lochos",
            sourceIds: ["bossmod", "gamespot"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamespot", "bossmod"],
          },
        },
        {
          id: "fury-adds-kill-before-aegis",
          type: "mechanic",
          placement: "support",
          mechanicName: "Fury's Aegis",
          command: "Kill every Glacial Spear before Fury's Aegis.",
          see: "Halone vanishes and Glacial Spears become targetable",
          detail:
            "This is the add-phase damage check. After the adds, expect a long series of raidwides and heal through them together.",
          cues: ["adds", "raidwide"],
          castActionIds: [32110],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "menphina",
      order: 40,
      kind: "boss",
      name: "Menphina",
      bossNameId: 12063,
      watch: {
        enterWhen: [{ type: "target", names: ["Menphina"], nameIds: [12063] }],
      },
      cards: [
        {
          id: "selenain-mysteria-pillars",
          type: "lead",
          placement: "lead",
          mechanicName: "Selenain Mysteria",
          command: "Burn every Ceremonial Pillar immediately.",
          see: "Four pillars appear as Lover's Power starts filling",
          detail:
            "This is a raidwide wipe check at 100 power. Split damage across the pillars, dodge the Ice Sprites' cones, and be ready for the heavy raidwide after they fall.",
          cues: ["adds", "raidwide"],
          castActionIds: [31420],
          castBar: {
            abilityName: "Selenain Mysteria",
            sourceIds: ["bossmod", "gamespot"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamespot", "bossmod"],
          },
        },
        {
          id: "midnight-frost-read-frost-claw",
          type: "mechanic",
          placement: "support",
          mechanicName: "Midnight Frost",
          command: "Take the slice missed by frost and Dalamud's claw.",
          see: "Frost forms on Menphina; mounted Dalamud raises one glowing claw",
          detail:
            "Frost marks Menphina's half-arena cleave. After Dalamud mounts, his raised claw adds a second cleave, leaving only one quarter safe.",
          cues: ["cleave"],
          castActionIds: [31691, 31692, 31703, 31704, 31705, 31706],
          castBar: {
            abilityName: "Midnight Frost",
            sourceIds: ["bossmod", "gamespot"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamespot", "bossmod"],
          },
        },
        {
          id: "winter-solstice-slide-donut",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Winter Solstice + Winter Halo",
          command: "Slide into the inner donut safe spot.",
          see: "The floor freezes before the moving donut and cleave",
          detail:
            "Movement makes you slide on the ice. Make one deliberate slide toward the safe spot inside Winter Halo while preserving the safe side of the paired cleave.",
          cues: ["donut", "cleave"],
          castActionIds: [31725, 31720, 31721, 32526, 32527],
          castBar: {
            abilityName: "Winter Solstice",
            followupAbilityNames: ["Winter Halo"],
            sourceIds: ["bossmod", "console-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-wiki",
      title: "Euphrosyne",
      url: "https://ffxiv.consolegameswiki.com/wiki/Euphrosyne",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamespot",
      title: "Final Fantasy XIV 6.3 Alliance Raid Guide — How To Unlock And Beat Euphrosyne",
      url: "https://www.gamespot.com/articles/final-fantasy-xiv-6-3-alliance-raid-guide-how-to-unlock-and-beat-euphrosyne/1100-6510502/",
      kind: "article",
      author: "Jenny Zheng",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Euphrosyne encounter modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Alliance",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
