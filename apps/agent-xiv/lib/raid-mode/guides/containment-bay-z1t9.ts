import type { EncounterGuide } from "../types";

/**
 * Duty and target identity come from current game data; mechanic priorities are synthesized from
 * normal-mode practitioner references.
 */
export const CONTAINMENT_BAY_Z1T9_GUIDE = {
  schemaVersion: 3,
  id: "containment-bay-z1t9-en-generated-1",
  dutyId: "cfc:223",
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
      id: "zurvan",
      order: 10,
      kind: "boss",
      name: "Zurvan",
      bossNameId: 5567,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Zurvan"],
            nameIds: [5567],
          },
        ],
      },
      cards: [
        {
          id: "zurvan-broken-seal-meteors",
          type: "lead",
          placement: "lead",
          mechanicName: "Broken Seal",
          command: "Soak the meteor matching your Fire or Ice",
          see: "Infinite Fire or Infinite Ice is assigned, then red and white meteors descend",
          detail:
            "Stand in a meteor of your assigned color. An empty meteor or the wrong color gives the party Vulnerability Up; only the assigned player needs to soak it.",
          cues: ["spread", "sequence"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki"],
          },
        },
        {
          id: "zurvan-platform-collapse",
          type: "mechanic",
          placement: "support",
          mechanicName: "Collapsing platform",
          command: "Leave a quarter as it begins to fall",
          see: "The segmented starting platform drops away one quarter at a time",
          detail:
            "A falling segment kills anyone still on it. Tanks keep Zurvan faced away from the group for Metal Cutter while space remains.",
          cues: ["cleave", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "fandom"],
          },
        },
        {
          id: "zurvan-ice-aoes",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ice puddle attacks",
          command: "For Halberd, get behind · for Ciclicle, get close",
          see: "Zurvan leaves ice beneath himself, then readies Biting Halberd or Ciclicle",
          detail:
            "Biting Halberd is the broad frontal cone; Ciclicle is the donut. After Southern Cross circles land, move close for Ciclicle, then move to the edge for the following Tail End.",
          cues: ["cleave", "donut"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "fandom"],
          },
        },
        {
          id: "zurvan-execrated-wit",
          type: "mechanic",
          placement: "support",
          mechanicName: "Execrated adds",
          command: "Kill Execrated Wit first · tanks take the Wills",
          see: "The add waves include the caster Execrated Wit and Execrated Wills",
          detail:
            "Burn the Wit before its meteor resolves. Tanks pick up the Wills while the party finishes the priority add, then clear the remaining wave.",
          cues: ["adds"],
          roleNotes: {
            tank: "Pick up Execrated Wills so the party can burn the Wit.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: Containment Bay Z1T9",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/8ff3c52798c/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition 223 and BNpcName 5567",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Containment Bay Z1T9",
      url: "https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_Z1T9",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "fandom",
      title: "Containment Bay Z1T9",
      url: "https://finalfantasy.fandom.com/wiki/Containment_Bay_Z1T9",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
