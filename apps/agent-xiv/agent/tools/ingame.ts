import { defineDynamic, defineTool, toolOutput, toolOutputPart } from "eve/tools";
import { z } from "zod";

import {
  bridgeCaptureScreenshot,
  bridgeFailure,
  bridgeGet,
  bridgePost,
  bridgeSuccess,
  isIngameBridgeReady,
  requireInGamePlayer,
  type BridgeErrorCode,
  type BridgeResult,
} from "../../lib/agent-bridge";
import { readAgentScreenshot, saveAgentScreenshot } from "../../lib/agent-screenshots";

function pack(result: BridgeResult) {
  if (!result.ok) return bridgeFailure(result);
  return bridgeSuccess(result.data);
}

type ToolResult =
  | ReturnType<typeof bridgeSuccess>
  | {
      ok: true;
      text: string;
      source: string;
      freshness: string | null;
      facts: Record<string, unknown>;
      imageUrl?: string;
      screenshotId?: string;
    }
  | {
      ok: false;
      code: BridgeErrorCode;
      text: string;
      facts: { ok: false; code?: string };
    };

/**
 * Every character-dependent tool: refuse on title / character select / unload
 * before hitting the plugin (and after soft-mapping if the world drops mid-call).
 */
async function runInGame(fn: () => Promise<ToolResult>): Promise<ToolResult> {
  const gate = await requireInGamePlayer();
  if (gate) return bridgeFailure(gate);
  return fn();
}

function hasNameLike(entity: unknown, needle: string) {
  return (
    typeof entity === "object" &&
    entity !== null &&
    "name" in entity &&
    typeof entity.name === "string" &&
    entity.name.toLowerCase().includes(needle)
  );
}

/** Parallel safe reads for situation snapshot. */
async function fetchSituation(): Promise<ToolResult> {
  const [state, nav, targets] = await Promise.all([
    bridgeGet("/v1/state", { nearby: 0, inventory: 0 }),
    bridgeGet("/v1/nav/status"),
    bridgeGet("/v1/targets"),
  ]);

  if (!state.ok && !nav.ok && !targets.ok) {
    return bridgeFailure(state);
  }

  // Prefer an explicit not_logged_in if any arm reported it.
  for (const arm of [state, nav, targets]) {
    if (!arm.ok && arm.code === "not_logged_in") return bridgeFailure(arm);
  }

  const parts: string[] = [];
  if (state.ok) parts.push(state.data.text);
  if (nav.ok) parts.push(nav.data.text);
  if (targets.ok && targets.data.text && !/^No targets/i.test(targets.data.text)) {
    parts.push(targets.data.text);
  } else if (targets.ok) {
    parts.push("No hard target.");
  }

  return {
    ok: true as const,
    text: parts.filter(Boolean).join("\n"),
    source: "situation",
    freshness: state.ok ? (state.data.freshness ?? null) : null,
    facts: {
      ok: true,
      state: state.ok ? state.data.facts : null,
      nav: nav.ok ? nav.data.facts : null,
      targets: targets.ok ? targets.data.facts : null,
      errors: {
        state: state.ok ? null : state.message,
        nav: nav.ok ? null : nav.message,
        targets: targets.ok ? null : targets.message,
      },
    },
  };
}

