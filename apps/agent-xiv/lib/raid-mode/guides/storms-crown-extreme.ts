import type { EncounterGuide } from "../types";

/** Covers CFC 871 (Extreme, level synced); target-name tracking awaits live ID verification. */
export const STORMS_CROWN_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "storms-crown-extreme-en-generated-1",
  dutyId: "cfc:871",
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
      id: "barbariccia",
      order: 10,
      kind: "boss",
      name: "Barbariccia",
      watch: {
        enterWhen: [{ type: "target", names: ["Barbariccia"] }],
      },
      cards: [
        {
          id: "savage-barbery-hair-raid-read-the-body",
          type: "lead",
          placement: "lead",
          mechanicName: "Savage Barbery → Hair Raid",
          command: "Read her pose; dodge the first hit, then the sword follow-up.",
          see: "She throws her sword, then raises or lowers it; afterward she floats or crouches",
          detail:
            "Raised sword means front-and-back lines: stand to her side away from the sword. Lowered means donut: stay in her hitbox away from it. For Hair Raid, floating means stay in her hitbox for its donut; crouching means go to the wall by the sword for the inward cone. Then resolve the simultaneous spread or healer-light-party stacks.",
          cues: ["donut", "sequence"],
          castActionIds: [29796, 29798, 29833, 29835, 30076, 30078],
          castBar: {
            abilityName: "Savage Barbery",
            followupAbilityNames: ["Hair Raid"],
            sourceIds: ["balance", "icy-veins", "bossmod", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["balance", "icy-veins", "bossmod", "game-data"],
          },
        },
        {
          id: "void-aero-iii-swap",
          type: "mechanic",
          placement: "support",
          mechanicName: "Void Aero III",
          command: "Swap tanks during the cast; mitigate the buster.",
          see: "Void Aero III appears on the boss cast bar after a raidwide",
          detail:
            "It hits the main tank and applies Wind Resistance Down, so the off-tank provokes during the cast instead of waiting for the hit.",
          cues: ["tankbuster"],
          castActionIds: [30065],
          castBar: {
            abilityName: "Void Aero III",
            sourceIds: ["balance", "icy-veins", "bossmod", "game-data"],
          },
          roleNotes: {
            tank: "Provoke during the cast; use mitigation for the hit.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["balance", "icy-veins", "bossmod", "game-data"],
          },
        },
        {
          id: "teasing-tangles-secret-breeze-pairs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Teasing Tangles → Secret Breeze",
          command: "Stay in your tangle; pair the stacks and separate the flays.",
          see: "A support and DPS tether to each cardinal tangle, then cones fire from center",
          detail:
            "Do not leave the tether circle. Keep Hair Flay players away; pair each Upbraid player with an unmarked partner on a safe side of the cardinal cones. After the stacks, fan out slightly for the invisible player-targeted cones.",
          cues: ["sequence", "spread"],
          castActionIds: [30121, 29715, 30120, 30080],
          castBar: {
            abilityName: "Teasing Tangles",
            followupAbilityNames: ["Hair Flay", "Upbraid", "Secret Breeze"],
            sourceIds: ["balance", "icy-veins", "bossmod", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["balance", "icy-veins", "bossmod", "game-data"],
          },
        },
        {
          id: "winding-gale-boulder-break-brittle-boulder",
          type: "mechanic",
          placement: "support",
          mechanicName: "Winding Gale → Boulder Break → Brittle Boulder",
          command: "Dodge the gales, tanks share, then bait center and spread.",
          see: "Curved and straight wind lanes cross the arena; rocks then spread markers appear",
          detail:
            "Both tanks share Boulder Break while avoiding Winding Gale. Once the curved lanes clear, stack in the center to place the Brittle Boulder ground AoEs together, then move to assigned spread positions for the second set of markers.",
          cues: ["lane", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["balance", "icy-veins", "bossmod"],
          },
          roleNotes: {
            tank: "Both tanks stack and mitigate Boulder Break.",
          },
        },
        {
          id: "blow-away-impact-bold-boulder-trample",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Blow Away → Impact → Bold Boulder",
          command: "Bait together, respect the knockback, then tanks split.",
          see: "Ground puddles and rushes lead into a center knockback and tank flare markers",
          detail:
            "Move as a group to bait Blow Away while dodging the rushes. For Impact, use knockback prevention or stand close enough not to be sent into the edge. Tanks then separate Bold Boulder from the party while the healer stack resolves.",
          cues: ["knockback", "tankbuster"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["balance", "icy-veins", "bossmod"],
          },
          roleNotes: {
            tank: "Take the two Bold Boulder flares apart from the party.",
          },
        },
        {
          id: "entanglement-secret-breeze-intercards",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Entanglement → Secret Breeze",
          command: "Hold your pair's intercardinal, then separate for cones.",
          see: "A support-DPS pair is tethered with matching symbols before cardinal cones",
          detail:
            "Keep the pair inside its tether circle at an intercardinal to avoid the first Secret Breeze cones. When they finish, spread apart for the player-targeted cones; do not break the tether circle.",
          cues: ["sequence", "spread"],
          castActionIds: [30125, 30080],
          castBar: {
            abilityName: "Entanglement",
            followupAbilityNames: ["Secret Breeze"],
            sourceIds: ["balance", "icy-veins", "bossmod", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["balance", "icy-veins", "bossmod", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "balance",
      title: "Storm's Crown (Extreme)",
      url: "https://www.thebalanceffxiv.com/encounters/extreme/ex4/",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Storm's Crown Extreme Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/storms-crown-extreme-trial-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Ex4Barbariccia encounter module",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Extreme/Ex4Barbariccia",
      kind: "code",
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
} satisfies EncounterGuide;
