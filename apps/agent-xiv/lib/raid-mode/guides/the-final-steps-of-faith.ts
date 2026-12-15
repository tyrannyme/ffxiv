import type { EncounterGuide } from "../types";

/** Reaction-first guide for the level 60 Heavensward story trial. */
export const THE_FINAL_STEPS_OF_FAITH_GUIDE = {
  schemaVersion: 3,
  id: "the-final-steps-of-faith-en-generated-1",
  dutyId: "cfc:169",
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
      id: "nidhogg",
      order: 10,
      kind: "boss",
      name: "Nidhogg",
      bossNameId: 3458,
      watch: {
        enterWhen: [{ type: "target", names: ["Nidhogg"], nameIds: [3458] }],
      },
      cards: [
        {
          id: "akh-morn-stack",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Akh Morn",
          command: "Stack on the marked player until every hit ends.",
          see: "A giant yellow stack marker appears on one player",
          detail:
            "This multi-hit attack starts in Nidhogg's final form. Stay stacked through the whole sequence; if the marked player dies, later hits can jump to random players.",
          cues: ["stack", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
        {
          id: "shadow-adds-dps-check",
          type: "lead",
          placement: "lead",
          mechanicName: "Shadow adds",
          command: "Kill all three shadows before Nidhogg returns.",
          see: "Nidhogg leaves and Shadow Dragon, Falak, and Brobinyak appear",
          detail:
            "This is the add-phase DPS check. Tanks take Falak and Brobinyak to the sides and face their cones away. The untankable Shadow Dragon chooses players; step away when it pulls back an arm to swipe.",
          cues: ["adds"],
          roleNotes: {
            tank: "Pick up one side add each and face its cone away from the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
        {
          id: "hot-wing-tail-switch",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hot Wing into Hot Tail",
          command: "Stand along his body, then leave that line.",
          see: "Nidhogg casts Hot Wing",
          detail:
            "Hot Wing leaves the head-to-tail line safe, then Hot Tail immediately covers that safe line. Move after the first hit rather than remaining there.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Hot Wing",
            followupAbilityNames: ["Hot Tail"],
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
        {
          id: "high-jump-and-super-jump",
          type: "mechanic",
          placement: "reference",
          mechanicName: "High Jump and Super Jump",
          command: "Drop your circle at an edge, then flee the marker.",
          see: "High Jump circles mark players and a proximity marker appears",
          detail:
            "Place High Jump puddles away from the party and leave them to avoid their bleed. Then get far from Super Jump's proximity marker while continuing to dodge Geirskogul lines.",
          cues: ["spread", "proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "The Final Steps of Faith Preview",
      url: "https://na.finalfantasyxiv.com/lodestone/topics/detail/d93705a1379fc2d026c32942fdb35e693f6d7eaa",
      kind: "official",
      author: "Square Enix",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Final Steps of Faith",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Final_Steps_of_Faith",
      kind: "wiki",
      revision: "oldid 1439296",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Final Steps of Faith — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-final-steps-of-faith",
      kind: "article",
      author: "Thonky",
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
