import type { EncounterGuide } from "../types";

/**
 * Duty and target identities come from current local game sheets; mechanics are corroborated by
 * current practitioner references.
 */
export const PHAROS_SIRIUS_HARD_GUIDE = {
  schemaVersion: 3,
  id: "pharos-sirius-hard-en-generated-1",
  dutyId: "cfc:40",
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
      id: "ghrah-luminary",
      order: 10,
      kind: "boss",
      name: "Ghrah Luminary",
      bossNameId: 4567,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Ghrah Luminary", "ghrah luminary"],
            nameIds: [4567],
          },
        ],
      },
      cards: [
        {
          id: "ghrah-aetheric-mimicry",
          type: "lead",
          placement: "lead",
          mechanicName: "Aetheric Mimicry",
          command: "Take Prey to a passive mob before the cast finishes",
          see: "A Corruption tethers to you, marks you with Prey, and casts Aetheric Mimicry",
          detail:
            "Touch one of the passive creatures circling the arena to pass on Prey. Kill the transformed add promptly; pull spider Corruptions aside before killing them so their poison pool does not block the next transfer.",
          cues: ["adds", "poison"],
          castBar: {
            abilityName: "Aetheric Mimicry",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "ffxiv-guild"],
          },
        },
      ],
    },
    {
      id: "8th-order-patriarch-be-gu",
      order: 20,
      kind: "boss",
      name: "8th Order Patriarch Be Gu",
      bossNameId: 4571,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["8th Order Patriarch Be Gu"],
            nameIds: [4571],
          },
        ],
      },
      cards: [
        {
          id: "be-gu-fissure-seal",
          type: "lead",
          placement: "lead",
          mechanicName: "Aether fissures",
          command: "Pull a Corrupted Gel onto each plume, then kill it",
          see: "The room-wide hit leaves a leaking aether plume in the floor",
          detail:
            "A Gel dying on a plume seals that fissure. Do not let several leaks tick while tunneling the boss; their damage compounds.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "ffxiv-guild"],
          },
        },
        {
          id: "be-gu-alchemy-engines",
          type: "mechanic",
          placement: "support",
          mechanicName: "Alchemy Engines",
          command: "Kill the purple Engines before the other adds",
          see: "Purple Alchemy Engines spawn tethered to Be Gu",
          detail: "Their tether buffs the boss; remove it before cleaning up the Kobolds.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
      ],
    },
    {
      id: "progenitrix-and-progenitor",
      order: 30,
      kind: "boss",
      name: "Progenitrix and Progenitor",
      bossNameId: 4575,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Progenitrix"],
            nameIds: [4575],
          },
        ],
        phases: [
          {
            id: "progenitor",
            order: 2,
            name: "Progenitor",
            enterWhen: [
              {
                type: "target",
                names: ["Progenitor"],
                nameIds: [4576],
              },
            ],
          },
        ],
      },
      cards: [
        {
          id: "progenitrix-grey-bombs",
          type: "lead",
          placement: "lead",
          mechanicName: "Grey Bombs",
          command: "Leave the boss and kill Grey Bombs immediately",
          see: "Grey Bombs appear around the arena edge",
          detail:
            "This stays the priority in both halves. During Progenitrix, also avoid the Lava Bomb areas while you clear the Greys.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "ffxiv-guild"],
          },
        },
        {
          id: "progenitor-remedy-bombs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Remedy Bomb tethers",
          command: "Hit each Remedy Bomb away; keep killing its Grey Bomb",
          see: "A blue Remedy Bomb tethers to a Grey Bomb and starts moving toward it",
          detail:
            "Your hits push the Remedy Bomb back to buy time. They do not replace killing the Grey Bomb before the pair meets.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "ffxiv-guild"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition 40 and BNpcName rows",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/40?language=en",
      kind: "game-data",
      revision: "ffxiv-datamining:76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Pharos Sirius (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Pharos_Sirius_(Hard)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Pharos Sirius (Hard) Dungeon Guide",
      url: "https://eorzeantavern.com/pharos-sirius-hard/",
      kind: "article",
      author: "Eorzean Tavern",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-guild",
      title: "FFXIV 3.1 Dungeons: Arboretum, Pharos (Hard)",
      url: "https://ffxivguild.com/ffxiv-3-1-dungeons-mociannes-pharos-hard/",
      kind: "article",
      author: "FFXIV Guild",
      revision: "2015-11-21; updated 2018-04-16",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
