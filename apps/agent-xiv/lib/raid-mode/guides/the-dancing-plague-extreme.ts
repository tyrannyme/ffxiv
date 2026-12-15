import type { EncounterGuide } from "../types";

/**
 * Covers the Extreme, level synced. The authoring packet confirms the duty identity, but not a
 * Titania BNpcName row or action IDs, so tracking deliberately uses a defensive target-name
 * fallback and cards omit unverified action identities.
 */
export const THE_DANCING_PLAGUE_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-dancing-plague-extreme-en-generated-1",
  dutyId: "cfc:658",
  locale: "en",
  variant: "synced-extreme",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "titania-extreme",
      order: 10,
      kind: "boss",
      name: "Titania",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Titania"],
          },
        ],
      },
      cards: [
        {
          id: "titania-ex-mist-flame-rune",
          type: "lead",
          placement: "lead",
          mechanicName: "Mist Rune → Flame Rune",
          command: "Fill every tower, then split stacks into puddles",
          see: "Eight water towers count down; then both healers receive stack markers",
          detail:
            "Assign one player to every tower. Occupied towers become puddles that grant Fire Resistance; split into two light parties and resolve each healer stack inside a separate puddle.",
          cues: ["stack", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern", "game-data"],
          },
        },
        {
          id: "titania-ex-phantom-rune",
          type: "mechanic",
          placement: "support",
          mechanicName: "Phantom Rune",
          command: "Open wings: move out; spinning staff: move in",
          see: "During Phantom Rune's cast, Titania opens butterfly wings or spins her staff",
          detail:
            "This is a circle or donut based on the animation, including the random late-fight pair. React to each tell rather than assuming the order.",
          cues: ["donut"],
          castBar: {
            abilityName: "Phantom Rune",
            sourceIds: ["console-games-wiki", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern", "game-data"],
          },
        },
        {
          id: "titania-ex-thunder-rune",
          type: "mechanic",
          placement: "support",
          mechanicName: "Thunder Rune",
          command: "Pass the tether after each hit, away from party",
          see: "A player is tethered to Titania and takes repeated lightning circles",
          detail:
            "The tethered player must avoid clipping the group, then hand it to the next assigned player. Taking a second hit with the resistance-down debuff is fatal.",
          cues: ["sequence", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern"],
          },
        },
        {
          id: "titania-ex-growth-brambles",
          type: "mechanic",
          placement: "support",
          mechanicName: "Growth Rune + Chain of Brambles",
          command: "Break tethers in the uncovered corners",
          see: "Opposite corners fill with thorn lines as support-to-DPS tethers attach",
          detail:
            "Start in assigned support and DPS groups on opposite sides, then run to the two corners untouched by thorns. Break the tethers promptly without crossing the hazards.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern"],
          },
        },
        {
          id: "titania-ex-adds",
          type: "mechanic",
          placement: "support",
          mechanicName: "Mustardseed, Puck, and Peaseblossom",
          command: "Kill Mustardseed first; tanks separate the others",
          see: "Titania becomes untargetable and the three named adds spawn with a filling power gauge",
          detail:
            "Mustardseed's Whispering Wind is the urgent wipe threat. Tanks keep Puck and Peaseblossom apart while the party defeats every add before Titania's Power finishes filling.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern", "pcgamesn"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "The Dancing Plague (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Dancing_Plague_(Extreme)",
      kind: "wiki",
      revision: "accessed 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Dancing Plague (Extreme) Guide — Titania Mechanics",
      url: "https://eorzeantavern.com/dancing-plague-extreme/",
      kind: "article",
      author: "Eorzean Tavern",
      revision: "accessed 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pcgamesn",
      title: "FFXIV Titania EX guide: how to conquer the FF14 Dancing Plague trial",
      url: "https://www.pcgamesn.com/final-fantasy-xiv/ffxiv-titania-dancing-plague-ex-guide",
      kind: "article",
      author: "Harry Shepherd",
      revision: "published 2019-07-09; accessed 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition and related sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
