import { defineTool } from "eve/tools";
import { z } from "zod";

import { hasGameData, resolveItem } from "../../lib/ffxiv-game-data";
import { getGarlandItem, searchGarland } from "../../lib/garland-tools";

export default defineTool({
  description:
    "Look up where a Final Fantasy XIV item comes from via Garland Tools: crafting recipes (with ingredients), vendors, trade shops/currency exchanges, duty/instance drops, gathering nodes, quests, and related sources. Use for 'how do I get X?', 'how do I craft X?', shopping lists, and acquisition paths. Prefer this over guessing or open web crawl for sources. Not for live market board prices (use get_market_prices) or Lodestone news.",
  inputSchema: z.object({
    item: z
      .string()
      .min(1)
      .describe("Item name (e.g. 'Grade 4 Gemdraught of Strength') or numeric item id."),
    includeCraftIngredients: z
      .boolean()
      .default(true)
      .describe("Include recipe ingredient lists when the item is craftable."),
  }),
  async execute({ item, includeCraftIngredients }, ctx) {
    const fetchedAt = new Date().toISOString();
    const signal = AbortSignal.any([ctx.abortSignal, AbortSignal.timeout(12_000)]);

    // Garland can answer on its own when the local catalog has not been downloaded.
    const local = hasGameData() ? resolveItem(item) : { candidates: [], item: null };
    let itemId = local.item?.id ?? (/^\d+$/.test(item.trim()) ? Number(item) : undefined);
    let resolvedName = local.item?.name;
    let searchHits:
      | Array<{ id: number; name: string; type: string; levelItem?: number }>
      | undefined;

    if (itemId === undefined) {
      const hits = await searchGarland(item, signal);
      searchHits = hits
        .filter((hit) => hit.type === "item")
        .slice(0, 8)
        .map((hit) => ({
          id: hit.id,
          name: hit.name,
          type: hit.type,
          ...(hit.levelItem === undefined ? {} : { levelItem: hit.levelItem }),
        }));
      const exact = searchHits.find((hit) => hit.name.toLowerCase() === item.trim().toLowerCase());
      const chosen = exact ?? searchHits[0];
      if (chosen === undefined) {
        return {
          fetchedAt,
          found: false as const,
          query: item,
          candidates: local.candidates.map((hit) => ({
            id: hit.id,
            name: hit.name,
          })),
          note: "No matching item in local data or Garland search.",
          source: "Garland Tools + local item index",
        };
      }
      itemId = chosen.id;
      resolvedName = chosen.name;
    }

    const sources = await getGarlandItem(itemId, signal);
    if (sources === null) {
      return {
        fetchedAt,
        found: false as const,
        query: item,
        itemId,
        resolvedName,
        note: "Garland Tools has no item document for this id (404).",
        source: "Garland Tools",
        garlandUrl: `https://www.garlandtools.org/db/#item/${itemId}`,
      };
    }

    if (!includeCraftIngredients && sources.craft) {
      sources.craft = sources.craft.map((recipe) => ({
        ...recipe,
        ingredients: [],
      }));
    }

    return {
      fetchedAt,
      found: true as const,
      query: item,
      item: {
        id: sources.id,
        name: sources.name,
        ...(sources.description === undefined ? {} : { description: sources.description }),
        ...(sources.ilvl === undefined ? {} : { ilvl: sources.ilvl }),
        ...(sources.patch === undefined ? {} : { patch: sources.patch }),
        ...(sources.tradeable === undefined ? {} : { tradeable: sources.tradeable }),
        ...(sources.unique === undefined ? {} : { unique: sources.unique }),
        ...(sources.unlistable === undefined ? {} : { unlistable: sources.unlistable }),
      },
      sources: {
        craft: sources.craft,
        tradeShops: sources.tradeShops,
        vendors: sources.vendors,
        instances: sources.instances,
        nodes: sources.nodes,
        quests: sources.quests,
        drops: sources.drops,
        otherSourceKeys: sources.otherSources,
      },
      garlandUrl: sources.garlandUrl,
      ...(searchHits === undefined ? {} : { searchHits }),
      note: "Acquisition data from Garland Tools (community DB). Prefer get_market_prices for gil listings.",
      source: "Garland Tools item document (en/v3)",
    };
  },
});
