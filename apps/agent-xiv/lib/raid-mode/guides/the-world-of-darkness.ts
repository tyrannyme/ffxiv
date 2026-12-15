import type { EncounterGuide } from "../types";

/**
 * Covers the final Crystal Tower alliance raid. CFC, territory, objective order, boss BNpcName
 * rows, and selected action rows are verified from current local game data. Advice is limited to
 * live wipe, death, and deadlock mechanics corroborated by current practitioner sources.
 */
export const THE_WORLD_OF_DARKNESS_GUIDE = {
  schemaVersion: 3,
  id: "the-world-of-darkness-en-generated-1",
  dutyId: "cfc:111",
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
      id: "the-eye",
      order: 10,
      kind: "trash",
      name: "The Eye",
      watch: {
        objectiveIndex: 0,
        enterWhen: [{ type: "target", names: ["Garm"] }],
      },
      cards: [
        {
          id: "the-eye-voices",
          type: "lead",
          placement: "lead",
          mechanicName: "The Voices",
          command: "Interrupt it; otherwise, match the Voice's range.",
          see: "A Garm casts The Ram's Voice or The Dragon's Voice",
          detail:
            "Ram's Voice is point-blank, so move away; Dragon's Voice is a donut, so move underneath. Either is interruptible, which is safer when the three Garms are grouped.",
          cues: ["donut", "raidwide"],
          castActionIds: [3343, 3344],
          castBar: {
            abilityName: "the Ram's Voice",
            alternateAbilityNames: ["the Dragon's Voice"],
            sourceIds: ["game-data", "cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "thonky"],
          },
        },
      ],
    },
    {
      id: "angra-mainyu",
      order: 20,
      kind: "boss",
      name: "Angra Mainyu",
      bossNameId: 3231,
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["Angra Mainyu"], nameIds: [3231] }],
      },
      cards: [
        {
          id: "angra-mainyu-mortal-gaze",
          type: "lead",
          placement: "lead",
          mechanicName: "Mortal Gaze",
          command: "Face away; if doomed, stand on a lit pad.",
          see: "Angra Mainyu begins casting Mortal Gaze",
          detail:
            "Looking at the boss gives Doom. It kills after ten seconds unless a glowing outer pad removes it; turning away avoids the status entirely.",
          cues: ["raidwide"],
          castActionIds: [3281],
          castBar: {
            abilityName: "Mortal Gaze",
            sourceIds: ["game-data", "cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "thonky"],
          },
        },
        {
          id: "angra-mainyu-tether-circles",
          type: "mechanic",
          placement: "support",
          mechanicName: "Level 100 Flare / Level 150 Death",
          command: "If tethered, leave the marked player's circle.",
          see: "An orange or purple circle tethers nearby players",
          detail:
            "The marked player stays put. Leaving breaks your tether and prevents the circle's lethal or heavy group-count punishment.",
          cues: ["spread"],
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
      id: "the-nape",
      order: 30,
      kind: "trash",
      name: "The Nape",
      watch: {
        objectiveIndex: 2,
        enterWhen: [{ type: "target", names: ["Queen Scylla"] }],
      },
      cards: [
        {
          id: "the-nape-gates",
          type: "lead",
          placement: "lead",
          mechanicName: "Forbidden Gates",
          command: "Kill Forbidden Gates before Void Call finishes.",
          see: "Six Forbidden Gates appear along both sides",
          detail:
            "Prioritize the gates over the nearby enemies; completed casts create additional enemies and slow the alliance's route.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
      ],
    },
    {
      id: "five-headed-dragon",
      order: 40,
      kind: "boss",
      name: "Five-headed Dragon",
      bossNameId: 3227,
      watch: {
        objectiveIndex: 3,
        enterWhen: [{ type: "target", names: ["five-headed dragon"], nameIds: [3227] }],
      },
      cards: [
        {
          id: "five-headed-dragon-discordance",
          type: "lead",
          placement: "lead",
          mechanicName: "Discordance",
          command: "AoE down all five heads before the cast resolves.",
          see: "The dragon channels Discordance and extra heads appear",
          detail:
            "Every head must die. This is a raid wipe if the channel finishes, and it can repeat in slower groups.",
          cues: ["adds", "raidwide"],
          castActionIds: [3282],
          castBar: {
            abilityName: "Discordance",
            sourceIds: ["game-data", "cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "cgwiki", "thonky"],
          },
        },
      ],
    },
    {
      id: "the-jaws",
      order: 50,
      kind: "trash",
      name: "The Jaws",
      watch: {
        objectiveIndex: 4,
        enterWhen: [
          { type: "target", names: ["Howling Atomos", "Moaning Atomos", "Roaring Atomos"] },
        ],
      },
      cards: [
        {
          id: "the-jaws-recovery-pad",
          type: "lead",
          placement: "lead",
          mechanicName: "Jump pad",
          command: "Keep one player on the upper glowing pad.",
          see: "Players are knocked or pulled onto the lower ring",
          detail:
            "The upper pad activates the return jump pad. If every alliance member is stranded below, nobody can reactivate it and the encounter resets.",
          cues: ["push", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "final-fantasy-insider"],
          },
        },
      ],
    },
    {
      id: "cerberus",
      order: 60,
      kind: "boss",
      name: "Cerberus",
      bossNameId: 3234,
      watch: {
        objectiveIndex: 5,
        enterWhen: [{ type: "target", names: ["Cerberus"], nameIds: [3234] }],
      },
      cards: [
        {
          id: "cerberus-belly",
          type: "lead",
          placement: "lead",
          mechanicName: "Belly",
          command: "Get Mini, then enter purple slime and kill the wall.",
          see: "Cerberus thrashes; Gastric Juice and purple slime appear",
          detail:
            "Current groups commonly send DPS plus a healer. Take Mini from Gastric Juice first; entering slime without Mini kills you. Inside, prioritize Stomach Walls over the Unknowns so Cerberus collapses.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "final-fantasy-insider"],
          },
        },
        {
          id: "cerberus-rechain",
          type: "mechanic",
          placement: "support",
          mechanicName: "Open Fetters",
          command: "When Cerberus collapses, attach both chains immediately.",
          see: "Cerberus slumps after the Stomach Walls die",
          detail:
            "Pick up the two Magicked Fetters and attach them to the Open Fetters on Cerberus. Leaving either open lets his stacking Haste and Damage Up wipe the alliance.",
          cues: ["sequence", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "final-fantasy-insider"],
          },
        },
      ],
    },
    {
      id: "cloud-of-darkness",
      order: 70,
      kind: "boss",
      name: "Cloud of Darkness",
      bossNameId: 3240,
      watch: {
        objectiveIndex: 6,
        enterWhen: [{ type: "target", names: ["Cloud of Darkness"], nameIds: [3240] }],
      },
      cards: [
        {
          id: "cloud-of-darkness-hypercharged-clouds",
          type: "lead",
          placement: "lead",
          mechanicName: "Hypercharged Clouds",
          command: "Enter a hexagon and kill its cloud before Particle Beam.",
          see: "Three outlined hexagons close around Hypercharged Clouds",
          detail:
            "You cannot damage a cloud once its box closes from outside. Split into the three areas and finish every cloud before the cast; an uncleared cloud explodes for massive raid damage.",
          cues: ["adds", "raidwide"],
          castBar: {
            abilityName: "Particle Beam",
            sourceIds: ["cgwiki", "final-fantasy-insider"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "final-fantasy-insider"],
          },
        },
        {
          id: "cloud-of-darkness-dark-clouds",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dark Clouds and Dark Storms",
          command: "Kill incoming clouds before the boss eats them.",
          see: "The floor lights up and clouds drift toward the boss",
          detail:
            "Intercepting them applies Heavy and buys time. Each cloud the boss consumes increases the following raidwide; storms count for more and can turn it into a wipe.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "final-fantasy-insider"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The World of Darkness",
      url: "https://ffxiv.consolegameswiki.com/wiki/World_of_Darkness",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The World of Darkness — Alliance Raid Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-world-of-darkness-duty",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "final-fantasy-insider",
      title: "The World of Darkness Guide",
      url: "https://finalfaninsider.com/game-guides/world-of-darkness-guide/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
