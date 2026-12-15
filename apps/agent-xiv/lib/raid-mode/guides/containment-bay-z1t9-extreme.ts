import type { EncounterGuide } from "../types";

/**
 * The Extreme-only mechanics are corroborated against current practitioner references; live target
 * and cast presentation still need checking in the game.
 */
export const CONTAINMENT_BAY_Z1T9_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "containment-bay-z1t9-extreme-en-generated-1",
  dutyId: "cfc:224",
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
          id: "zurvan-broken-seal",
          type: "lead",
          placement: "lead",
          mechanicName: "Broken Seal",
          command: "Soak a tower matching your Fire or Ice",
          see: "Four red and four blue towers appear while Fire/Ice tether pairs are active",
          detail:
            "Stay with your same-color tether partner and fill an empty matching tower. The formation predicts the next attack: cross = get behind, inner ring = edge, outer ring = close.",
          cues: ["sequence", "donut"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "pocket-guide"],
          },
        },
        {
          id: "zurvan-soar-flaming-halberd",
          type: "mechanic",
          placement: "support",
          mechanicName: "Soar + Flaming Halberd",
          command: "Dodge the charge lanes and take separate safe spots",
          see: "Three Soar lanes appear, then six players receive Flame Halberd circles",
          detail:
            "Use the group’s assigned Soar pattern: Twin Spirit reuses the three departure lanes. Marked tanks/DPS must not overlap; unmarked healers can share a marked player’s hit.",
          cues: ["lane", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "pocket-guide", "xivjpraids"],
          },
        },
        {
          id: "zurvan-southern-cross-ice",
          type: "mechanic",
          placement: "support",
          mechanicName: "Southern Cross and ice attacks",
          command: "Stack behind, then rotate clear of the puddles",
          see: "Southern Cross casts; later read Biting Halberd, Tail End, or Ciclicle",
          detail:
            "The main tank rotates opposite the group to keep Metal Cutter away. For the follow-up: get behind Biting Halberd, go to the edge for Tail End, and get close for Ciclicle.",
          cues: ["cleave", "donut"],
          castBar: {
            abilityName: "Southern Cross",
            sourceIds: ["cgwiki-extreme", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "pocket-guide"],
          },
        },
        {
          id: "zurvan-execrated-priority",
          type: "mechanic",
          placement: "support",
          mechanicName: "Execrated adds",
          command: "Kill Wit first; turn away from Wile",
          see: "An Execrated Wit begins Meracydian Meteor beside a Wile and Wills",
          detail:
            "Meteor completing wipes the party. Tanks split the hard-hitting Wills, then kill Wile before the remaining Wills; look away from Meracydian Fear.",
          cues: ["adds"],
          roleNotes: {
            tank: "Split the Execrated Wills while the party burns the Wit.",
          },
          castBar: {
            abilityName: "Meracydian Meteor",
            followupAbilityNames: ["Meracydian Fear"],
            sourceIds: ["cgwiki-extreme"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "pocket-guide", "xivjpraids"],
          },
        },
        {
          id: "zurvan-demonic-dive",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Demonic Dive + Cool Flame",
          command: "Stack on the healer marker; spread the red marker",
          see: "One healer gets a stack marker while the other gets Cool Flame",
          detail:
            "Everyone except the Cool Flame target stacks for Demonic Dive. The Cool Flame healer stays clear of the group and existing fire puddles.",
          cues: ["stack", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "pocket-guide"],
          },
        },
        {
          id: "zurvan-demons-claw-wave-cannon",
          type: "mechanic",
          placement: "support",
          mechanicName: "The Demon's Claw + Wave Cannon",
          command: "Aim the tank knockback inward; then line-soak",
          see: "The main tank is stunned and knocked back, then a line stack targets them",
          detail:
            "Main tank stands so the unresistable knockback cannot send them out. Off-tank takes the front of Wave Cannon; the party shares the middle of the line.",
          cues: ["knockback", "line-stack"],
          roleNotes: {
            tank: "Main tank aims the knockback inward; off-tank stands nearest Zurvan for Wave Cannon.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "pocket-guide"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition 224, BNpcName 5567, and Action rows",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki-extreme",
      title: "Containment Bay Z1T9 (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Containment_Bay_Z1T9_%28Extreme%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "Containment Bay Z1T9 (Extreme)",
      url: "https://ffxiv.guide/hw/zurvan-extreme",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivjpraids",
      title: "Zurvan EX",
      url: "https://xivjpraids.com/3.0_heavensward/extreme_trials/zurvan/",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
