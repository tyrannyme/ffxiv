import { existsSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

const FFXIV_GAME_DATA_PATH = join(process.cwd(), "data", "ffxiv", "game-data.sqlite");

type GameDataMeta = {
  locale: string;
  sheets: string[];
  sources: string[];
  syncedAt: string;
};

type ItemSource = {
  details: Record<string, unknown>;
  summary: string;
  type: string;
};

type ItemRecord = {
  classJobCategory: number;
  classJobCategoryName?: string;
  damageMag: number;
  damagePhys: number;
  description: string;
  fields: Record<string, string>;
  icon: number;
  id: number;
  isUnique: boolean;
  isUntradable: boolean;
  itemUiCategory: number;
  itemUiCategoryName?: string;
  levelEquip: number;
  levelItem: number;
  name: string;
  rarity: number;
  singular: string;
  sources: ItemSource[];
};

type SheetRowRecord = {
  fields: Record<string, string>;
  name: string;
  rowId: number;
  sheet: string;
};

type ItemSearchHit = {
  description: string;
  id: number;
  levelEquip: number;
  levelItem: number;
  name: string;
  snippet?: string;
  uiCategory?: string;
};

type MetaRow = { key: string; value: string };

const globalGameData = globalThis as typeof globalThis & {
  agentXivGameData?: DatabaseSync;
};

export function hasGameData() {
  return existsSync(FFXIV_GAME_DATA_PATH);
}

function openDatabase(): DatabaseSync {
  if (globalGameData.agentXivGameData !== undefined) {
    return globalGameData.agentXivGameData;
  }

  if (!hasGameData()) {
    throw new Error(
      "The local game data has not been downloaded yet. Tell the player to run `pnpm sync` from the repository root, then try again.",
    );
  }

  const database = new DatabaseSync(FFXIV_GAME_DATA_PATH, { readOnly: true });
  globalGameData.agentXivGameData = database;
  return database;
}

export function getGameDataMeta(): GameDataMeta {
  const rows = openDatabase().prepare("SELECT key, value FROM meta").all() as MetaRow[];
  const map = new Map(rows.map((row) => [row.key, row.value]));
  return {
    syncedAt: map.get("syncedAt") ?? "unknown",
    locale: map.get("locale") ?? "en",
    sheets: JSON.parse(map.get("sheets") ?? "[]") as string[],
    sources: JSON.parse(map.get("sources") ?? "[]") as string[],
  };
}

/** Build a safe FTS5 query: AND of quoted tokens (prefix match on last token). */
function buildFtsQuery(raw: string): string {
  const tokens = raw
    .toLowerCase()
    .match(/[a-z0-9][a-z0-9']*/g)
    ?.filter((token) => token.length > 0);
  if (tokens === undefined || tokens.length === 0) {
    return '""';
  }
  return tokens
    .map((token, index) => {
      const escaped = token.replaceAll('"', '""');
      // Prefix match helps partial names; still require earlier tokens fully.
      return index === tokens.length - 1 ? `"${escaped}"*` : `"${escaped}"`;
    })
    .join(" ");
}

function parseFields(json: string): Record<string, string> {
  try {
    return JSON.parse(json) as Record<string, string>;
  } catch {
    return {};
  }
}

function loadSources(itemId: number): ItemSource[] {
  const rows = openDatabase()
    .prepare(
      `SELECT source_type AS type, summary, details_json AS detailsJson
       FROM item_source
       WHERE item_id = ?
       ORDER BY source_type, summary`,
    )
    .all(itemId) as Array<{ detailsJson: string; summary: string; type: string }>;

  return rows.map((row) => ({
    type: row.type,
    summary: row.summary,
    details: parseFields(row.detailsJson) as Record<string, unknown>,
  }));
}

function resolveCategoryName(sheet: string, rowId: number): string | undefined {
  if (rowId <= 0) return undefined;
  const row = openDatabase()
    .prepare(`SELECT name FROM sheet_row WHERE sheet = ? AND row_id = ?`)
    .get(sheet, rowId) as { name: string } | undefined;
  const name = row?.name?.trim();
  return name ? name : undefined;
}

type ItemRow = {
  class_job_category: number;
  damage_mag: number;
  damage_phys: number;
  description: string;
  fields_json: string;
  icon: number;
  id: number;
  is_unique: number;
  is_untradable: number;
  item_ui_category: number;
  level_equip: number;
  level_item: number;
  name: string;
  rarity: number;
  singular: string;
};

function mapItem(row: ItemRow): ItemRecord {
  const itemUiCategoryName = resolveCategoryName("ItemUICategory", row.item_ui_category);
  const classJobCategoryName = resolveCategoryName("ClassJobCategory", row.class_job_category);
  return {
    id: row.id,
    name: row.name,
    singular: row.singular,
    description: row.description,
    levelItem: row.level_item,
    levelEquip: row.level_equip,
    itemUiCategory: row.item_ui_category,
    ...(itemUiCategoryName === undefined ? {} : { itemUiCategoryName }),
    classJobCategory: row.class_job_category,
    ...(classJobCategoryName === undefined ? {} : { classJobCategoryName }),
    rarity: row.rarity,
    damagePhys: row.damage_phys,
    damageMag: row.damage_mag,
    isUnique: row.is_unique === 1,
    isUntradable: row.is_untradable === 1,
    icon: row.icon,
    fields: parseFields(row.fields_json),
    sources: loadSources(row.id),
  };
}

export function getItemById(id: number): ItemRecord | null {
  const row = openDatabase()
    .prepare(
      `SELECT id, name, singular, description, level_item, level_equip,
              item_ui_category, class_job_category, rarity, damage_phys, damage_mag,
              is_unique, is_untradable, icon, fields_json
       FROM item WHERE id = ?`,
    )
    .get(id) as ItemRow | undefined;
  return row === undefined ? null : mapItem(row);
}

export function getSheetRow(sheet: string, rowId: number): SheetRowRecord | null {
  if (sheet === "Item") {
    const item = getItemById(rowId);
    if (item === null) return null;
    return {
      sheet: "Item",
      rowId: item.id,
      name: item.name,
      fields: item.fields,
    };
  }

  const row = openDatabase()
    .prepare(
      `SELECT sheet, row_id AS rowId, name, fields_json AS fieldsJson
       FROM sheet_row WHERE sheet = ? AND row_id = ?`,
    )
    .get(sheet, rowId) as
    | { fieldsJson: string; name: string; rowId: number; sheet: string }
    | undefined;

  if (row === undefined) return null;
  return {
    sheet: row.sheet,
    rowId: row.rowId,
    name: row.name,
    fields: parseFields(row.fieldsJson),
  };
}

export function searchItems(query: string, limit: number): ItemSearchHit[] {
  const fts = buildFtsQuery(query);
  if (fts === '""') return [];

  const rows = openDatabase()
    .prepare(
      `SELECT i.id, i.name, i.description, i.level_item AS levelItem, i.level_equip AS levelEquip,
              c.name AS uiCategory,
              snippet(item_fts, 2, '', '', '…', 12) AS snippet
       FROM item_fts
       JOIN item i ON i.id = item_fts.rowid
       LEFT JOIN sheet_row c
         ON c.sheet = 'ItemUICategory' AND c.row_id = i.item_ui_category
       WHERE item_fts MATCH ?
       ORDER BY bm25(item_fts), i.level_item DESC, i.id
       LIMIT ?`,
    )
    .all(fts, limit) as Array<{
    description: string;
    id: number;
    levelEquip: number;
    levelItem: number;
    name: string;
    snippet: string | null;
    uiCategory: string | null;
  }>;

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    description: row.description,
    levelItem: row.levelItem,
    levelEquip: row.levelEquip,
    ...(row.uiCategory ? { uiCategory: row.uiCategory } : {}),
    ...(row.snippet ? { snippet: row.snippet } : {}),
  }));
}

