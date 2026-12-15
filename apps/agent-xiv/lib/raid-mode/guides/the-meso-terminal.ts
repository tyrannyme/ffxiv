import type { EncounterGuide } from "../types";

/**
 * CFC, target, and action identities are checked against the authoring packet and BossMod revision
 * below.
 */
export const THE_MESO_TERMINAL_GUIDE = {
  schemaVersion: 3,
  id: "the-meso-terminal-en-generated-1",
  dutyId: "cfc:1028",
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
      id: "chirurgeon-general",
      order: 10,
      kind: "boss",
      name: "Chirurgeon General",
      bossNameId: 13970,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Chirurgeon General"],
            nameIds: [13970],
          },
        ],
      },
      cards: [
        {
          id: "sensory-deprivation-memory",
          type: "lead",
          placement: "lead",
          mechanicName: "Sensory Deprivation",
          command: "Remember the real knockback and safe circles.",
          see: "Circle AoEs blur and a second knockback marker appears",
          detail:
            "The first knockback marker is real. Blurred timers can conceal which resolves first, but the marker whose timer appears first still sets the order; use the safe spots you memorized.",
          cues: ["knockback", "sequence"],
          castActionIds: [43797, 43807, 43805, 43806],
          castBar: {
            abilityName: "Sensory Deprivation",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
        {
          id: "concentrated-dose-cleanse",
          type: "mechanic",
          placement: "support",
          mechanicName: "Concentrated Dose",
          command: "Mitigate the tankbuster; cleanse its poison.",
          see: "The boss begins a long cast on the tank",
          detail: "It applies a potent, cleansable 15-second poison to the target.",
          cues: ["tankbuster", "poison"],
          roleNotes: {
            tank: "Use mitigation before the hit.",
            healer: "Esuna the poison after stabilizing the hit.",
          },
          castActionIds: [43799],
          castBar: {
            abilityName: "Concentrated Dose",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "hooded-headsmen",
      order: 20,
      kind: "boss",
      name: "Hooded Headsmen",
      bossNameId: 14047,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Bloody Headsman", "Ravenous Headsman", "Pale Headsman", "Pestilent Headsman"],
            nameIds: [14047, 14048, 14049, 14050],
          },
        ],
      },
      cards: [
        {
          id: "serial-torture-order",
          type: "lead",
          placement: "lead",
          mechanicName: "Serial Torture",
          command: "Dodge blades, then spikes, then the open half.",
          see: "Line blades appear around your cell as spiked balls form",
          detail:
            "The order is first blade wave, spiked-ball circles, second blade wave, then either the point-blank Chopping Block or donut Execution Wheel. Reposition for the next hit before the current one resolves.",
          cues: ["sequence", "donut"],
          castActionIds: [43597, 43586, 43591, 43595, 43596],
          castBar: {
            abilityName: "Serial Torture",
            sourceIds: ["icy-veins", "cgwiki", "gamer-escape", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "gamer-escape", "bossmod"],
          },
        },
        {
          id: "headsmen-role-calls",
          type: "mechanic",
          placement: "support",
          mechanicName: "Will Breaker / Death Penalty",
          command: "Interrupt Will Breaker; Esuna Death Penalty.",
          see: "Your isolated Headsman begins a long role-specific cast",
          detail:
            "The tank's Will Breaker applies Physical Vulnerability Up if it finishes. The healer's Death Penalty applies Doom and must be cleansed before it expires.",
          cues: ["tankbuster", "raidwide"],
          roleNotes: {
            tank: "Interrupt Will Breaker, then mitigate Relentless Torment.",
            healer: "Cleanse Death Penalty's Doom immediately.",
          },
          castActionIds: [44856, 43588],
          castBar: {
            abilityName: "Will Breaker",
            alternateAbilityNames: ["Death Penalty"],
            sourceIds: ["icy-veins", "cgwiki", "gamer-escape", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "gamer-escape", "bossmod"],
          },
        },
      ],
    },
    {
      id: "immortal-remains",
      order: 30,
      kind: "boss",
      name: "Immortal Remains",
      bossNameId: 13974,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Immortal Remains"],
            nameIds: [13974],
          },
        ],
      },
      cards: [
        {
          id: "memento-read-memories",
          type: "lead",
          placement: "lead",
          mechanicName: "Memento memories",
          command:
            "Edge tethers: dodge lines · Clumps: leave big circles · Singles: leave small circles · Runners: dodge lines",
          see: "Memories appear after the arena changes",
          detail:
            "Edge memories tethered to aerostats mean line AoEs; clumps mean large circles and single memories mean small circles; running memories show the coming lines. Later, these patterns combine—solve the visible spawn pattern first.",
          cues: ["sequence", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "mmogah", "bossmod"],
          },
        },
        {
          id: "turmoil-arm",
          type: "mechanic",
          placement: "support",
          mechanicName: "Turmoil",
          command: "Move to the side opposite the raised arm.",
          see: "The boss pulls back one arm as it gathers energy",
          detail:
            "There is no cast bar. The arm slams its half of the arena shortly after the system message, so use the arm—not the text alone—to choose the safe side.",
          cues: ["cleave"],
          castActionIds: [43814, 43815, 43816],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "cgwiki", "mmogah", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Meso Terminal",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Meso_Terminal",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Meso Terminal Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/the-meso-terminal-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      revision: "2025-08-06",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "FFXIV: Dawntrail Guide — The Meso Terminal",
      url: "https://gamerescape.com/2025/08/09/ffxiv-dawntrail-guide-the-meso-terminal/",
      kind: "article",
      author: "Gamer Escape",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "mmogah",
      title: "FFXIV 7.3 Dawntrail — The Meso Terminal Dungeon Mechanics & Strategy Guide",
      url: "https://www.mmogah.com/es/news/ffxiv/ffxiv-73-dawntrail-the-meso-terminal-dungeon-mechanics-strategy-guide",
      kind: "article",
      author: "Penny",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod The Meso Terminal modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Dawntrail/Dungeon/D11MesoTerminal",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
