import { defineTool } from "eve/tools";
import { z } from "zod";

import { getGameDataMeta, getItemById, getSheetRow } from "../../lib/ffxiv-game-data";

const SHEETS = ["Item", "ItemUICategory", "ClassJobCategory"] as const;

export default defineTool({
  description:
    "Load one row from local Final Fantasy XIV game sheets by sheet name and row id. For Item rows, includes description, combat/equip stats summary, resolved category names, and known acquisition sources (shops, recipes, achievements, gathering, and Collect-indexed dungeon/mount/minion sources). Use after search_game_data.",
  inputSchema: z.object({
    sheet: z.enum(SHEETS).default("Item").describe("Sheet name, e.g. Item."),
    id: z
      .number()
      .int()
      .nonnegative()
      .describe("Row id / primary key within the sheet (item id for Item)."),
    includeFields: z
      .boolean()
      .default(false)
      .describe(
        "If true, include the full raw field map (large). Prefer false for normal answers.",
      ),
  }),
  async execute({ sheet, id, includeFields }) {
    const meta = getGameDataMeta();
    const fetchedAt = new Date().toISOString();

    if (sheet === "Item") {
      const item = getItemById(id);
      if (item === null) {
        return {
          fetchedAt,
          dataSyncedAt: meta.syncedAt,
          locale: meta.locale,
          found: false as const,
          sheet,
          id,
          availableSheets: SHEETS,
          source: "Local ffxiv-datamining sheet pack",
        };
      }

      return {
        fetchedAt,
        dataSyncedAt: meta.syncedAt,
        locale: meta.locale,
        found: true as const,
        sheet: "Item" as const,
        id: item.id,
        name: item.name,
        description: item.description,
        levelItem: item.levelItem,
        levelEquip: item.levelEquip,
        rarity: item.rarity,
        damagePhys: item.damagePhys,
        damageMag: item.damageMag,
        isUnique: item.isUnique,
        isUntradable: item.isUntradable,
        itemUiCategory: {
          id: item.itemUiCategory,
          name: item.itemUiCategoryName ?? null,
        },
        classJobCategory: {
          id: item.classJobCategory,
          name: item.classJobCategoryName ?? null,
        },
        sources: item.sources.map((source) => ({
          type: source.type,
          summary: source.summary,
          details: source.details,
        })),
        ...(includeFields ? { fields: item.fields } : {}),
        source: "Local ffxiv-datamining sheet pack (en) + reverse-indexed sources",
      };
    }

    const row = getSheetRow(sheet, id);
    if (row === null) {
      return {
        fetchedAt,
        dataSyncedAt: meta.syncedAt,
        locale: meta.locale,
        found: false as const,
        sheet,
        id,
        availableSheets: SHEETS,
        source: "Local ffxiv-datamining sheet pack",
      };
    }

    return {
      fetchedAt,
      dataSyncedAt: meta.syncedAt,
      locale: meta.locale,
      found: true as const,
      sheet: row.sheet,
      id: row.rowId,
      name: row.name,
      fields: row.fields,
      source: "Local ffxiv-datamining sheet pack (en)",
    };
  },
});
