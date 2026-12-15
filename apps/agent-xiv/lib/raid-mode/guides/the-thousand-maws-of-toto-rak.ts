import type { EncounterGuide } from "../types";

/**
 * Toto-Rak's progression and Graffias encounter were reworked in patch 6.1; legacy photocell
 * advice is excluded.
 */
export const THE_THOUSAND_MAWS_OF_TOTO_RAK_GUIDE = {
  schemaVersion: 3,
  id: "the-thousand-maws-of-toto-rak-en-generated-1",
  dutyId: "cfc:1",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T10:32:19.000Z",
  tracking: {
    mode: "sequence",
  },
  sections: [
    {
      id: "coeurl-confession-chamber",
      order: 10,
      kind: "boss",
      name: "Coeurl o' Nine Tails — Confession Chamber",
      bossNameId: 442,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Coeurl o' Nine Tails"],
            nameIds: [442],
          },
        ],
      },
      cards: [
        {
          id: "first-coeurl-acid-mist",
          type: "lead",
          placement: "lead",
          mechanicName: "Acid Mist",
          command: "Ranged: stay back. Healers: heal through the poison.",
          see: "Nearby players gain Poison",
          detail:
            "The mist only affects players near the boss. Ranged jobs can avoid adding to the healing load; the tank and melee should keep attacking.",
          cues: ["poison"],
          roleNotes: {
            healer: "Expect recurring Poison on the tank and melee.",
            ranged: "Fight outside the close-range mist.",
            caster: "Fight outside the close-range mist.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky"],
          },
        },
      ],
    },
    {
      id: "coeurl-fools-rest",
      order: 20,
      kind: "boss",
      name: "Coeurl o' Nine Tails — Fool's Rest",
      bossNameId: 442,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Coeurl o' Nine Tails"],
            nameIds: [442],
          },
        ],
      },
      cards: [
        {
          id: "second-coeurl-wardens-whips",
          type: "lead",
          placement: "lead",
          mechanicName: "Warden's Whips",
          command: "Kill both adds when they appear.",
          see: "Two Warden's Whips join the fight",
          detail:
            "Switch off the Coeurl and remove the adds, then return to the boss. Acid Mist works the same way as in the first chamber.",
          cues: ["adds", "poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
      ],
    },
    {
      id: "graffias",
      order: 30,
      kind: "boss",
      name: "Graffias",
      bossNameId: 444,
      watch: {
        objectiveIndex: 3,
        enterWhen: [{ type: "target", names: ["Graffias"], nameIds: [444] }],
      },
      cards: [
        {
          id: "graffias-break-tail",
          type: "lead",
          placement: "lead",
          mechanicName: "Graffias's Tail",
          command: "Switch to the tail immediately.",
          see: "The tail's skin falls off and the tail becomes targetable",
          detail:
            "Breaking the tail stops Deadly Thrust's poison puddles, stuns Graffias, and gives the boss Vulnerability Up for 60 seconds.",
          cues: ["adds", "poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "bossmod"],
          },
        },
        {
          id: "graffias-sticky-web-pod-burst",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sticky Web → Pod Burst",
          command: "Move off the pod before Pod Burst resolves.",
          see: "Sticky Web casts; a Fleshy Pod appears at the target",
          detail:
            "The pod explodes in a circle and applies Poison. Keep clear of the green sludge at the arena edge so Leaden does not slow your escape.",
          cues: ["poison", "sequence"],
          castActionIds: [698, 730],
          castBar: {
            abilityName: "Sticky Web",
            followupAbilityNames: ["Pod Burst"],
            sourceIds: ["game-data", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Thousand Maws of Toto-Rak",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/cf7612fa294/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T10:32:19.000Z",
    },
    {
      id: "patch-6-1",
      title: "Final Fantasy XIV Patch 6.1 Notes",
      url: "https://na.finalfantasyxiv.com/lodestone/topics/detail/808eb196b065ebd1b6ec130fac1402d99f7f90a4",
      kind: "official",
      author: "Square Enix",
      revision: "2022-04-20 update",
      retrievedAt: "2026-08-09T10:32:19.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T10:32:19.000Z",
    },
    {
      id: "cgwiki",
      title: "The Thousand Maws of Toto-Rak",
      url: "https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=The_Thousand_Maws_of_Toto-Rak&oldid=1490662",
      kind: "wiki",
      revision: "oldid 1490662",
      retrievedAt: "2026-08-09T10:32:19.000Z",
    },
    {
      id: "icy-veins",
      title: "The Thousand Maws of Toto-Rak Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/the-thousand-maws-of-toto-rak-dungeon-guide",
      kind: "article",
      author: "Hana",
      revision: "2022-04-25",
      retrievedAt: "2026-08-09T10:32:19.000Z",
    },
    {
      id: "thonky",
      title: "The Thousand Maws of Toto-Rak — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-thousand-maws-of-toto-rak",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T10:32:19.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Graffias module",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D05Totorak/D053Graffias.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T10:32:19.000Z",
    },
  ],
} as const satisfies EncounterGuide;
