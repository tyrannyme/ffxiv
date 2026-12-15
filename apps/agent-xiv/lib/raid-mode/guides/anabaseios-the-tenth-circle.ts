import type { EncounterGuide } from "../types";

/**
 * Covers the Normal version of Anabaseios: The Tenth Circle. It deliberately covers only the
 * visible, high-consequence Normal-mode calls.
 */
export const ANABASEIOS_THE_TENTH_CIRCLE_GUIDE = {
  schemaVersion: 3,
  id: "anabaseios-the-tenth-circle-en-generated-1",
  dutyId: "cfc:938",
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
      id: "pandaemonium",
      order: 10,
      kind: "boss",
      name: "Pandæmonium",
      bossNameId: 12354,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Pandæmonium"],
            nameIds: [12354],
          },
        ],
      },
      cards: [
        {
          id: "touchdown-use-web-bridge",
          type: "lead",
          placement: "lead",
          mechanicName: "Touchdown",
          command: "Cross the web bridge to a side platform.",
          see: "Pandæmonium begins Touchdown after a bridge appears",
          detail:
            "The central platform is fully unsafe. Use the bridge made by Entangling Web and wait on the connected side platform until the impact resolves.",
          cues: ["proximity"],
          castActionIds: [33421],
          castBar: {
            abilityName: "Touchdown",
            sourceIds: ["icy-veins", "game8-jp", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8-jp", "game-data"],
          },
        },
        {
          id: "pandaemoniac-pillars-soak-and-read",
          type: "mechanic",
          placement: "support",
          mechanicName: "Pandæmoniac Pillars",
          command: "Soak a tower, then read circle or donut.",
          see: "Towers appear, followed by a still or spinning pillar",
          detail:
            "Each tower needs a player. After soaking, a still pillar is a point-blank circle: move away. A spinning pillar is a donut: move inside its ring or stay farther out.",
          cues: ["donut", "sequence"],
          castActionIds: [33373, 33408],
          castBar: {
            abilityName: "Pandæmoniac Pillars",
            sourceIds: ["icy-veins", "game8-jp", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8-jp", "game-data"],
          },
        },
        {
          id: "silkspit-spread-clear-posts",
          type: "mechanic",
          placement: "support",
          mechanicName: "Silkspit",
          command: "Spread away from players and posts.",
          see: "Three players receive silk circle markers",
          detail:
            "Do not place a Silkspit circle beside a post. If a player is tethered to a post, another player must cross the tether to break it before its Binding Soul Snare stacks become lethal.",
          cues: ["spread"],
          castActionIds: [33369, 33404],
          castBar: {
            abilityName: "Silkspit",
            sourceIds: ["icy-veins", "game8-jp", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8-jp", "game-data"],
          },
        },
        {
          id: "parted-plumes-follow-slices",
          type: "mechanic",
          placement: "support",
          mechanicName: "Parted Plumes",
          command: "Avoid the center; follow the cones into cleared space.",
          see: "A central puddle sends conal slices around the arena",
          detail:
            "Stay out of the central puddle. The cones resolve in order: wait in the most recently hit space, then move into the space cleared by the first cone.",
          cues: ["sequence"],
          castActionIds: [33392, 33429],
          castBar: {
            abilityName: "Parted Plumes",
            sourceIds: ["icy-veins", "game8-jp", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8-jp", "game-data"],
          },
        },
        {
          id: "harrowing-hell-front-and-mitigate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Harrowing Hell",
          command: "Mitigate and stand forward for the knockback.",
          see: "Pandæmonium repeatedly slams the arena",
          detail:
            "This is repeated raid damage followed by a knockback from the front. Stay toward the front so the knockback cannot throw you off the platform; knockback immunity does not work.",
          cues: ["raidwide", "knockback"],
          castActionIds: [33386, 33423],
          castBar: {
            abilityName: "Harrowing Hell",
            sourceIds: ["icy-veins", "game8-jp", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8-jp", "game-data"],
          },
        },
        {
          id: "wicked-step-tank-towers",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Wicked Step",
          command: "Tanks: soak one tower each; stay for both hits.",
          see: "Two tank towers appear during Wicked Step",
          detail:
            "Each tower must be covered by a tank. Mitigate and remain in it for the delayed second strike; non-tanks stay clear.",
          cues: ["tankbuster", "knockback"],
          castActionIds: [33394, 33433],
          castBar: {
            abilityName: "Wicked Step",
            sourceIds: ["icy-veins", "game-data"],
          },
          roleNotes: {
            tank: "Take one tower each and do not leave before the delayed second hit.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "The Tenth Circle Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/the-tenth-circle-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2023-05-19",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8-jp",
      title: "Pandæmonium Anabaseios: The Tenth Circle (Normal) Strategy Guide",
      url: "https://game8.jp/ff14/529286",
      kind: "article",
      author: "Game8 FF14 strategy team",
      revision: "2026-03-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
