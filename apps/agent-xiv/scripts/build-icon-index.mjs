#!/usr/bin/env node
/**
 * Builds the search index for action and status icons from the downloaded game sheets. Only icons whose
 * picture is there are listed. Also checks the hand-written semantic catalog against the sheets, since
 * row numbers can move between patches.
 *
 * Run after sync-game-data.mjs and sync-icons.mjs.
 */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { parseCsv } from "./lib/csv.mjs";
import { APP_ROOT, exists, gameIcon } from "./lib/download.mjs";

const DATA = path.join(APP_ROOT, "data/ffxiv");
const SEMANTIC_CATALOG_PATH = path.join(APP_ROOT, "lib/ffxiv-icons/semantic-catalog.json");
const OUTPUT_PATH = path.join(DATA, "icon-index.json");
const SEMANTIC_SHEETS = ["OnlineStatus", "Item", "ContentType", "MapSymbol"];

await checkSemanticCatalog();

const [actionRows, statusRows, classJobRows, classJobCategoryRows, actionCategoryRows] =
  await Promise.all(
    ["Action", "Status", "ClassJob", "ClassJobCategory", "ActionCategory"].map(readSheet),
  );

const classJobs = new Map(
  classJobRows.map((row) => [
    Number(row["#"]),
    {
      abbreviation: row.Abbreviation,
      name: row.NameEnglish || titleCase(row.Name),
    },
  ]),
);
const jobAbbreviations = new Set(
  classJobRows.map((row) => row.Abbreviation).filter((value) => value.length > 0),
);
const classJobsByAbbreviation = new Map(
  [...classJobs.values()].map((job) => [job.abbreviation, job]),
);
const classJobCategories = new Map(
  classJobCategoryRows.map((row) => [
    Number(row["#"]),
    Object.entries(row)
      .filter(([key, value]) => jobAbbreviations.has(key) && value === "True")
      .map(([key]) => key),
  ]),
);
const actionCategories = new Map(
  actionCategoryRows.map((row) => [Number(row["#"]), clean(row.Name)]),
);
const icons = new Set(
  [...actionRows, ...statusRows].map((row) => positiveInteger(row.Icon)).filter(Boolean),
);
const availableGameIcons = new Map(
  await Promise.all(
    [...icons].map(async (id) => [
      id,
      await exists(path.join(APP_ROOT, "public/icons/ffxiv", gameIcon(id).file)),
    ]),
  ),
);

const entries = [];
for (const row of actionRows) {
  const name = clean(row.Name);
  const iconId = positiveInteger(row.Icon);
  if (!name || !iconId || !availableGameIcons.get(iconId)) continue;

  const job = classJobs.get(Number(row.ClassJob));
  const jobs = classJobCategories.get(Number(row.ClassJobCategory)) ?? [];
  const jobNames = jobs
    .map((abbreviation) => classJobsByAbbreviation.get(abbreviation)?.name)
    .filter(Boolean);
  const category = actionCategories.get(Number(row.ActionCategory));
  const playerAction = row.IsPlayerAction === "True";
  const pvp = row.IsPvP === "True";
  const level = positiveInteger(row.ClassJobLevel);
  entries.push({
    id: `action:${row["#"]}`,
    assetId: `game:${iconId}`,
    kind: "action",
    rowId: Number(row["#"]),
    name,
    ...(job?.abbreviation ? { job: job.abbreviation } : {}),
    ...(job?.name ? { jobName: job.name } : {}),
    ...(jobs.length > 0 ? { jobs } : {}),
    ...(jobNames.length > 0 ? { jobNames } : {}),
    ...(category ? { category } : {}),
    ...(level ? { level } : {}),
    ...(playerAction ? { playerAction: true } : {}),
    ...(pvp ? { pvp: true } : {}),
    aliases: aliasesFor(name),
  });
}

for (const row of statusRows) {
  const name = clean(row.Name);
  const iconId = positiveInteger(row.Icon);
  if (!name || !iconId || !availableGameIcons.get(iconId)) continue;

  entries.push({
    id: `status:${row["#"]}`,
    assetId: `game:${iconId}`,
    kind: "status",
    rowId: Number(row["#"]),
    name,
    ...(clean(row.Description) ? { description: clean(row.Description) } : {}),
    ...(row.CanDispel === "True" ? { dispellable: true } : {}),
    aliases: aliasesFor(name),
  });
}

entries.sort((a, b) => a.id.localeCompare(b.id, "en"));
await writeFile(OUTPUT_PATH, `${JSON.stringify({ schemaVersion: 1, entries })}\n`);
console.log(`Icon index: ${entries.length} actions and statuses.`);

async function checkSemanticCatalog() {
  const { entries: semanticEntries } = JSON.parse(await readFile(SEMANTIC_CATALOG_PATH, "utf8"));
  const iconsBySheet = new Map(
    await Promise.all(
      SEMANTIC_SHEETS.map(async (sheet) => [
        sheet,
        new Map((await readSheet(sheet)).map((row) => [Number(row["#"]), Number(row.Icon)])),
      ]),
    ),
  );
  for (const { id, source } of semanticEntries) {
    const iconId = iconsBySheet.get(source.sheet)?.get(source.rowId);
    if (iconId !== source.iconId) {
      console.warn(
        `${id}: ${source.sheet} row ${source.rowId} now has icon ${iconId ?? "none"}, not ${source.iconId}. Update semantic-catalog.json.`,
      );
    }
  }
}

async function readSheet(name) {
  return parseCsv(await readFile(path.join(DATA, "csv", `${name}.csv`), "utf8"));
}

function clean(value) {
  return String(value ?? "")
    .replaceAll(/\s+/g, " ")
    .trim();
}

function positiveInteger(value) {
  const number = Number(value);
  return Number.isSafeInteger(number) && number > 0 ? number : undefined;
}

function aliasesFor(name) {
  const words = normalize(name).split(" ").filter(Boolean);
  const initialism = words.length > 1 ? words.map((word) => word[0]).join("") : "";
  return initialism.length >= 2 ? [initialism] : [];
}

function normalize(value) {
  return clean(value)
    .normalize("NFKD")
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, " ")
    .trim();
}

function titleCase(value) {
  return clean(value).replace(/\b\w/g, (letter) => letter.toUpperCase());
}
