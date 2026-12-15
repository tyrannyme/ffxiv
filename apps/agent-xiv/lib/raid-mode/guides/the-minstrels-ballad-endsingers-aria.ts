import type { EncounterGuide } from "../types";

/**
 * Sparse synced-Extreme callouts for CFC 846 only. This is not the normal-mode
 * story trial The Final Day, nor an unrestricted mount-farm route.
 */
export const THE_MINSTRELS_BALLAD_ENDSINGERS_ARIA_GUIDE = {
  schemaVersion: 3,
  id: "the-minstrels-ballad-endsingers-aria-en-generated-1",
  dutyId: "cfc:846",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "synced-extreme",
  },
  sections: [
    {
      id: "synced-extreme",
      order: 10,
      kind: "prep",
      name: "Synced Extreme",
      cards: [
        {
          id: "extreme-not-normal-or-unsynced",
          type: "duty-note",
          placement: "reference",
          when: "Before pulling",
          severity: "wipe-risk",
          command: "Use Extreme assignments; this is not normal or an unsync burn.",
          see: "Duty Finder shows The Minstrel's Ballad: Endsinger's Aria",
          detail:
            "This is the level 90, item level 580 Extreme trial (CFC 846), not The Final Day. Set two light parties and a tank/healer-versus-DPS tower-column assignment before the pull; synced groups see the full combination sequence.",
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "icy-veins"],
          },
        },
      ],
    },
    {
      id: "the-endsinger",
      order: 20,
      kind: "boss",
      name: "the Endsinger",
      bossNameId: 10448,
      watch: {
        enterWhen: [{ type: "target", names: ["the Endsinger"], nameIds: [10448] }],
      },
      cards: [
        {
          id: "elegeia-read-stars-and-cleave",
          type: "lead",
          placement: "lead",
          mechanicName: "Elegeia Unforgotten",
          command: "Red: run from impact. Blue: stand at impact; then dodge the head.",
          see: "Red unringed or blue ringed planets circle as a central head faces a half-arena",
          detail:
            "Use an intercardinal without a planet. Move away from a red collision or into a blue collision before its knockback, then take the central head's safe half.",
          cues: ["proximity", "knockback"],
          castActionIds: [28662],
          castBar: {
            abilityName: "Elegeia Unforgotten",
            sourceIds: ["game-data", "cgwiki", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "icy-veins", "bossmod"],
          },
        },
        {
          id: "towers-tethers-and-elenchos",
          type: "mechanic",
          placement: "support",
          mechanicName: "Katasterismoi + Grip of Despair + Elenchos",
          command: "Break tethers by role side, then soak your tower on Elenchos's safe lane.",
          see: "Eight towers appear; role-paired tethers form as the boss shows glowing mouth or tears",
          detail:
            "First separate tanks/healers from DPS east–west, then take your assigned tower. A glowing mouth makes the middle lane unsafe; tears make the side lanes unsafe. Do not run straight to a tower before breaking the tether.",
          cues: ["lane", "sequence"],
          castActionIds: [28713, 28701, 28704, 28706],
          castBar: {
            abilityName: "Grip of Despair",
            alternateAbilityNames: ["Katasterismoi", "Elenchos"],
            sourceIds: ["game-data", "cgwiki", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "icy-veins", "bossmod"],
          },
        },
        {
          id: "fatalism-read-rewind-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Fatalism",
          command: "Start center; resolve the faster rewind: red out, blue in.",
          see: "Rewinding planet pairs appear on opposite intercardinals during Fatalism",
          detail:
            "The faster-spinning pair resolves first. Move away from red impacts and into blue impacts for their knockbacks. When two Fatalisms occur back-to-back, the second planet color is the other color; finish the strike before moving for towers.",
          cues: ["sequence", "knockback"],
          castActionIds: [28669],
          castBar: {
            abilityName: "Fatalism",
            sourceIds: ["game-data", "cgwiki", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "icy-veins", "bossmod"],
          },
        },
        {
          id: "twinsong-follow-safe-quadrant",
          type: "mechanic",
          placement: "support",
          mechanicName: "Twinsong's Aporrhoia + Theological Fatalism",
          command:
            "Find the donut in the safe half; rotate clockwise three times; then read rings.",
          see: "Five heads appear: a facing center head and four donut/circle quadrant heads",
          detail:
            "The center cleave and quadrant attacks leave one safe quadrant; it moves clockwise each Aporrhoia Unforgotten. For the rewind, one/two/three rings select the latest/middle/first snapshot. Read the center head's safe half, then find the donut head in it.",
          cues: ["donut", "sequence"],
          castActionIds: [28679, 28683],
          castBar: {
            abilityName: "Twinsong's Aporrhoia",
            followupAbilityNames: ["Theological Fatalism"],
            sourceIds: ["game-data", "cgwiki", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "icy-veins", "bossmod"],
          },
        },
        {
          id: "despair-role-markers-and-rewind",
          type: "mechanic",
          placement: "support",
          mechanicName: "Despair Unforgotten + Theological Fatalism",
          command:
            "Flares edge; donuts and stack center; circles spread—then repeat your ring's snapshot.",
          see: "Players receive Flare, donut, stack, or circle markers after Despair Unforgotten",
          detail:
            "The three snapshots are role-coded flare versus center, or all-player circles. Resolve each marker set, including the Elenchos after the second, then use one/two/three rings to repeat the latest/middle/first personal snapshot.",
          cues: ["spread", "stack"],
          castActionIds: [28690, 28683],
          castBar: {
            abilityName: "Despair Unforgotten",
            followupAbilityNames: ["Theological Fatalism"],
            sourceIds: ["game-data", "cgwiki", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "icy-veins", "bossmod"],
          },
        },
        {
          id: "endsong-follow-untargeted-heads",
          type: "mechanic",
          placement: "support",
          mechanicName: "Endsong's Aporrhoia + Endsong",
          command: "Stand behind a head without a ring; follow the next untargeted head twice.",
          see: "Six heads spawn and four rings travel toward selected heads",
          detail:
            "A ringed head emits the large circle AoE when reached. The first wave leaves the opposite side safe; later waves leave narrow edge spaces. Keep watching the rings through all three waves and be ready for Elenchos on the final resolution.",
          cues: ["sequence", "proximity"],
          castActionIds: [29361, 28699],
          castBar: {
            abilityName: "Endsong's Aporrhoia",
            followupAbilityNames: ["Endsong"],
            sourceIds: ["game-data", "cgwiki", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "icy-veins", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition, BNpcName, and Action sheets",
      url: "https://github.com/xivdev/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Minstrel's Ballad: Endsinger's Aria module",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Extreme/Ex3Endsinger",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Minstrel's Ballad: Endsinger's Aria",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Endsinger%27s_Aria",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Endsinger's Aria Extreme Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/the-endsingers-aria-extreme-trial-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hector-lectures",
      title: "Endsinger Extreme - Endsinger's Aria Animated Guide",
      url: "https://www.youtube.com/watch?v=AWtNrPfzp28",
      kind: "video",
      author: "Hector Lectures",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
