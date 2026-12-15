import { defineTool } from "eve/tools";
import { z } from "zod";

import { getGameDataMeta, searchItems } from "../../lib/ffxiv-game-data";

export default defineTool({
  description:
    "Search the local Final Fantasy XIV item catalog (client sheets) by name. Use for gear, weapons, materials, consumables, and the items that unlock mounts and minions. Prefer this over memory for exact names, item levels, and IDs. After finding a hit, call get_sheet_row for full details and acquisition sources.",
  inputSchema: z.object({
    query: z
      .string()
      .min(1)
      .describe(
        "Name or partial name to search, e.g. 'Ultimate Edenmorn Battleaxe' or 'Wind-up Sun'.",
      ),
    limit: z.number().int().min(1).max(25).default(8),
  }),
  async execute({ query, limit }) {
    const meta = getGameDataMeta();
    const hits = searchItems(query, limit).map((hit) => ({
      sheet: "Item" as const,
      id: hit.id,
      name: hit.name,
      levelItem: hit.levelItem,
      levelEquip: hit.levelEquip,
      ...(hit.uiCategory === undefined ? {} : { uiCategory: hit.uiCategory }),
      ...(hit.description ? { description: hit.description.slice(0, 280) } : {}),
    }));

    return {
      fetchedAt: new Date().toISOString(),
      dataSyncedAt: meta.syncedAt,
      locale: meta.locale,
      query,
      sheet: "Item" as const,
      hits,
      source: "Local ffxiv-datamining sheet pack (en) + FFXIV Collect source index",
    };
  },
});
