#!/usr/bin/env node
/**
 * Builds data/ffxiv, the local game data the agent's tools read:
 *
 * - csv/: English game sheets from xivapi/ffxiv-datamining
 * - game-data.sqlite: items with everything that gives them (shops, recipes, achievements, gathering),
 *   plus where mounts and minions come from, according to FFXIV Collect
 */

import { mkdir, readFile, rename, rm } from "node:fs/promises";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

import { parseCsv } from "./lib/csv.mjs";
import { APP_ROOT, download, fetchJson } from "./lib/download.mjs";

const OUT_DIR = join(APP_ROOT, "data/ffxiv");
const CSV_DIR = join(OUT_DIR, "csv");
const DB_PATH = join(OUT_DIR, "game-data.sqlite");
const DB_TMP = `${DB_PATH}.tmp`;
const DATAMINING = "https://raw.githubusercontent.com/xivapi/ffxiv-datamining/master/csv/en";

const DATABASE_SHEETS = [
  "Item",
  "ItemUICategory",
  "ClassJobCategory",
  "SpecialShop",
  "TomestonesItem",
  "Recipe",
  "Achievement",
  "GatheringItem",
];
const ICON_INDEX_SHEETS = [
  "Action",
  "ActionCategory",
  "ClassJob",
  "ContentType",
  "MapSymbol",
  "OnlineStatus",
  "Status",
];

/** Special shops number the crafters' and gatherers' scrips; these are their items. */
const SCRIP_ITEMS = { 2: 33913, 4: 33914, 6: 41784, 7: 41785 };

/** @param {string} sheet */
async function loadSheet(sheet) {
  const rows = parseCsv(await readFile(join(CSV_DIR, `${sheet}.csv`), "utf8"));
  if (rows.length === 0) throw new Error(`Empty sheet: ${sheet}`);
  return rows;
}

/** @param {string} value */
function asInt(value) {
  const n = Number.parseInt((value ?? "").trim(), 10);
  return Number.isFinite(n) ? n : 0;
}

/** @param {string} value */
function asBool(value) {
  const v = (value ?? "").trim().toLowerCase();
  return v === "true" || v === "1";
}

async function fetchCollectSources() {
  /** @type {Array<{ itemId: number, type: string, text: string, relatedType?: string, relatedId?: number, patch?: string }>} */
  const sources = [];
  /** @type {Map<number, { enhancedDescription?: string, patch?: string, owned?: string }>} */
  const meta = new Map();

  for (const kind of ["minions", "mounts"]) {
    const url = `https://ffxivcollect.com/api/${kind}`;
    process.stdout.write(`  Collect ${kind}… `);
    const payload = await fetchJson(url);
    const results = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.results)
        ? payload.results
        : [];
    console.log(`${results.length} rows`);

    for (const entry of results) {
      const itemId = asInt(entry.item_id);
      if (itemId <= 0) continue;
      if (entry.enhanced_description || entry.patch || entry.owned) {
        meta.set(itemId, {
          enhancedDescription: entry.enhanced_description || undefined,
          patch: entry.patch || undefined,
          owned: entry.owned || undefined,
        });
      }
      const list = Array.isArray(entry.sources) ? entry.sources : [];
      for (const source of list) {
        sources.push({
          itemId,
          type: String(source.type ?? kind),
          text: String(source.text ?? source.name ?? "").trim(),
          relatedType: source.related_type ? String(source.related_type) : undefined,
          relatedId:
            source.related_id === undefined || source.related_id === null
              ? undefined
              : asInt(source.related_id),
          patch: entry.patch ? String(entry.patch) : undefined,
        });
      }
    }
  }

  return { sources, meta };
}

