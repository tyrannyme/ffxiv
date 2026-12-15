import type { EncounterGuide } from "../types";

/**
 * Covers Jeuno: The First Walk. It deliberately surfaces only alliance-wide failure points; normal
 * dodge patterns remain out of scope.
 */
export const JEUNO_THE_FIRST_WALK_GUIDE = {
  schemaVersion: 3,
  id: "jeuno-the-first-walk-en-generated-1",
  dutyId: "cfc:1015",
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
      id: "prishe",
      order: 10,
      kind: "boss",
      name: "Prishe of the Distant Chains",
      bossNameId: 13351,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Prishe of the Distant Chains"],
            nameIds: [13351],
          },
        ],
      },
      cards: [
        {
          id: "prishe-asuran-fists-center-tower",
          type: "lead",
          placement: "lead",
          mechanicName: "Asuran Fists",
          command: "Fill the center tower before its repeated hits.",
          see: "Prishe casts Asuran Fists and a center tower appears",
          detail:
            "This tower repeatedly hits the players inside, with a stronger final hit. Stack and mitigate together; leaving it short-handed creates avoidable alliance damage.",
          cues: ["stack"],
          castActionIds: [40956],
          castBar: {
            abilityName: "Asuran Fists",
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
      ],
    },
    {
      id: "fafnir",
      order: 20,
      kind: "boss",
      name: "Fafnir the Forgotten",
      bossNameId: 13662,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Fafnir the Forgotten"],
            nameIds: [13662],
          },
        ],
      },
      cards: [
        {
          id: "fafnir-hurricane-wing-tornadoes",
          type: "lead",
          placement: "lead",
          mechanicName: "Hurricane Wing",
          command: "Rotate with the large tornadoes; dodge rings second.",
          see: "Hurricane Wing begins and large tornadoes cross the arena",
          detail:
            "The large tornadoes kill players they catch. Keep moving with their rotation, then use the available space to handle the advancing ring AoEs; healers should prepare for the repeated raid damage.",
          cues: ["sequence", "raidwide"],
          castActionIds: [40817],
          castBar: {
            abilityName: "Hurricane Wing",
            sourceIds: ["icy-veins", "destructoid", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "destructoid", "bossmod"],
          },
        },
      ],
    },
    {
      id: "ark-angels",
      order: 30,
      kind: "boss",
      name: "The Ark Angels",
      bossNameId: 13641,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Ark Angel GK"],
            nameIds: [13641],
          },
        ],
      },
      cards: [
        {
          id: "ark-angels-mijin-gakure-shield-interrupt",
          type: "lead",
          placement: "lead",
          mechanicName: "Mijin Gakure",
          command: "Kill Ark Shield, then interrupt Mijin Gakure.",
          see: "Ark Angel HM begins the long Mijin Gakure cast as Ark Shield appears",
          detail:
            "Ark Angel EV's shield makes HM invulnerable. Focus it down immediately; once it falls, a tank or physical ranged player must interrupt Mijin Gakure or the cast wipes the alliance.",
          cues: ["adds", "raidwide"],
          castActionIds: [41100],
          castBar: {
            abilityName: "Mijin Gakure",
            sourceIds: ["icy-veins", "destructoid", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "destructoid", "bossmod"],
          },
        },
        {
          id: "ark-angels-meteor-interrupt",
          type: "mechanic",
          placement: "support",
          mechanicName: "Meteor",
          command: "Interrupt Ark Angel TT's Meteor immediately.",
          see: "Ark Angel TT begins the long Meteor cast",
          detail:
            "Meteor is a separate interrupt check. Tanks and physical ranged players should cover it before the catastrophic raidwide resolves.",
          cues: ["raidwide"],
          castActionIds: [41098],
          castBar: {
            abilityName: "Meteor",
            sourceIds: ["icy-veins", "destructoid", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "destructoid", "bossmod"],
          },
        },
      ],
    },
    {
      id: "shadow-lord",
      order: 40,
      kind: "boss",
      name: "Shadow Lord",
      bossNameId: 13653,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Shadow Lord"],
            nameIds: [13653],
          },
        ],
      },
      cards: [
        {
          id: "shadow-lord-damning-strikes-towers",
          type: "lead",
          placement: "lead",
          mechanicName: "Damning Strikes",
          command: "Fill every Damning Strikes tower with eight players.",
          see: "Three towers appear during Damning Strikes",
          detail:
            "Each tower needs eight players. Split the alliance instead of piling into one: an unsoaked tower causes a raidwide that applies a damaging bleed, which can collapse an already stressed alliance.",
          cues: ["stack", "raidwide"],
          castActionIds: [40791, 41054],
          castBar: {
            abilityName: "Damning Strikes",
            sourceIds: ["icy-veins", "bossmod"],
          },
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
      title: "Jeuno: The First Walk Alliance Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/jeuno-the-first-walk-alliance-raid-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "destructoid",
      title: "FFXIV Alliance Raid Guide: Jeuno: The First Walk",
      url: "https://www.destructoid.com/ffxiv-alliance-raid-guide-jeuno-the-first-walk/",
      kind: "article",
      author: "Paula Vaynshteyn",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod Dawntrail alliance modules: Jeuno: The First Walk",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Dawntrail/Alliance",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
