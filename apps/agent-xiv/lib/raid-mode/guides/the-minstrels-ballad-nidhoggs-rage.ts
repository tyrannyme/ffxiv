import type { EncounterGuide } from "../types";

/**
 * Covers CFC 170 only: The Minstrel's Ballad: Nidhogg's Rage, not the story trial The Final Steps
 * of Faith (CFC 169).
 */
export const THE_MINSTRELS_BALLAD_NIDHOGGS_RAGE_GUIDE = {
  schemaVersion: 3,
  id: "the-minstrels-ballad-nidhoggs-rage-en-generated-1",
  dutyId: "cfc:170",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "run-mode",
  },
  sections: [
    {
      id: "run-mode",
      order: 1,
      kind: "prep",
      name: "Run mode",
      cards: [
        {
          id: "extreme-not-story-trial",
          type: "duty-note",
          placement: "reference",
          when: "Entering this duty",
          severity: "important",
          command: "Use Extreme assignments, not the story-trial plan.",
          see: "Duty Finder shows The Minstrel's Ballad: Nidhogg's Rage",
          detail:
            "This is CFC 170, the level-60 Extreme trial. The normal story version, The Final Steps of Faith (CFC 169), has different pressure and does not prepare a party for the add, tether, tower, and final Flame Blast sequences here.",
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki"],
          },
        },
        {
          id: "unsynced-skips",
          type: "duty-note",
          placement: "reference",
          when: "Running unrestricted / unsynced",
          severity: "useful",
          command: "Expect damage to skip this synced progression.",
          detail:
            "The boss cards describe a synced or minimum-item-level clear. Modern unrestricted damage can skip thresholds, the add check, and later combinations; do not wait for a skipped mechanic or use an unsynced pull as fixed-timeline practice.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
      ],
    },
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
          id: "towers-and-high-jump-assignments",
          type: "mechanic",
          placement: "support",
          mechanicName: "Darkdragon Dive + High Jump",
          command: "Fill your assigned tower; drop High Jump at the edge.",
          see: "Four Darkdragon Dive towers appear as High Jump marks players",
          detail:
            "Every tower needs a player. Put High Jump puddles at the perimeter, then return through your assigned path for the following Geirskogul, Soul Tether, and Super Jump sequence. Healers should be near a tank for the first tower set.",
          cues: ["spread", "proximity"],
          roleNotes: {
            tank: "Take Soul Tethers from healers and be available for a tower.",
            healer: "Place High Jump at the edge, then stay near a tank for towers.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
        {
          id: "shadow-adds-before-final-chorus",
          type: "lead",
          placement: "lead",
          mechanicName: "Shadow adds",
          command: "Tank the side adds apart; kill every add before Chorus.",
          see: "Shadow Brobinyak, Shadow Falak, and Shadow Dragon appear",
          detail:
            "This is a kill check: Final Chorus wipes if an add remains. Tanks keep Brobinyak and Falak separate and face them away; the untankable Shadow Dragon is avoided while the tanked adds die. Prioritize Brobinyak, then Falak, then the dragon if your group uses the established kill order.",
          cues: ["adds"],
          roleNotes: {
            tank: "Take one side add each, keep them apart, and face their attacks away.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "aspects"],
          },
        },
        {
          id: "fang-and-claw-tethers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Nidhogg's Fang and Claw",
          command: "Fangbound avoid damage; Clawbound pop your orbs.",
          see: "Blue Fang and red Claw tethers assign the party",
          detail:
            "Damage to a Fangbound player heals the Fang. The Claw cannot be damaged normally; its tethered players destroy it by deliberately taking their assigned orb damage. Keep the two jobs distinct before Eye of the Tyrant resolves.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "aspects"],
          },
        },
        {
          id: "cauterize-and-horrid-roar",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cauterize + Horrid Roar",
          command: "Find Nidhogg's lane, then spread in the safe half.",
          see: "Nidhogg appears at an arena edge and Roar markers appear",
          detail:
            "His dive covers half the arena. Clear its path first, then separate for the orange sky circles and avoid the floor circles; standing in a floor circle inflicts Hysteria. Do not use a fixed clock spot—the visible entry edge is the cue.",
          cues: ["lane", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "clees"],
          },
        },
        {
          id: "hot-wing-and-tail",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hot Wing / Hot Tail",
          command: "Wing: use his body line. Tail: move to his sides.",
          see: "Nidhogg begins casting Hot Wing or Hot Tail",
          detail:
            "The casts can arrive in either order. Hot Wing makes Nidhogg's sides unsafe; Hot Tail makes the head-to-tail line unsafe. Read the cast each time instead of memorizing a fixed sequence, and bait any following floor Roars away from the next safe space.",
          cues: ["lane", "sequence"],
          castActionIds: [6044, 6046],
          castBar: {
            abilityName: "Hot Wing",
            alternateAbilityNames: ["Hot Tail"],
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
        },
        {
          id: "akh-morn-and-bitter-hate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Akh Morn + Bitter Hate",
          command: "Stack and mitigate every Akh Morn; swap before eight stacks.",
          see: "Akh Morn begins casting on its marked target",
          detail:
            "Stay together through every hit: it starts at four hits and gains one per cast, up to seven. The active tank also accumulates Bitter Hate and dies at eight stacks; swap around five or six so the next sequence remains survivable.",
          cues: ["stack", "tankbuster"],
          castActionIds: [6072],
          castBar: {
            abilityName: "Akh Morn",
            sourceIds: ["cgwiki", "clees", "game-data"],
          },
          roleNotes: {
            tank: "Trade aggro at five or six Bitter Hate stacks; mitigate the stack sequence.",
            healer: "Plan stronger healing and mitigation for each later Akh Morn.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "clees", "game-data"],
          },
        },
        {
          id: "flame-blast-patterns",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Flame Blast patterns",
          command: "Read the Hot cast and move after each Flame Blast explodes.",
          see: "Flame Blast orb clusters appear with Hot Wing or Hot Tail",
          detail:
            "The patterns alternate. For Wing, resolve Wing, bait floor Roars, move through center after the edge explosions, then spread to corners for sky Roars. For Tail, start at the last-spawn corner, move center after the first blast, then take a safe cardinal after the second while avoiding the aimed Tail and final blast.",
          cues: ["sequence", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Minstrel's Ballad: Nidhogg's Rage",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Nidhogg%27s_Rage",
      kind: "wiki",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Minstrel's Ballad: Nidhogg's Rage Guide — Nidhogg Trial Mechanics",
      url: "https://eorzeantavern.com/nidhoggs-rage/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "clees",
      title: "The Minstrel's Ballad: Nidhogg's Rage",
      url: "https://clees.me/guides/nidhogg-ex/1000/",
      kind: "community",
      author: "CleeS",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "aspects",
      title: "Heavensward Extremes",
      url: "https://aspectsof.love/docs/ffxiv/extremes/heavens/",
      kind: "community",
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
