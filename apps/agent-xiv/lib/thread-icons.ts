/**
 * Thread icons shown next to generated conversation titles.
 *
 * Style: edge-to-edge charcoal squircle, chunky metallic gold gradient glyph,
 * transparent corners.
 * Assets: `public/icons/threads/*.png`.
 *
 * `description` is for title/icon selection (model or heuristics), not UI chrome.
 */

export type ThreadIconId =
  // Combat / roles
  | "sword"
  | "shield"
  | "staff"
  | "bow"
  | "axe"
  | "helmet"
  | "target"
  | "bolt"
  // FFXIV party roles (similes of in-game role badges)
  | "tank"
  | "healer"
  | "melee"
  | "physical-ranged"
  | "magic-ranged"
  | "doh"
  | "dol"
  // High-end / content
  | "tower"
  | "crown"
  | "trophy"
  | "dragon"
  | "portal"
  | "flag"
  | "flame"
  // FFXIV duty / travel (similes of in-game UI icons)
  | "dungeon"
  | "raid"
  | "duty-finder"
  | "mentor"
  | "aetheryte"
  | "aethernet"
  // World / travel
  | "map"
  | "mountain"
  | "compass"
  | "house"
  | "moon"
  // Magic / fantasy
  | "crystal"
  | "potion"
  | "scroll"
  | "ring"
  | "key"
  | "lock"
  | "wing"
  // Life / economy
  | "coin"
  | "hammer"
  | "anvil"
  | "pickaxe"
  | "fish"
  | "bag"
  | "gift"
  // Knowledge / social
  | "book"
  | "sprout"
  | "party"
  | "heart"
  | "music"
  | "dice"
  | "eye"
  // Time / meta
  | "clock"
  | "calendar"
  | "bell"
  | "search"
  | "bulb"
  // Agent / tooling
  | "gear"
  | "terminal"
  | "link"
  | "bug"
  | "chat"
  | "spark";

export type ThreadIcon = {
  id: ThreadIconId;
  /** Public URL path (served from `public/`). */
  path: string;
  /** When this icon fits a conversation topic. */
  description: string;
};

const ICON_DIR = "/icons/threads";

