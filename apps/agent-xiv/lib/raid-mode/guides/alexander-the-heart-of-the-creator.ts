import type { EncounterGuide } from "../types";

/**
 * Identity comes from the CFC 188 packet and BNpcName sheet; mechanic priority is corroborated
 * from Normal-mode practitioner guides.
 */
export const ALEXANDER_THE_HEART_OF_THE_CREATOR_GUIDE = {
  schemaVersion: 3,
  id: "alexander-the-heart-of-the-creator-en-generated-1",
  dutyId: "cfc:188",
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
      id: "cruise-chaser",
      order: 10,
      kind: "boss",
      name: "Cruise Chaser",
      bossNameId: 5186,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Cruise Chaser"],
            nameIds: [5186, 9218],
          },
        ],
      },
      cards: [
        {
          id: "cruise-chaser-emergency-maneuver",
          type: "lead",
          placement: "lead",
          mechanicName: "Transformation maneuver",
          command: "Click a duct, then hit the red-timer button",
          see: "Cruise Chaser moves to center, knocks the party back, and transforms",
          detail:
            "Interact with any of the four ducts to start the timed maneuver. Press the on-screen button before its red timer expires; missing either interaction can wipe the raid.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "cavendish"],
          },
        },
        {
          id: "cruise-chaser-propeller-wind",
          type: "mechanic",
          placement: "support",
          mechanicName: "Propeller Wind",
          command: "Hide behind a round bunker",
          see: "Cruise Chaser begins the wind attack while the round bunkers are available",
          detail:
            "Break line of sight with a bunker. Taking the hit deals heavy damage and inflicts Confusion; healers can Esuna anyone who is clipped.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "cavendish", "reddit"],
          },
        },
        {
          id: "cruise-chaser-optical-sight",
          type: "mechanic",
          placement: "support",
          mechanicName: "Optical Sight",
          command: "Spread circles; leave the center light; follow the cleared ring",
          see: "Green player circles, a huge central light, or clockwise small lights appear",
          detail:
            "Do not overlap the four green circles. For the central light, move to the outer ring. For the clockwise ring, wait in center, then take the outer space a light has already cleared.",
          cues: ["spread", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki"],
          },
        },
        {
          id: "cruise-chaser-lapis-lazuli",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lapis Lazuli",
          command: "Kill every orb before Eternal Darkness",
          see: "Four Lapis Lazuli Orbs spawn while Cruise Chaser is immune",
          detail:
            "This add check occurs if the party reaches Limit Cut late. Any orb alive for Eternal Darkness wipes the raid, so use focused damage and save recovery for the room-wide hit after.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki"],
          },
        },
        {
          id: "cruise-chaser-plasma-shield",
          type: "mechanic",
          placement: "support",
          mechanicName: "Plasma Shield",
          command: "Move in front of the shield and burn it",
          see: "Cruise Chaser casts Limit Cut and creates a Plasma Shield",
          detail:
            "Only attacks from the front damage the shield. Break it quickly; Cruise Chaser charges the main tank when it breaks or the timer runs out.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "cavendish"],
          },
        },
        {
          id: "cruise-chaser-prey",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Prey",
          command: "Marked player: leave the party; heal through each blast",
          see: "A red prey marker appears after the later Optical Sight",
          detail:
            "The marked player is hit by three large splash attacks. Give them room so fewer allies are hit; healers need to restore them between hits, not only after the sequence.",
          cues: ["spread", "sequence"],
          roleNotes: {
            healer: "Pre-shield if available and heal the prey target between blasts.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "cavendish", "reddit"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "packet",
      title: "Raid Mode authoring packet: CFC 188",
      url: "https://github.com/ffxiv-teamcraft/ffxiv-datamining",
      kind: "game-data",
      revision: "ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Alexander - The Heart of the Creator",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Heart_of_the_Creator",
      kind: "wiki",
      revision: "oldid 1335449",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cavendish",
      title: "Alexander – Normal",
      url: "https://cavendishquests.wordpress.com/instances/raids/alexander-normal/",
      kind: "article",
      author: "Cavendish Quests",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "reddit",
      title: "How to avoid wipes in Alexander raids (Normal modes)",
      url: "https://www.reddit.com/r/ffxiv/comments/blrnc0/how_to_avoid_wipes_in_alexander_raids_normal_modes/",
      kind: "community",
      author: "TheWerehusky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
