import type { EncounterGuide } from "../types";

/** Reaction-first guide for the Normal-mode Midas gauntlet. */
export const ALEXANDER_THE_CUFF_OF_THE_SON_GUIDE = {
  schemaVersion: 3,
  id: "alexander-the-cuff-of-the-son-en-generated-1",
  dutyId: "cfc:137",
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
      id: "blaster",
      order: 10,
      kind: "boss",
      name: "Blaster",
      bossNameId: 4699,
      watch: {
        enterWhen: [{ type: "target", names: ["Blaster"], nameIds: [4699] }],
      },
      cards: [
        {
          id: "mirage-avoid-charge-lines",
          type: "lead",
          placement: "lead",
          mechanicName: "Mirage",
          command: "Spread, then leave every clone's front.",
          see: "Blue markers appear and Blaster clones face across the arena",
          detail:
            "The clones charge in the direction they face. Give markers room so their lines are readable, then stand clear of every forward line.",
          cues: ["lane", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "eorzean-tavern", "cavendish"],
          },
        },
      ],
    },
    {
      id: "brawler",
      order: 20,
      kind: "boss",
      name: "Brawler",
      bossNameId: 4703,
      watch: {
        enterWhen: [{ type: "target", names: ["Brawler"], nameIds: [4703] }],
      },
      cards: [
        {
          id: "double-buster-gun-share",
          type: "lead",
          placement: "lead",
          mechanicName: "Double Buster Gun",
          command: "Stack behind Brawler to share both cannons.",
          see: "Brawler raises two glowing cannon arms",
          detail:
            "This is a line share, including the tanks. One raised cannon instead signals a single-target hit; do not stack for it.",
          cues: ["line-stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "lodestone-player-guide", "eorzean-tavern"],
          },
        },
        {
          id: "rocket-drill-distance",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Rocket Drill",
          command: "Run away from the group if targeted.",
          see: "A drill arm targets a party member",
          detail:
            "Distance reduces the targeted hit's proximity damage. Keep the drill target from clipping the group.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["gamer-escape", "eorzean-tavern", "cavendish"],
          },
        },
      ],
    },
    {
      id: "swindler",
      order: 30,
      kind: "boss",
      name: "Swindler",
      bossNameId: 4705,
      watch: {
        enterWhen: [{ type: "target", names: ["Swindler"], nameIds: [4705] }],
      },
      cards: [
        {
          id: "arithmeticks-match-floor-height",
          type: "lead",
          placement: "lead",
          mechanicName: "Bio-Arithmeticks",
          command: "Purple: low floor. Red: raised floor.",
          see: "You receive a purple or red altitude debuff as tiles change height",
          detail:
            "A wrong elevation makes the next Arithmeticks hit much harder. Stand near a tile intersection beforehand so either height is reachable.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffwiki", "eorzean-tavern", "lodestone-player-guide"],
          },
        },
        {
          id: "enumeration-match-orb-count",
          type: "mechanic",
          placement: "support",
          mechanicName: "Enumeration",
          command: "Match the number of orbs above the target.",
          see: "A player has a gold circle with glowing orbs above them",
          detail:
            "Exactly that number of players must share the hit. Too few can kill the target; too many can fail the mechanic.",
          cues: ["stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffwiki", "eorzean-tavern", "cavendish"],
          },
        },
      ],
    },
    {
      id: "vortexer",
      order: 40,
      kind: "boss",
      name: "Vortexer",
      bossNameId: 4706,
      watch: {
        enterWhen: [{ type: "target", names: ["Vortexer"], nameIds: [4706] }],
      },
      cards: [
        {
          id: "compressed-water-freeze-spout",
          type: "lead",
          placement: "lead",
          mechanicName: "Compressed Water",
          command: "Put the ice circle on a waterspout.",
          see: "A waterspout is active and a player receives a circular ice marker",
          detail:
            "Do not overlap the ice circles. Freeze at least one waterspout to make the ice boulder needed for Ultra Flash; without one, the raid wipes.",
          cues: ["adds", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffwiki", "eorzean-tavern", "cavendish", "lodestone-player-guide"],
          },
        },
        {
          id: "ultra-flash-line-of-sight",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ultra Flash",
          command: "Hide behind the ice boulder.",
          see: "Vortexer begins Ultra Flash after an ice boulder has formed",
          detail:
            "The boulder blocks the otherwise lethal attack. Move fully behind it rather than treating it as a proximity soak.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffwiki", "eorzean-tavern", "cavendish", "lodestone-player-guide"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "ffwiki",
      title: "Alexander - The Cuff of the Son",
      url: "https://finalfantasy.fandom.com/wiki/Alexander_-_The_Cuff_of_the_Son",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "Alexander - The Cuff of the Son",
      url: "https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Cuff_of_the_Son",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "A6N - The Cuff of the Son Guide",
      url: "https://eorzeantavern.com/a6n-the-cuff-of-the-son/",
      kind: "article",
      author: "Eorzean Tavern",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cavendish",
      title: "Alexander - Normal",
      url: "https://cavendishquests.wordpress.com/instances/raids/alexander-normal/",
      kind: "article",
      author: "Cavendish Quests",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-player-guide",
      title: "A6 Notable Mechanics",
      url: "https://jp.finalfantasyxiv.com/lodestone/character/11322361/blog/2791884/",
      kind: "community",
      author: "Luxea Dawnlight",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
