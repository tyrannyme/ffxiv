import type { EncounterGuide } from "../types";

/**
 * Covers the final Myths of the Realm alliance raid. CFC and territory identity are from current
 * local game data; boss BNpcName rows and action behavior are cross-checked against the pinned
 * BossMod module. This deliberately favors lethal arena transitions and party-wide recovery
 * checks.
 */
export const THALEIA_GUIDE = {
  schemaVersion: 3,
  id: "thaleia-en-generated-1",
  dutyId: "cfc:962",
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
      id: "way-of-the-wise",
      order: 10,
      kind: "trash",
      name: "Way of the Wise",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Triton", "serpent of Thaleia"],
            nameIds: [13730, 12478],
          },
        ],
      },
      cards: [
        {
          id: "way-of-the-wise-cleaver",
          type: "lead",
          placement: "lead",
          mechanicName: "Pelagic Cleaver",
          command: "Interrupt Pelagic Cleaver; keep its cone off the group.",
          see: "A Triton of Thaleia casts Pelagic Cleaver",
          detail:
            "The frontal cone is interruptible. This is most valuable while several trash enemies are stacked, where overlapping damage can strain the alliance.",
          cues: ["cleave"],
          castActionIds: [35439, 35852],
          castBar: {
            abilityName: "Pelagic Cleaver",
            sourceIds: ["game-data", "cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["game-data", "cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "thaliak",
      order: 20,
      kind: "boss",
      name: "Thaliak",
      bossNameId: 11298,
      watch: {
        enterWhen: [{ type: "target", names: ["Thaliak"], nameIds: [11298] }],
      },
      cards: [
        {
          id: "thaliak-rheognosis",
          type: "lead",
          placement: "lead",
          mechanicName: "Rheognosis",
          command: "Stand at the clone-side wall or use knockback immunity.",
          see: "Thaliak casts Rheognosis and a clone moves to an edge",
          detail:
            "The clone's cross-arena knockback can throw players off the platform. Move toward its wall before it fires; Rheognosis Petrine also sends damaging water spheres through rows.",
          cues: ["knockback"],
          castActionIds: [35012, 35013],
          castBar: {
            abilityName: "Rheognosis",
            alternateAbilityNames: ["Rheognosis Petrine"],
            sourceIds: ["cgwiki", "estnn", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "estnn", "bossmod"],
          },
        },
        {
          id: "thaliak-hieroglyphika",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hieroglyphika",
          command: "Stand where the safe tiles will rotate, then hold still.",
          see: "Two grid tiles are empty and the indicator shows a rotation",
          detail:
            "Choose a tile safe after the shown quarter-turn, not the currently empty tile. Inscribed binds everyone before the AoEs resolve; a following Left/Right Bank needs a final move to its safe half.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "estnn", "bossmod"],
          },
        },
      ],
    },
    {
      id: "llymlaen",
      order: 30,
      kind: "boss",
      name: "Llymlaen",
      bossNameId: 11299,
      watch: {
        enterWhen: [{ type: "target", names: ["Llymlaen"], nameIds: [11299] }],
      },
      cards: [
        {
          id: "llymlaen-surging-wave",
          type: "lead",
          placement: "lead",
          mechanicName: "Surging Wave",
          command: "Take the green lane into the passage; run back fast.",
          see: "A purple death circle and a narrow green landing indicator appear",
          detail:
            "The central purple circle kills; the forced knockback cannot be prevented. Land in the revealed corridor, avoid Sea-foam, then outrun the closing water back to the main arena or die.",
          cues: ["knockback", "sequence"],
          castActionIds: [34834],
          castBar: {
            abilityName: "Surging Wave",
            sourceIds: ["cgwiki", "gamerescape", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "bossmod"],
          },
        },
        {
          id: "llymlaen-torrential-tridents",
          type: "mechanic",
          placement: "support",
          mechanicName: "Torrential Tridents",
          command: "Start at the last trident, then follow explosions inward.",
          see: "Six tridents appear one after another",
          detail:
            "Their large point-blank blasts resolve in spawn order. Starting at the last spawned trident leaves room to move into each prior explosion.",
          cues: ["sequence"],
          castActionIds: [34842],
          castBar: {
            abilityName: "Torrential Tridents",
            sourceIds: ["cgwiki", "bossmod"],
          },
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
      id: "oschon",
      order: 40,
      kind: "boss",
      name: "Oschon",
      bossNameId: 11300,
      watch: {
        enterWhen: [{ type: "target", names: ["Oschon"], nameIds: [11300] }],
      },
      cards: [
        {
          id: "oschon-wandering-volley",
          type: "mechanic",
          placement: "support",
          mechanicName: "Wandering Volley with Downhill",
          command: "Aim the knockback into a Downhill gap; avoid the blue circle.",
          see: "Edge puddles appear with a large blue circle and a central knockback",
          detail:
            "The blue circle is the dangerous Wandering Shot area. In phase two, use the horizontal knockback to land in a gap between Downhill puddles; knockback immunity is an alternative.",
          cues: ["knockback", "push"],
          castActionIds: [35244, 35245],
          castBar: {
            abilityName: "Wandering Volley",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
        {
          id: "oschon-reproduce",
          type: "lead",
          placement: "lead",
          mechanicName: "Reproduce",
          command: "With two avatars, take the corner between their arrows.",
          see: "Oschon summons two avatars with crossing arrow telegraphs",
          detail:
            "Each avatar's Swinging Draw uses the same shifted cone concept as Trek Shot. The corner between both telegraphed cones is safe.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "stairway-to-the-seventh",
      order: 50,
      kind: "trash",
      name: "Stairway to the Seventh",
      watch: {
        enterWhen: [{ type: "target", names: ["Angelos"] }],
      },
      cards: [
        {
          id: "stairway-interrupts",
          type: "lead",
          placement: "lead",
          mechanicName: "Overlapping Angelos casts",
          command: "Interrupt Angelos casts before their AoEs overlap.",
          see: "Multiple Angelos cast Ring of Skylight or Skylight Cross",
          detail:
            "Three Angelos can cover nearly the entire platform with overlapping donut and cross AoEs. Either named cast can be interrupted.",
          cues: ["donut", "lane"],
          castActionIds: [35444, 35445],
          castBar: {
            abilityName: "Ring of Skylight",
            alternateAbilityNames: ["Skylight Cross"],
            sourceIds: ["game-data", "cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "eulogia",
      order: 60,
      kind: "boss",
      name: "Eulogia",
      bossNameId: 11301,
      watch: {
        enterWhen: [{ type: "target", names: ["Eulogia"], nameIds: [11301] }],
      },
      cards: [
        {
          id: "eulogia-eudaimon-eorzea",
          type: "lead",
          placement: "lead",
          mechanicName: "Eudaimon Eorzea",
          command: "Mitigate and heal through the full multi-hit cast.",
          see: "Eulogia begins the long Eudaimon Eorzea cast",
          detail:
            "Twelve light raidwides land during the cast, then a final hit. Healers should sustain party recovery and everyone should use personal mitigation; the edge deathwall disappears only after it finishes.",
          cues: ["raidwide"],
          castActionIds: [35372],
          castBar: {
            abilityName: "Eudaimon Eorzea",
            sourceIds: ["cgwiki", "pocket-guide", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "bossmod"],
          },
        },
        {
          id: "eulogia-matrons-breath",
          type: "mechanic",
          placement: "support",
          mechanicName: "Matron's Breath",
          command: "Follow the next flower color into its matching circle.",
          see: "Blue and gold circles appear with numbered color beacons",
          detail:
            "The blue and gold flowers show the raid's order. Move into the matching colored circle when that flower's shrinking ring resolves; the dots show which color comes next.",
          cues: ["sequence"],
          castActionIds: [35403],
          castBar: {
            abilityName: "Matron's Breath",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining CSV sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod Endwalker Thaleia modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Alliance",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Thaleia — FFXIV Console Games Wiki",
      url: "https://ffxiv.consolegameswiki.com/wiki/Thaleia",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "FFXIV Endwalker Guide: Thaleia",
      url: "https://gamerescape.com/2023/10/05/ffxiv-endwalker-guide-thaleia/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "estnn",
      title: "FFXIV Thaleia Guide",
      url: "https://estnn.com/ffxiv-thaleia-guide/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "Thaleia (Normal) — FFXIV Pocket Guide",
      url: "https://ffxivguide.akurosia.org/ew/thaleia.html",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
