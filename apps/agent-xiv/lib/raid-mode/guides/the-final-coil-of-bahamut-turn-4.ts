import type { EncounterGuide } from "../types";

/** Covers the synced, minimum-item-level T13 encounter. */
export const THE_FINAL_COIL_OF_BAHAMUT_TURN_4_GUIDE = {
  schemaVersion: 3,
  id: "the-final-coil-of-bahamut-turn-4-en-generated-1",
  dutyId: "cfc:110",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "sync-scope",
  },
  sections: [
    {
      id: "sync-scope",
      order: 5,
      kind: "prep",
      name: "Synced scope",
      cards: [
        {
          id: "unsynced-skips",
          type: "duty-note",
          placement: "reference",
          when: "Running unsynced",
          severity: "useful",
          command: "Expect damage to skip mechanics and the add phase.",
          detail:
            "The boss cards describe a synced or minimum-item-level pull. An unrestricted party can defeat Bahamut before later thresholds, including the add intermission, so do not use an unsynced run as the encounter timeline.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "icy-veins"],
          },
        },
      ],
    },
    {
      id: "bahamut-prime",
      order: 10,
      kind: "boss",
      name: "Bahamut Prime",
      bossNameId: 3210,
      watch: {
        enterWhen: [{ type: "target", names: ["Bahamut Prime"], nameIds: [3210] }],
      },
      cards: [
        {
          id: "teraflare-neurolink-tank-lb",
          type: "lead",
          placement: "lead",
          mechanicName: "Teraflare",
          command: "Stack in the Storm's Neurolink; use Tank LB3.",
          see: "Bahamut begins the long Teraflare cast after the final divebomb",
          detail:
            "Keep the Neurolink dropped by the Storm of Meracydia available. The party must be inside it for Teraflare, and Tank Limit Break 3 is the standard synced survival plan; missing either is a wipe.",
          cues: ["sequence", "raidwide"],
          castBar: {
            abilityName: "Teraflare",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
        },
        {
          id: "flare-star-share-orbs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flare Star",
          command: "Pop one orb alone; spread Suffocated Will stacks.",
          see: "Dark Aether orbs tether to random players and start chasing them",
          detail:
            "Do not let an orb's small explosion hit another player. Give each non-main-tank player at most one stack where possible; extra stacks make the following Rage of Bahamut much harder to survive.",
          cues: ["spread", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "icy-veins"],
          },
        },
        {
          id: "sin-of-meracydia-evil-eye",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sin of Meracydia",
          command: "Burn the blue Sins before they cast Evil Eye.",
          see: "Blue Sin of Meracydia adds appear during the add intermission",
          detail:
            "Their Evil Eye damage scales with their remaining health and can wipe the group. Prioritize both Sins while tanks keep the other adds separated, especially Gusts away from Bloods.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guild"],
          },
        },
        {
          id: "akh-morn-two-tank-share",
          type: "mechanic",
          placement: "support",
          mechanicName: "Akh Morn",
          command: "Off-tank stack on the main tank and mitigate.",
          see: "Bahamut starts casting Akh Morn in the final phase",
          detail:
            "Akh Morn is a multi-hit tankbuster shared with the player nearest the main tank, and it gains hits each use. Both tanks share early casts; later casts need planned invulnerability and mitigation.",
          cues: ["tankbuster", "sequence"],
          roleNotes: {
            tank: "Be the closest player to the main tank at resolution; plan later invulnerability uses before the pull.",
          },
          castBar: {
            abilityName: "Akh Morn",
            sourceIds: ["console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "The Final Coil of Bahamut - Turn 4",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Final_Coil_of_Bahamut_-_Turn_4",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-guild",
      title: "FFXIV Turn 13: Bahamut Prime Strategy Guide",
      url: "https://ffxivguild.com/ffxiv-turn-13-bahamut-prime-guide/2/",
      kind: "article",
      author: "FFXIV Guild",
      revision: "2014-12-01",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Blue Mage Bahamut Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/blue-mage-bahamut-raid-guide",
      kind: "article",
      author: "Liam Galt",
      revision: "2023-07-10",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
