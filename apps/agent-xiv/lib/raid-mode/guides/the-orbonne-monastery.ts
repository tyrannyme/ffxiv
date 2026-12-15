import type { EncounterGuide } from "../types";

/**
 * Objective order is corroborated against the current duty page; targets intentionally use
 * localized names because the authoring packet could not verify their territory-specific BNpcName
 * bindings.
 */
export const THE_ORBONNE_MONASTERY_GUIDE = {
  schemaVersion: 3,
  id: "the-orbonne-monastery-en-generated-1",
  dutyId: "cfc:636",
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
      id: "mustadio",
      order: 10,
      kind: "boss",
      name: "Mustadio",
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["Mustadio"] }],
      },
      cards: [
        {
          id: "mustadio-last-testament",
          type: "lead",
          placement: "lead",
          mechanicName: "Analysis → Last Testament",
          command: "Turn your marker's opening toward Mustadio",
          see: "Your circular ground marker has one open side; Mustadio moves to the arena edge",
          detail:
            "Find him, then point the gap at him before the shot. The first use gives a cinematic cue; later uses leave much less time.",
          cues: ["sequence"],
          castActionIds: [14135],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "raven", "action-data"],
          },
        },
      ],
    },
    {
      id: "agrias",
      order: 20,
      kind: "boss",
      name: "Agrias",
      watch: {
        objectiveIndex: 2,
        enterWhen: [{ type: "target", names: ["Agrias"] }],
      },
      cards: [
        {
          id: "agrias-cleansing-strike",
          type: "lead",
          placement: "lead",
          mechanicName: "Cleansing Strike",
          command: "Kill every soul before Doom expires",
          see: "Your alliance is pulled into a separate room with a Doom timer",
          detail:
            "Use the Swordbearer duty action on Taintless Souls; kill moving Tainted Souls before they reach the center. The alliance returns only after every add dies.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "raven"],
          },
        },
        {
          id: "agrias-heavenly-judgment",
          type: "mechanic",
          placement: "support",
          mechanicName: "Heavenly Judgment",
          command: "Shield Mortal Blow, then sword the Emblazoned Shields",
          see: "The Holy Blade meter rises as Sword Knights and a Shield Knight appear",
          detail:
            "Take Shieldbearer for the Sword Knights' large circles, then take Swordbearer and destroy the shields tethered to the Shield Knight. A full meter wipes the raid.",
          cues: ["adds"],
          castActionIds: [14432],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "raven", "action-data"],
          },
        },
      ],
    },
    {
      id: "the-thunder-god",
      order: 30,
      kind: "boss",
      name: "the Thunder God",
      watch: {
        objectiveIndex: 4,
        enterWhen: [{ type: "target", names: ["the Thunder God"] }],
      },
      cards: [
        {
          id: "thunder-god-holy-sword",
          type: "lead",
          placement: "lead",
          mechanicName: "T.G. Holy Sword",
          command: "Read the swords: grounded in, sideways out, raised off",
          see: "The Thunder God changes how he holds the swords during T.G. Holy Sword",
          detail:
            "Swords in the ground leave the inner ring safe; sideways swords leave the outer ring safe. Raised swords strike the platforms they hang over and their narrow connectors.",
          cues: ["donut", "sequence"],
          castActionIds: [14153, 14154, 14156, 14157, 14159, 14160],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "raven", "action-data"],
          },
        },
        {
          id: "thunder-god-colosseum",
          type: "mechanic",
          placement: "support",
          mechanicName: "Colosseum",
          command: "Kill the three knights before Swordplay fills",
          see: "The Thunder God launches the raid to a flat arena and a Swordplay gauge appears",
          detail:
            "Each alliance also handles its marked AoEs at the edge. Balance Asunder scales with the gauge and wipes at 100.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "raven"],
          },
        },
      ],
    },
    {
      id: "ultima-the-high-seraph",
      order: 40,
      kind: "boss",
      name: "Ultima, the High Seraph",
      watch: {
        objectiveIndex: 5,
        enterWhen: [{ type: "target", names: ["Ultima, the High Seraph"] }],
      },
      cards: [
        {
          id: "ultima-ultimate-illusion",
          type: "lead",
          placement: "lead",
          mechanicName: "Ultimate Illusion",
          command: "Enter the Zodiac Braves' barrier and burn Ruination",
          see: "A barrier forms during Ultimate Illusion, leaving a single protected bubble",
          detail:
            "Outside the bubble is instant death. Then destroy the targetable Ruination before it breaks the barrier; a destroyed barrier wipes the alliance.",
          cues: ["adds"],
          castActionIds: [14485],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "raven", "action-data"],
          },
        },
        {
          id: "ultima-cataclysm",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cataclysm",
          command: "Run the maze; stop moving when Acceleration Bomb resolves",
          see: "You are knocked back, stunned, and a party receives Acceleration Bomb",
          detail:
            "Reach Ultima through the maze before the rear AoE catches you. Abilities return only inside her hitbox; move marked Holy IV or Flare IV into the maze.",
          cues: ["sequence"],
          castActionIds: [14500],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "action-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Orbonne Monastery",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Orbonne_Monastery",
      kind: "wiki",
      revision: "2026-07-15",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "raven",
      title: "Orbonne Monastery, The",
      url: "https://ravensreminders.com/tldrguide/orbonne-monastery-the/",
      kind: "article",
      author: "Raven's Reminders",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "action-data",
      title: "FFXIV Client Data: Action",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/master/csv/en/Action.csv",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
