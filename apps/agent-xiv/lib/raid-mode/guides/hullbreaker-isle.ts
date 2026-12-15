import type { EncounterGuide } from "../types";

/**
 * Current practitioner guidance is corroborated with current game-sheet identities; live objective
 * and trigger behavior remains unreviewed.
 */
export const HULLBREAKER_ISLE_GUIDE = {
  schemaVersion: 3,
  id: "hullbreaker-isle-en-generated-1",
  dutyId: "cfc:23",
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
      id: "opening-jungle",
      order: 1,
      kind: "trash",
      name: "Jungle approach",
      cards: [
        {
          id: "hornets-first",
          type: "duty-note",
          placement: "lead",
          when: "Cieldalaes hornets join a pull",
          severity: "wipe-risk",
          command: "Kill the hornets first before Final Sting",
          see: "Cieldalaes hornets mixed into the jungle packs",
          detail:
            "Final Sting sacrifices the hornet's remaining HP for a potentially deadly hit. No cast-bar treatment is shown because the available sources conflict on cast presentation.",
          cues: ["adds", "tankbuster"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "hornet-wiki"],
          },
        },
      ],
    },
    {
      id: "sasquatch",
      order: 10,
      kind: "boss",
      name: "Sasquatch",
      bossNameId: 2901,
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["Sasquatch"], nameIds: [2901] }],
      },
      cards: [
        {
          id: "sasquatch-one-banana",
          type: "lead",
          placement: "lead",
          mechanicName: "Chest Thump",
          command: "Kill the small sifakas · Drop one banana",
          see: "Sasquatch pounds its chest while small sifakas appear",
          detail:
            "The repeated room-wide hits and Vulnerability Up stop when Sasquatch reaches the bananas. Kill or pull the adds away first so they cannot steal the bunch, and activate only one tree per cycle.",
          cues: ["adds", "raidwide"],
          castActionIds: [2207],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "gameskinny", "game-data"],
          },
        },
      ],
    },
    {
      id: "tablet-coffers",
      order: 20,
      kind: "trash",
      name: "Stone tablet search",
      cards: [
        {
          id: "open-mimic-coffers",
          type: "duty-note",
          placement: "lead",
          when: "Progress stops at the stone pedestals",
          severity: "important",
          command: "Open the fake coffers until three tablets drop",
          see: "Several targetable treasure coffers off the main path",
          detail:
            "The fake coffers become enemies and can drop the required tablets. Pick each tablet up, place it at the next pedestal, and keep checking coffers until the objective reaches three.",
          cues: ["adds"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "autoduty"],
          },
        },
      ],
    },
    {
      id: "sjoorm",
      order: 30,
      kind: "boss",
      name: "Sjoorm",
      bossNameId: 2903,
      watch: {
        objectiveIndex: 3,
        enterWhen: [{ type: "target", names: ["Sjoorm"], nameIds: [2903] }],
      },
      cards: [
        {
          id: "sjoorm-whirlpool-bubbles",
          type: "lead",
          placement: "lead",
          mechanicName: "Whirlpool",
          command: "Enter a bubble when the center starts pulsing",
          see: "Sjoorm is underground and a large whirlpool pulses at the center",
          detail:
            "Ignore the Watery Grave bubbles until Whirlpool begins, then touch one to be held safely above the pull. Entering early immobilizes you and costs health without protecting you from the later hit.",
          cues: ["raidwide"],
          castActionIds: [2236],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "gameskinny", "game-data"],
          },
        },
      ],
    },
    {
      id: "kraken",
      order: 40,
      kind: "boss",
      name: "Kraken",
      bossNameId: 2904,
      watch: {
        objectiveIndex: 5,
        enterWhen: [
          {
            type: "target",
            names: ["Kraken", "Kraken's Arm", "Tentacle"],
            nameIds: [2904, 2905, 2906],
          },
        ],
      },
      cards: [
        {
          id: "kraken-worlds-end",
          type: "lead",
          placement: "lead",
          mechanicName: "World's End",
          command: "Take the green marker to a far platform edge",
          see: "A large pulsing green marker appears over one or two players",
          detail:
            "Use a waterspout, drop the tornado at the outer edge of another platform, then return after the marker disappears. A tornado left near the party can explode across platforms; avoid extra jumps because Suppuration stacks.",
          cues: ["spread", "proximity"],
          castActionIds: [2220],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "gameskinny", "game-data"],
          },
        },
        {
          id: "kraken-focus-tentacles",
          type: "mechanic",
          placement: "support",
          mechanicName: "Arms and tentacles",
          command: "Focus tentacles, then finish both arms here",
          see: "A tentacle appears after four arms have died",
          detail:
            "The duty ends after ten limbs: eight Kraken's Arms and two Tentacles. Tentacles can seize and throw players, so current guides prioritize them when targetable.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo"],
          },
        },
        {
          id: "kraken-clearout",
          type: "mechanic",
          placement: "support",
          mechanicName: "Clearout",
          command: "Move inside the arm's hitbox",
          see: "A wide donut telegraph expands around a Kraken's Arm",
          detail:
            "Clearout knocks back anyone caught in the donut and can push them into a waterspout. The space under the arm is safe.",
          cues: ["donut", "knockback"],
          castActionIds: [2210, 2218],
          castBar: {
            abilityName: "Clearout",
            sourceIds: ["cgwiki", "game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Hullbreaker Isle",
      url: "https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=Hullbreaker_Isle&oldid=1488112",
      kind: "wiki",
      revision: "oldid 1488112",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hornet-wiki",
      title: "Cieldalaes Hornet",
      url: "https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=Cieldalaes_Hornet&oldid=1011149",
      kind: "wiki",
      revision: "oldid 1011149",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "Hullbreaker Isle",
      url: "https://ffxiv.gamerescape.com/wiki/Hullbreaker_Isle",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Hullbreaker Isle Dungeon",
      url: "https://www.ffxivinfo.com/dungeons/hullbreaker-isle",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gameskinny",
      title: "FFXIV: Hullbreaker Isle Dungeon Guide",
      url: "https://www.gameskinny.com/tips/ffxiv-hullbreaker-isle-dungeon-guide/",
      kind: "article",
      author: "GabrielKross",
      revision: "2014-07-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "autoduty",
      title: "AutoDuty path: Hullbreaker Isle",
      url: "https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28361%29%20Hullbreaker%20Isle.json",
      kind: "code",
      author: "AutoDuty contributors",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
