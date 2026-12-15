import type { EncounterGuide } from "../types";

/**
 * Covers the 24-player Chaotic alliance raid. PF layouts are intentionally described as agreements
 * rather than encoded coordinates.
 */
export const THE_CLOUD_OF_DARKNESS_CHAOTIC_GUIDE = {
  schemaVersion: 3,
  id: "the-cloud-of-darkness-chaotic-en-generated-1",
  dutyId: "cfc:1010",
  locale: "en",
  variant: "party-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
    prepSectionId: "party-finder-setup",
  },
  sections: [
    {
      id: "party-finder-setup",
      order: 10,
      kind: "prep",
      name: "Before Pull",
      cards: [
        {
          id: "confirm-pf-layout",
          type: "duty-note",
          placement: "lead",
          when: "Party Finder setup",
          severity: "wipe-risk",
          command: "Confirm light parties, tiles, towers, and swap spots.",
          see: "The alliance is forming before the pull",
          detail:
            "This is a 24-player coordination check. PF layouts differ by data center and raidplan: agree the A/B/C positions, tile movement priority, tower fills, and Looming Chaos swap locations before pulling. This guide deliberately does not prescribe a universal set of markers.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-wiki"],
          },
        },
      ],
    },
    {
      id: "cloud-of-darkness",
      order: 20,
      kind: "boss",
      name: "Cloud of Darkness",
      bossNameId: 13624,
      watch: {
        enterWhen: [{ type: "target", names: ["Cloud of Darkness"], nameIds: [13624] }],
        phases: [
          {
            id: "diamond-floor",
            order: 1,
            name: "Diamond Floor",
            enterWhen: [{ type: "target", names: ["Cloud of Darkness"], nameIds: [13624] }],
          },
          {
            id: "platforms-and-tiles",
            order: 2,
            name: "Platforms and Tiles",
            enterWhen: [{ type: "cast", actionIds: [40449] }],
          },
        ],
      },
      cards: [
        {
          id: "blade-of-darkness-read-arms",
          type: "lead",
          placement: "lead",
          mechanicName: "Blade of Darkness",
          command: "Read her arms: low hand safe; crossed arms, go out.",
          see: "One hand is held low, or both arms cross before her",
          detail:
            "A raised arm leaves safety behind the opposite, low hand. Crossed arms instead signal a point-blank attack, so leave the boss. Do not assume the opener's order; the two versions alternate.",
          cues: ["cleave", "donut"],
          castActionIds: [40443, 40445, 40447],
          castBar: {
            abilityName: "Blade of Darkness",
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-wiki", "bossmod"],
          },
        },
        {
          id: "deluge-stand-on-remaining-floor",
          type: "mechanic",
          placement: "support",
          mechanicName: "Deluge of Darkness",
          command: "Move onto the unmarked floor before it resolves.",
          see: "Orange floor sections appear during a raidwide cast",
          detail:
            "The orange sections disappear at the hit. The remaining floor is the only safe footing; being on a removed section drops you into the void. Mitigate and heal the raidwide and its damage-over-time effect.",
          cues: ["raidwide", "sequence"],
          castActionIds: [40509, 40449],
          castBar: {
            abilityName: "Deluge of Darkness",
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
        {
          id: "stored-aero-death-plan-landing",
          type: "mechanic",
          placement: "support",
          mechanicName: "Enaero IV / Endeath IV",
          command: "Remember the stored push or pull for after Blade.",
          see: "Enaero IV or Endeath IV is cast before the next Blade",
          detail:
            "Enaero stores Aero's knockback; Endeath stores Death's pull. The stored effect resolves without its own cast bar after Blade of Darkness, so choose the Blade safe spot with your landing or pull path already clear.",
          cues: ["knockback", "push"],
          castActionIds: [40532, 40531],
          castBar: {
            abilityName: "Enaero IV",
            alternateAbilityNames: ["Endeath IV"],
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
        {
          id: "particle-concentration-fill-count",
          type: "mechanic",
          placement: "support",
          mechanicName: "Particle Concentration",
          command: "Fill your assigned tower with its required count.",
          see: "Towers appear across the platforms and center tiles",
          detail:
            "The center uses one- and two-player towers; the outer platforms use three-player towers. Follow the agreed PF priority when a one-player tower is not already on its owner's tile. An unfilled tower hits the whole raid.",
          cues: ["spread", "sequence"],
          castActionIds: [40472],
          castBar: {
            abilityName: "Particle Concentration",
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
        {
          id: "curse-face-out",
          type: "mechanic",
          placement: "support",
          mechanicName: "Curse of Darkness",
          command: "Face out before your Curse cone expires.",
          see: "Stygian Shadows cast Curse of Darkness and apply a timer",
          detail:
            "The delayed cone uses your facing at expiration. Outer-platform players should point it away from the group; do not turn through allies while it resolves.",
          cues: ["raidwide", "cleave"],
          castActionIds: [40498],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
        {
          id: "particle-beam-spread-or-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "Particle Beam",
          command: "Diffusive-force: spread · Chaos-condensed: line stack",
          see: "The Particle Beam cast names its spread or line-stack pattern",
          detail:
            "Diffusive-force Particle Beam is the spread; Chaos-condensed Particle Beam is the group line stack. For the line stack, tanks take the front and mitigate the heavier closest hit. Use the PF's group positions rather than crossing the tile grid ad hoc.",
          cues: ["spread", "line-stack"],
          castActionIds: [40464, 40461],
          castBar: {
            abilityName: "Diffusive-force Particle Beam",
            alternateAbilityNames: ["Chaos-condensed Particle Beam"],
            sourceIds: ["icy-veins", "bossmod"],
          },
          roleNotes: {
            tank: "Take the front of your line stack and mitigate its closest-target damage.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
        {
          id: "looming-chaos-provoke",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Looming Chaos",
          command: "Return to your PF spot; tanks provoke after the swap.",
          see: "Paired tethers appear during Looming Chaos",
          detail:
            "The tethered pairs exchange positions according to the pre-agreed layout. The swap resets aggro, so tanks must immediately establish control of the boss and their Stygian Shadow before autos run loose.",
          cues: ["sequence", "tankbuster"],
          castActionIds: [41674],
          castBar: {
            abilityName: "Looming Chaos",
            sourceIds: ["icy-veins", "bossmod"],
          },
          roleNotes: {
            tank: "Provoke immediately after the exchange; do not wait for autos to choose a target.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
        {
          id: "flood-of-darkness-interrupt",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Stygian Shadow: Flood of Darkness",
          command: "Interrupt your Shadow's Flood of Darkness.",
          see: "A Stygian Shadow begins casting Flood of Darkness",
          detail:
            "This add cast is interruptible and damages the raid if allowed through. Coordinate the interrupt on each outer platform; it is not a Cloud of Darkness arena-transition cast.",
          cues: ["raidwide"],
          castActionIds: [40503],
          castBar: {
            abilityName: "Flood of Darkness",
            sourceIds: ["icy-veins", "bossmod"],
          },
          roleNotes: {
            tank: "Use Interject on your platform's Stygian Shadow; call for coverage if unavailable.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "Chaotic Alliance Raid: The Cloud of Darkness Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/chaotic-alliance-raid-cloud-of-darkness-guide",
      kind: "article",
      author: "Torael Valdis",
      revision: "2026-05-08",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-wiki",
      title: "The Cloud of Darkness (Chaotic)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Cloud_of_Darkness_(Chaotic)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Cloud of Darkness (Chaotic)",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Chaotic/Ch01CloudOfDarkness",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
