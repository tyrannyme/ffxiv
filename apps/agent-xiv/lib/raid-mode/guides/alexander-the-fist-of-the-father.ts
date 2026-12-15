import type { EncounterGuide } from "../types";

/**
 * Covers Alexander - The Fist of the Father (normal). Normal-mode sources corroborate the
 * wipe-prevention mechanics; live client validation is still needed for target tracking and cast
 * presentation.
 */
export const ALEXANDER_THE_FIST_OF_THE_FATHER_GUIDE = {
  schemaVersion: 3,
  id: "alexander-the-fist-of-the-father-en-generated-1",
  dutyId: "cfc:112",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "faust",
  },
  sections: [
    {
      id: "faust",
      order: 10,
      kind: "prep",
      name: "Faust",
      cards: [
        {
          id: "faust-burn",
          type: "duty-note",
          placement: "support",
          when: "Faust is active",
          severity: "important",
          command: "Burn Faust; off-tank hold the Sturm Dolls.",
          see: "Sturm Dolls keep spawning around Faust",
          detail:
            "The dolls strengthen Faust as they accumulate. Keep them off the party and finish Faust rather than spreading damage into the adds.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["ffxiv-pocket", "vgamerz"],
          },
        },
      ],
    },
    {
      id: "oppressor",
      order: 20,
      kind: "boss",
      name: "Oppressor",
      bossNameId: 3747,
      watch: {
        enterWhen: [{ type: "target", names: ["Oppressor"], nameIds: [3747] }],
      },
      cards: [
        {
          id: "alarum-missile",
          type: "lead",
          placement: "lead",
          mechanicName: "3000-Onze Missile + Alarum",
          command: "Kill Alarums under the blue missile beams.",
          see: "Blue beams appear, then tethered Alarums spawn",
          detail:
            "Each dead Alarum leaves a pink Minimum puddle. Put a puddle under every beam to shrink the incoming missiles; an uncovered missile deals catastrophic raid damage.",
          cues: ["adds", "proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "gamerescape", "vgamerz", "ffxiv-guild"],
          },
        },
        {
          id: "dual-oppressors",
          type: "mechanic",
          placement: "support",
          mechanicName: "Oppressor 0.5",
          command: "Split the bosses and finish them together.",
          see: "The siren sounds and Oppressor 0.5 enters",
          detail:
            "Keep the two machines apart so they do not gain Damage Up. Match their HP: when either dies, the survivor begins Self-destruct and wipes the party if it finishes.",
          cues: ["sequence"],
          roleNotes: {
            tank: "Take Oppressor 0.5 away from the original as it enters.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "gamerescape", "vgamerz", "ffxiv-guild"],
          },
        },
        {
          id: "quick-landing",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Quick Landing",
          command: "Run to the side without the landing circles.",
          see: "Both bosses jump and circles pulse on one side",
          detail:
            "Quick Landing is proximity damage. Get as far from the marked landing side as practical, then tanks immediately pull the two bosses apart again.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "vgamerz", "ffxiv-guild"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "ffxiv-pocket",
      title: "Alexander: The Fist of the Father (Normal)",
      url: "https://ffxiv.guide/hw/a1",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "Alexander - The Fist of the Father",
      url: "https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Fist_of_the_Father",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "vgamerz",
      title: "FFXIV: Alexander Raid - The Fist of the Father Guide",
      url: "https://vgamerz.com/ffxiv-alexander-raid-the-fist-of-the-father-guide/",
      kind: "article",
      author: "vGamerz Contributors",
      revision: "Updated 2025-03-07",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-guild",
      title: "FFXIV Alexander (Normal): quick strategy guide",
      url: "https://ffxivguild.com/ffxiv-alexander-normal-quick-strategy-guide/",
      kind: "article",
      author: "FFXIV Guild",
      revision: "2018-04-16",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
