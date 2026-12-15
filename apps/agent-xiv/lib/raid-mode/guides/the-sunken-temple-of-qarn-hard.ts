import type { EncounterGuide } from "../types";

/**
 * Covers the level-50 Hard duty. Target identities are from the CFC 26 packet; objective indexes
 * remain unverified.
 */
export const THE_SUNKEN_TEMPLE_OF_QARN_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-sunken-temple-of-qarn-hard-en-generated-1",
  dutyId: "cfc:26",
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
      id: "damaged-adjudicator",
      order: 10,
      kind: "boss",
      name: "Damaged Adjudicator",
      bossNameId: 3065,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Damaged Adjudicator"],
            nameIds: [3065],
          },
        ],
      },
      cards: [
        {
          id: "adjudicator-glowing-core",
          type: "lead",
          placement: "lead",
          mechanicName: "Glowing Core",
          command: "Destroy the limb with the bright red orb.",
          see: "One targetable limb briefly shows a bright red orb",
          detail:
            "Ignore the body and wrong limbs. Breaking the glowing limb collapses the boss; clear the spawned adds, then repeat until its limbs are gone.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "ffxiv-info", "gameskinny"],
          },
        },
        {
          id: "adjudicator-shifting-sands",
          type: "mechanic",
          placement: "support",
          mechanicName: "Shifting Sands",
          command: "Step out of the sand whirlpool immediately.",
          see: "A sand whirlpool opens under you",
          detail:
            "It pulls you under and eventually kills you. If you receive the orange arrow for Dust to Dust, place its lingering sand sphere at the arena edge.",
          cues: ["poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "ffxiv-info", "gameskinny"],
          },
        },
      ],
    },
    {
      id: "sabotender-emperatriz",
      order: 20,
      kind: "boss",
      name: "Sabotender Emperatriz",
      bossNameId: 3071,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Sabotender Emperatriz"],
            nameIds: [3071],
          },
        ],
      },
      cards: [
        {
          id: "emperatriz-100000-needles",
          type: "lead",
          placement: "lead",
          mechanicName: "100,000 Needles",
          command: "Burn the boss; kill Guardia first if she is shielded.",
          see: "Sabotender Emperatriz begins casting 100,000 Needles",
          detail:
            "Enough damage interrupts this party wipe. During the Guardia wave, kill Sabotender Guardia to remove Cactguard before returning to the boss; other adds can wait.",
          cues: ["adds", "raidwide"],
          castActionIds: [3105],
          castBar: {
            abilityName: "100,000 Needles",
            sourceIds: ["cgwiki", "pocket-guide", "game-data"],
          },
          roleNotes: {
            tank: "Keep loose adds controlled while everyone swaps for the cast.",
            healer: "Keep the boss on focus; the cast demands an immediate damage swap.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "ffxiv-info", "gameskinny", "game-data"],
          },
        },
      ],
    },
    {
      id: "vicegerent-to-the-warden",
      order: 30,
      kind: "boss",
      name: "Vicegerent to the Warden",
      bossNameId: 3075,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Vicegerent to the Warden"],
            nameIds: [3075],
          },
        ],
      },
      cards: [
        {
          id: "vicegerent-mummy-waves",
          type: "lead",
          placement: "lead",
          mechanicName: "Wall of the Mummy",
          command: "Move into the gap before the mummy line crosses.",
          see: "Mummies emerge from the arena-edge sarcophagi",
          detail:
            "A hit adds Curse of the Mummy. At four stacks you lose control and can spread the curse to others, so watch the arena edge and avoid mummified players too.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "ffxiv-info", "gameskinny", "game-data"],
          },
        },
        {
          id: "vicegerent-tether",
          type: "mechanic",
          placement: "support",
          mechanicName: "Curse tether",
          command: "Stun the boss when it tethers a player.",
          see: "A tether connects the boss to a party member",
          detail:
            "The tether repeatedly adds Curse of the Mummy to its target. Also sidestep Light of Anathema rather than taking another stack.",
          cues: ["cleave"],
          roleNotes: {
            tank: "Save a stun for the tether if no one else can stop it.",
            melee: "Use your stun when the tether appears if the tank's is unavailable.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "ffxiv-info", "gameskinny"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV English game sheets: Qarn (Hard) identities and actions",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "auto-duty",
      title: "AutoDuty territory 367 route",
      url: "https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28367%29%20The%20Sunken%20Temple%20of%20Qarn%20%28Hard%29.json",
      kind: "code",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Sunken Temple of Qarn (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Sunken_Temple_of_Qarn_%28Hard%29",
      kind: "wiki",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Sunken Temple of Qarn (Hard)",
      url: "https://ffxiv.guide/arr/the-sunken-temple-of-qarn-hard",
      kind: "article",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-info",
      title: "The Sunken Temple of Qarn (Hard) Dungeon",
      url: "https://www.ffxivinfo.com/dungeons/the-sunken-temple-of-qarn-hard-2",
      kind: "article",
      author: "Xenor",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gameskinny",
      title: "FFXIV: Sunken Temple of Qarn (Hard) Dungeon Guide",
      url: "https://www.gameskinny.com/tips/ffxiv-sunken-temple-of-qarn-hard-dungeon-guide/",
      kind: "article",
      author: "GabrielKross",
      revision: "2014-10-30; retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
