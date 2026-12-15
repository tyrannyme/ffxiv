import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. The cars change throughout the fight, but Doomtrain remains the stable
 * encounter target; the guide therefore tracks one boss surface and keeps its calls tied to casts
 * and visible geometry.
 */
export const HELL_ON_RAILS_GUIDE = {
  schemaVersion: 3,
  id: "hell-on-rails-en-generated-1",
  dutyId: "cfc:1076",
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
      id: "doomtrain",
      order: 10,
      kind: "boss",
      name: "Doomtrain",
      bossNameId: 14284,
      watch: {
        enterWhen: [{ type: "target", names: ["Doomtrain"], nameIds: [14284] }],
      },
      cards: [
        {
          id: "lightning-express-high-runes",
          type: "lead",
          placement: "lead",
          mechanicName: "Lightning Express",
          command: "Take a high-rune column; stay near the front.",
          see: "Lightning Express on the cast bar and high or low portals ahead",
          detail:
            "Only the lower Levin Signal portals fire through the train car. Stand in a column with a high portal; the following ram knocks everyone backward, so start close enough not to be sent off the rear.",
          cues: ["lane", "knockback"],
          castBar: {
            abilityName: "Lightning Express",
            sourceIds: ["thonky", "icy-veins", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "console-games-wiki", "icy-veins", "game-data"],
          },
        },
        {
          id: "windpipe-back-rows",
          type: "mechanic",
          placement: "support",
          mechanicName: "Windpipe",
          command: "Stay back; avoid the front two rows.",
          see: "Windpipe on the cast bar and the incoming-pull marker",
          detail:
            "Doomtrain pulls the party toward its front before the front two rows explode. Begin far enough back that the draw-in leaves you outside them; boxes can block the pull on the later car.",
          cues: ["push"],
          castBar: {
            abilityName: "Windpipe",
            sourceIds: ["thonky", "icy-veins", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "console-games-wiki", "icy-veins", "game-data"],
          },
        },
        {
          id: "turret-crossing-use-cover",
          type: "mechanic",
          placement: "support",
          mechanicName: "Turret Crossing",
          command: "Hide behind a box from the glowing turrets.",
          see: "One east or west turret group begins glowing",
          detail:
            "The glowing group fires across its row after a delay. Keep resolving the boss mechanic, but use a box as line-of-sight from that side; a different turret group can fire immediately after Lightning Express or Windpipe.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "console-games-wiki", "icy-veins"],
          },
        },
        {
          id: "head-on-emission-change-level",
          type: "mechanic",
          placement: "support",
          mechanicName: "Head-on Emission",
          command: "Jaws: go up. Headlamp: stay down.",
          see: "Head-on Emission with lightning jaws or a glowing orange headlamp",
          detail:
            "Lightning gathering in Doomtrain's jaws hits the lower floor, while the orange headlamp hits the raised platforms. Use a transport panel early enough to change elevation; Lightning Express can require the same choice.",
          cues: ["lane"],
          castBar: {
            abilityName: "Head-on Emission",
            sourceIds: ["thonky", "console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "console-games-wiki", "icy-veins", "game-data"],
          },
        },
        {
          id: "aether-surge-kill-and-aim-away",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aether Surge",
          command: "Burn Aether; aim the train cone away.",
          see: "Aether appears in the circular arena as Ghost Train circles outside",
          detail:
            "Kill the central Aether before Doom-engine Power reaches 100. Tanks alternate the telegraphed cone from the outside train and point it away; everyone also dodges Aether's four center-out cones.",
          cues: ["adds", "cleave"],
          roleNotes: {
            tank: "Take your cone near the Ghost Train's stop and face it away from the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "console-games-wiki", "icy-veins"],
          },
        },
        {
          id: "arcane-revelation-follow-circle",
          type: "mechanic",
          placement: "support",
          mechanicName: "Arcane Revelation",
          command: "Follow the circle; move when the hands close.",
          see: "Arcane Revelation creates a circle, then Doomtrain's hands charge",
          detail:
            "The first large circle explodes when the hands touch. It then travels around the diamond and detonates where it stops when the hands close again; read that final position for the safe side. The last car resolves two positions in sequence.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Arcane Revelation",
            sourceIds: ["thonky", "console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "console-games-wiki", "icy-veins", "game-data"],
          },
        },
        {
          id: "shared-towers-stay-stacked",
          type: "mechanic",
          placement: "support",
          mechanicName: "Derailment Siege / Battering Arms",
          command: "Soak the tower; stay together for all hits.",
          see: "A shared tower appears at the front of the train car",
          detail:
            "Derailment Siege and later Battering Arms are three-hit shared towers. Bring the party into the tower and keep it stacked until the last hit; the earlier tower is followed by Derail.",
          cues: ["stack"],
          castBar: {
            abilityName: "Derailment Siege",
            alternateAbilityNames: ["Battering Arms"],
            sourceIds: ["thonky", "console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "console-games-wiki", "icy-veins", "game-data"],
          },
        },
        {
          id: "derail-use-rear-teleporter",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Derail",
          command: "Use the rear teleporter before the car breaks.",
          see: "Derail on the cast bar after the shared tower",
          detail:
            "The current car is destroyed at resolution. Move to the south/rear transport panel immediately; staying on the car is fatal.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Derail",
            sourceIds: ["thonky", "console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "console-games-wiki", "icy-veins", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "Hell on Rails",
      url: "https://ffxiv.consolegameswiki.com/wiki/Hell_on_Rails",
      kind: "wiki",
      revision: "oldid 1436837",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Hell on Rails Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/hell-on-rails-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2025-12-19",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Hell on Rails - Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/hell-on-rails",
      kind: "article",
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
