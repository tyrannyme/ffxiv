#!/usr/bin/env node
/**
 * Downloads the game's icons into public/icons. They are © SQUARE ENIX, so they are not in the repo.
 *
 * - ffxiv/: action, status, duty and semantic-catalog icons, converted by XIVAPI
 * - raid/actors and raid/markers: job, role, enemy and marker icons, from xivplan
 * - raid/shapes: area-of-effect shapes, from raidplan.io
 *
 * Run after sync-game-data.mjs, which downloads the sheets that name the icons. Files that are already
 * there are skipped; pass --force to download them again.
 */

import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { parseCsv } from "./lib/csv.mjs";
import {
  APP_ROOT,
  download,
  downloadTexture,
  exists,
  forEachLimited,
  gameIcon,
  reportFailures,
} from "./lib/download.mjs";

const ICONS = join(APP_ROOT, "public/icons");
const CSV = join(APP_ROOT, "data/ffxiv/csv");
const XIVPLAN = "https://raw.githubusercontent.com/joelspadin/xivplan/main/public";
const RAIDPLAN = "https://cdn.raidplan.io/game/ffxiv/ability";
const XIVPLAN_FOLDERS = { actors: "actor", markers: "marker" };

// ContentType.Icon values, plus Party Finder's icon for high-end duties.
const DUTY_ICONS = {
  "dungeon.png": 61801,
  "raid.png": 61802,
  "trial.png": 61804,
  "high-end-duty.png": 61806,
  "ultimate.png": 61832,
};

const force = process.argv.includes("--force");

const { assets } = await readJson("lib/raid-mode/generated/raid-assets.json");
const semanticCatalog = await readJson("lib/ffxiv-icons/semantic-catalog.json");

/** @type {{ file: string, get: (file: string) => Promise<void> }[]} */
const jobs = [];

for (const { path } of assets) {
  const [folder, ...rest] = path.replace("/icons/raid/", "").split("/");
  const name = rest.join("/");
  const url =
    folder === "shapes" ? `${RAIDPLAN}/${name}` : `${XIVPLAN}/${XIVPLAN_FOLDERS[folder]}/${name}`;
  jobs.push({ file: join(ICONS, "raid", folder, name), get: (file) => download(url, file) });
}

for (const [name, id] of Object.entries(DUTY_ICONS)) {
  const { texture } = gameIcon(id);
  jobs.push({
    file: join(ICONS, "ffxiv/duties", name),
    get: (file) => downloadTexture(texture, file),
  });
}

const iconIds = new Set(semanticCatalog.entries.map((entry) => entry.source.iconId));
for (const sheet of ["Action", "Status"]) {
  // oxlint-disable-next-line no-await-in-loop
  for (const row of parseCsv(await readFile(join(CSV, `${sheet}.csv`), "utf8"))) {
    if (Number(row.Icon) > 0) iconIds.add(Number(row.Icon));
  }
}
for (const id of iconIds) {
  const { texture, file } = gameIcon(id);
  jobs.push({
    file: join(ICONS, "ffxiv", file),
    get: (target) => downloadTexture(texture, target),
  });
}

let downloaded = 0;
let present = 0;
const failures = await forEachLimited(jobs, async ({ file, get }) => {
  if (!force && (await exists(file))) {
    present += 1;
    return;
  }
  await get(file);
  downloaded += 1;
  if (downloaded % 250 === 0) console.log(`  ${downloaded} downloaded…`);
});

console.log(`Icons: ${downloaded} downloaded, ${present} already present.`);
reportFailures(failures);

/** @param {string} path */
async function readJson(path) {
  return JSON.parse(await readFile(join(APP_ROOT, path), "utf8"));
}
