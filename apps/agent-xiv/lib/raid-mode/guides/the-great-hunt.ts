import type { EncounterGuide } from "../types";

/**
 * Reaction-first guide for the normal Monster Hunter collaboration trial.
 * Rathalos does not use enmity, so one boss surface is more useful than a
 * conventional tank-and-spank phase sequence.
 */
export const THE_GREAT_HUNT_GUIDE = {
  schemaVersion: 3,
  id: "the-great-hunt-en-generated-1",
  dutyId: "cfc:474",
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
      id: "rathalos",
      order: 10,
      kind: "boss",
      name: "Rathalos",
      bossNameId: 7221,
      watch: {
        enterWhen: [{ type: "target", names: ["Rathalos"], nameIds: [7221] }],
      },
      cards: [
        {
          id: "scalebound-use-mega-potion",
          type: "lead",
          placement: "lead",
          mechanicName: "Scalebound",
          command: "Use Mega Potion before low HP becomes lethal.",
          see: "Rathalos takes flight and the arena edge burns",
          detail:
            "Scalebound prevents ordinary healing in the flying phase. Each player has ten Mega Potions; save them for damage you cannot safely avoid, and drink before a follow-up can finish you.",
          cues: ["poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["official-blog", "cgwiki", "game-data"],
          },
        },
        {
          id: "rush-step-sideways",
          type: "mechanic",
          placement: "support",
          mechanicName: "Rush",
          command: "Step sideways out of Rathalos's path.",
          see: "Rathalos turns toward a player and winds up a charge",
          detail:
            "Enmity does not control his target. Watch where he faces rather than staying at a tank position; everyone in the charge line can be hit, knocked back, and stunned.",
          cues: ["lane", "knockback"],
          castActionIds: [10349, 10360],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["official-blog", "cgwiki", "bossmod"],
          },
        },
        {
          id: "tail-swing-leave-rear",
          type: "mechanic",
          placement: "support",
          mechanicName: "Tail Swing",
          command: "Leave the rear when his tail rises.",
          see: "Rathalos raises his tail before the spin",
          detail:
            "The spin has no ground marker. Melee can favor his left flank between attacks, but move clear when the tail comes up instead of trying to finish a cast.",
          cues: ["cleave"],
          castActionIds: [10348, 11451],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["official-blog", "cgwiki", "bossmod"],
          },
        },
        {
          id: "fireball-spread",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Fireball",
          command: "Take the fireball marker away from others.",
          see: "An overhead marker appears on a player",
          detail:
            "The impact splashes nearby players and leaves Burns. Spread first, then use a Mega Potion later if the flying-phase healing lockout makes the damage unsafe.",
          cues: ["spread", "poison"],
          castActionIds: [10358, 11450],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
        {
          id: "adds-coeurl-facing",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Local wildlife",
          command: "Gather adds by Rathalos; turn the Coeurl away.",
          see: "Wildlife joins the fight around Rathalos",
          detail:
            "The adds and Rathalos can damage each other. The Coeurl's large cone is the priority threat, so keep its front clear of the party while using Rathalos to help burn the pack.",
          cues: ["adds", "cleave"],
          roleNotes: {
            tank: "Pick up the adds; Rathalos cannot be tanked and ignores enmity.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
        {
          id: "down-counter-tail",
          type: "mechanic",
          placement: "support",
          mechanicName: "Down Counter",
          command: "Keep attacking; swap to the tail when he falls.",
          see: "The flying-phase duty gauge fills, then Rathalos is knocked down",
          detail:
            "Global-cooldown attacks fill the Down Counter while Rathalos is airborne. Use the short downed window to damage the tail; it is the fight's vulnerable target and can be broken for substantial damage.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "after-rathalos",
      order: 20,
      kind: "note",
      name: "After the hunt",
      cards: [
        {
          id: "carve-remains",
          type: "duty-note",
          placement: "reference",
          when: "Rathalos is defeated",
          severity: "useful",
          command: "Examine Rathalos's remains before leaving.",
          see: "Rathalos's defeated body is interactable",
          detail:
            "The quest's completion guidance explicitly calls out carving the remains for the special reward.",
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "official-blog",
      title: "The Great Hunt is On",
      url: "https://na.finalfantasyxiv.com/blog/002441.html",
      kind: "official",
      author: "FINAL FANTASY XIV Community Team",
      revision: "Patch 4.36",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Great Hunt",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Great_Hunt",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 474, quest 015/StmBdy991_01554, and Status",
      url: "https://github.com/xivdev/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Great Hunt",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Trial/T05Rathalos.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
