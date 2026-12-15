import type { EncounterGuide } from "../types";

/**
 * Covers Asphodelos: The Fourth Circle (Normal), CFC 800. The guide deliberately excludes
 * Savage-only mechanics and IDs: the authoring packet has no normal encounter module, and live
 * target-ID confirmation remains pending.
 */
export const ASPHODELOS_THE_FOURTH_CIRCLE_GUIDE = {
  schemaVersion: 3,
  id: "asphodelos-the-fourth-circle-en-generated-1",
  dutyId: "cfc:800",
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
      id: "hesperos",
      order: 10,
      kind: "boss",
      name: "Hesperos",
      watch: {
        // BNpcName has two Hesperos candidates; do not guess which is live here.
        enterWhen: [{ type: "target", names: ["Hesperos"] }],
      },
      cards: [
        {
          id: "pinax-elements",
          type: "lead",
          placement: "lead",
          mechanicName: "Pinax",
          command: "Read the lit well; take its matching safe spot.",
          see: "One or more elemental quadrants are exposed and Pinax begins casting",
          detail:
            "Stay out of every elemental quadrant. Lightning: move to a corner for the center proximity hit. Water: stand near center to land in a corner, or prevent the knockback. Poison: spread. Fire: stack on the marked player. With several wells, the one that erupts resolves next.",
          cues: ["sequence", "knockback"],
          castBar: {
            abilityName: "Pinax",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "console-games-wiki"],
          },
        },
        {
          id: "shift-edge-symbol",
          type: "mechanic",
          placement: "support",
          mechanicName: "Directional Shift",
          command: "At the marked edge, dodge sword; face cloak.",
          see: "A direction marker appears at an arena edge with a sword or cloak",
          detail:
            "Hesperos shifts to that marker. A sword is a broad cone toward center, so move to its side. A cloak knocks away from the marker, so stand directly in front of it to be pushed safely toward center instead of the wall.",
          cues: ["cleave", "knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "belone-coils-role-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Belone Coils",
          command: "Soak a tower barred to another role.",
          see: "Four center towers each show a crossed-out role icon",
          detail:
            "Every tower needs a player. Do not enter the one marked with your own role: sword bars DPS, shield bars tanks, and cross bars healers.",
          cues: ["stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "console-games-wiki"],
          },
        },
        {
          id: "belone-bursts-role-orbs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Belone Bursts",
          command: "Pop an orb barred to another role; avoid a third.",
          see: "An orb tethered to a player shows a crossed-out role icon",
          detail:
            "Match with or pop an orb whose barred role is not yours. Each extra orb inflicts Thrice-come Ruin; reaching three stacks causes Doom.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["icy-veins", "gamer-guides", "console-games-wiki"],
          },
        },
        {
          id: "elegant-evisceration-tank",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Elegant Evisceration",
          command: "Tank: mitigate Elegant Evisceration.",
          see: "Hesperos begins Elegant Evisceration on the tank",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Use a personal defensive cooldown before the hit.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "console-games-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: Asphodelos: The Fourth Circle",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/8766feb6d35/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Fourth Circle Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/the-fourth-circle-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2021-12-22",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-guides",
      title: "P4N Hesperos — Asphodelos: Fourth Circle",
      url: "https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/pandaemonium-raid/boss-fights-normal/p4n-hesperos-asphodelos-fourth-circle",
      kind: "article",
      author: "Ben Chard",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "Asphodelos: The Fourth Circle",
      url: "https://ffxiv.consolegameswiki.com/wiki/Asphodelos:_The_Fourth_Circle",
      kind: "wiki",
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
