import type { EncounterGuide } from "../types";

export const THE_CLYTEUM_GUIDE = {
  schemaVersion: 3,
  id: "the-clyteum-en-generated-3",
  dutyId: "cfc:1011",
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
      id: "eye-of-the-scorpion",
      order: 10,
      kind: "boss",
      name: "Eye of the Scorpion",
      bossNameId: 14716,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Eye of the Scorpion"],
            nameIds: [14716],
          },
        ],
      },
      cards: [
        {
          id: "motion-scanner-hold",
          type: "lead",
          placement: "lead",
          mechanicName: "Motion Scanner",
          command: "Stop moving and using actions until Motion Tracker fades.",
          see: "The scanner line sweeps across you",
          detail:
            "The sweep is unavoidable. Moving, attacking, or healing while Motion Tracker is active launches you; pre-spread before it if everyone has spread markers.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "petrifying-beam-final-angle",
          type: "mechanic",
          placement: "support",
          mechanicName: "Petrifying Beam",
          command: "Track the final head turn; move to the opposite side.",
          see: "The red cone follows the boss's turning head",
          detail:
            "The cone locks when the cast finishes. During the later overlap, dodge Surface Missile circles while keeping the final beam angle in view.",
          cues: ["cleave", "sequence"],
          castActionIds: [50175, 50176, 50177, 50178],
          castBar: {
            abilityName: "Petrifying Beam",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "chort",
      order: 20,
      kind: "boss",
      name: "Chort",
      bossNameId: 14734,
      watch: {
        enterWhen: [{ type: "target", names: ["Chort"], nameIds: [14734] }],
      },
      cards: [
        {
          id: "mortifying-flesh-read-spin",
          type: "lead",
          placement: "lead",
          mechanicName: "Mortifying Flesh",
          command: "Read the spin early; clear the dash path and stay off center.",
          see: "Chort begins spinning, then rolls around the edge",
          detail:
            "Its first late line is in the facing direction. After the roll, clear the center dash; the later repetition dashes through center twice before the knockback.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "bodyweight-exorcism-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bodyweight Exorcism",
          command: "Stack together in each tower, then move as a group.",
          see: "Four towers appear one after another",
          detail: "Each tower needs the full light party; follow the activation order together.",
          cues: ["stack", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "malphas",
      order: 30,
      kind: "boss",
      name: "Malphas",
      bossNameId: 14758,
      watch: {
        enterWhen: [{ type: "target", names: ["Malphas"], nameIds: [14758] }],
      },
      cards: [
        {
          id: "puppet-mastery-project-endpoints",
          type: "lead",
          placement: "lead",
          mechanicName: "Puppet Mastery",
          command: "Project the puppets' endpoints and commit to a gap early.",
          see: "Puppets lift up and rotate while Puppet Mastery fills",
          detail:
            "Large puppets fire cones and small puppets use point-blank circles from their final positions. Do not wait for the snap; spread as Wrathful Wire follows without a cast bar.",
          cues: ["adds", "sequence"],
          castActionIds: [48925],
          castBar: {
            abilityName: "Puppet Mastery",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "string-up-keep-moving",
          type: "mechanic",
          placement: "support",
          mechanicName: "String Up",
          command: "Keep moving through the resolution.",
          see: "String Up's cast is about to finish",
          detail:
            "Start a small, controlled movement before the cast ends and continue until the effect is over; stopping turns you against the party temporarily.",
          cues: ["sequence"],
          castActionIds: [48931],
          castBar: {
            abilityName: "String Up",
            sourceIds: ["cgwiki", "icy-veins", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Clyteum",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Clyteum",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Clyteum Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/the-clyteum-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Clyteum Dungeon Guide (FFXIV Dawntrail)",
      url: "https://eorzeantavern.com/the-clyteum/",
      kind: "article",
      author: "Eorzean Tavern",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod The Clyteum modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Dawntrail/Dungeon/D13Clyteum",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