/**
 * Resolve an item by numeric id or name search.
 * Prefers exact name matches (case-insensitive) over ranked FTS hits.
 */
export function resolveItem(query: string | number): {
  candidates: ItemSearchHit[];
  item: ItemRecord | null;
} {
  if (typeof query === "number" || /^\d+$/.test(query.trim())) {
    const id = typeof query === "number" ? query : Number.parseInt(query, 10);
    const item = getItemById(id);
    return {
      item,
      candidates: item
        ? [
            {
              id: item.id,
              name: item.name,
              description: item.description,
              levelItem: item.levelItem,
              levelEquip: item.levelEquip,
              ...(item.itemUiCategoryName === undefined
                ? {}
                : { uiCategory: item.itemUiCategoryName }),
            },
          ]
        : [],
    };
  }

  const name = query.trim();
  const candidates = searchItems(name, 8);
  // A common word such as "Ether" has many ranked hits before the item with exactly that name.
  const exact = openDatabase()
    .prepare("SELECT id FROM item WHERE name = ? COLLATE NOCASE ORDER BY id LIMIT 1")
    .get(name) as { id: number } | undefined;
  const chosen =
    exact ??
    candidates.find((hit) => hit.name.toLowerCase().startsWith(name.toLowerCase())) ??
    candidates[0];
  return { item: chosen ? getItemById(chosen.id) : null, candidates };
}
