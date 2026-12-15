import type { EncounterGuide } from "../types";

/**
 * Covers the Patch 7.4-reworked Aurum Vale. Boss identities and current action IDs are verified
 * against English game data.
 */
export const THE_AURUM_VALE_GUIDE = {
  schemaVersion: 3,
  id: "the-aurum-vale-en-generated-1",
  dutyId: "cfc:5",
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
      id: "opening-trash",
      order: 1,
      kind: "trash",
      name: "Opening chamber",
      cards: [
        {
          id: "opening-patrol-pull",
          type: "duty-note",
          placement: "lead",
          when: "Crossing the open first chamber",
          severity: "wipe-risk",
          command: "Pull the first room in stages; watch the patrol.",
          see: "Several packs and a Vale wasp patrol sharing one open room",
          detail:
            "Patch 7.4 removed the Nether Nix pull-in and most hazardous floor pools, but the open room can still chain extra packs into a synced group. Fight on clear ground and stop before the patrol joins.",
          cues: ["adds", "poison"],
          roleNotes: {
            tank: "Use ranged pulls and let each group settle before moving deeper.",
            healer: "Stay close enough that a patrol join does not break line of sight.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "post-74-field-notes", "post-74-community-run"],
          },
        },
      ],
    },
    {
      id: "locksmith",
      order: 10,
      kind: "boss",
      name: "Locksmith",
      bossNameId: 1534,
      watch: {
        objectiveIndex: 0,
        enterWhen: [{ type: "target", names: ["Locksmith"], nameIds: [1534] }],
      },
      cards: [
        {
          id: "locksmith-gold-lung",
          type: "lead",
          placement: "lead",
          mechanicName: "Gold Lung / Morbol Fruit",
          command: "Eat a fruit when Gold Lung reaches 2 stacks.",
          see: "The Gold Lung debuff reaches 2",
          detail:
            "Gold Lung cannot be removed by Esuna. A fruit clears every stack and applies Morbid Meal, preventing another fruit interaction for 20 seconds; the fruit itself now remains available to everyone.",
          cues: ["poison"],
          roleNotes: {
            tank: "If incoming hits interrupt the interaction, stun Locksmith before eating.",
            healer: "Do not try to Esuna Gold Lung; watch players who delay their fruit.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "post-74-field-notes"],
          },
        },
      ],
    },
    {
      id: "goldvine-trash",
      order: 20,
      kind: "trash",
      name: "Morbol beds",
      cards: [
        {
          id: "goldvine-bad-breath-cc",
          type: "duty-note",
          placement: "lead",
          when: "A goldvine begins Bad Breath",
          severity: "important",
          command: "Stun Bad Breath; Sleep loose extras if needed.",
          see: "The goldvine turns and begins a wide frontal cone",
          detail:
            "Bad Breath applies several disabling debuffs. Face the goldvine away and stop the cast when a stun is available. Sleep or Repose can stabilize an accidental multi-pack pull, but party damage wakes sleeping enemies.",
          cues: ["cleave", "adds"],
          castBar: {
            abilityName: "Bad Breath",
            sourceIds: ["pocket-guide", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "pocket-guide", "post-74-field-notes", "game-data"],
          },
        },
      ],
    },
    {
      id: "coincounter",
      order: 30,
      kind: "boss",
      name: "Coincounter",
      bossNameId: 1533,
      watch: {
        objectiveIndex: 2,
        enterWhen: [{ type: "target", names: ["Coincounter"], nameIds: [1533] }],
      },
      cards: [
        {
          id: "coincounter-eye-swing",
          type: "lead",
          placement: "lead",
          mechanicName: "Eye of the Beholder → 100-tonze Swing",
          command: "Step inside Eye, then run out for Swing.",
          see: "A C-shaped orange AoE, followed by a full circle around Coincounter",
          detail:
            "Current Coincounter attacks have ground telegraphs. Eye is safe close to the boss or directly behind it; the following Swing is the opposite and can kill a non-tank near the boss.",
          cues: ["donut", "sequence"],
          castActionIds: [45747, 45746],
          castBar: {
            abilityName: "Eye of the Beholder",
            followupAbilityNames: ["100-tonze Swing"],
            sourceIds: ["cgwiki", "post-74-field-notes", "game-data"],
          },
          roleNotes: {
            tank: "Stun 100-tonze Swing if it would catch someone.",
            melee: "Stun Swing if needed, or disengage beyond its orange circle.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "post-74-field-notes", "game-data"],
          },
        },
      ],
    },
    {
      id: "misers-mistress",
      order: 40,
      kind: "boss",
      name: "Miser's Mistress",
      bossNameId: 1532,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Miser's Mistress"],
            nameIds: [1532],
          },
        ],
      },
      cards: [
        {
          id: "mistress-sow-fruits",
          type: "lead",
          placement: "lead",
          mechanicName: "Sow → Germinate",
          command: "Kill every spawned fruit before it germinates.",
          see: "Miser's Mistress moves to center and five targetable fruits appear",
          detail:
            "Swap damage from the boss to all five fruits. Any fruit left alive after Germinate hatches into a seedling whose attacks add Burrs and can overwhelm the party.",
          cues: ["adds", "sequence"],
          castActionIds: [46000, 46001],
          castBar: {
            abilityName: "Sow",
            followupAbilityNames: ["Germinate"],
            sourceIds: ["cgwiki", "post-74-field-notes", "game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "post-74-field-notes", "game-data"],
          },
        },
        {
          id: "mistress-burrs-fruit",
          type: "mechanic",
          placement: "support",
          mechanicName: "Burrs / Morbol Fruit",
          command: "Eat a fruit at 2–3 Burrs stacks.",
          see: "Your Burrs debuff reaches 2 or 3",
          detail:
            "Fruit clears all Burrs. If Bad Breath hits you, use a fruit immediately to clear its bundle of disabling debuffs instead of removing them one at a time; Morbid Meal prevents another fruit interaction for 20 seconds.",
          cues: ["poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "post-74-field-notes"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Aurum Vale",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/f507633618c/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "patch-7-4",
      title: "Patch 7.4 Notes",
      url: "https://na.finalfantasyxiv.com/lodestone/topics/detail/597d1b99656a1a0d3ba6501a48d43ec46c667068/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.4",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Aurum Vale",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Aurum_Vale",
      kind: "wiki",
      revision: "current post-7.4 page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "FFXIV Aurum Vale Dungeon Guide",
      url: "https://eorzeantavern.com/dungeons/a-realm-reborn/aurum-vale/",
      kind: "article",
      author: "Eorzean Tavern",
      revision: "2026 guide retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "post-74-field-notes",
      title: "Legacy Dungeon Changes — 7.4 Edition",
      url: "https://www.reddit.com/r/ffxivdiscussion/comments/1pnzu1y/legacy_dungeon_changes_74_edition/",
      kind: "community",
      author: "BlackmoreKnight and commenters",
      revision: "Patch 7.4 field test and follow-up corrections",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "post-74-community-run",
      title: "Aurum Vale and Dzemael Darkhold Patch 7.4 changes",
      url: "https://www.reddit.com/r/ffxiv/comments/1pqz0be/i_havent_seen_anyone_mention_it_but_here_are_are/",
      kind: "community",
      revision: "Patch 7.4 player reports",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Aurum Vale (Normal) — mined enemy ability data",
      url: "https://ffxivguide.akurosia.org/arr/the-aurum-vale.html",
      kind: "article",
      author: "Akurosia Kamo",
      revision: "2025-09-12; used only for unchanged goldvine ability mapping",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "XIVAPI current English CFC, BNpcName, and Action rows",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=604,45741,45742,45743,45744,45745,45746,45747,45996,45997,45998,45999,46000,46001&fields=Name,Cast100ms,Omen",
      kind: "game-data",
      revision: "game c3f948214b90e498; datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
