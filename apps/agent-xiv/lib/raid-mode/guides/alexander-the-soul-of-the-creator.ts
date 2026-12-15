import type { EncounterGuide } from "../types";

/** Reaction-first guide for the level 60 Heavensward normal raid. */
export const ALEXANDER_THE_SOUL_OF_THE_CREATOR_GUIDE = {
  schemaVersion: 3,
  id: "alexander-the-soul-of-the-creator-en-generated-1",
  dutyId: "cfc:189",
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
      id: "alexander-prime",
      order: 10,
      kind: "boss",
      name: "Alexander Prime",
      bossNameId: 5193,
      watch: {
        enterWhen: [{ type: "target", names: ["Alexander Prime"], nameIds: [5193] }],
      },
      cards: [
        {
          id: "judgement-tank-limit-break",
          type: "lead",
          placement: "lead",
          mechanicName: "Judgement",
          command: "Use Tank Limit Break 3 before Judgement resolves.",
          see: "The final add wave is dying and Judgement begins",
          detail:
            "The add phase ends in an unavoidable party-wide judgement. Tank LB3 is mandatory; without it, the party wipes. In the last wave, kill one or two General's Wings first to reduce their repeated Almost Holy damage.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            tank: "Reserve LB3 for Judgement; do not spend the party limit break earlier.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
        {
          id: "temporal-stasis-assignments",
          type: "mechanic",
          placement: "support",
          mechanicName: "Temporal Stasis",
          command: "Pre-position: stack together; marked players stay out.",
          see: "A stack marker and two green personal markers appear before time stops",
          detail:
            "Time freezes you before the assignments resolve. Be stacked for Plaint of Solidarity, but keep the two Plaint of Severity targets away from that stack; overlap kills players. When time resumes, immediately clear Alexander's newly aimed Sacrament.",
          cues: ["stack", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
        {
          id: "time-gate-adds",
          type: "mechanic",
          placement: "support",
          mechanicName: "Time Gate",
          command: "Follow an add through a portal and kill it fast.",
          see: "Four adds leave Alexander for four outer portals",
          detail:
            "One player follows each add into its portal. After your add dies, help a neighbor; any surviving add when the check ends wipes the raid.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
        {
          id: "sacrament-diagonals",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Sacrament",
          command: "Step to a diagonal just outside his hitbox.",
          see: "Wide cross-shaped lines fire from Alexander's front, back, and sides",
          detail:
            "The cross leaves the four diagonals near Alexander safe. A hit applies Damage Down and Vulnerability Up, which makes later overlap damage much more dangerous.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Alexander - The Soul of the Creator",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Soul_of_the_Creator",
      kind: "wiki",
      revision: "oldid 1338767",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "A12N – Alexander Prime Guide | FFXIV Alexander Creator Raid",
      url: "https://eorzeantavern.com/a12n-alexander-prime/",
      kind: "article",
      author: "Eorzean Tavern",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV client sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivdev/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
