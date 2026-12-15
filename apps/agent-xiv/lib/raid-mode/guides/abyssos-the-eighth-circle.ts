import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. CFC and territory are verified from game data; the authoring packet
 * could not associate this territory with a BNpcName row, so the single-boss watch deliberately
 * uses the exact target-name fallback.
 */
export const ABYSSOS_THE_EIGHTH_CIRCLE_GUIDE = {
  schemaVersion: 3,
  id: "abyssos-the-eighth-circle-en-generated-1",
  dutyId: "cfc:883",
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
      id: "hephaistos",
      order: 10,
      kind: "boss",
      name: "Hephaistos",
      watch: {
        enterWhen: [{ type: "target", names: ["Hephaistos"] }],
      },
      cards: [
        {
          id: "sunforge-familiar",
          type: "lead",
          placement: "lead",
          mechanicName: "Sunforge",
          command: "Serpent: take a side · Phoenix: take center",
          see: "A serpent or phoenix familiar appears beside Hephaistos",
          detail:
            "The serpent burns a line through the middle; the phoenix burns both outside lanes. This repeats, including during later mechanic sequences.",
          cues: ["lane"],
          castBar: {
            abilityName: "Sunforge",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
        },
        {
          id: "fourfold-fires-chthonic-vent",
          type: "mechanic",
          placement: "support",
          mechanicName: "Fourfold Fires → Cthonic Vent",
          command: "Start center · Follow the snakes to untouched puddles",
          see: "Corner proximity markers become fire puddles, then two puddles tether",
          detail:
            "Avoid the four corner impacts from the center. Each tethered serpent erupts its starting puddle, then jumps to another; move to a puddle it has not reached yet and repeat as it jumps.",
          cues: ["proximity", "sequence"],
          castBar: {
            abilityName: "Fourfold Fires",
            followupAbilityNames: ["Cthonic Vent"],
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
        },
        {
          id: "into-the-shadows-gorgons",
          type: "mechanic",
          placement: "support",
          mechanicName: "Into the Shadows",
          command: "Face away from the Gorgons · Then kill both",
          see: "Two underground gaze markers circle the arena before Gorgons emerge",
          detail:
            "Turn away when the Gorgons surface to avoid Petrifaction. They then cast Gorgoneion, so focus them down while continuing to dodge Gorgospit's targeted line AoEs.",
          cues: ["adds", "cleave"],
          castBar: {
            abilityName: "Into the Shadows",
            followupAbilityNames: ["Gorgoneion"],
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
        },
        {
          id: "blazing-footfalls",
          type: "mechanic",
          placement: "support",
          mechanicName: "Blazing Footfalls",
          command: "Aim each knockback toward the next marker",
          see: "Hephaistos shows an initial dash and a sequence of landing markers",
          detail:
            "Use the first line knockback to enter the next landing's safe position, then repeat for every marked jump. Knockback-immunity effects do not prevent this forced movement; avoid the burning edge.",
          cues: ["knockback", "sequence"],
          castBar: {
            abilityName: "Blazing Footfalls",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
        },
        {
          id: "volcanic-torches-flare",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Volcanic Torches + Hemitheos's Flare",
          command: "Find the untraced quarter · Spread there",
          see: "Blue flames trace three floor paths while personal AoE markers appear",
          detail:
            "The traced paths enclose unsafe quarters. Move into the one untraced quarter, then give every player room before the personal flare explosions resolve.",
          cues: ["lane", "spread"],
          castBar: {
            abilityName: "Volcanic Torches",
            followupAbilityNames: ["Hemitheos's Flare"],
            sourceIds: ["ffxiv-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
        },
        {
          id: "flameviper-tankbuster",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Flameviper",
          command: "Tank: mitigate facing out · Party: clear the line",
          see: "Hephaistos begins casting Flameviper on the main target",
          detail:
            "This is a heavy linear tankbuster with a bleed. Keep the boss pointed away and stay clear of the targeted line.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Use personal mitigation and keep the line away from the party.",
            healer: "Prepare follow-up healing for the tank's bleed.",
          },
          castBar: {
            abilityName: "Flameviper",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "ffxiv-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Eighth Circle Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/the-eighth-circle-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2022-08-24",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-wiki",
      title: "Abyssos: The Eighth Circle",
      url: "https://ffxiv.consolegameswiki.com/wiki/Abyssos:_The_Eighth_Circle",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
