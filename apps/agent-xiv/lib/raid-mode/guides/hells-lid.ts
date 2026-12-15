import type { EncounterGuide } from "../types";

/**
 * Covers the Stormblood level 70 dungeon (CFC 284). Tracking IDs and timed casts come from the
 * current local game sheets; mechanic priority is corroborated with independent practitioner
 * guides.
 */
export const HELLS_LID_GUIDE = {
  schemaVersion: 3,
  id: "hells-lid-en-generated-1",
  dutyId: "cfc:284",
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
      id: "otake-maru",
      order: 10,
      kind: "boss",
      name: "Otake-maru",
      bossNameId: 6994,
      watch: {
        enterWhen: [{ type: "target", names: ["Otake-maru"], nameIds: [6994] }],
      },
      cards: [
        {
          id: "otake-maru-liquid-carapace",
          type: "lead",
          placement: "lead",
          mechanicName: "Liquid Carapace",
          command: "Kite the lava away from the party.",
          see: "Otake-maru jumps to a non-tank and starts drooling lava",
          detail:
            "The chased player must keep moving through open space. Weapons land during the chase; after reclaiming them, Otake-maru uses a short point-blank attack, so leave melee range.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki", "game-ranbu-jp"],
          },
        },
        {
          id: "otake-maru-100-tonze-swing",
          type: "mechanic",
          placement: "support",
          mechanicName: "100-tonze Swing",
          command: "Leave melee range when it raises its arm.",
          see: "The boss raises an arm for the unmarked point-blank hit",
          detail:
            "This large circle has no ground telegraph and applies Vulnerability Up if it hits. Also keep clear of the marked circles where volcanic debris falls.",
          cues: ["proximity"],
          castActionIds: [10174],
          castBar: {
            abilityName: "100-tonze Swing",
            sourceIds: ["action-sheet", "pocket-guide", "game-ranbu-jp"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["action-sheet", "pocket-guide", "game-ranbu-jp"],
          },
        },
      ],
    },
    {
      id: "kamaitachi",
      order: 20,
      kind: "boss",
      name: "Kamaitachi",
      bossNameId: 6995,
      watch: {
        enterWhen: [{ type: "target", names: ["Kamaitachi"], nameIds: [6995] }],
      },
      cards: [
        {
          id: "kamaitachi-whispers-in-the-wind",
          type: "lead",
          placement: "lead",
          mechanicName: "Whispers in the Wind",
          command: "AoE the adds; stay well clear of orange tethers.",
          see: "Tsumuji-kaze spawn, tornadoes circle, then orange lines connect them",
          detail:
            "The boss charges along each tether with a wider hitbox than the line. Avoid the wind-orb puddles too, then run far from the final surviving tornado for Reaper's Gale.",
          cues: ["adds", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki", "game-ranbu-jp"],
          },
        },
        {
          id: "kamaitachi-patient-blade",
          type: "mechanic",
          placement: "support",
          mechanicName: "the Patient Blade",
          command: "Move behind the boss for the half-room cleave.",
          see: "the Patient Blade appears on the cast bar",
          detail:
            "Stay near enough to move behind promptly; the 180-degree attack covers the boss's front half. Keep the boss faced away because Whipping Whittret is an uncast frontal tankbuster.",
          cues: ["cleave", "tankbuster"],
          castActionIds: [10183],
          castBar: {
            abilityName: "the Patient Blade",
            sourceIds: ["action-sheet", "pocket-guide", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["action-sheet", "pocket-guide", "cgwiki"],
          },
        },
      ],
    },
    {
      id: "genbu",
      order: 30,
      kind: "boss",
      name: "Genbu",
      bossNameId: 6996,
      watch: {
        enterWhen: [{ type: "target", names: ["Genbu"], nameIds: [6996] }],
      },
      cards: [
        {
          id: "genbu-hell-of-waves",
          type: "lead",
          placement: "lead",
          mechanicName: "Hell of Waves",
          command: "Burn the gate before Genbu's Focus fills.",
          see: "Genbu becomes invincible inside Chelonian Gate and the Focus gauge rises",
          detail:
            "Destroy the gate while stepping off any glowing platform. Divine Cataract follows; a full Focus gauge wipes the party, while a broken gate reduces its damage.",
          cues: ["adds", "raidwide"],
          castActionIds: [10195],
          castBar: {
            abilityName: "Hell of Waves",
            sourceIds: ["action-sheet", "pocket-guide", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["action-sheet", "pocket-guide", "cgwiki", "game-ranbu-jp"],
          },
        },
        {
          id: "genbu-sinister-tide",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sinister Tide",
          command: "Trace the arrows; stand off the orb's path.",
          see: "Hexagonal floor tiles gain arrows and a pulsing blue orb",
          detail:
            "Water follows the arrows from the orb and damages every tile in its route. Pick a tile that the route cannot reach before it begins moving.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki", "game-ranbu-jp"],
          },
        },
        {
          id: "genbu-hell-of-waste",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Hell of Waste",
          command: "Take your marker away from the group.",
          see: "An orange target marker appears over one player",
          detail:
            "The marked player is hit by a circle and leaves a water bomb, so give the party room before it resolves.",
          cues: ["spread"],
          castActionIds: [10193],
          castBar: {
            abilityName: "Hell of Waste",
            sourceIds: ["action-sheet", "cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["action-sheet", "cgwiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-sheet",
      title: "Current English game sheets: Hells' Lid CFC 284 and BNpcName rows",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/284",
      kind: "game-data",
      revision: "ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "action-sheet",
      title: "Current English Action sheet: Hells' Lid timed actions",
      url: "https://v2.xivapi.com/api/sheet/Action/10195?fields=Name%2CCast100ms",
      kind: "game-data",
      revision: "ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "Hells' Lid (Normal)",
      url: "https://ffxiv.guide/sb/hells-lid",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Hells' Lid",
      url: "https://ffxiv.consolegameswiki.com/wiki/Hells%27_Lid",
      kind: "wiki",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-ranbu-jp",
      title: "Hells' Lid strategy points",
      url: "https://gameranbu.jp/ff14/0b197f2bceaa29186a6c",
      kind: "article",
      author: "Game Ranbu",
      revision: "2018-02-03",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
