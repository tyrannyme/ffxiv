import type { EncounterGuide } from "../types";

/**
 * Legacy color-priority and damage-scope claims are excluded where current practitioner and
 * structured sources conflict.
 */
export const THE_WANDERERS_PALACE_GUIDE = {
  schemaVersion: 3,
  id: "the-wanderers-palace-en-generated-1",
  dutyId: "cfc:10",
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
      id: "tonberry-stalker",
      order: 1,
      kind: "trash",
      name: "Tonberry Stalker routes",
      cards: [
        {
          id: "stalker-keep-moving",
          type: "duty-note",
          placement: "lead",
          when: "A Tonberry Stalker begins following the party",
          severity: "wipe-risk",
          command: "Keep moving. Never stop to fight the Stalker.",
          see: "The giant, untargetable Tonberry closes in from behind",
          detail:
            "Kill small Tonberries for Lantern Oil and use it on the rusted devices while moving. Leave Treasure Hunters alive when practical—their fight delays the Stalker. Split oversized pulls or use stronger mitigation rather than settling in its path.",
          cues: ["adds"],
          roleNotes: {
            tank: "Keep the route advancing; split a pull if the pack will not die before the Stalker arrives.",
            healer: "Move with the group so the Stalker's instant stab cannot catch you behind.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "game8-jp", "nyacchi", "autoduty"],
          },
        },
      ],
    },
    {
      id: "keeper-of-halidom",
      order: 10,
      kind: "boss",
      name: "Keeper of Halidom",
      bossNameId: 1548,
      watch: {
        enterWhen: [{ type: "target", names: ["Keeper of Halidom"], nameIds: [1548] }],
      },
      cards: [
        {
          id: "keeper-inhale-grief",
          type: "lead",
          placement: "lead",
          mechanicName: "Inhale → Goobbue's Grief",
          command: "Sidestep Inhale. If pulled in, run out immediately.",
          see: "Keeper turns toward a player and casts a broad frontal cone",
          detail:
            "Inhale draws anyone caught into melee range, then Goobbue's Grief quickly poisons the area around the boss. Non-tanks should also stay out of the boss's front because its other frontal attacks are instant.",
          cues: ["cleave", "poison"],
          castActionIds: [950, 942],
          castBar: {
            abilityName: "Inhale",
            followupAbilityNames: ["Goobbue's Grief"],
            sourceIds: ["xivapi-actions", "bossmod", "cgwiki", "nyacchi"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["xivapi-actions", "bossmod", "cgwiki", "game8-jp", "nyacchi"],
          },
        },
      ],
    },
    {
      id: "giant-bavarois",
      order: 20,
      kind: "boss",
      name: "Giant Bavarois",
      bossNameId: 1549,
      watch: {
        enterWhen: [{ type: "target", names: ["Giant Bavarois"], nameIds: [1549] }],
      },
      cards: [
        {
          id: "bavarois-fixate",
          type: "lead",
          placement: "lead",
          mechanicName: "Fixate / Amorphic Flail",
          command: "Fixated: sprint away until the boss turns back.",
          see: "A target marker appears and the boss ignores the tank",
          detail:
            "Amorphic Flail is an instant close-range hit on the chosen player. Keep circling away instead of trying to tank it; everyone else should use the window to clear the spawned Bavarois.",
          cues: ["proximity"],
          castActionIds: [943],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "cgwiki", "game8-jp", "nyacchi", "ravens"],
          },
        },
        {
          id: "bavarois-adds",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bavarois adds",
          command: "Group and kill every spawned Bavarois.",
          see: "Several colored slimes join the fight",
          detail:
            "The adds cast elemental spells; White can inflict Heavy and Purple can inflict Paralysis. Use area damage instead of relying on an uncertain color priority, and cleanse disruptive debuffs when needed.",
          cues: ["adds"],
          roleNotes: {
            healer: "Esuna Paralysis or Heavy when it prevents the party from handling the fixate.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "xivapi-actions", "cgwiki"],
          },
        },
      ],
    },
    {
      id: "tonberry-king",
      order: 30,
      kind: "boss",
      name: "Tonberry King",
      bossNameId: 1547,
      watch: {
        enterWhen: [{ type: "target", names: ["Tonberry King"], nameIds: [1547] }],
      },
      cards: [
        {
          id: "king-rancor-grudge",
          type: "lead",
          placement: "lead",
          mechanicName: "Tonberries → Everyone's Grudge",
          command: "Leave small Tonberries alive. Mitigate the Grudge.",
          see: "Small Tonberries walk inward and each death gives the boss Rancor",
          detail:
            "Each dead Tonberry adds a Rancor stack. The next Everyone's Grudge targets the tank, scales with those stacks, and consumes them. The safest default is to burn the king without cleaving the small adds.",
          cues: ["adds", "tankbuster"],
          roleNotes: {
            tank: "Keep the boss near center and in melee range; mitigate Everyone's Grudge.",
            healer:
              "Watch the tank during the three-second Grudge cast, especially after add deaths.",
          },
          castActionIds: [947],
          castBar: {
            abilityName: "Everyone's Grudge",
            sourceIds: ["xivapi-actions", "bossmod", "cgwiki"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["xivapi-actions", "bossmod", "cgwiki", "game8-jp", "nyacchi", "ravens"],
          },
        },
        {
          id: "king-slashers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Tonberry Slashers",
          command: "Move inward and burn the boss. Never attack Slashers.",
          see: "Large Tonberry Slashers appear at the edge and advance inward",
          detail:
            "Their dangerous attacks are instant. Stay away from them and finish the king before the safe space closes.",
          cues: ["adds", "proximity"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "xivapi-actions", "cgwiki", "ravens"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Wanderer's Palace",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/3fd66be47b2/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-duty",
      title: "XIVAPI current ContentFinderCondition row 10",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/10?fields=Name,Image,ClassJobLevelRequired,ItemLevelRequired,ContentType.Name,TerritoryType.Name",
      kind: "game-data",
      revision: "game c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-bnpc",
      title: "XIVAPI current BNpcName rows for Wanderer's Palace bosses",
      url: "https://v2.xivapi.com/api/sheet/BNpcName?rows=1547%2C1548%2C1549&fields=Singular&language=en",
      kind: "game-data",
      revision: "game c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-actions",
      title: "XIVAPI current Action rows for Wanderer's Palace cues",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=419%2C420%2C575%2C941%2C942%2C943%2C945%2C947%2C948%2C949%2C950%2C971%2C1090%2C1392%2C1394%2C1395%2C1396%2C1397&fields=Name%2CCast100ms%2CEffectRange&language=en",
      kind: "game-data",
      revision: "game c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Wanderer's Palace modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D15WanderersPalace",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "autoduty",
      title: "AutoDuty: The Wanderer's Palace route",
      url: "https://github.com/ffxivcode/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28159%29%20The%20Wanderer%27s%20Palace.json",
      kind: "code",
      author: "AutoDuty contributors",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Wanderer's Palace",
      url: "https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=The_Wanderer%27s_Palace&oldid=1490693",
      kind: "wiki",
      revision: "oldid 1490693",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8-jp",
      title: "The Wanderer's Palace Strategy Guide",
      url: "https://game8.jp/ff14/306685",
      kind: "article",
      author: "Game8 FF14 Strategy Team",
      revision: "2025-11-20",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "nyacchi",
      title: "The Wanderer's Palace Strategy Points",
      url: "https://www.nyacchi.com/wanderers-palace/",
      kind: "article",
      author: "Nyacchi",
      revision: "2024-06-07",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ravens",
      title: "Wanderer's Palace, The — TLDR Guide",
      url: "https://ravensreminders.com/tldrguide/wanderers-palace-the/",
      kind: "article",
      author: "Raven's Reminders",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
