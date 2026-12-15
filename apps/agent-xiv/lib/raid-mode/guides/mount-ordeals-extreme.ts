import type { EncounterGuide } from "../types";

/**
 * Identity and action names are checked against current game sheets and BossMod; mechanic
 * priorities are corroborated by two independent practitioner references.
 */
export const MOUNT_ORDEALS_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "mount-ordeals-extreme-en-generated-1",
  dutyId: "cfc:924",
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
      id: "rubicante",
      order: 10,
      kind: "boss",
      name: "Rubicante",
      bossNameId: 12054,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Rubicante"],
            nameIds: [12054],
          },
        ],
      },
      cards: [
        {
          id: "rubicante-ordeal-of-purgation",
          type: "lead",
          placement: "lead",
          mechanicName: "Ordeal of Purgation",
          command: "Trace the fireball, then pre-position in its safe slice",
          see: "Three fuse rings, edge runes, and rotation arrows appear",
          detail:
            "Apply each indicated one-slice rotation before tracing the fireball to its edge rune. Blue triangles cleave through the centre; orange squares cover their near half. Penance becomes an immobilizing shackle before the hit, so finish moving before the cast ends.",
          cues: ["sequence", "cleave"],
          castActionIds: [33001],
          castBar: {
            abilityName: "Ordeal of Purgation",
            sourceIds: ["action-data", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "rubicante-arch-inferno",
          type: "mechanic",
          placement: "support",
          mechanicName: "Arch Inferno",
          command: "Split light parties and rotate the outer safe lanes",
          see: "The centre becomes unsafe as outer circles begin rotating",
          detail:
            "Keep the groups separated while resolving the next marker: healers stack their light party, role pairs stack together, or everyone spreads. Afterward, return to clock spots for the player-facing cones.",
          cues: ["sequence", "spread"],
          castActionIds: [31993],
          castBar: {
            abilityName: "Arch Inferno",
            sourceIds: ["action-data", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "aether-pf", "bossmod"],
          },
        },
        {
          id: "rubicante-adds",
          type: "duty-note",
          placement: "support",
          when: "Add phase",
          severity: "wipe-risk",
          command: "Burn Greater Flamesent first; tanks take the north tethers",
          see: "Five Flamesent and one larger Flamesent spawn",
          detail:
            "Greater Flamesent repeatedly damages the raid and stacks its burn, while Rubicante's Power is a hard kill timer. North tethered adds hit their target with tankbusters; non-tanks who receive south tethers face their cone away from the party.",
          cues: ["adds", "tankbuster"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "bossmod"],
          },
        },
        {
          id: "rubicante-flamespire-brand",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flamespire Brand → Flamerake",
          command: "Resolve flare or stack first; spread after the final cross",
          see: "Role-group debuffs appear as four spinning arrows form around Rubicante",
          detail:
            "The flare role spreads for distance while the other role shares its stack; both must respect the first two cascading crosses. Stinging Welt spreads resolve afterward, so return to assigned spread positions once the final cross leaves them safe.",
          cues: ["sequence", "spread"],
          castActionIds: [32019, 32023],
          castBar: {
            abilityName: "Flamespire Brand",
            followupAbilityNames: ["Flamerake"],
            sourceIds: ["action-data", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "rubicante-sweeping-immolation",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sweeping Immolation",
          command: "Go behind the cleave; one wing star stacks, many spread",
          see: "Rubicante faces a side and shows one large or several small wing stars",
          detail:
            "The front half is cleaved. Resolve the matching stack or spread in the rear half while preserving room for the returning Scalding Fleet lines.",
          cues: ["cleave", "stack"],
          castActionIds: [32032, 32033],
          castBar: {
            abilityName: "Sweeping Immolation",
            sourceIds: ["action-data", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "aether-pf", "bossmod"],
          },
        },
        {
          id: "rubicante-flamespire-claw",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flamespire Claw",
          command: "Take numbered cleaves away; swap the 7/8 tethers forward",
          see: "Every player receives a 1–8 marker and 7 and 8 are tethered",
          detail:
            "Resolve cleaves in number order from the agreed two sides. After taking a cleave, move to inherit a tether: tethered players cannot be hit, and five tether stacks wipe the party.",
          cues: ["sequence", "cleave"],
          castActionIds: [32040],
          castBar: {
            abilityName: "Flamespire Claw",
            sourceIds: ["action-data", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "aether-pf", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "action-data",
      title: "FFXIV Datamining: Action (English)",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/master/csv/en/Action.csv",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Mount Ordeals (Extreme)",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Extreme/Ex5Rubicante",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Mount Ordeals Extreme Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/mount-ordeals-extreme-trial-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "Mount Ordeals (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Mount_Ordeals_(Extreme)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "aether-pf",
      title: "Aether PF Strats: Mount Ordeals",
      url: "https://www.thepfstrat.com/ex/rubicante",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
