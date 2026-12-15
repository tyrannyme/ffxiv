import type { EncounterGuide } from "../types";

/**
 * Current game sheets establish identity and cast visibility; live bridge tracking remains
 * untested.
 */
export const PHAROS_SIRIUS_GUIDE = {
  schemaVersion: 3,
  id: "pharos-sirius-en-generated-1",
  dutyId: "cfc:17",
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
      id: "dangerous-trash",
      order: 1,
      kind: "trash",
      name: "Dangerous trash",
      cards: [
        {
          id: "sprite-banish-three",
          type: "mechanic",
          placement: "lead",
          mechanicName: "Banish III",
          command: "Stun or interrupt Banish III.",
          see: "A Corrupted Sprite begins the long party-wide cast",
          detail:
            "Focus the Sprite if crowd control is unavailable. Letting the cast finish can overwhelm a synced party, especially during a large pull.",
          cues: ["raidwide", "adds"],
          castActionIds: [1664],
          castBar: {
            abilityName: "Banish III",
            sourceIds: ["pocket-guide", "xivapi-actions", "sqex-forum", "current-roulette"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "xivapi-actions", "sqex-forum", "current-roulette"],
          },
        },
      ],
    },
    {
      id: "symond-the-unsinkable",
      order: 10,
      kind: "boss",
      name: "Symond the Unsinkable",
      bossNameId: 2259,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Symond the Unsinkable"],
            nameIds: [2259],
          },
        ],
      },
      cards: [
        {
          id: "symond-corrupted-crystal",
          type: "lead",
          placement: "lead",
          mechanicName: "Corrupted Crystal",
          command: "At 3 stacks, move away from everyone.",
          see: "Your Corrupted Crystal debuff reaches three stacks",
          detail:
            "Three stacks explode around you and give nearby players Vulnerability Up. Kill Zombie War Hounds quickly because their attacks add more stacks.",
          cues: ["spread", "adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "ffxivinfo", "pocket-guide"],
          },
        },
        {
          id: "symond-crystalline-shot",
          type: "mechanic",
          placement: "support",
          mechanicName: "Crystalline Shot",
          command: "Leave expanding puddles. Spread into safe zones.",
          see: "One or two crystal puddles begin expanding across the arena",
          detail:
            "Touching a puddle adds Corrupted Crystal. With two puddles, avoid clustering the whole party in one safe pocket in case a three-stack explosion resolves.",
          cues: ["spread"],
          castActionIds: [1501],
          castBar: {
            abilityName: "Crystalline Shot",
            sourceIds: ["pocket-guide", "xivapi-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "ffxivinfo", "pocket-guide", "xivapi-actions"],
          },
        },
      ],
    },
    {
      id: "zu",
      order: 20,
      kind: "boss",
      name: "Zu",
      bossNameId: 2261,
      watch: {
        enterWhen: [{ type: "target", names: ["Zu"], nameIds: [2261] }],
      },
      cards: [
        {
          id: "zu-egg-control",
          type: "lead",
          placement: "lead",
          mechanicName: "Hatching eggs",
          command: "Break one glowing egg at most. Never AoE eggs.",
          see: "The hatch warning appears and two or three eggs glow purple",
          detail:
            "Breaking multiple eggs enrages Zu and triggers deadly body slams. Either break one glowing egg—prefer a spotted egg—or let them hatch and kill the chicks. Wide job attacks can hit several eggs accidentally.",
          cues: ["adds"],
          castActionIds: [1545],
          castBar: {
            abilityName: "Hatch",
            sourceIds: ["pocket-guide", "xivapi-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: [
              "cgwiki",
              "gamerescape",
              "ffxivinfo",
              "pocket-guide",
              "xivapi-actions",
              "current-roulette",
            ],
          },
        },
      ],
    },
    {
      id: "tyrant",
      order: 30,
      kind: "boss",
      name: "Tyrant",
      bossNameId: 2264,
      watch: {
        enterWhen: [{ type: "target", names: ["Tyrant"], nameIds: [2264] }],
      },
      cards: [
        {
          id: "tyrant-bombination",
          type: "lead",
          placement: "lead",
          mechanicName: "Bombination",
          command: "Leave the circle; cleave the adds with Tyrant.",
          see: "Tyrant casts a point-blank circle under itself",
          detail:
            "Tyrant has little health. The tank should collect the Zombie Sailors while the party keeps damaging the boss and moves out of Bombination.",
          cues: ["adds", "proximity"],
          castActionIds: [1674],
          castBar: {
            abilityName: "Bombination",
            sourceIds: ["pocket-guide", "xivapi-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "ffxivinfo", "pocket-guide", "xivapi-actions"],
          },
        },
      ],
    },
    {
      id: "siren",
      order: 40,
      kind: "boss",
      name: "Siren",
      bossNameId: 2265,
      watch: {
        enterWhen: [{ type: "target", names: ["Siren"], nameIds: [2265] }],
      },
      cards: [
        {
          id: "siren-song-full-heal",
          type: "lead",
          placement: "lead",
          mechanicName: "Siren Song",
          command: "Heal the afflicted player to full before it ends.",
          see: "One player gains the Siren Song debuff",
          detail:
            "If the effect expires before the target is fully healed, they become Confused and attack the party. Treat this as the healer's first priority, even when adds are active.",
          cues: ["raidwide"],
          roleNotes: {
            healer: "Top the target completely; partial healing does not satisfy the mechanic.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "ffxivinfo", "pocket-guide"],
          },
        },
        {
          id: "siren-storm-sergeants",
          type: "mechanic",
          placement: "support",
          mechanicName: "Zombie Storm Sergeants",
          command: "Kill crawling Sergeants before they reach anyone.",
          see: "A slow zombie crawls toward a fixed player",
          detail:
            "A Sergeant that reaches its target applies Death Throes, preventing movement and actions until the add dies. Privates can be tanked normally; Sergeants take priority.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "ffxivinfo", "pocket-guide"],
          },
        },
        {
          id: "siren-lunatic-voice",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lunatic Voice",
          command: "Interrupt it; otherwise Esuna Reduced Immunity.",
          see: "Siren begins the party-wide cast below half health",
          detail:
            "Reduced Immunity weakens incoming healing and makes the next Siren Song harder to resolve. If the cast finishes, cleanse affected players promptly.",
          cues: ["raidwide"],
          roleNotes: {
            tank: "Use Interject when the cast bar flashes.",
            healer: "Esuna Reduced Immunity if the cast resolves.",
            ranged: "Head Graze can cover the interrupt when available.",
          },
          castActionIds: [1485],
          castBar: {
            abilityName: "Lunatic Voice",
            sourceIds: ["cgwiki", "eorzea-tavern", "xivapi-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzea-tavern", "ffxivinfo", "pocket-guide", "xivapi-actions"],
          },
        },
        {
          id: "siren-reappearance",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Deathly Cadenza / Feral Lunge",
          command: "Center: stay inside. Edge: leave the center lane.",
          see: "Siren vanishes, then reappears at the center or arena edge",
          detail:
            "A center reappearance casts a large donut whose safe area is the metal grate around Siren. An edge reappearance charges straight through the middle instead.",
          cues: ["donut", "lane"],
          castActionIds: [1487, 1484],
          castBar: {
            abilityName: "Deathly Cadenza",
            alternateAbilityNames: ["Feral Lunge"],
            sourceIds: ["pocket-guide", "xivapi-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "ffxivinfo", "pocket-guide", "xivapi-actions"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: Pharos Sirius",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/a8dd3748467/",
      kind: "official",
      author: "Square Enix",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-duty",
      title: "XIVAPI current ContentFinderCondition row 17",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/17?fields=Name%2CImage%2CClassJobLevelRequired%2CItemLevelRequired%2CContentType.Name%2CTerritoryType.Name&language=en",
      kind: "game-data",
      revision: "game c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-bnpc",
      title: "XIVAPI current BNpcName rows for Pharos Sirius bosses",
      url: "https://v2.xivapi.com/api/sheet/BNpcName?rows=2259%2C2261%2C2264%2C2265&fields=Singular&language=en",
      kind: "game-data",
      revision: "game c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-actions",
      title: "XIVAPI current Action rows for Pharos Sirius reaction cues",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=1483%2C1484%2C1485%2C1486%2C1487%2C1489%2C1491%2C1493%2C1494%2C1495%2C1497%2C1498%2C1501%2C1502%2C1544%2C1545%2C1547%2C1662%2C1664%2C1672%2C1673%2C1674%2C1675&fields=Name%2CCast100ms%2CCastType%2CEffectRange%2CRange%2COmen&language=en",
      kind: "game-data",
      revision: "game c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "Pharos Sirius (Normal) action and status reference",
      url: "https://ffxivguide.akurosia.org/arr/pharos-sirius.html",
      kind: "game-data",
      revision: "updated 2026-06-02",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Pharos Sirius",
      url: "https://ffxiv.consolegameswiki.com/wiki/Pharos_Sirius",
      kind: "wiki",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "Pharos Sirius",
      url: "https://ffxiv.gamerescape.com/wiki/Pharos_Sirius",
      kind: "wiki",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Pharos Sirius Dungeon Guide",
      url: "https://www.ffxivinfo.com/dungeons/pharos-sirius",
      kind: "article",
      author: "Xenor",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzea-tavern",
      title: "Pharos Sirius Dungeon Guide",
      url: "https://eorzeantavern.com/dungeons/a-realm-reborn/pharos-sirius/",
      kind: "article",
      revision: "2026 encounter archive",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "sqex-forum",
      title: "Appreciation Topic: Pharos Sirius",
      url: "https://forum.square-enix.com/ffxiv/threads/471123",
      kind: "community",
      revision: "2022-09 practitioner discussion",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "current-roulette",
      title: "Current Duty Finder report: Banish III and Zu eggs",
      url: "https://www.reddit.com/r/TalesFromDF/comments/1q2zfzb/tank_tells_me_to_shut_the_fuck_up_after_i_explain/",
      kind: "community",
      revision: "2026 Duty Finder account",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
