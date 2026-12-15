import type { EncounterGuide } from "../types";

/** Reaction-first guide for CFC 67: the original Extreme add-control trial, not Hard. */
export const THORNMARCH_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "thornmarch-extreme-en-generated-1",
  dutyId: "cfc:67",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: { mode: "single-boss" },
  sections: [
    {
      id: "good-king-moggle-mog-xii-and-mogglesguard",
      order: 10,
      kind: "boss",
      name: "Good King Moggle Mog XII and Mogglesguard",
      bossNameId: 725,
      watch: {
        enterWhen: [{ type: "target", names: ["Good King Moggle Mog XII"], nameIds: [725, 2752] }],
      },
      cards: [
        {
          id: "add-hp-balance-before-revive",
          type: "lead",
          placement: "lead",
          mechanicName: "Mogglesguard HP balance",
          command: "Hold every guard near 10%, then finish a pair.",
          see: "All seven Mogglesguard are active after the King reaches 90%",
          detail:
            "A guard death makes the King spend his own HP to restore the guard. Use the first two revivals only after the whole group is low; an early kill wastes that damage window. This Extreme fight has no fixed kill order.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "ffxivinfo"],
          },
        },
        {
          id: "pom-flare-disrupt-with-attacks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Pom Flare",
          command: "Hit Pukla Puki five times to disrupt Pom Flare.",
          see: "Pukla Puki the Pomburner begins Pom Flare",
          detail:
            "The black mage add cannot be tanked normally. If Pom Flare resolves, the party wipes; do not kill her while the group still needs her available for a disruption.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "ffxivinfo", "eorzean-tavern"],
          },
        },
        {
          id: "tank-adds-and-king-rouse-swap",
          type: "mechanic",
          placement: "support",
          mechanicName: "Royal Rouse tank swap",
          command: "Split the tank adds; swap the King at three stacks.",
          see: "The Paladin or Warrior add reaches three Royal Rouse stacks",
          detail:
            "Each tank holds one tank add while the King is kept away from the party. Provoke the King before a fourth stack lands on the other tank's add, so the old stacks can fall off.",
          cues: ["adds", "tankbuster"],
          roleNotes: {
            tank: "Assign Paladin and Warrior adds before pull; focus-target your add's Royal Rouse stacks.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "ffxivinfo"],
          },
        },
        {
          id: "charm-and-moogle-go-round-cleanse",
          type: "mechanic",
          placement: "support",
          mechanicName: "Charm → Moogle-Go-Round",
          command: "Esuna the marks immediately; stay clear of the Go-Round.",
          see: "The floor darkens as Pom Holy and Moogle-Go-Round begin",
          detail:
            "The Paladin's nearby players can be charmed, and the red debuffs during this pairing must be cleansed before Moogle-Go-Round resolves. Keep healers away from the Paladin when possible; cleanse healers first if several players are chained.",
          cues: ["sequence"],
          roleNotes: {
            healer:
              "Prioritize Esuna on chained healers, then other chained players and Go-Round debuffs.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "ffxivinfo", "eorzean-tavern"],
          },
        },
        {
          id: "final-memento-moogle-burn",
          type: "mechanic",
          placement: "support",
          mechanicName: "Memento Moogle",
          command: "Kill every guard and the King before Memento Moogle ends.",
          see: "A guard falls in the final burn and the King begins Memento Moogle",
          detail:
            "Bring the guards low together before starting this burn. Memento Moogle is a hard enrage: any surviving guard or King when it finishes wipes the party.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki-extreme", "ffxivinfo", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki-extreme",
      title: "Thornmarch (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Thornmarch_%28Extreme%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Thornmarch (Extreme) Trial",
      url: "https://www.ffxivinfo.com/trials/thornmarch-extreme",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Thornmarch (Extreme) Guide – Good King Moggle Mog Mechanics",
      url: "https://eorzeantavern.com/thornmarch-extreme/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky-hard",
      title: "Thornmarch (Hard) - Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/thornmarch-hard",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki-hard",
      title: "Thornmarch (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Thornmarch",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 67 and Good King Moggle Mog XII BNpcName rows",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
