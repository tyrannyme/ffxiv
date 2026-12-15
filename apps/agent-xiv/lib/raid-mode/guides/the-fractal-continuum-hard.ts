import type { EncounterGuide } from "../types";

/** Covers The Fractal Continuum (Hard), CFC 285. */
export const THE_FRACTAL_CONTINUUM_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-fractal-continuum-hard-en-generated-1",
  dutyId: "cfc:285",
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
      id: "chimera-trash",
      order: 5,
      kind: "trash",
      name: "Chimera pulls",
      cards: [
        {
          id: "chimera-voices",
          type: "duty-note",
          placement: "lead",
          when: "A chimera begins a Voice cast",
          severity: "important",
          command: "Interrupt the Chimera's Voice casts.",
          see: "A Servomechanical or Proto-chimera casts a Voice",
          detail:
            "Before Motherbit, interrupt The Dragon's Voice (donut, Paralysis). After the Ultima Warrior, interrupt The Ram's Voice (point-blank, Frostbite); stay clear of the instant Lion's Breath cleave.",
          cues: ["donut", "cleave"],
          castBar: {
            abilityName: "the Dragon's Voice",
            alternateAbilityNames: ["the Ram's Voice"],
            sourceIds: ["cgwiki", "xivapi-actions"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "xivapi-actions"],
          },
        },
      ],
    },
    {
      id: "motherbit",
      order: 10,
      kind: "boss",
      name: "Motherbit",
      bossNameId: 7056,
      watch: {
        enterWhen: [{ type: "target", names: ["Motherbit"], nameIds: [7056] }],
      },
      cards: [
        {
          id: "motherbit-citadel-buster",
          type: "lead",
          placement: "lead",
          mechanicName: "Citadel Buster",
          command: "Read the Bits, then move behind their safe side.",
          see: "Motherbit and the lined-up Bits tether and face one direction",
          detail:
            "After Electrochemical Transfer's even pattern, start near center and identify the direction the Bits face. Cross to the safe half before the brown line forms: it becomes a damaging, knockback barrier.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Citadel Buster",
            sourceIds: ["cgwiki", "pocket-guide", "xivapi-actions"],
          },
          castActionIds: [10149],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "xivapi-actions"],
          },
        },
        {
          id: "motherbit-allagan-gravity",
          type: "mechanic",
          placement: "support",
          mechanicName: "Allagan Gravity",
          command: "Place the puddle away; never step into it.",
          see: "A large circle targets a player and leaves a black puddle",
          detail:
            "The puddle pulls nearby players in. Detonating it deals heavy damage and Heavy, which makes the following movement checks harder.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "pocket-guide"],
          },
        },
      ],
    },
    {
      id: "ultima-warrior",
      order: 20,
      kind: "boss",
      name: "the Ultima Warrior",
      bossNameId: 7055,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["the Ultima Warrior"],
            nameIds: [7055],
          },
        ],
      },
      cards: [
        {
          id: "ultima-warrior-primordial-aether",
          type: "lead",
          placement: "lead",
          mechanicName: "Primordial Aether",
          command: "Solve the Triad tell, then stack for Aetheroplasm.",
          see: "The boss tethers to a Warring Triad projection",
          detail:
            "Sephirot: spread green markers to the edge. Sophia: pair each black ring with a white ring. Zurvan: stand under the meteor matching your fire or ice debuff. Mass Aetheroplasm follows every version, so regroup on its stack marker.",
          cues: ["sequence", "stack"],
          castBar: {
            abilityName: "Primordial Aether",
            followupAbilityNames: ["Mass Aetheroplasm"],
            sourceIds: ["cgwiki", "pocket-guide", "xivapi-actions"],
          },
          castActionIds: [10134],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "xivapi-actions"],
          },
        },
        {
          id: "ultima-warrior-citadel-buster",
          type: "mechanic",
          placement: "support",
          mechanicName: "Citadel Buster",
          command: "Step out of the boss's facing line.",
          see: "The Ultima Warrior turns to face a random player",
          detail:
            "This is an untelegraphed line attack with a long Vulnerability Up. Watch the boss rather than relying on a ground marker.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide"],
          },
        },
      ],
    },
    {
      id: "ultima-beast",
      order: 30,
      kind: "boss",
      name: "the Ultima Beast",
      bossNameId: 7058,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["the Ultima Beast"],
            nameIds: [7058],
          },
        ],
      },
      cards: [
        {
          id: "ultima-beast-body-tells",
          type: "lead",
          placement: "lead",
          mechanicName: "Death Spin / Aether Bend",
          command: "Raised claw: move out; rearing up: move in.",
          see: "The Ultima Beast gathers energy, raises a claw, or rises upright",
          detail:
            "There is no cast bar for these attacks. Death Spin is a point-blank hit; Aether Bend is a donut. The boss opens with Spin then Bend, but later picks between them randomly.",
          cues: ["donut", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "lodestone"],
          },
        },
        {
          id: "ultima-beast-flare-star",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flare Star",
          command: "Run away from the edge fireball.",
          see: "A fireball gains a proximity marker near the arena edge",
          detail:
            "The impact is proximity damage and leaves a large burning puddle. Keep clear of the puddle; a later cast replaces the earlier one.",
          cues: ["proximity", "poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "pocket-guide"],
          },
        },
        {
          id: "ultima-beast-demi-ultima",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Demi Ultima",
          command: "Finish the boss before its long final cast.",
          see: "At low health, Demi Ultima has a much longer cast bar",
          detail: "The long Demi Ultima is an enrage that wipes the party if it completes.",
          cues: ["raidwide"],
          castBar: {
            abilityName: "Demi Ultima",
            sourceIds: ["cgwiki", "pocket-guide", "xivapi-actions"],
          },
          castActionIds: [10163],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "xivapi-actions"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "xivapi-cfc",
      title: "XIVAPI: ContentFinderCondition 285",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/285?fields=Name%2CImage%2CTerritoryType%2CContentType%2CClassJobLevelRequired%2CItemLevelRequired",
      kind: "game-data",
      revision: "local ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-bnpc",
      title: "XIVAPI: The Fractal Continuum (Hard) BNpcName rows",
      url: "https://v2.xivapi.com/api/sheet/BNpcName?rows=7055%2C7056%2C7058&fields=Singular&language=en",
      kind: "game-data",
      revision: "local ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-actions",
      title: "XIVAPI: The Fractal Continuum (Hard) action rows",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=10134%2C10149%2C10163%2C1104%2C1105&fields=Name%2CCast100ms&language=en",
      kind: "game-data",
      revision: "local ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "autoduty-route",
      title: "AutoDuty: The Fractal Continuum (Hard) route",
      url: "https://github.com/ffxivcode/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/(743)%20the%20Fractal%20Continuum%20(Hard).json",
      kind: "code",
      author: "AutoDuty contributors",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Fractal Continuum (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Fractal_Continuum_%28Hard%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Fractal Continuum (Hard)",
      url: "https://ffxiv.guide/sb/the-fractal-continuum-hard",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone",
      title: "Condensed Dungeon Guides IV: Stormblood",
      url: "https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/3628798/",
      kind: "community",
      author: "Tiercel Noire",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
