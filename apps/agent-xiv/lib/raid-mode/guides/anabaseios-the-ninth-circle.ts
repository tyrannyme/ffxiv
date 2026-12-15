import type { EncounterGuide } from "../types";

/** Covers Anabaseios: The Ninth Circle (normal, P9N). */
export const ANABASEIOS_THE_NINTH_CIRCLE_GUIDE = {
  schemaVersion: 3,
  id: "anabaseios-the-ninth-circle-en-generated-1",
  dutyId: "cfc:936",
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
      id: "kokytos",
      order: 10,
      kind: "boss",
      name: "Kokytos",
      bossNameId: 12369,
      watch: {
        enterWhen: [{ type: "target", names: ["Kokytos"], nameIds: [12369] }],
      },
      cards: [
        {
          id: "dualspell-element",
          type: "lead",
          placement: "lead",
          mechanicName: "Dualspell",
          command: "Read the flash: spread for fire; move in for ice.",
          see: "Dualspell casts as fire and ice resolve together; one element flashes",
          detail:
            "Fire marks players with expanding spread AoEs. Ice is a donut whose safe area shrinks toward the boss. Resolve the flashing element's enhanced effect while avoiding the other spell.",
          cues: ["spread", "donut"],
          castBar: {
            abilityName: "Dualspell",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "archaic-rockbreaker-lines",
          type: "mechanic",
          placement: "support",
          mechanicName: "Archaic Rockbreaker",
          command: "Start near center, then stand between the erupting lines.",
          see: "Archaic Rockbreaker marks a central knockback and leaves radial ground lines",
          detail:
            "Stay outside the central knockback marker but close enough that the push cannot send you into the arena wall. After the push, the lines explode; use the gaps between them.",
          cues: ["knockback", "lane"],
          castBar: {
            abilityName: "Archaic Rockbreaker",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "combination-half-cleave",
          type: "mechanic",
          placement: "support",
          mechanicName: "Front / Rear Combination",
          command: "Take the donut or outer safe, then dodge the named half.",
          see: "Front or Rear Combination casts with a circle or donut around Kokytos",
          detail:
            "First resolve the point-blank or donut AoE. Front Combination cleaves in front of the boss; Rear Combination cleaves behind it. Keep clear of the glowing floor-crack endpoints while moving.",
          cues: ["cleave", "donut"],
          castBar: {
            abilityName: "Front Combination",
            alternateAbilityNames: ["Rear Combination"],
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "charybdis-roar-space",
          type: "mechanic",
          placement: "support",
          mechanicName: "Charybdis / Beastly Roar",
          command: "Drop puddles at the edge; get knocked back clear of them.",
          see: "Charybdis marks players before Beastly Roar's center knockback",
          detail:
            "Charybdis leaves damaging tornadoes where the marked AoEs land. Give the middle room, then use Beastly Roar's knockback without landing in a tornado or another player's spread AoE.",
          cues: ["knockback", "spread"],
          castBar: {
            abilityName: "Charybdis",
            followupAbilityNames: ["Beastly Roar"],
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "ecliptic-meteor-comet-cover",
          type: "mechanic",
          placement: "support",
          mechanicName: "Comet / Ecliptic Meteor",
          command: "Hide behind the solid comet; leave when it explodes.",
          see: "Comet leaves one uncracked rock before Ecliptic Meteor",
          detail:
            "Move to a side with less proximity damage from the comets, then place the intact comet between yourself and the meteor. The comet explodes after blocking it, so immediately move out of its point-blank AoE.",
          cues: ["proximity"],
          castBar: {
            abilityName: "Ecliptic Meteor",
            followupAbilityNames: ["Pulverizing Pounce"],
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "iceflame-opposite-element",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Iceflame Summoning",
          command: "Move between the circles of the element that did not grow.",
          see: "Two fire and two ice circles appear; one element flashes and expands",
          detail:
            "The flashing element's circles enlarge and make their side unsafe. Use the space between the unexpanded element instead.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Iceflame Summoning",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "The Ninth Circle Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/the-ninth-circle-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2023-05-19",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "Anabaseios: The Ninth Circle",
      url: "https://ffxiv.consolegameswiki.com/wiki/Anabaseios%3A_The_Ninth_Circle",
      kind: "wiki",
      revision: "1434974",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