export const THREAD_ICONS: readonly ThreadIcon[] = [
  {
    id: "sword",
    path: `${ICON_DIR}/sword.png`,
    description: "Combat, DPS, jobs, rotations, weaponskills, damage, melee or general fighting",
  },
  {
    id: "shield",
    path: `${ICON_DIR}/shield.png`,
    description: "Tanks, mitigation, enmity, tankbusters, invuln, defensive cooldowns",
  },
  {
    id: "staff",
    path: `${ICON_DIR}/staff.png`,
    description: "Healers, healing, raise/res, shields, buffs, support magic",
  },
  {
    id: "bow",
    path: `${ICON_DIR}/bow.png`,
    description: "Physical ranged DPS, archery, bard, machinist, dancer, ranged combat",
  },
  {
    id: "axe",
    path: `${ICON_DIR}/axe.png`,
    description: "Warrior, axe weapons, heavy melee, brutal damage",
  },
  {
    id: "helmet",
    path: `${ICON_DIR}/helmet.png`,
    description: "Armor, gear pieces, tank gear, protection, equipment slots",
  },
  {
    id: "target",
    path: `${ICON_DIR}/target.png`,
    description: "Aiming, markers, enmity target, focus target, precision, bullseye",
  },
  {
    id: "bolt",
    path: `${ICON_DIR}/bolt.png`,
    description: "Lightning, burst damage, speed, urgency, power skills",
  },
  {
    id: "tank",
    path: `${ICON_DIR}/tank.png`,
    description: "Tank role, main tank, off-tank, PLD WAR DRK GNB, tank stance, tankbusters",
  },
  {
    id: "healer",
    path: `${ICON_DIR}/healer.png`,
    description: "Healer role, pure healer, barrier healer, WHM SCH AST SGE, raise, healing",
  },
  {
    id: "melee",
    path: `${ICON_DIR}/melee.png`,
    description: "Melee DPS role, MNK DRG NIN SAM RPR VPR, positionals, uptime, melee",
  },
  {
    id: "physical-ranged",
    path: `${ICON_DIR}/physical-ranged.png`,
    description: "Physical ranged DPS role, BRD MCH DNC, ranged physical, phys ranged",
  },
  {
    id: "magic-ranged",
    path: `${ICON_DIR}/magic-ranged.png`,
    description: "Magical ranged DPS role, casters, BLM SMN RDM PCT, magic DPS, caster",
  },
  {
    id: "doh",
    path: `${ICON_DIR}/doh.png`,
    description: "Disciple of the Hand, crafters, CRP BSM ARM GSM LTW WVR ALC CUL, crafting",
  },
  {
    id: "dol",
    path: `${ICON_DIR}/dol.png`,
    description: "Disciple of the Land, gatherers, MIN BTN FSH, mining botany fishing, gathering",
  },
  {
    id: "tower",
    path: `${ICON_DIR}/tower.png`,
    description: "Raids, savage, extremes, mechanics, progression, towers, clocks, strats",
  },
  {
    id: "crown",
    path: `${ICON_DIR}/crown.png`,
    description: "Ultimates, prestige clears, first clears, high-end achievements",
  },
  {
    id: "trophy",
    path: `${ICON_DIR}/trophy.png`,
    description: "Achievements, rewards, titles, ranking, competition wins",
  },
  {
    id: "dragon",
    path: `${ICON_DIR}/dragon.png`,
    description: "Dragons, primals, bosses, lore creatures, epic monsters",
  },
  {
    id: "portal",
    path: `${ICON_DIR}/portal.png`,
    description: "Aetherytes, teleport, instances, duty entrance, world travel gates",
  },
  {
    id: "flag",
    path: `${ICON_DIR}/flag.png`,
    description: "Objectives, PvP, frontlines, goals, checkpoints, missions",
  },
  {
    id: "flame",
    path: `${ICON_DIR}/flame.png`,
    description: "Enrage, fire magic, urgency, wipes, burn phases",
  },
  {
    id: "dungeon",
    path: `${ICON_DIR}/dungeon.png`,
    description: "Dungeons, instanced dungeons, light parties, 4-man content, dungeon roulette",
  },
  {
    id: "raid",
    path: `${ICON_DIR}/raid.png`,
    description: "Raids, alliance raids, normal raids, savage floors, raid finder, 8-man or 24-man",
  },
  {
    id: "duty-finder",
    path: `${ICON_DIR}/duty-finder.png`,
    description: "Duty Finder, queuing, matchmaking, roulettes, finding a duty, DF",
  },
  {
    id: "mentor",
    path: `${ICON_DIR}/mentor.png`,
    description:
      "Mentors, mentor roulette, Novice Network, helping sprouts, battle or trade mentor",
  },
  {
    id: "aetheryte",
    path: `${ICON_DIR}/aetheryte.png`,
    description: "Aetherytes, teleport, attuning, home point, major city crystals, travel hubs",
  },
  {
    id: "aethernet",
    path: `${ICON_DIR}/aethernet.png`,
    description: "Aethernet shards, mini-aetherytes, city district travel, free local teleports",
  },
  {
    id: "map",
    path: `${ICON_DIR}/map.png`,
    description: "Zones, travel, overworld, locations, where to go, exploration",
  },
  {
    id: "mountain",
    path: `${ICON_DIR}/mountain.png`,
    description: "Exploration, sightseeing, outdoor zones, scenery, adventure",
  },
  {
    id: "compass",
    path: `${ICON_DIR}/compass.png`,
    description: "Research, navigation, finding things, direction, investigation",
  },
  {
    id: "house",
    path: `${ICON_DIR}/house.png`,
    description: "Housing, Free Company house, apartments, interior, estate",
  },
  {
    id: "moon",
    path: `${ICON_DIR}/moon.png`,
    description: "Night content, astrologian, lunar themes, evening events",
  },
  {
    id: "crystal",
    path: `${ICON_DIR}/crystal.png`,
    description: "Jobs, aether, magic, crystals, general fantasy or job identity",
  },
  {
    id: "potion",
    path: `${ICON_DIR}/potion.png`,
    description: "Consumables, tinctures, food, medicines, crafting consumables",
  },
  {
    id: "scroll",
    path: `${ICON_DIR}/scroll.png`,
    description: "Quests, checklists, plans, contracts, written objectives",
  },
  {
    id: "ring",
    path: `${ICON_DIR}/ring.png`,
    description: "Accessories, BiS jewelry, item level, glamour rings, loot",
  },
  {
    id: "key",
    path: `${ICON_DIR}/key.png`,
    description: "Unlocks, keys, access, locked content, permissions",
  },
  {
    id: "lock",
    path: `${ICON_DIR}/lock.png`,
    description: "Restrictions, locked features, security, gated content",
  },
  {
    id: "wing",
    path: `${ICON_DIR}/wing.png`,
    description: "Mounts, flying, airship, freedom of movement, aerial",
  },
  {
    id: "coin",
    path: `${ICON_DIR}/coin.png`,
    description: "Gil, market board, prices, economy, trading, currency",
  },
  {
    id: "hammer",
    path: `${ICON_DIR}/hammer.png`,
    description: "Crafting, DoH, recipes, tools, general crafting work",
  },
  {
    id: "anvil",
    path: `${ICON_DIR}/anvil.png`,
    description: "Blacksmithing, armorsmithing, metal crafting, forge work",
  },
  {
    id: "pickaxe",
    path: `${ICON_DIR}/pickaxe.png`,
    description: "Mining, gathering, DoL miner, nodes, materials from earth",
  },
  {
    id: "fish",
    path: `${ICON_DIR}/fish.png`,
    description: "Fishing, fisher job, ocean fishing, aquatic gathering",
  },
  {
    id: "bag",
    path: `${ICON_DIR}/bag.png`,
    description: "Inventory, retainers, storage, packs, item management",
  },
  {
    id: "gift",
    path: `${ICON_DIR}/gift.png`,
    description: "Rewards, gifts, event loot, presents, seasonal rewards",
  },
  {
    id: "book",
    path: `${ICON_DIR}/book.png`,
    description: "Lore, MSQ, story, guides, wiki, written knowledge",
  },
  {
    id: "sprout",
    path: `${ICON_DIR}/sprout.png`,
    description: "New players, beginners, mentor help, basics, onboarding",
  },
  {
    id: "party",
    path: `${ICON_DIR}/party.png`,
    description: "Party Finder, statics, party composition, group play, multiplayer",
  },
  {
    id: "heart",
    path: `${ICON_DIR}/heart.png`,
    description: "Community, friends, Free Company social, favorites, care",
  },
  {
    id: "music",
    path: `${ICON_DIR}/music.png`,
    description: "Bard, orchestra, performances, sound, music content",
  },
  {
    id: "dice",
    path: `${ICON_DIR}/dice.png`,
    description: "RNG, gacha, loot rolls, chance, gambling, random outcomes",
  },
  {
    id: "eye",
    path: `${ICON_DIR}/eye.png`,
    description: "Hunts, scouting, sight, observation, elite marks, looking",
  },
  {
    id: "clock",
    path: `${ICON_DIR}/clock.png`,
    description: "Timers, cooldowns, maintenance windows, schedules, time-gated",
  },
  {
    id: "calendar",
    path: `${ICON_DIR}/calendar.png`,
    description: "Events, schedules, weekly resets, patch calendar, dates",
  },
  {
    id: "bell",
    path: `${ICON_DIR}/bell.png`,
    description: "Notifications, alerts, alarms, reminders, announcements",
  },
  {
    id: "search",
    path: `${ICON_DIR}/search.png`,
    description: "Lookup, search, finding info, databases, queries",
  },
  {
    id: "bulb",
    path: `${ICON_DIR}/bulb.png`,
    description: "Tips, ideas, explanations, how-to, strategy advice",
  },
  {
    id: "gear",
    path: `${ICON_DIR}/gear.png`,
    description: "Plugins, Dalamud, configuration, tooling, setup",
  },
  {
    id: "terminal",
    path: `${ICON_DIR}/terminal.png`,
    description: "Code, logs, scripts, CLI, developer tooling, debugging output",
  },
  {
    id: "link",
    path: `${ICON_DIR}/link.png`,
    description: "Integrations, AgentBridge, connections, linking accounts or tools",
  },
  {
    id: "bug",
    path: `${ICON_DIR}/bug.png`,
    description: "Bugs, troubleshooting, errors, crashes, issue diagnosis",
  },
  {
    id: "chat",
    path: `${ICON_DIR}/chat.png`,
    description: "General conversation, Q&A without a clear game topic, meta chat",
  },
  {
    id: "spark",
    path: `${ICON_DIR}/spark.png`,
    description: "Default or unclassified threads; catch-all when no other icon fits",
  },
] as const;

export const THREAD_ICON_BY_ID: Readonly<Record<ThreadIconId, ThreadIcon>> = Object.fromEntries(
  THREAD_ICONS.map((icon) => [icon.id, icon]),
) as Record<ThreadIconId, ThreadIcon>;

export const DEFAULT_THREAD_ICON_ID: ThreadIconId = "spark";

export function isThreadIconId(value: unknown): value is ThreadIconId {
  return typeof value === "string" && Object.hasOwn(THREAD_ICON_BY_ID, value);
}

export function getThreadIcon(id: string | null | undefined): ThreadIcon {
  if (id && isThreadIconId(id)) return THREAD_ICON_BY_ID[id];
  return THREAD_ICON_BY_ID[DEFAULT_THREAD_ICON_ID];
}

/** Compact list for model prompts: `id — description` lines. */
export function threadIconCatalogForPrompt(): string {
  return THREAD_ICONS.map((icon) => `${icon.id} — ${icon.description}`).join("\n");
}
