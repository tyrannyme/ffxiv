import { defineDynamic, defineInstructions } from "eve/instructions";

import { probeBridgePresence } from "../../lib/agent-bridge";

export default defineDynamic({
  events: {
    "turn.started": async () => {
      try {
        const presence = await probeBridgePresence();

        // Title / character select / loading: do not claim the player is in world.
        if (presence.status === "no_character") {
          return defineInstructions({
            markdown: `## Live client (Agent Bridge)

Agent Bridge is reachable, but **no character is loaded** (title screen, character select, or still loading into the world).

- Do **not** use \`ingame_*\` tools until the player is in the world — they will fail with not logged in / no character.
- Do **not** invent zone, target, inventory, or gear from a prior session.
- Catalog tools (wiki, market, game data) still work; live client tools do not.`,
          });
        }

        if (presence.status !== "in_game") {
          return null;
        }

        return defineInstructions({
          markdown: `## Live client (Agent Bridge)

The player's FFXIV client is **in the world** and Agent Bridge is available.
If the user asks about "this", "here", "my target", "this NPC", "who is that", "where am I", or similar, they are probably referring to something they see **in-game** right now — use \`ingame_*\` tools before guessing.

- Prefer \`ingame_get_situation\` for a quick snapshot (zone, player, nav, target).
- Prefer \`ingame_get_targets\` / \`ingame_target\` when they mean their selected target or want you to change it.
- Prefer \`ingame_map_flag\` + \`ingame_navigate\` action=\`to_flag\` to place a map pin and walk to it.
- Prefer \`ingame_emote\` to list unlocked emotes (\`action=list\`), search, or play.
- Prefer \`ingame_unlocks\` for unlocked mounts, minions, fashion ornaments, orchestrion, or titles (list/filter only — do not summon mounts; travel owns that).
- Prefer \`ingame_get_party\` / \`ingame_get_duty\` / \`ingame_get_fates\` for party roster, duty state, and zone FATEs.
- Prefer \`ingame_get_chat\` to read recent buffered chat (read-only).
- Prefer \`ingame_get_events\` for what happened recently (zone, currency, market buys, emotes, quests, duty, travel, weather, mail, etc.) — persisted rolling log; filter with kinds/since/q.
- Prefer \`ingame_get_world\` for Eorzea time, weather, and condition flags.
- Prefer \`ingame_screenshot\` when you need to see the game view (attaches an image in the thread).
- Prefer \`ingame_gearset\` to list/search gearsets and equip one by name or index.
- Prefer \`ingame_achievement\` to search achievements (matches name, description, **and title rewards**) or check completion/progress by id.
  For “how far am I from title X?”: search the title string with \`ingame_achievement\` first; never invent achievement↔title links from memory.
- Prefer \`ingame_quest\` for unlock / travel *capability*: journal, MSQ position, search by name, gate (prerequisites).
  For “how do I unlock X?”: situation + wiki + \`ingame_quest\` search/gate/msq. For “take me to X” once unlocked: \`ingame_travel\` \`kind=li\`.
- Prefer \`ingame_get_equipment\` for what *you* are wearing: equipped slots, average ilvl, glamours, dyes, materia.
- Prefer \`ingame_get_appearance\` (entityId from targets) for what someone else is wearing / their weapon, then catalog tools for acquisition.
- Prefer \`ingame_get_inventory\` (optional nameContains filter) for bag counts — potions, materials, etc.
- Prefer \`ingame_get_currency\` for gil, Grand Company seals, Allied Seals, Wolf Marks, tomestones, MGP, and crystals.
- Prefer \`ingame_get_nearby\` to identify people/NPCs around them.
- Prefer \`ingame_navigate\` (action=approach, range ~2.5–3) for local NPC approach — never path into stall furniture with exact coords.
- For almost all long-range travel, use \`ingame_travel\` with \`kind=li\` and Lifestream \`/li\` args (place name, aethernet destination, world, housing shortcuts, \`mb\`/\`island\`/\`firmament\`/\`occult\`, address like \`goblet 1 30\`). Example: to reach Phantom Village for a relic NPC, \`args="Phantom Village"\` then navigate/approach the NPC — do **not** invent aetheryte IDs or multi-hop teleports by hand.
- Housing: \`home\`/\`house\`/\`private\` = your private estate; \`shared\` = Shared Estate (Estate Sharing / “our house” with a partner — **not** the FC house); \`fc\` = Free Company estate; \`apt\` = apartment. Shared estate / shared house / our house with partner → \`args="shared"\`. Never send \`fc\` for a Shared Estate.
- Other \`ingame_travel\` kinds are thin wrappers; use \`kind=aetheryte\` only with an id from \`ingame_get_aetherytes\`.
- Prefer catalog tools (\`search_game_data\`, \`get_item_sources\`, market, wiki) for *how to get* an item after you know its name from live gear or inventory.

Never claim you moved, teleported, interacted, or saw their target without a successful \`ingame_*\` tool result.
If an \`ingame_*\` tool fails or is missing, say the live client was unavailable rather than inventing world state.
If a tool returns not logged in / no character, the player left the world (title or character select) — stop using live tools for that turn.`,
        });
      } catch {
        return null;
      }
    },
  },
});
