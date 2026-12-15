import type { EncounterGuide } from "../types";

/**
 * CFC, territory, boss names, action IDs, and cast durations are locally verified; mechanic
 * priority is synthesized from current practitioner guides and local encounter implementations.
 */
export const MT_GULG_GUIDE = {
  schemaVersion: 3,
  id: "mt-gulg-en-generated-1",
  dutyId: "cfc:659",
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
      id: "wall-pulls",
      order: 1,
      kind: "trash",
      name: "Wall-to-wall pulls",
      cards: [
        {
          id: "wall-pulls-cycle-mitigation",
          type: "duty-note",
          placement: "lead",
          when: "The opening five packs and the final three packs",
          severity: "wipe-risk",
          command: "Mitigate from first contact; cycle cooldowns through the pull.",
          see: "Several packs are gathered before the next barrier",
          detail:
            "These are unusually punishing wall-to-wall pulls. Tanks should use a major cooldown while enemies collect instead of saving it; healers should expect sustained tank damage. Split the pull if the party is not ready.",
          cues: ["adds", "tankbuster"],
          roleNotes: {
            tank: "Use mitigation before the pack finishes grouping.",
            healer: "Plan sustained healing, not only an opening burst.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
      ],
    },
    {
      id: "forgiven-cruelty",
      order: 10,
      kind: "boss",
      name: "Forgiven Cruelty",
      bossNameId: 8260,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Forgiven Cruelty"],
            nameIds: [8260],
          },
        ],
      },
      cards: [
        {
          id: "cruelty-typhoon-wing",
          type: "lead",
          placement: "lead",
          mechanicName: "Typhoon Wing",
          command: "Stand along a triangle edge; avoid the wind orbs.",
          see: "Three bright green points form a triangle under the airborne boss",
          detail:
            "The points fire long cones, so the triangle sides are safe. Later casts add a large circle at the boss and wind-orb circles in those safe sections; choose a triangle edge clear of every circle.",
          cues: ["sequence", "cleave"],
          castActionIds: [15614, 15615, 15616, 15617, 15618, 17153],
          castBar: {
            abilityName: "Typhoon Wing",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "cruelty-lumen-infinitum",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lumen Infinitum",
          command: "Leave the boss's face before the laser fires.",
          see: "The boss rises and turns toward a player while casting",
          detail: "This line has no ground marker and is wider than it first appears.",
          cues: ["lane"],
          castActionIds: [16818],
          castBar: {
            abilityName: "Lumen Infinitum",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "forgiven-whimsy",
      order: 20,
      kind: "boss",
      name: "Forgiven Whimsy",
      bossNameId: 8261,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Forgiven Whimsy"],
            nameIds: [8261],
          },
        ],
      },
      cards: [
        {
          id: "whimsy-exegesis",
          type: "lead",
          placement: "lead",
          mechanicName: "Exegesis",
          command: "Match its faces to the floor; take a blank tile.",
          see: "The boss rearranges and lights the faces in its 3×3 pattern",
          detail:
            "Face tiles explode in the matching arena positions. Later, large donut AoEs from bright spheres overlap the pattern, so use a blank tile outside every donut.",
          cues: ["sequence", "donut"],
          castActionIds: [15622, 16987, 16988, 16989],
          castBar: {
            abilityName: "Exegesis",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "whimsy-judgment-day",
          type: "mechanic",
          placement: "support",
          mechanicName: "Judgment Day",
          command: "Soak each falling-orb tower with one player.",
          see: "A meteor circle appears as an orb descends into it",
          detail:
            "Two towers resolve in sequence. An empty tower damages the party and gives Vulnerability Up; one player is enough for each.",
          cues: ["stack", "sequence"],
          castActionIds: [15631],
          castBar: {
            abilityName: "Judgment Day",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "forgiven-obscenity",
      order: 30,
      kind: "boss",
      name: "Forgiven Obscenity",
      bossNameId: 8262,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Forgiven Obscenity"],
            nameIds: [8262],
          },
        ],
      },
      cards: [
        {
          id: "obscenity-feather-marionette",
          type: "lead",
          placement: "lead",
          mechanicName: "Feather Marionette",
          command: "Find the glowing clone; hug its circle's edge.",
          see: "Four clones appear, but one has glowing rings around its weapon",
          detail:
            "The glowing clone's Divine Diminuendo is paired with rings. Stand just outside its initial circle to land in the gap before the inner ring; then re-check the glowing clone for the following line pattern.",
          cues: ["donut", "sequence"],
          castActionIds: [15645, 15640, 15641, 15649],
          castBar: {
            abilityName: "Feather Marionette",
            followupAbilityNames: ["Divine Diminuendo"],
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "obscenity-solitaire-ring",
          type: "mechanic",
          placement: "support",
          mechanicName: "Solitaire Ring",
          command: "Start at the furthest ring; move into each cleared lane.",
          see: "Rings appear at different distances in six floor columns",
          detail:
            "The furthest ring fires last. Let closer lines resolve, then step into the lane they just cleared before the remaining lines sweep it.",
          cues: ["lane", "sequence"],
          castActionIds: [17066, 15653, 15655],
          castBar: {
            abilityName: "Solitaire Ring",
            followupAbilityNames: ["Gold Chaser"],
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Mt. Gulg",
      url: "https://ffxiv.consolegameswiki.com/wiki/Mt._Gulg",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Mt. Gulg — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/mt-gulg",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Mt. Gulg modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Shadowbringers/Dungeon/D05MtGulg",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
