import type { EncounterGuide } from "../types";

/**
 * Identity and action names are from local game data; reaction advice is corroborated by current
 * normal-mode practitioner guides.
 */
export const THE_CROWN_OF_THE_IMMACULATE_GUIDE = {
  schemaVersion: 3,
  id: "the-crown-of-the-immaculate-en-generated-1",
  dutyId: "cfc:666",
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
      id: "innocence",
      order: 10,
      kind: "boss",
      name: "Innocence",
      bossNameId: 8297,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Innocence"],
            nameIds: [8297, 8298, 8353],
          },
        ],
      },
      cards: [
        {
          id: "flaming-sword-add-priority",
          type: "lead",
          placement: "lead",
          mechanicName: "Flaming Sword",
          command: "Kill the tethered Shame, then burn Venery",
          see: "Venery is shielded as four Forgiven Shames appear and the Authority meter rises",
          detail:
            "Only the Shame tethered to Venery is the current priority. Kill each tethered add before it is consumed, then kill Venery; a full Immaculate Authority meter wipes the party.",
          cues: ["adds", "raidwide"],
          castActionIds: [16065],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
        {
          id: "sinsphere-enthrall",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sinsphere + Enthrall",
          command: "Soak a circle, then face away from Innocence",
          see: "Falling light orbs mark circles while Innocence begins a gaze",
          detail:
            "Put at least one player in every Sinsphere to contain its damage. Turn away for Enthrall or Confusion makes you attack party members.",
          cues: ["sequence", "spread"],
          castActionIds: [16023, 16025],
          castBar: {
            abilityName: "Enthrall",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
        {
          id: "god-ray-follow-safe-space",
          type: "mechanic",
          placement: "support",
          mechanicName: "God Ray",
          command: "Start in a cone gap and follow the safe space",
          see: "Growing cone telegraphs fan out from Innocence at center",
          detail:
            "The cone segments resolve in their visible order, then the next cast hits the prior safe areas. Keep moving to the next gap through the sequence.",
          cues: ["sequence"],
          castActionIds: [16060, 16062, 16063, 16064],
          castBar: {
            abilityName: "God Ray",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
        {
          id: "light-pillar-line-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "Light Pillar",
          command: "Line up through the marked player and stack",
          see: "A line-stack marker appears on one party member",
          cues: ["line-stack"],
          castActionIds: [16070],
          castBar: {
            abilityName: "Light Pillar",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
        {
          id: "beatific-vision-far-edge",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Beatific Vision",
          command: "Move to the far edge from the charge line",
          see: "Innocence becomes untargetable and marks a long line across the arena",
          detail:
            "This is proximity damage: take the edge farthest from the line's center rather than standing near its path.",
          cues: ["proximity"],
          castActionIds: [16071],
          castBar: {
            abilityName: "Beatific Vision",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Crown of the Immaculate",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Crown_of_the_Immaculate",
      kind: "wiki",
      revision: "oldid 1439258",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Crown of the Immaculate — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-crown-of-the-immaculate",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
