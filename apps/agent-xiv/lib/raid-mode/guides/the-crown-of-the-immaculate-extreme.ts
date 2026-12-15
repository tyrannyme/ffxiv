import type { EncounterGuide } from "../types";

/**
 * Covers the Extreme, level synced. The guide intentionally keeps tracking name-based: the
 * authoring packet has no Extreme-specific BNpcName candidates.
 */
export const THE_CROWN_OF_THE_IMMACULATE_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-crown-of-the-immaculate-extreme-en-generated-1",
  dutyId: "cfc:667",
  locale: "en",
  variant: "duty-finder-synced",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "innocence-extreme",
      order: 10,
      kind: "boss",
      name: "Innocence",
      watch: {
        enterWhen: [{ type: "target", names: ["Innocence"] }],
      },
      cards: [
        {
          id: "starbirth-preserve-safe-space",
          type: "lead",
          placement: "lead",
          mechanicName: "Starbirth",
          command: "Take the empty corner; with four orbs, clear one with Light Pillar",
          see: "Three or four shining orbs appear around the arena",
          detail:
            "Do not let other attacks hit an orb: its large blast deals heavy damage and applies Damage Down plus Vulnerability Up. With three orbs, take the empty corner; with four, use the planned Light Pillar detonation below.",
          cues: ["sequence", "proximity"],
          castBar: {
            abilityName: "Starbirth",
            sourceIds: ["cgwiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamesn", "game-data"],
          },
        },
        {
          id: "rightful-reprobation-return",
          type: "mechanic",
          placement: "support",
          mechanicName: "Rightful Reprobation",
          command: "Dodge the first lines; pre-position for their return",
          see: "Swords fire a fan or concentric pattern across the arena",
          detail:
            "The swords fire the same pattern back after a delay with very little warning. Do not step into a line's return path.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Rightful Reprobation",
            sourceIds: ["cgwiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "game-data"],
          },
        },
        {
          id: "winged-reprobation-tethers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Winged Reprobation: Duel Descent",
          command: "Take your tether to an edge away from party",
          see: "A landed sword tethers to a non-tank player",
          detail:
            "Split the two tether lines away from the group. The sword travels to your position, then its follow-up lines fan out from there.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamesn", "eorzean-tavern"],
          },
        },
        {
          id: "adds-separate-and-burn-shame",
          type: "mechanic",
          placement: "support",
          mechanicName: "Immaculate Authority",
          command: "Separate Venery; kill Shame before the gauge fills",
          see: "Innocence vanishes; two Forgiven Venery and one Forgiven Shame appear",
          detail:
            "Tanks each take a Venery and keep them apart. Focus Forgiven Shame first to reduce raid damage, then finish both Venery before Immaculate Authority reaches 100.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            tank: "Pick up one Forgiven Venery each and keep them separated.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamesn", "eorzean-tavern"],
          },
        },
        {
          id: "four-orb-light-pillar",
          type: "mechanic",
          placement: "support",
          mechanicName: "Four-orb Starbirth + Light Pillar",
          command: "Stack close; aim Light Pillar through the far orb",
          see: "Four Starbirth orbs leave no open section, then a line stack appears",
          detail:
            "Bring Innocence between two orbs. After avoiding the sword lines, use the stack beam to deliberately clear the opposite orb while staying close to the boss; use that cleared space for the following detonation.",
          cues: ["line-stack", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamesn"],
          },
        },
        {
          id: "beatific-vision-far-side",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Beatific Vision",
          command: "Run to the far edge, left or right of him",
          see: "Innocence moves to an edge and begins his straight charge",
          detail:
            "Maximize distance from the center line of the charge; proximity damage is lower at the far side edges.",
          cues: ["proximity"],
          castBar: {
            abilityName: "Beatific Vision",
            sourceIds: ["cgwiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamesn", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Crown of the Immaculate (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Crown_of_the_Immaculate_(Extreme)",
      kind: "wiki",
      revision: "oldid 1512737",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pcgamesn",
      title: "FFXIV Innocence EX guide",
      url: "https://www.pcgamesn.com/final-fantasy-xiv/ffxiv-innocence-crown-of-the-immaculate-ex-lightwarden-guide",
      kind: "article",
      author: "Harry Shepherd",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Crown of the Immaculate (Extreme) Guide – Innocence Mechanics",
      url: "https://eorzeantavern.com/crown-of-the-immaculate-extreme/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
