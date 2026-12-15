import type { EncounterGuide } from "../types";

/**
 * Tracking names and CFC identity come from current game sheets; reaction priorities are
 * corroborated by current dungeon guides.
 */
export const THE_STRAYBOROUGH_DEADWALK_GUIDE = {
  schemaVersion: 3,
  id: "the-strayborough-deadwalk-en-generated-1",
  dutyId: "cfc:981",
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
      id: "his-royal-headness-leonogg-i",
      order: 10,
      kind: "boss",
      name: "His Royal Headness Leonogg I",
      bossNameId: 13073,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["His Royal Headness Leonogg I"],
            nameIds: [13073],
          },
        ],
      },
      cards: [
        {
          id: "leonogg-spirited-charge",
          type: "lead",
          placement: "lead",
          mechanicName: "Team Spirit / Spirited Charge",
          command: "Keep moving; never cross a charging doll.",
          see: "Puppets line the edge, then run back and forth across the room",
          detail:
            "Treat the dolls as the first constraint during every overlap. Touching one binds you and leaves you exposed to the following AoEs; give their path extra room.",
          cues: ["sequence", "lane"],
          castActionIds: [36527],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
        },
        {
          id: "leonogg-falling-nightmare",
          type: "mechanic",
          placement: "support",
          mechanicName: "Falling Nightmare",
          command: "Leave the spot where your floating head appeared.",
          see: "A costumed head appears over your current position",
          detail:
            "The head drops on its original location after a delay. Being hit applies Benoggined and can prevent you from resolving the next overlap.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins"],
          },
        },
      ],
    },
    {
      id: "jack-in-the-pot",
      order: 20,
      kind: "boss",
      name: "Jack-in-the-Pot",
      bossNameId: 12760,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Jack-in-the-Pot"],
            nameIds: [12760],
          },
        ],
      },
      cards: [
        {
          id: "jack-tea-awhirl",
          type: "lead",
          placement: "lead",
          mechanicName: "Tea Awhirl",
          command: "Track the ghost-tethered cup; stand by a different cup.",
          see: "A ghost tethers to one teacup before every cup starts spinning",
          detail:
            "Keep your eyes on the originally tethered cup through the spins. It is the one that later uses the large Tricksome Treat explosion; with two cups, use the safe offset from their final positions.",
          cues: ["sequence", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
        },
        {
          id: "jack-toiling-teapots",
          type: "mechanic",
          placement: "support",
          mechanicName: "Toiling Teapots",
          command: "Start at the last-filled cups; move into cleared puddles.",
          see: "Kettles pour purple tea into successive groups of cups",
          detail:
            "Each filled group expands into a puddle. Wait near the cups filled last, then step into the first group's space as it disappears; touching a puddle causes damage and Bleeding.",
          cues: ["poison", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins"],
          },
        },
      ],
    },
    {
      id: "traumerei",
      order: 30,
      kind: "boss",
      name: "Träumerei",
      bossNameId: 12763,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Träumerei"],
            nameIds: [12763],
          },
        ],
      },
      cards: [
        {
          id: "traumerei-ghostly-guise",
          type: "lead",
          placement: "lead",
          mechanicName: "Ghostly Guise wards",
          command: "Use a panel to match your form to the ward.",
          see: "Ghost panels light up before Ghostduster or Fleshbuster",
          detail:
            "A panel toggles Ghostly Guise. Be living for Ghostduster, which kills spirits, and be a ghost for Fleshbuster, which kills the living. Re-check your buff immediately before each ward resolves.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "game-data"],
          },
        },
        {
          id: "traumerei-memorial-march",
          type: "mechanic",
          placement: "support",
          mechanicName: "Memorial March",
          command: "Become a ghost, cross debris, and stretch your tether.",
          see: "A ghost panel lights and a Stray Geist tethers to you",
          detail:
            "Ghostly Guise lets you pass through Poltergeist debris into another quadrant. Take the tether far enough for it to turn purple, then set your form for the next ward.",
          cues: ["sequence", "proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Strayborough Deadwalk",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Strayborough_Deadwalk",
      kind: "wiki",
      revision: "oldid 1490639",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Strayborough Deadwalk Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/the-strayborough-deadwalk-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      revision: "2024-11-13",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "Local FFXIV game data and Strayborough Deadwalk Splatoon presets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "ffxiv-datamining:76998d66d140c7232ea13d753dc602d5d4dd3cbc; Splatoon local preset",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
