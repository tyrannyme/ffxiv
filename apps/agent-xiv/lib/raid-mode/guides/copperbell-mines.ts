import type { EncounterGuide } from "../types";

/**
 * Covers the post-6.1 Copperbell Mines encounters. Identity and casts are verified from current
 * game data and BossMod; card priority is synthesized from current practitioner guides.
 */
export const COPPERBELL_MINES_GUIDE = {
  schemaVersion: 3,
  id: "copperbell-mines-en-generated-1",
  dutyId: "cfc:3",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T10:30:00.000Z",
  tracking: {
    mode: "sequence",
    prepSectionId: "progression",
  },
  sections: [
    {
      id: "progression",
      order: 1,
      kind: "prep",
      name: "Mine progression",
      cards: [
        {
          id: "firesand-blasting",
          type: "duty-note",
          placement: "lead",
          when: "Rubble blocks the route",
          severity: "important",
          command: "Collect Firesand, then use the chamber and device.",
          see: "A Powder Chamber and Blasting Device beside the obstruction",
          detail:
            "Some chambers need two pinches. If the chamber will not accept them, check the nearby floor or side rooms for a missed Firesand drop.",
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
      id: "kottos",
      order: 10,
      kind: "boss",
      name: "Kottos",
      bossNameId: 548,
      watch: {
        enterWhen: [{ type: "target", names: ["Kottos"], nameIds: [548] }],
      },
      cards: [
        {
          id: "kottos-lumbering-leap",
          type: "lead",
          placement: "lead",
          mechanicName: "Lumbering Leap",
          command: "Move to the edge; keep dodging each landing.",
          see: "Lumbering Leap cast and three huge landing circles",
          detail:
            "The three circles leave only a small safe area. Re-read the floor after every jump instead of stopping after the first dodge.",
          cues: ["sequence"],
          castActionIds: [28543],
          castBar: {
            abilityName: "Lumbering Leap",
            sourceIds: ["action-sheet", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "action-sheet", "bossmod"],
          },
        },
      ],
    },
    {
      id: "ichorous-ire",
      order: 20,
      kind: "boss",
      name: "Ichorous Ire",
      bossNameId: 554,
      watch: {
        enterWhen: [{ type: "target", names: ["Ichorous Ire"], nameIds: [554] }],
      },
      cards: [
        {
          id: "ichorous-ire-divide",
          type: "lead",
          placement: "lead",
          mechanicName: "Divide",
          command: "Move away from the drips; find a gap.",
          see: "Divide cast, then Ichorous Drips and circular telegraphs",
          detail:
            "The drips appear around the room and each Burst covers the area around it. Move early so overlapping circles do not trap you.",
          cues: ["adds", "sequence"],
          castActionIds: [28463],
          castBar: {
            abilityName: "Divide",
            sourceIds: ["action-sheet", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "action-sheet", "bossmod"],
          },
        },
      ],
    },
    {
      id: "gyges-the-great",
      order: 30,
      kind: "boss",
      name: "Gyges the Great",
      bossNameId: 101,
      watch: {
        enterWhen: [{ type: "target", names: ["Gyges the Great"], nameIds: [101] }],
      },
      cards: [
        {
          id: "gyges-gigantic-swing",
          type: "lead",
          placement: "lead",
          mechanicName: "Gigantic Swing",
          command: "Move under Gyges inside the donut.",
          see: "Gigantic Swing cast and a huge donut telegraph",
          detail:
            "The donut reaches to the arena edge; the only safe area is inside Gyges's hitbox.",
          cues: ["donut"],
          castActionIds: [28762],
          castBar: {
            abilityName: "Gigantic Swing",
            sourceIds: ["action-sheet", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "action-sheet", "bossmod"],
          },
        },
        {
          id: "gyges-gigantic-smash",
          type: "mechanic",
          placement: "support",
          mechanicName: "Gigantic Smash",
          command: "Leave the center; step between the outer circles.",
          see: "Gigantic Smash cast and circles filling the arena",
          detail:
            "The boss-centered circle is joined by circles around the room. Use one of the gaps between the outer circles.",
          cues: ["sequence"],
          castActionIds: [28760],
          castBar: {
            abilityName: "Gigantic Smash",
            sourceIds: ["action-sheet", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "action-sheet", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone-6-1",
      title: "FINAL FANTASY XIV Patch 6.1 Notes",
      url: "https://na.finalfantasyxiv.com/lodestone/topics/detail/808eb196b065ebd1b6ec130fac1402d99f7f90a4",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 6.1",
      retrievedAt: "2026-08-09T10:30:00.000Z",
    },
    {
      id: "cfc-sheet",
      title: "FFXIV game data: ContentFinderCondition.csv",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/c142b1269a76e9e3fffc42f984a5f193ba565ddc/csv/en/ContentFinderCondition.csv",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "c142b1269a76e9e3fffc42f984a5f193ba565ddc",
      retrievedAt: "2026-08-09T10:30:00.000Z",
    },
    {
      id: "bnpc-name-sheet",
      title: "FFXIV game data: BNpcName.csv",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/c142b1269a76e9e3fffc42f984a5f193ba565ddc/csv/en/BNpcName.csv",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "c142b1269a76e9e3fffc42f984a5f193ba565ddc",
      retrievedAt: "2026-08-09T10:30:00.000Z",
    },
    {
      id: "action-sheet",
      title: "FFXIV game data: Action.csv",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/f433485f751081deb760824e42607bc0be72f47c/csv/en/Action.csv",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "f433485f751081deb760824e42607bc0be72f47c",
      retrievedAt: "2026-08-09T10:30:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Copperbell Mines modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D03Copperbell",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T10:30:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Copperbell Mines",
      url: "https://ffxiv.consolegameswiki.com/wiki/Copperbell_Mines",
      kind: "wiki",
      retrievedAt: "2026-08-09T10:30:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Copperbell Mines Dungeon Guide and Loot List",
      url: "https://www.icy-veins.com/ffxiv/copperbell-mines-dungeon-guide",
      kind: "article",
      author: "Hana",
      revision: "2022-04-21",
      retrievedAt: "2026-08-09T10:30:00.000Z",
    },
    {
      id: "thonky",
      title: "Copperbell Mines - Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/copperbell-mines",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T10:30:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