async function main() {
  console.log("Syncing FFXIV game data →", OUT_DIR);
  await mkdir(CSV_DIR, { recursive: true });

  await Promise.all(
    [...DATABASE_SHEETS, ...ICON_INDEX_SHEETS].map((sheet) =>
      download(`${DATAMINING}/${sheet}.csv`, join(CSV_DIR, `${sheet}.csv`)),
    ),
  );

  const collect = await fetchCollectSources();

  await rm(DB_TMP, { force: true });
  const db = new DatabaseSync(DB_TMP);
  db.exec("PRAGMA journal_mode = OFF");
  db.exec("PRAGMA synchronous = OFF");
  db.exec(`
    CREATE TABLE meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE sheet_row (
      sheet TEXT NOT NULL,
      row_id INTEGER NOT NULL,
      name TEXT NOT NULL DEFAULT '',
      search_text TEXT NOT NULL DEFAULT '',
      fields_json TEXT NOT NULL,
      PRIMARY KEY (sheet, row_id)
    );

    CREATE TABLE item (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      singular TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      level_item INTEGER NOT NULL DEFAULT 0,
      level_equip INTEGER NOT NULL DEFAULT 0,
      item_ui_category INTEGER NOT NULL DEFAULT 0,
      class_job_category INTEGER NOT NULL DEFAULT 0,
      rarity INTEGER NOT NULL DEFAULT 0,
      damage_phys INTEGER NOT NULL DEFAULT 0,
      damage_mag INTEGER NOT NULL DEFAULT 0,
      is_unique INTEGER NOT NULL DEFAULT 0,
      is_untradable INTEGER NOT NULL DEFAULT 0,
      icon INTEGER NOT NULL DEFAULT 0,
      fields_json TEXT NOT NULL
    );

    CREATE TABLE item_source (
      item_id INTEGER NOT NULL,
      source_type TEXT NOT NULL,
      summary TEXT NOT NULL,
      details_json TEXT NOT NULL DEFAULT '{}',
      PRIMARY KEY (item_id, source_type, summary)
    );

    CREATE VIRTUAL TABLE item_fts USING fts5(
      name,
      singular,
      description,
      content='item',
      content_rowid='id',
      tokenize='unicode61'
    );
  `);

  const insertSheet = db.prepare(
    `INSERT INTO sheet_row (sheet, row_id, name, search_text, fields_json)
     VALUES (?, ?, ?, ?, ?)`,
  );
  const insertItem = db.prepare(
    `INSERT INTO item (
      id, name, singular, description, level_item, level_equip,
      item_ui_category, class_job_category, rarity, damage_phys, damage_mag,
      is_unique, is_untradable, icon, fields_json
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  );
  const insertFts = db.prepare(
    `INSERT INTO item_fts (rowid, name, singular, description) VALUES (?, ?, ?, ?)`,
  );
  const insertSource = db.prepare(
    `INSERT OR IGNORE INTO item_source (item_id, source_type, summary, details_json)
     VALUES (?, ?, ?, ?)`,
  );
  const insertMeta = db.prepare(`INSERT INTO meta (key, value) VALUES (?, ?)`);

  const itemNames = new Map();

  db.exec("BEGIN");

  // --- Item ---
  {
    const data = await loadSheet("Item");
    console.log(`  Index Item (${data.length} rows)…`);
    for (const row of data) {
      const id = asInt(row["#"]);
      if (id < 0) continue;
      const name = (row.Name ?? "").trim();
      const singular = (row.Singular ?? "").trim();
      let description = (row.Description ?? "").replaceAll("\r\n", "\n").trim();
      const collectMeta = collect.meta.get(id);
      if (collectMeta?.enhancedDescription) {
        description = description
          ? `${description}\n\n${collectMeta.enhancedDescription}`
          : collectMeta.enhancedDescription;
      }
      const fields = { ...row };
      if (collectMeta?.patch) fields._collectPatch = collectMeta.patch;
      if (collectMeta?.owned) fields._collectOwned = collectMeta.owned;
      if (collectMeta?.enhancedDescription) {
        fields._enhancedDescription = collectMeta.enhancedDescription;
      }
      const fieldsJson = JSON.stringify(fields);
      insertItem.run(
        id,
        name,
        singular,
        description,
        asInt(row.LevelItem),
        asInt(row.LevelEquip),
        asInt(row.ItemUICategory),
        asInt(row.ClassJobCategory),
        asInt(row.Rarity),
        asInt(row.DamagePhys),
        asInt(row.DamageMag),
        asBool(row.IsUnique) ? 1 : 0,
        asBool(row.IsUntradable) ? 1 : 0,
        asInt(row.Icon),
        fieldsJson,
      );
      if (name) {
        insertFts.run(id, name, singular, description);
        itemNames.set(id, name);
      }
      insertSheet.run(
        "Item",
        id,
        name,
        [name, singular, description].filter(Boolean).join("\n"),
        fieldsJson,
      );
    }
  }

  // --- Small lookup sheets ---
  for (const sheet of ["ItemUICategory", "ClassJobCategory"]) {
    const data = await loadSheet(sheet);
    console.log(`  Index ${sheet} (${data.length} rows)…`);
    for (const row of data) {
      const id = asInt(row["#"]);
      const name = (row.Name ?? "").trim();
      insertSheet.run(sheet, id, name, name, JSON.stringify(row));
    }
  }

  // --- SpecialShop reverse index ---
  {
    const data = await loadSheet("SpecialShop");
    console.log(`  Index SpecialShop sources (${data.length} shops)…`);
    const tomestones = new Map(
      (await loadSheet("TomestonesItem"))
        .filter((row) => asInt(row.Tomestones) > 0)
        .map((row) => [asInt(row.Tomestones), asInt(row.Item)]),
    );
    /** The item a cost refers to: depending on its type, the number is a tomestone, a scrip or an item. */
    const costItemId = (type, id) =>
      (type === 2 ? tomestones.get(id) : type === 3 ? SCRIP_ITEMS[id] : id) ?? 0;

    const receiveCols = Object.keys(data[0]).filter((h) => /^Item\[\d+\]\.Item\[\d+\]$/.test(h));
    for (const row of data) {
      const shopName = (row.Name ?? "").trim() || `SpecialShop#${row["#"]}`;
      for (const col of receiveCols) {
        const itemId = asInt(row[col]);
        if (itemId <= 0) continue;
        const [, slot, part] = /^Item\[(\d+)\]\.Item\[(\d+)\]$/.exec(col);
        const costs = [0, 1, 2].flatMap((index) => {
          const id = asInt(row[`Item[${slot}].ItemCost[${index}]`]);
          const amount = asInt(row[`Item[${slot}].CurrencyCost[${index}]`]);
          const costId = costItemId(asInt(row[`Item[${slot}].CostType[${index}]`]), id);
          if (costId <= 0 || amount <= 0) return [];
          return [{ itemId: costId, name: itemNames.get(costId) ?? `item ${costId}`, amount }];
        });
        const price = costs.map(({ name, amount }) => `${amount}× ${name}`).join(" + ");
        insertSource.run(
          itemId,
          "special_shop",
          price ? `Exchange at ${shopName} for ${price}` : `Available at ${shopName}`,
          JSON.stringify({
            shopId: asInt(row["#"]),
            shopName,
            costs,
            receiveCount: asInt(row[`Item[${slot}].ReceiveCount[${part}]`]) || 1,
          }),
        );
      }
    }
  }

  // --- Recipe reverse index ---
  {
    const data = await loadSheet("Recipe");
    console.log(`  Index Recipe sources (${data.length} recipes)…`);
    for (const row of data) {
      const itemId = asInt(row.ItemResult);
      if (itemId <= 0) continue;
      const amount = asInt(row.AmountResult) || 1;
      const summary = amount > 1 ? `Craftable (recipe yields ${amount})` : "Craftable (recipe)";
      insertSource.run(
        itemId,
        "recipe",
        summary,
        JSON.stringify({
          recipeId: asInt(row["#"]),
          craftType: asInt(row.CraftType),
          amountResult: amount,
          ingredients: [0, 1, 2, 3, 4, 5, 6, 7]
            .map((i) => ({
              itemId: asInt(row[`Ingredient[${i}]`]),
              amount: asInt(row[`AmountIngredient[${i}]`]),
            }))
            .filter((x) => x.itemId > 0),
        }),
      );
    }
  }

  // --- Achievement rewards ---
  {
    const data = await loadSheet("Achievement");
    console.log(`  Index Achievement sources (${data.length} rows)…`);
    for (const row of data) {
      const itemId = asInt(row.Item);
      if (itemId <= 0) continue;
      const name = (row.Name ?? "").trim() || `Achievement#${row["#"]}`;
      insertSource.run(
        itemId,
        "achievement",
        `Achievement reward: ${name}`,
        JSON.stringify({
          achievementId: asInt(row["#"]),
          name,
          description: (row.Description ?? "").trim() || undefined,
        }),
      );
    }
  }

  // --- Gathering ---
  {
    const data = await loadSheet("GatheringItem");
    console.log(`  Index GatheringItem sources (${data.length} rows)…`);
    for (const row of data) {
      const itemId = asInt(row.Item);
      if (itemId <= 0) continue;
      insertSource.run(
        itemId,
        "gathering",
        "Gatherable",
        JSON.stringify({
          gatheringItemId: asInt(row["#"]),
          level: asInt(row.GatheringItemLevel),
        }),
      );
    }
  }

  // --- Collect mounts/minions ---
  console.log(`  Index Collect sources (${collect.sources.length})…`);
  for (const source of collect.sources) {
    if (!source.text) continue;
    insertSource.run(
      source.itemId,
      "collect",
      `${source.type}: ${source.text}`,
      JSON.stringify({
        type: source.type,
        text: source.text,
        relatedType: source.relatedType,
        relatedId: source.relatedId,
        patch: source.patch,
      }),
    );
  }

  insertMeta.run("syncedAt", new Date().toISOString());
  insertMeta.run("locale", "en");
  insertMeta.run(
    "sources",
    JSON.stringify(["xivapi/ffxiv-datamining csv/en", "ffxivcollect.com minions+mounts"]),
  );
  insertMeta.run("sheets", JSON.stringify(["Item", "ItemUICategory", "ClassJobCategory"]));

  db.exec("COMMIT");
  db.close();

  await rename(DB_TMP, DB_PATH);

  console.log(`Game data: ${itemNames.size} items, saved to ${DB_PATH}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
