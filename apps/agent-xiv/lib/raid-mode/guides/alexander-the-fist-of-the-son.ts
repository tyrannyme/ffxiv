import type { EncounterGuide } from "../types";

/** Covers A5N / the Fist of the Son. */
export const ALEXANDER_THE_FIST_OF_THE_SON_GUIDE = {
  schemaVersion: 3,
  id: "alexander-the-fist-of-the-son-en-generated-1",
  dutyId: "cfc:136",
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
      id: "hummelfaust-gauntlet",
      order: 10,
      kind: "prep",
      name: "Hummelfaust",
      bossNameId: 4709,
      watch: {
        enterWhen: [{ type: "target", names: ["Hummelfaust"], nameIds: [4709] }],
      },
      cards: [
        {
          id: "hummelfaust-leave-landing-marker",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hummelfaust's arrival",
          command: "Leave the pulsing landing marker before he drops.",
          see: "A pulsing ground marker appears after the second Faust dies",
          detail:
            "Hummelfaust lands on the marker and his landing hurts more at close range. Move out before he arrives, then tank and defeat him before taking the conveyor belt to Ratfinx.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["im-not-doctor-who", "game-data"],
          },
        },
      ],
    },
    {
      id: "ratfinx-twinkledinks",
      order: 20,
      kind: "boss",
      name: "Ratfinx Twinkledinks",
      bossNameId: 4687,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Ratfinx Twinkledinks"],
            nameIds: [4687],
          },
        ],
      },
      cards: [
        {
          id: "bombs-away-use-gorilla",
          type: "lead",
          placement: "lead",
          mechanicName: "Bomb's Away",
          command: "Activate the device; gorilla-punt every bomb away.",
          see: "Bomb's Away brings large bombs into the arena",
          detail:
            "A player activates the center device, then enters the red pool to become a gorilla. Use its punch to send the bombs into an unused corner, away from players and later puddles, then return to your normal form.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["im-not-doctor-who", "cavendish-quests"],
          },
        },
        {
          id: "boost-change-to-bird",
          type: "mechanic",
          placement: "support",
          mechanicName: "Boost",
          command: "Activate the device and fly in the purple pool.",
          see: "Ratfinx begins casting Boost after a giant transformation",
          detail:
            "Everyone, including the tank, must enter the purple pool and become a bird. Flying avoids the following ground-pound attack; change back only after it resolves.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["im-not-doctor-who", "cavendish-quests"],
          },
        },
        {
          id: "glupgloop-place-puddle-away",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Glupgloop",
          command: "Drop your marker clear of people and work areas.",
          see: "A player is marked for Glupgloop",
          detail:
            "The marked hit leaves a persistent goop puddle. Put it away from the party, the device pools, and the bomb corner so later mechanics retain safe space.",
          cues: ["poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["im-not-doctor-who", "cavendish-quests"],
          },
        },
        {
          id: "headache-tank-swap",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Headache / Concussion",
          command: "Tanks: swap before four Headache stacks stun you.",
          see: "The current tank reaches four Headache stacks",
          detail:
            "Four stacks become Concussion, stunning the current tank before Ratfinx's large punch. The off-tank provokes and takes the hit while the affected tank recovers.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Watch the current tank's Headache stacks and provoke before Concussion.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["im-not-doctor-who", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "im-not-doctor-who",
      title: "The Fist of the Son and The Cuff of the Son",
      url: "https://imnotdoctorwho.moegamer.net/2016/02/26/2229-the-fist-of-the-son-and-the-cuff-of-the-son/",
      kind: "article",
      author: "Pete Davison",
      revision: "2016-02-26; updated 2025-04-06",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cavendish-quests",
      title: "Alexander – Normal",
      url: "https://cavendishquests.wordpress.com/instances/raids/alexander-normal/",
      kind: "article",
      author: "Cavendish Quests",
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
