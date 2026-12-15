import type { EncounterGuide } from "../types";

/**
 * Covers CFC 278 only: the level-70 synced Extreme retelling, not The Royal Menagerie story trial,
 * Shinryu's Domain (Unreal), or an unrestricted farm. Target-name tracking is deliberately
 * conservative.
 */
export const THE_MINSTRELS_BALLAD_SHINRYUS_DOMAIN_GUIDE = {
  schemaVersion: 3,
  id: "the-minstrels-ballad-shinryus-domain-en-generated-1",
  dutyId: "cfc:278",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "shinryu",
      order: 10,
      kind: "boss",
      name: "Shinryu",
      watch: {
        enterWhen: [{ type: "target", names: ["Shinryu"] }],
      },
      cards: [
        {
          id: "worms-heart-priority",
          type: "lead",
          placement: "lead",
          mechanicName: "The Worm's Heart",
          command: "Kill the Heart before Corrupted Aether resolves.",
          see: "The Worm's Heart becomes targetable",
          detail:
            "Stop padding Shinryu and burn it immediately. If a Corrupted Aether attack completes while the Heart lives, the party wipes. It returns independently of the scripted sequence, so every player must notice it.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "hungrychad"],
          },
        },
        {
          id: "tail-slap-platform-budget",
          type: "mechanic",
          placement: "support",
          mechanicName: "Tail Slap",
          command: "Bait the tail onto a safe outer tile; save center.",
          see: "A player receives the green spiky tail marker",
          detail:
            "The tail strikes the side nearest the marker and destroys cracked tiles. Do not let it take the center tile: that is an immediate wipe. Keep the marker off tiles the party still needs for later knockbacks and spreads; kill a targetable tail when it remains.",
          cues: ["knockback", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "hungrychad"],
          },
        },
        {
          id: "corrupted-aether-water-and-knockback",
          type: "mechanic",
          placement: "support",
          mechanicName: "Corrupted Aether responses",
          command: "Read the spell: puddle for fire, avoid for lightning.",
          see: "The Corrupted Aether gauge fills; a waterspout or puddles appear",
          detail:
            "For Tidal Wave, move toward the spout or use knockback immunity. For Hellfire, stack in a water puddle; for Judgement Bolt, stay out of puddles and remove Paralysis. Handle the simultaneous icicle lanes first—an icicle hit often makes the following raidwide fatal.",
          cues: ["knockback", "raidwide"],
          roleNotes: {
            healer:
              "Plan Esuna for Judgement Bolt Paralysis and mitigation for every Corrupted Aether hit.",
            tank: "Use your knockback immunity for late Tidal Wave when the remaining tiles are scarce.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "hungrychad"],
          },
        },
        {
          id: "add-phase-protostar",
          type: "mechanic",
          placement: "support",
          mechanicName: "Meteor Impacts → Protostar",
          command: "Separate third-wave meteors, then kill adds before Protostar.",
          see: "Five large Meteor Impact circles mark players in the final add wave",
          detail:
            "Spread the five circles to distinct edges; overlapping impacts explode and wipe. Tanks split the large Hakkinryu and mitigate Death Sentence while the group kills all three waves. Protostar is the add timer: shield and heal its incomplete blast, but a full gauge is a wipe.",
          cues: ["adds", "spread"],
          roleNotes: {
            tank: "Keep the Hakkinryu separated and mitigate Death Sentence; do not stack both large adds on one tank.",
            healer: "Shield each impact wave and the incomplete Protostar blast.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "hungrychad"],
          },
        },
        {
          id: "atomic-ray-ice-pairing",
          type: "mechanic",
          placement: "support",
          mechanicName: "Atomic Ray + Ice Storm",
          command: "Break chains, pair each DPS, then match the ice call.",
          see: "DPS receive stack markers as Burning Chains appear",
          detail:
            "Each Atomic Ray stack needs one tank or healer partner, and the stacks must stay separate. With Hypernova, stack and hold still through Ice Storm to become frozen; the fire clears the freeze. With Levinbolt, keep moving through Ice Storm, then spread from the delayed strikes.",
          cues: ["line-stack", "sequence"],
          roleNotes: {
            tank: "Swap after Tera Slash, then take an assigned DPS for Atomic Ray.",
            healer:
              "Take an assigned DPS for Atomic Ray; do not pair with your Burning Chains partner.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "hungrychad"],
          },
        },
        {
          id: "wings-enrage",
          type: "mechanic",
          placement: "support",
          mechanicName: "Wings enrage",
          command: "Jump up; kill wings in cast order, then burn Shinryu.",
          see: "Jump pads appear as both wings and Shinryu begin long casts",
          detail:
            "A completed wing cast or Shinryu's Tidal Wave wipes the party. Use the pads, focus the wing whose cast finishes first, then the other, return to Shinryu, and commit all remaining damage. Destroying a wing also removes a substantial portion of Shinryu's health.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "clees", "hungrychad"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Minstrel's Ballad: Shinryu's Domain",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Minstrel%27s_Ballad%3A_Shinryu%27s_Domain",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "clees",
      title: "The Minstrel's Ballad: Shinryu's Domain",
      url: "https://clees.me/guides/shinryu-ex/",
      kind: "article",
      author: "Clees",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hungrychad",
      title: "Shinryu (Extreme) Guide",
      url: "https://www.hungrychad.com/2020/01/final-fantasy-xiv-shinryu-extreme-guide.html",
      kind: "article",
      author: "Chad",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 278 and Shinryu candidate names",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