function buildIngameTools() {
  // Map keys ARE the tool names (ingame_ prefix required here).
  // execute handlers must be inline for eve durability transforms.
  return {
    ingame_get_situation: defineTool({
      description:
        "Live in-game snapshot: zone, player status, navigation (pathing/stuck), and current target. " +
        "Call first when the user is online and may be referring to something they see in FFXIV. " +
        "Does not move the character.",
      inputSchema: z.object({}),
      async execute() {
        try {
          return await runInGame(() => fetchSituation());
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected situation error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_player: defineTool({
      description:
        "Live player snapshot from the game client: name, job, HP/MP, position, FC, minion, statuses. " +
        "Requires a character in the world (not title/character select). Does not move the character.",
      inputSchema: z.object({}),
      async execute() {
        try {
          return await runInGame(async () => pack(await bridgeGet("/v1/player")));
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected player read error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_targets: defineTool({
      description:
        "What the player currently has targeted in-game: hard target, soft target, focus, mouseover. " +
        "Use when the user says 'this guy', 'my target', 'them', or refers to someone selected. " +
        "Requires a character in the world. Does not change targets or move.",
      inputSchema: z.object({}),
      async execute() {
        try {
          return await runInGame(async () => pack(await bridgeGet("/v1/targets")));
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected targets read error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_nearby: defineTool({
      description:
        "List nearby entities (players, NPCs, objects) from the live client, closest first. " +
        "Optional name filter (case-insensitive substring). Prefer this over guessing who is around. " +
        "Does not move the character.",
      inputSchema: z.object({
        maxDistance: z
          .number()
          .positive()
          .max(200)
          .default(50)
          .describe("Max distance in yalms (default 50)."),
        limit: z.number().int().min(1).max(80).default(25),
        playersOnly: z.boolean().default(false),
        nameContains: z
          .string()
          .optional()
          .describe("Optional name substring filter, e.g. 'Alphinaud' or 'Retainer'."),
      }),
      async execute({ maxDistance, limit, playersOnly, nameContains }) {
        try {
          return await runInGame(async () => {
            const result = await bridgeGet("/v1/nearby", {
              maxDistance,
              // The plugin has no name filter, so fetch everything in range and filter here.
              limit: nameContains?.trim() ? 500 : limit,
              playersOnly: playersOnly ? 1 : 0,
            });
            if (!result.ok) return bridgeFailure(result);

            const filter = nameContains?.trim();
            if (filter) {
              const needle = filter.toLowerCase();
              const matched = result.data.text
                .split(/\r?\n/)
                .slice(1)
                .filter((line) => line.toLowerCase().includes(needle));
              const entities = result.data.facts?.entities;
              return bridgeSuccess({
                text:
                  matched.length > 0
                    ? `${matched.length} nearby matching “${filter}” within ${maxDistance} yalms, closest first:\n${matched.slice(0, limit).join("\n")}`
                    : `No nearby entities matching “${filter}” within ${maxDistance} yalms.`,
                source: result.data.source,
                freshness: result.data.freshness,
                facts: {
                  filter,
                  matched: matched.length,
                  entities: Array.isArray(entities)
                    ? entities.filter((entity) => hasNameLike(entity, needle)).slice(0, limit)
                    : [],
                },
              });
            }

            return bridgeSuccess(result.data);
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected nearby read error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_inventory: defineTool({
      description:
        "Read the player's live inventory from the game client (bags and related containers). " +
        "Use for 'how many X do I have?', potions, materials, gear in bags, and the Eternity Ring " +
        "whose facts expose the Eternal Bond partner Content ID. " +
        "Optional nameContains filters server-side (e.g. 'potion', 'ether', 'tincture'). " +
        "For gil, GC seals, tomestones, MGP, or crystals prefer ingame_get_currency. " +
        "Does not move the character. Inventory is client memory — not market prices.",
      inputSchema: z.object({
        nameContains: z
          .string()
          .optional()
          .describe(
            "Optional case-insensitive substring filter, e.g. potion, Hi-Potion, tincture.",
          ),
        limit: z
          .number()
          .int()
          .min(1)
          .max(200)
          .default(80)
          .describe("Max matching lines to return after filter (default 80)."),
      }),
      async execute({ nameContains, limit }) {
        try {
          return await runInGame(async () => {
            const q = nameContains?.trim() || undefined;
            const result = await bridgeGet("/v1/inventory", q ? { q } : undefined, 15_000);
            if (!result.ok) return bridgeFailure(result);

            if (q) {
              const lines = result.data.text.split(/\r?\n/).filter((line) => line.startsWith("• "));
              const body = lines.slice(0, limit).join("\n");
              let totalQty = 0;
              for (const line of lines) {
                const m = line.match(/×\s*(\d+)/u) || line.match(/x\s*(\d+)/i);
                if (m) totalQty += Number(m[1]);
              }
              return bridgeSuccess({
                text:
                  lines.length > 0
                    ? `Inventory filter “${q}” — ${lines.length} line(s), ~${totalQty} total qty:\n${body || result.data.text}`
                    : `No inventory lines matching “${q}”.`,
                source: result.data.source,
                freshness: result.data.freshness,
                facts: {
                  ...result.data.facts,
                  filter: q,
                  matchedLines: lines.length,
                  totalQuantityApprox: totalQty,
                },
              });
            }

            return bridgeSuccess(result.data);
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected inventory read error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_currency: defineTool({
      description:
        "Read live currency balances: gil, Grand Company seals (Storm/Serpent/Flame), Allied Seals, " +
        "Wolf Marks, tomestones (including weekly cap / reset for the capped tomestone), MGP, and elemental crystals. " +
        "Use for 'how many seals do I have?', 'gil?', 'tomestones?', 'am I weekly capped?', 'when is reset?'. " +
        "Not bag items (use ingame_get_inventory).",
      inputSchema: z.object({
        nameContains: z
          .string()
          .optional()
          .describe("Optional filter, e.g. seal, Storm, Poetics, gil, Fire Crystal."),
      }),
      async execute({ nameContains }) {
        try {
          return await runInGame(async () => {
            const q = nameContains?.trim() || undefined;
            return pack(await bridgeGet("/v1/currency", q ? { q } : undefined));
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected currency read error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_equipment: defineTool({
      description:
        "Read the player's currently equipped gear from the live client: per-slot item, item level, " +
        "HQ, glamour, dyes, materia, condition/spiritbond, and character-sheet average item level. " +
        "Use for 'what am I wearing?', 'my ilvl', melds on my gear, or which slots are empty. " +
        "Not bag inventory (use ingame_get_inventory), not other players' glam " +
        "(use ingame_get_appearance / ingame_get_examine), and not saved gearsets (use ingame_gearset). " +
        "Requires a character in the world. Does not move or change gear.",
      inputSchema: z.object({}),
      async execute() {
        try {
          return await runInGame(async () => pack(await bridgeGet("/v1/equipment")));
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected equipment read error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_aetherytes: defineTool({
      description:
        "List unlocked aetherytes with sheet row ids (for rare cases of kind=aetheryte). " +
        "For normal travel, use ingame_travel kind=li with a place/destination name instead of looking up IDs. " +
        "Requires a character in the world.",
      inputSchema: z.object({
        nameContains: z
          .string()
          .optional()
          .describe("Optional case-insensitive filter on aetheryte or territory name."),
      }),
      async execute({ nameContains }) {
        try {
          return await runInGame(async () => {
            const result = await bridgeGet("/v1/aetherytes");
            if (!result.ok) return bridgeFailure(result);
            if (!nameContains?.trim()) return bridgeSuccess(result.data);

            const needle = nameContains.trim().toLowerCase();
            const lines = result.data.text.split(/\r?\n/);
            const header = lines[0] ?? "";
            const matched = lines.slice(1).filter((line) => line.toLowerCase().includes(needle));
            const facts = result.data.facts as
              | { count?: number; aetherytes?: unknown[] }
              | undefined;
            const all = Array.isArray(facts?.aetherytes) ? facts.aetherytes : [];
            const filtered = all.filter((entry) => {
              if (!entry || typeof entry !== "object") return false;
              const row = entry as { name?: string; territory?: string };
              return (
                (row.name ?? "").toLowerCase().includes(needle) ||
                (row.territory ?? "").toLowerCase().includes(needle)
              );
            });
            return bridgeSuccess({
              text:
                matched.length > 0
                  ? `${header}\n${matched.join("\n")}`
                  : `No unlocked aetherytes matching “${nameContains.trim()}”.`,
              source: result.data.source,
              freshness: result.data.freshness,
              facts: {
                count: filtered.length,
                filter: nameContains.trim(),
                aetherytes: filtered,
              },
            });
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected aetheryte list error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_social: defineTool({
      description:
        "Search the player's live FFXIV Friend List or Free Company member roster by character name " +
        "or exact Content ID. Returns online state and the game-reported current World, location, and job. " +
        "Lists are game-cached and may be absent or stale until opened in game.",
      inputSchema: z.object({
        kind: z.enum(["friends", "free_company"]).describe("Which owned social roster to search."),
        name: z.string().optional().describe("Optional case-insensitive character-name substring."),
        contentId: z
          .string()
          .regex(/^\d+$/)
          .optional()
          .describe(
            "Exact character Content ID as a decimal string; keep it as a string to preserve all digits.",
          ),
      }),
      async execute({ kind, name, contentId }) {
        try {
          return await runInGame(async () => {
            const path = kind === "friends" ? "/v1/social/friends" : "/v1/social/free-company";
            const query: Record<string, string> = {};
            if (name?.trim()) query.q = name.trim();
            if (contentId) query.contentId = contentId;
            return pack(await bridgeGet(path, query));
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected social roster error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_appearance: defineTool({
      description:
        "Visible gear/glamour on a nearby player or NPC from client render data (no Examine required). " +
        "Pass entityId from ingame_get_targets or ingame_get_nearby. " +
        "Use for 'what is this person wearing?', 'what weapon is that?'. " +
        "Then use get_item_sources / search_game_data for how to obtain named pieces. " +
        "For exact dyes/glamour ids after in-game Examine, prefer ingame_get_examine.",
      inputSchema: z.object({
        entityId: z.number().int().positive().describe("Entity id from targets/nearby facts."),
      }),
      async execute({ entityId }) {
        try {
          // Path is fixed-shape; entityId is numeric so safe from injection.
          return await runInGame(async () =>
            pack(await bridgeGet(`/v1/objects/${entityId}/appearance`, undefined, 12_000)),
          );
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected appearance read error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_examine: defineTool({
      description:
        "Last Character Inspect / Examine gear snapshot (items, glamour ids, dyes) if the player " +
        "has Examined someone this session. Empty until Examine is used in-game. " +
        "Requires a character in the world. Does not perform Examine for you.",
      inputSchema: z.object({}),
      async execute() {
        try {
          return await runInGame(async () => pack(await bridgeGet("/v1/examine")));
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected examine read error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_navigate: defineTool({
      description:
        "Local pathing via vnavmesh. Prefer action=approach with an NPC/object name and range ~2.5–3 " +
        "(stops on open floor in front of them — do NOT path to exact coords into stalls/furniture). " +
        "Use stop if stuck. status reports mesh ready, pathing, stuckMs. " +
        "Never invent that movement finished without a successful tool result.",
      inputSchema: z.discriminatedUnion("action", [
        z.object({
          action: z.literal("approach"),
          name: z.string().min(1).describe("Exact or display name, e.g. Summoning Bell, Entrance."),
          range: z.number().positive().max(15).default(2.75),
        }),
        z.object({
          action: z.literal("move"),
          x: z.number(),
          y: z.number(),
          z: z.number(),
          range: z
            .number()
            .positive()
            .max(20)
            .optional()
            .describe("Optional stop-within range; omit for exact point."),
        }),
        z.object({
          action: z.literal("to_flag"),
          fly: z.boolean().default(false).describe("Fly path if mount flight is available."),
        }),
        z.object({ action: z.literal("stop") }),
        z.object({ action: z.literal("status") }),
      ]),
      async execute(input) {
        try {
          return await runInGame(async () => {
            if (input.action === "status") {
              return pack(await bridgeGet("/v1/nav/status"));
            }
            if (input.action === "stop") {
              return pack(await bridgePost("/v1/nav/stop"));
            }
            if (input.action === "to_flag") {
              return pack(
                await bridgePost("/v1/nav/move-to-flag", {
                  fly: input.fly ? 1 : 0,
                }),
              );
            }
            if (input.action === "approach") {
              // Cap range — large values invite bad paths into geometry.
              const range = Math.min(Math.max(input.range, 0.5), 8);
              return pack(
                await bridgePost("/v1/nav/approach", {
                  name: input.name.trim(),
                  range,
                }),
              );
            }
            // move
            const q: Record<string, string | number> = {
              x: input.x,
              y: input.y,
              z: input.z,
            };
            if (input.range !== undefined) {
              q.range = Math.min(Math.max(input.range, 0.5), 15);
            }
            return pack(await bridgePost("/v1/nav/move", q));
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected navigate error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_travel: defineTool({
      description:
        "Travel via Lifestream. Default to kind=li with /li arguments — that covers almost every " +
        "long-range trip: aetheryte/place names, city aethernet destinations (e.g. Phantom Village), " +
        "worlds, housing, market board (mb), island, firmament, occult. " +
        "Housing shortcuts: home/house/private = your private estate; shared = Shared Estate " +
        "(private house you share via Estate Sharing — often with an Eternal Bond partner; NOT the FC house); " +
        "fc = Free Company estate; apt = apartment; goblet|mist|… ward plot for an address. " +
        'When the user says shared estate / shared house / our house (with a partner), use args="shared" — never fc. ' +
        'Examples: args="Phantom Village", "Tuliyollal", "shared", "home", "mb", "occult". ' +
        "Other kinds are thin wrappers around the same plugin; use li unless you already have a " +
        "numeric aetheryteId from ingame_get_aetherytes. Never invent aetheryte IDs. " +
        "Address/plot travel reaches the plot only — enter the house with ingame_interact. " +
        "Does not path to an NPC after arrival; use ingame_navigate for the last yards. " +
        "Requires a character in the world. Never claim arrival without a successful result.",
      inputSchema: z.discriminatedUnion("kind", [
        z.object({
          kind: z.literal("li"),
          args: z
            .string()
            .min(1)
            .describe(
              'Lifestream /li arguments (without the "/li" prefix), e.g. "Phantom Village", "shared", "home", "fc", "mb", "goblet 1 30".',
            ),
        }),
        z.object({
          kind: z.literal("aethernet"),
          name: z
            .string()
            .min(1)
            .describe(
              "City/custom aethernet destination name when already near a crystal/shard. Prefer kind=li with the same name from afar.",
            ),
        }),
        z.object({ kind: z.literal("fc") }),
        z.object({ kind: z.literal("home") }),
        z.object({ kind: z.literal("apartment") }),
        z.object({
          kind: z.literal("aetheryte"),
          aetheryteId: z
            .number()
            .int()
            .positive()
            .describe("Aetheryte sheet row id from ingame_get_aetherytes — never invent."),
          subIndex: z.number().int().min(0).max(255).default(0),
        }),
        z.object({
          kind: z.literal("world"),
          name: z.string().min(1),
        }),
        z.object({
          kind: z.literal("address"),
          city: z.string().min(1).describe("Goblet, Mist, Lavender Beds, Empyreum, Shirogane"),
          ward: z.number().int().min(1).max(30),
          plot: z.number().int().min(1).max(60),
          world: z.string().optional(),
        }),
      ]),
      async execute(input) {
        try {
          return await runInGame(async () => {
            if (input.kind === "li") {
              return pack(await bridgePost("/v1/travel/li", { args: input.args.trim() }));
            }
            if (input.kind === "aethernet") {
              return pack(await bridgePost("/v1/travel/aethernet", { name: input.name.trim() }));
            }
            if (input.kind === "fc") return pack(await bridgePost("/v1/travel/fc"));
            if (input.kind === "home") return pack(await bridgePost("/v1/travel/home"));
            if (input.kind === "apartment") return pack(await bridgePost("/v1/travel/apartment"));
            if (input.kind === "aetheryte") {
              return pack(
                await bridgePost("/v1/travel/teleport", {
                  aetheryteId: input.aetheryteId,
                  subIndex: input.subIndex,
                }),
              );
            }
            if (input.kind === "world") {
              return pack(await bridgePost("/v1/travel/world", { name: input.name.trim() }));
            }
            // address
            const q: Record<string, string | number> = {
              city: input.city.trim(),
              ward: input.ward,
              plot: input.plot,
            };
            if (input.world?.trim()) q.world = input.world.trim();
            return pack(await bridgePost("/v1/travel/address", q));
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected travel error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_interact: defineTool({
      description:
        "Target and interact with a nearby object/NPC by name, or housing entrance / SelectYesno Yes. " +
        "Approach first if far (ingame_navigate approach). For estate halls: entrance then confirm_yes if needed. " +
        "Requires a character in the world.",
      inputSchema: z.discriminatedUnion("mode", [
        z.object({
          mode: z.literal("name"),
          name: z.string().min(1),
        }),
        z.object({
          mode: z.literal("entityId"),
          entityId: z.number().int().positive(),
        }),
        z.object({ mode: z.literal("entrance") }),
        z.object({ mode: z.literal("confirm_yes") }),
      ]),
      async execute(input) {
        try {
          return await runInGame(async () => {
            if (input.mode === "entrance") {
              return pack(await bridgePost("/v1/interact/entrance"));
            }
            if (input.mode === "confirm_yes") {
              return pack(await bridgePost("/v1/interact/confirm-yes"));
            }
            if (input.mode === "entityId") {
              return pack(await bridgePost("/v1/interact", { entityId: input.entityId }));
            }
            return pack(await bridgePost("/v1/interact", { name: input.name.trim() }));
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected interact error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_map_flag: defineTool({
      description:
        "Read, place, or clear the red map pin (flag). Place with world x/y/z or here=true at the player. " +
        "After placing, use ingame_navigate action=to_flag (or nav move-to-flag) to walk there. " +
        "Requires a character in the world.",
      inputSchema: z.discriminatedUnion("action", [
        z.object({ action: z.literal("get") }),
        z.object({
          action: z.literal("set"),
          x: z.number(),
          y: z.number(),
          z: z.number(),
          openMap: z.boolean().default(false),
        }),
        z.object({
          action: z.literal("set_here"),
          openMap: z.boolean().default(false),
        }),
        z.object({ action: z.literal("clear") }),
      ]),
      async execute(input) {
        try {
          return await runInGame(async () => {
            if (input.action === "get") {
              return pack(await bridgeGet("/v1/map/flag"));
            }
            if (input.action === "clear") {
              return pack(await bridgePost("/v1/map/flag/clear"));
            }
            if (input.action === "set_here") {
              return pack(
                await bridgePost("/v1/map/flag", {
                  here: 1,
                  openMap: input.openMap ? 1 : 0,
                }),
              );
            }
            return pack(
              await bridgePost("/v1/map/flag", {
                x: input.x,
                y: input.y,
                z: input.z,
                openMap: input.openMap ? 1 : 0,
              }),
            );
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected map flag error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_target: defineTool({
      description:
        "Set or clear hard/soft/focus target by entityId or nearby name. " +
        "Use ingame_get_targets to read current targets. Requires a character in the world.",
      inputSchema: z.discriminatedUnion("action", [
        z.object({
          action: z.literal("set"),
          entityId: z.number().int().positive().optional(),
          name: z.string().min(1).optional(),
          slot: z.enum(["hard", "soft", "focus"]).default("hard"),
        }),
        z.object({
          action: z.literal("clear"),
          slot: z.enum(["hard", "soft", "focus", "all"]).default("hard"),
        }),
      ]),
      async execute(input) {
        try {
          return await runInGame(async () => {
            if (input.action === "clear") {
              return pack(await bridgePost("/v1/target/clear", { slot: input.slot }));
            }
            if (!input.entityId && !input.name?.trim()) {
              return {
                ok: false as const,
                code: "bad_input" as const,
                text: "Need entityId or name to set a target.",
                facts: { ok: false },
              };
            }
            const q: Record<string, string | number> = { slot: input.slot };
            if (input.entityId) q.entityId = input.entityId;
            if (input.name?.trim()) q.name = input.name.trim();
            return pack(await bridgePost("/v1/target", q));
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected target error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_emote: defineTool({
      description:
        "List unlocked emotes, search the emote sheet by name, or play an emote by id or name. " +
        "Use action=list for what this character can actually use (unlocked). " +
        "Play uses the current hard target (else soft target) so targeted emotes like hug/dote land on them. " +
        "Target someone first with ingame_target if needed. Requires a character in the world.",
      inputSchema: z.discriminatedUnion("action", [
        z.object({
          action: z.literal("list"),
          q: z
            .string()
            .optional()
            .describe("Optional case-insensitive name filter over unlocked emotes."),
          limit: z
            .number()
            .int()
            .min(1)
            .max(400)
            .default(200)
            .describe("Max unlocked emotes to return (default 200)."),
        }),
        z.object({
          action: z.literal("search"),
          q: z.string().default(""),
          limit: z.number().int().min(1).max(80).default(25),
        }),
        z.object({
          action: z.literal("play"),
          id: z.number().int().positive().optional(),
          name: z.string().min(1).optional(),
        }),
      ]),
      async execute(input) {
        try {
          return await runInGame(async () => {
            if (input.action === "list") {
              return pack(
                await bridgeGet("/v1/emotes", {
                  q: input.q?.trim() ?? "",
                  limit: input.limit,
                  unlocked: 1,
                }),
              );
            }
            if (input.action === "search") {
              return pack(await bridgeGet("/v1/emotes", { q: input.q, limit: input.limit }));
            }
            if (!input.id && !input.name?.trim()) {
              return {
                ok: false as const,
                code: "bad_input" as const,
                text: "Need emote id or name.",
                facts: { ok: false },
              };
            }
            const q: Record<string, string | number> = {};
            if (input.id) q.id = input.id;
            if (input.name?.trim()) q.name = input.name.trim();
            return pack(await bridgePost("/v1/emote", q));
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected emote error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_gearset: defineTool({
      description:
        "List/search gearsets or equip one by index or name. Requires a character in the world.",
      inputSchema: z.discriminatedUnion("action", [
        z.object({
          action: z.literal("list"),
          q: z.string().default(""),
          limit: z.number().int().min(1).max(100).default(40),
        }),
        z.object({
          action: z.literal("equip"),
          index: z.number().int().min(0).max(99).optional(),
          name: z.string().min(1).optional(),
        }),
      ]),
      async execute(input) {
        try {
          return await runInGame(async () => {
            if (input.action === "list") {
              return pack(await bridgeGet("/v1/gearsets", { q: input.q, limit: input.limit }));
            }
            if (input.index === undefined && !input.name?.trim()) {
              return {
                ok: false as const,
                code: "bad_input" as const,
                text: "Need gearset index or name.",
                facts: { ok: false },
              };
            }
            const q: Record<string, string | number> = {};
            if (input.index !== undefined) q.index = input.index;
            if (input.name?.trim()) q.name = input.name.trim();
            return pack(await bridgePost("/v1/gearsets/equip", q));
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected gearset error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_achievement: defineTool({
      description:
        "Search achievements by name, description, or title reward (e.g. 'Lady Protector'), " +
        "or fetch one by id (completion + optional progress request). " +
        "For title progress: search the title name here first — do not guess which achievement grants a title. " +
        "Open the Achievements UI once in-game so completion flags load. Requires a character in the world.",
      inputSchema: z.discriminatedUnion("action", [
        z.object({
          action: z.literal("search"),
          q: z.string().min(1),
          limit: z.number().int().min(1).max(80).default(25),
        }),
        z.object({
          action: z.literal("get"),
          id: z.number().int().positive(),
          requestProgress: z.boolean().default(true),
        }),
      ]),
      async execute(input) {
        try {
          return await runInGame(async () => {
            if (input.action === "search") {
              return pack(await bridgeGet("/v1/achievements", { q: input.q, limit: input.limit }));
            }
            return pack(
              await bridgeGet(`/v1/achievements/${input.id}`, {
                requestProgress: input.requestProgress ? 1 : 0,
              }),
            );
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected achievement error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_quest: defineTool({
      description:
        "Live quest journal, MSQ position, search, and unlock gates. " +
        "Use for 'how do I unlock X?', 'can I go to Y yet?', 'what MSQ am I on?', " +
        "and to tell the player which prerequisite quest still blocks a feature or location. " +
        "Combine with session location + wiki for full travel advice. Requires a character in the world.",
      inputSchema: z.discriminatedUnion("action", [
        z.object({
          action: z.literal("journal"),
        }),
        z.object({
          action: z.literal("msq"),
        }),
        z.object({
          action: z.literal("search"),
          q: z.string().min(1).describe("Quest name substring."),
          limit: z.number().int().min(1).max(80).default(25),
          acceptedOnly: z
            .boolean()
            .default(false)
            .describe("If true, only search the accepted journal."),
        }),
        z.object({
          action: z.literal("get"),
          id: z
            .number()
            .int()
            .positive()
            .describe("Quest id (ushort or sheet row id with 0x10000 bit)."),
        }),
        z.object({
          action: z.literal("gate"),
          id: z
            .number()
            .int()
            .positive()
            .describe("Quest id to check: complete / accepted / missing prerequisites."),
        }),
      ]),
      async execute(input) {
        try {
          return await runInGame(async () => {
            if (input.action === "journal") {
              return pack(await bridgeGet("/v1/quests"));
            }
            if (input.action === "msq") {
              return pack(await bridgeGet("/v1/quests/msq"));
            }
            if (input.action === "search") {
              return pack(
                await bridgeGet("/v1/quests/search", {
                  q: input.q,
                  limit: input.limit,
                  acceptedOnly: input.acceptedOnly ? 1 : 0,
                }),
              );
            }
            if (input.action === "gate") {
              return pack(await bridgeGet(`/v1/quests/${input.id}/gate`));
            }
            return pack(await bridgeGet(`/v1/quests/${input.id}`));
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected quest error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_unlocks: defineTool({
      description:
        "List or filter unlock catalogs for this character: mounts, minions (companions), " +
        "fashion ornaments, orchestrion rolls, titles, or emotes. Defaults to unlocked-only. " +
        "Does not summon mounts (Lifestream/vnavmesh own travel/mounting). " +
        "For playing emotes use ingame_emote. Titles need the Titles window opened once if the list looks empty.",
      inputSchema: z.object({
        kind: z
          .enum([
            "mount",
            "companion",
            "minion",
            "ornament",
            "fashion",
            "orchestrion",
            "title",
            "emote",
          ])
          .describe("Catalog kind (minion→companion, fashion→ornament)."),
        q: z.string().optional().describe("Optional case-insensitive name filter."),
        limit: z.number().int().min(1).max(500).default(150),
        unlockedOnly: z.boolean().default(true),
      }),
      async execute(input) {
        try {
          return await runInGame(async () =>
            pack(
              await bridgeGet("/v1/unlock-catalog", {
                kind: input.kind,
                q: input.q?.trim() ?? "",
                limit: input.limit,
                unlocked: input.unlockedOnly ? 1 : 0,
              }),
            ),
          );
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected unlock catalog error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_party: defineTool({
      description:
        "Read the current party roster (names, jobs, levels, worlds, HP). " +
        "Optional buddies=true also returns companion/pet/battle buddy status.",
      inputSchema: z.object({
        buddies: z.boolean().default(false),
      }),
      async execute(input) {
        try {
          return await runInGame(async () => {
            const party = await bridgeGet("/v1/party");
            if (!input.buddies) return pack(party);
            const buddies = await bridgeGet("/v1/buddies");
            if (!party.ok) return pack(party);
            if (!buddies.ok) return pack(party);
            return {
              ok: true as const,
              text: `${party.data.text}\n${buddies.data.text}`,
              source: "party",
              freshness: party.data.freshness ?? null,
              facts: {
                ok: true,
                party: party.data.facts,
                buddies: buddies.data.facts,
              },
            };
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected party error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_duty: defineTool({
      description: "Whether the player is in a duty / instance, and the duty name if known.",
      inputSchema: z.object({}),
      async execute() {
        try {
          return await runInGame(async () => pack(await bridgeGet("/v1/duty")));
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected duty error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_raid_mode: defineTool({
      description:
        "Atomic Raid Mode snapshot: player identity/job, current duty and CFC, rendered Duty Information objectives, hard target and cast action, completion, and run timer. Use this when researching or generating a guide for the duty the player is currently inside.",
      inputSchema: z.object({}),
      async execute() {
        try {
          return await runInGame(async () => pack(await bridgeGet("/v1/raid-mode")));
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected Raid Mode read error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_fates: defineTool({
      description:
        "List active FATEs in the current zone (name, progress, level, time remaining, position).",
      inputSchema: z.object({}),
      async execute() {
        try {
          return await runInGame(async () => pack(await bridgeGet("/v1/fates")));
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected FATE error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_chat: defineTool({
      description:
        "Read recent chat lines buffered since the plugin loaded (say/yell/shout/party/FC/etc.). " +
        "Read-only — does not send chat. Optional type filter matches channel/log kind substring.",
      inputSchema: z.object({
        limit: z.number().int().min(1).max(100).default(40),
        type: z
          .string()
          .optional()
          .describe("Optional filter, e.g. Party, Say, FreeCompany, Yell."),
      }),
      async execute(input) {
        try {
          return await runInGame(async () =>
            pack(
              await bridgeGet("/v1/chat", {
                limit: input.limit,
                type: input.type?.trim() || undefined,
              }),
            ),
          );
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected chat error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_events: defineTool({
      description:
        "Query the persisted rolling game-event log (zone changes, currency, emotes, quests, duties, travel, weather, mail, trades, etc.). " +
        "Survives plugin reload. Use to answer what happened recently or since a known event id.",
      inputSchema: z.object({
        limit: z.number().int().min(1).max(200).default(40),
        since: z
          .number()
          .int()
          .positive()
          .optional()
          .describe("Only events with id greater than this (from a prior query's lastId)."),
        kinds: z
          .string()
          .optional()
          .describe(
            "Comma-separated kinds, e.g. zone_change,emote,market_buy,currency_out,quest_complete,travel_start,duty_start.",
          ),
        q: z.string().optional().describe("Substring match on summary or facts."),
      }),
      async execute(input) {
        try {
          return await runInGame(async () =>
            pack(
              await bridgeGet("/v1/events", {
                limit: input.limit,
                since: input.since,
                kinds: input.kinds?.trim() || undefined,
                q: input.q?.trim() || undefined,
              }),
            ),
          );
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected events error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_get_world: defineTool({
      description:
        "Eorzea time, current weather, and active condition flags " +
        "(mounted, casting, bound by duty, etc.). Use before actions that depend on time/weather/state.",
      inputSchema: z.object({}),
      async execute() {
        try {
          return await runInGame(async () => pack(await bridgeGet("/v1/environment")));
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected world/environment error.",
            facts: { ok: false },
          };
        }
      },
    }),

    ingame_screenshot: defineTool({
      description:
        "Capture the live game view and attach it in this thread for you and the model to see. " +
        "Use when the user asks what you see, to verify travel/arrival, or to inspect the screen. " +
        "Optional hideHud hides the HUD for the capture and then restores it.",
      inputSchema: z.object({
        hideHud: z.boolean().default(false),
      }),
      async execute(input) {
        try {
          return await runInGame(async () => {
            const shot = await bridgeCaptureScreenshot({ hideHud: input.hideHud });
            if (!shot.ok) {
              return {
                ok: false as const,
                code: shot.code,
                text: shot.message,
                facts: { ok: false, code: shot.code },
              };
            }
            const saved = await saveAgentScreenshot(shot.png);
            const dims =
              shot.width && shot.height ? `${shot.width}×${shot.height}` : "unknown size";
            return {
              ok: true as const,
              text: `Captured in-game screenshot (${dims}, ${saved.bytes} bytes). Image attached in thread.`,
              source: "screenshot",
              freshness: null,
              imageUrl: saved.imageUrl,
              screenshotId: saved.id,
              facts: {
                ok: true,
                imageUrl: saved.imageUrl,
                screenshotId: saved.id,
                width: shot.width,
                height: shot.height,
                bytes: saved.bytes,
              },
            };
          });
        } catch (err) {
          return {
            ok: false as const,
            code: "http_error" as const,
            text: err instanceof Error ? err.message : "Unexpected screenshot error.",
            facts: { ok: false },
          };
        }
      },
      async toModelOutput(output) {
        if (!output || typeof output !== "object" || !("ok" in output) || !output.ok) {
          const text =
            output &&
            typeof output === "object" &&
            "text" in output &&
            typeof output.text === "string"
              ? output.text
              : "Screenshot failed.";
          return toolOutput.text(text);
        }
        const rec = output as {
          text: string;
          screenshotId?: string;
          imageUrl?: string;
        };
        const id = typeof rec.screenshotId === "string" ? rec.screenshotId : null;
        if (!id) {
          return toolOutput.text(rec.text || "Screenshot saved but id missing.");
        }
        const png = await readAgentScreenshot(id);
        if (!png) {
          return toolOutput.text(
            `${rec.text || "Screenshot captured."} (Image file missing for vision; URL: ${rec.imageUrl ?? id})`,
          );
        }
        return toolOutput.content([
          toolOutputPart.text(rec.text || "In-game screenshot:"),
          toolOutputPart.file(png.toString("base64"), {
            mediaType: "image/png",
            filename: `ffxiv-${id}.png`,
          }),
        ]);
      },
    }),
  };
}

export default defineDynamic({
  events: {
    // Re-probe each turn: tools only when a character is in the world
    // (not title screen / character select). Soft-fail + requireInGamePlayer
    // still cover logout mid-turn.
    "turn.started": async () => {
      try {
        const ready = await isIngameBridgeReady();
        if (!ready) return null;
        return buildIngameTools();
      } catch {
        return null;
      }
    },
  },
});
