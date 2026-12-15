import type { EncounterGuide } from "../types";

/**
 * Sparse synced guide for the level 70 Extreme trial. Normal-mode Seiryu is
 * CFC 637; this artifact deliberately models only CFC 638's added pressure.
 */
export const THE_WREATH_OF_SNAKES_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-wreath-of-snakes-extreme-en-generated-1",
  dutyId: "cfc:638",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "seiryu",
      order: 10,
      kind: "boss",
      name: "Seiryu",
      bossNameId: 7922,
      watch: {
        enterWhen: [{ type: "target", names: ["Seiryu"], nameIds: [7922] }],
        phases: [
          {
            id: "seiryu-island",
            order: 1,
            name: "Island",
            enterWhen: [{ type: "target", names: ["Seiryu"], nameIds: [7922] }],
          },
          {
            id: "seiryu-outer-water",
            order: 2,
            name: "Outer Water",
            enterWhen: [{ type: "cast", actionIds: [14283] }],
          },
        ],
      },
      cards: [
        {
          id: "cursekeeper-tank-swap",
          type: "lead",
          placement: "lead",
          mechanicName: "Cursekeeper → Infirm Soul",
          command: "Swap before Infirm Soul; mitigate the buster.",
          see: "Cursekeeper appears on the highest-enmity tank",
          detail:
            "Do not let Infirm Soul hit the Cursekeeper target. Damage taken while cursed is stored, then copied to the party when the curse ends; this is commonly lethal at sync.",
          cues: ["tankbuster", "raidwide"],
          castActionIds: [14290],
          roleNotes: {
            tank: "Provoke after Cursekeeper begins; use strong mitigation for Infirm Soul.",
            healer:
              "Plan for a heavy tankbuster, then the stored-damage explosion if the swap fails.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "bossmod", "game-data"],
          },
        },
        {
          id: "summon-shiki-gauntlet",
          type: "mechanic",
          placement: "support",
          mechanicName: "Summon Shiki",
          command: "Resolve tethers, then kill Mud Shiki in staggered waves.",
          see: "Shiki adds appear and Seiryu's Focus begins filling",
          detail:
            "Aim Red Shiki tethers to their nearest edge; the Blue-marked healer goes far while the party line-stacks. Tanks take the two Rock Shiki tethers and face them away. Interrupt each large Mud Shiki's Stoneskin and stagger add deaths—their explosions are raidwide and the 90-second Focus meter is a wipe.",
          cues: ["adds", "sequence"],
          castActionIds: [14286, 14288],
          castBar: {
            abilityName: "Summon Shiki",
            sourceIds: ["cgwiki", "bossmod"],
          },
          roleNotes: {
            tank: "Take one Rock Shiki tether each; interrupt the large Mud Shiki's Stoneskin.",
            healer: "Keep the party topped through staggered Mud Shiki death explosions.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "bossmod"],
          },
        },
        {
          id: "dragons-wake-return-island",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dragon's Wake",
          command: "Shield the hit, then return to dry island.",
          see: "Seiryu begins the long Dragon's Wake cast",
          detail:
            "The transition expands the arena into surrounding water. Water continually punishes you and prevents casting, so dodge White Water while getting back to the central island.",
          cues: ["raidwide", "poison"],
          castActionIds: [14283],
          castBar: {
            abilityName: "Dragon's Wake",
            sourceIds: ["hungrychad", "bossmod"],
          },
          roleNotes: {
            healer:
              "Top and shield before the transition damage; be ready to heal the party's return.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "bossmod"],
          },
        },
        {
          id: "snakes-force-of-nature",
          type: "mechanic",
          placement: "support",
          mechanicName: "Snakes + Force of Nature",
          command: "Set up to be pushed toward the snake wall.",
          see: "A snake wall charges as the mountain Shiki raises a fist",
          detail:
            "First avoid the half-arena Handprints indicated by the raised fist. Then use Force of Nature's center knockback and the snakes' opposite push to stay on dry land; the water is not a safe knockback destination.",
          cues: ["knockback", "sequence"],
          castActionIds: [14312, 14315, 14327],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "bossmod"],
          },
        },
        {
          id: "onmyo-and-kuji-kiri",
          type: "mechanic",
          placement: "support",
          mechanicName: "Onmyo Circle + Kuji-kiri",
          command: "Read both sigils, then move into the first lines' old safe lane.",
          see: "A Yin-Yang or Serpent Eye sigil appears, then crisscrossing lines",
          detail:
            "Yin-Yang is a point-blank circle: move out. Serpent Eye is a donut: move in. In the later Kuji-kiri, a second line set covers the first set's safe spaces—wait for the first lines to vanish, then move there.",
          cues: ["donut", "sequence"],
          castActionIds: [14305, 14849],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "bossmod"],
          },
        },
        {
          id: "serpent-ascending-towers",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Serpent Ascending",
          command: "Spread marked players; fill every tower with the other four.",
          see: "Red-arrow spread markers appear, followed by four towers",
          detail:
            "During the later version, tanks and healers take one tower each while the marked group spreads to assigned positions. Agree the positions before the pull; overlap or an empty tower is costly when synced.",
          cues: ["spread", "sequence"],
          castActionIds: [14300, 14301],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad", "bossmod"],
          },
        },
        {
          id: "forbidden-arts-light-parties",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Forbidden Arts",
          command: "Later, split into two four-player line stacks.",
          see: "Line-stack markers appear on both healers",
          detail:
            "The first Forbidden Arts can be shared as one party. After Blazing Aramitama, split into preassigned light parties on opposite sides of Seiryu so the two marked healer lines do not clip each other.",
          cues: ["line-stack", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "hungrychad"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Wreath of Snakes (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Wreath_of_Snakes_(Extreme)",
      kind: "wiki",
      revision: "oldid 1490707",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hungrychad",
      title: "Seiryu (Extreme) Guide – Final Fantasy XIV",
      url: "https://www.hungrychad.com/2020/01/final-fantasy-xiv-seiryu-extreme-guide.html",
      kind: "article",
      author: "Chad",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Wreath of Snakes (Extreme)",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Extreme/Ex9Seiryu.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
