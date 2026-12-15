#!/usr/bin/env node
/**
 * Describes the downloaded raid icons (size, label, search tags) in lib/raid-mode/generated, so the app
 * knows them even when the pictures are missing. Run it after adding or removing an icon.
 */

import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, "..");
const ASSET_ROOT = path.join(ROOT, "public/icons/raid");
const MANIFEST_PATH = path.join(ROOT, "lib/raid-mode/generated/raid-assets.json");
const TYPES_PATH = path.join(ROOT, "lib/raid-mode/generated/raid-asset-ids.ts");

const JOBS = {
  AST: ["Astrologian", "healer", "pure-healer"],
  BLM: ["Black Mage", "dps", "caster", "magic-ranged"],
  BLU: ["Blue Mage", "dps", "caster", "limited-job"],
  BRD: ["Bard", "dps", "physical-ranged"],
  BST: ["Beastmaster", "dps", "limited-job"],
  DNC: ["Dancer", "dps", "physical-ranged"],
  DRG: ["Dragoon", "dps", "melee"],
  DRK: ["Dark Knight", "tank"],
  GNB: ["Gunbreaker", "tank"],
  MCH: ["Machinist", "dps", "physical-ranged"],
  MNK: ["Monk", "dps", "melee"],
  NIN: ["Ninja", "dps", "melee"],
  PCT: ["Pictomancer", "dps", "caster", "magic-ranged"],
  PLD: ["Paladin", "tank"],
  RDM: ["Red Mage", "dps", "caster", "magic-ranged"],
  RPR: ["Reaper", "dps", "melee"],
  SAM: ["Samurai", "dps", "melee"],
  SCH: ["Scholar", "healer", "barrier-healer"],
  SGE: ["Sage", "healer", "barrier-healer"],
  SMN: ["Summoner", "dps", "caster", "magic-ranged"],
  VPR: ["Viper", "dps", "melee"],
  WAR: ["Warrior", "tank"],
  WHM: ["White Mage", "healer", "pure-healer"],
};

const CUE_ALIASES = {
  adds: ["actor:enemy2", "actor:enemy3"],
  boss: ["actor:enemy1"],
  cleave: ["shape:ff-wedge", "shape:ff-pie", "shape:ff-half"],
  donut: ["shape:ff-donut", "shape:ff-ring"],
  gaze: ["marker:eye"],
  knockback: ["shape:ff-knock"],
  lane: ["marker:crosshairs", "shape:ff-stackline"],
  "line-stack": ["shape:ff-stackline", "shape:ff-stack"],
  proximity: ["marker:proximity", "shape:ff-area-prox", "shape:ff-player-prox"],
  push: ["shape:ff-push"],
  raidwide: ["shape:ff-ring", "shape:ff-circle"],
  sequence: ["marker:attack1", "marker:attack2", "marker:attack3"],
  spread: ["marker:target_red", "marker:target_crosshairs"],
  stack: ["shape:ff-stack", "marker:plus"],
  tankbuster: ["marker:tankbuster"],
  waymarks: [
    "marker:waymark_1",
    "marker:waymark_2",
    "marker:waymark_3",
    "marker:waymark_4",
    "marker:waymark_a",
    "marker:waymark_b",
    "marker:waymark_c",
    "marker:waymark_d",
  ],
};

if (process.argv.includes("--search")) {
  const marker = process.argv.indexOf("--search");
  const query = process.argv
    .slice(marker + 1)
    .filter((value) => value !== "--")
    .join(" ")
    .trim()
    .toLowerCase();
  if (!query) fail("Pass a search term after --search.");
  await searchManifest(query);
} else {
  const manifest = await buildManifest();
  await writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
  await writeFile(TYPES_PATH, renderTypes(manifest));
  console.log(
    `Wrote ${relativePath(MANIFEST_PATH)} and ${relativePath(TYPES_PATH)} (${manifest.assets.length} assets).`,
  );
}

async function buildManifest() {
  const assets = [];
  for (const kind of ["actors", "markers", "shapes"]) {
    const root = path.join(ASSET_ROOT, kind);
    const files = await walk(root);
    for (const file of files) assets.push(await describeAsset(kind, file));
  }
  assets.toSorted((a, b) => a.id.localeCompare(b.id));

  const ids = new Set(assets.map((asset) => asset.id));
  for (const [cue, candidates] of Object.entries(CUE_ALIASES)) {
    for (const id of candidates) {
      if (!ids.has(id)) fail(`Cue alias ${cue} references missing asset ${id}.`);
    }
  }

  return {
    schemaVersion: 1,
    sourceRoot: "/icons/raid",
    cueAliases: CUE_ALIASES,
    assets,
  };
}

async function describeAsset(folder, file) {
  const relative = path.relative(path.join(ASSET_ROOT, folder), file).replaceAll("\\", "/");
  const extension = path.extname(relative).slice(1).toLowerCase();
  const stem = relative.slice(0, -(extension.length + 1));
  const kind = folder === "actors" ? "actor" : folder === "markers" ? "marker" : "shape";
  const id = `${kind}:${stem.replaceAll("/", ":")}`;
  const dimensions = await readDimensions(file, extension);
  const metadata = describeSemantics(kind, stem);

  return {
    id,
    kind,
    label: metadata.label,
    path: `/icons/raid/${folder}/${relative}`,
    format: extension,
    width: dimensions.width,
    height: dimensions.height,
    tags: [...new Set([kind, ...metadata.tags])].toSorted((a, b) => a.localeCompare(b)),
  };
}

function describeSemantics(kind, stem) {
  const leaf = stem.split("/").at(-1) ?? stem;
  if (kind === "actor") {
    const job = JOBS[leaf];
    if (job) return { label: job[0], tags: [leaf.toLowerCase(), "job", ...job.slice(1)] };
    if (/^enemy[123]$/.test(leaf)) {
      return {
        label: `Generic Enemy ${leaf.at(-1)}`,
        tags: ["enemy", "generic", leaf === "enemy1" ? "boss" : "add"],
      };
    }
    return { label: titleCase(leaf), tags: tokenize(leaf) };
  }

  if (kind === "shape") {
    const name = leaf.replace(/^ff-/, "");
    return { label: `${titleCase(name)} AOE`, tags: ["aoe", ...tokenize(name)] };
  }

  const tags = tokenize(stem);
  if (leaf.startsWith("waymark_")) tags.push("waymark", "arena-marker");
  if (/^(attack|bind|ignore|limit)\d+$/.test(leaf)) tags.push("party-marker", "numbered");
  if (leaf.startsWith("target_")) tags.push("target-marker");
  if (leaf.startsWith("shape_")) tags.push("party-marker", "shape");
  if (stem.startsWith("ultimate/")) tags.push("ultimate", "party-marker");
  return { label: titleCase(stem.replaceAll("/", " ")), tags };
}

async function readDimensions(file, extension) {
  const bytes = await readFile(file);
  if (extension === "png") {
    if (bytes.toString("ascii", 1, 4) !== "PNG") fail(`Invalid PNG: ${relativePath(file)}`);
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  }
  if (extension === "svg") {
    const source = bytes.toString("utf8", 0, Math.min(bytes.length, 2048));
    const viewBox = source.match(/viewBox=["'][-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)["']/);
    const width = source.match(/\bwidth=["']([\d.]+)(?:px)?["']/);
    const height = source.match(/\bheight=["']([\d.]+)(?:px)?["']/);
    return {
      width: Number(viewBox?.[1] ?? width?.[1] ?? 0),
      height: Number(viewBox?.[2] ?? height?.[1] ?? 0),
    };
  }
  return fail(`Unsupported asset format: ${relativePath(file)}`);
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries.toSorted((a, b) => a.name.localeCompare(b.name))) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(target)));
    else if (/\.(?:png|svg)$/i.test(entry.name)) files.push(target);
  }
  return files;
}

function renderTypes(manifest) {
  const assetIds = manifest.assets.map((asset) => `  ${JSON.stringify(asset.id)},`).join("\n");
  const cues = Object.keys(manifest.cueAliases)
    .toSorted()
    .map((cue) => `  ${JSON.stringify(cue)},`)
    .join("\n");
  return `// Generated by scripts/build-raid-asset-manifest.mjs. Do not edit.\n\nexport const RAID_ASSET_IDS = [\n${assetIds}\n] as const;\n\nexport type RaidAssetId = (typeof RAID_ASSET_IDS)[number];\n\nexport const RAID_ASSET_CUES = [\n${cues}\n] as const;\n\nexport type RaidAssetCue = (typeof RAID_ASSET_CUES)[number];\n`;
}

async function searchManifest(query) {
  const manifest = JSON.parse(await readFile(MANIFEST_PATH, "utf8"));
  const aliasMatches = Object.entries(manifest.cueAliases).filter(([cue]) =>
    cue.toLowerCase().includes(query),
  );
  const aliasIds = new Set(aliasMatches.flatMap(([, ids]) => ids));
  const matches = manifest.assets.filter((asset) =>
    [asset.id, asset.label, asset.path, ...asset.tags].some((value) =>
      value.toLowerCase().includes(query),
    ),
  );
  for (const asset of manifest.assets) {
    if (aliasIds.has(asset.id) && !matches.includes(asset)) matches.push(asset);
  }
  matches.toSorted((a, b) => a.id.localeCompare(b.id));

  if (matches.length === 0) {
    console.log(`No raid assets match “${query}”.`);
    return;
  }
  for (const asset of matches) {
    const cues = aliasMatches
      .filter(([, ids]) => ids.includes(asset.id))
      .map(([cue]) => cue)
      .join(", ");
    console.log(
      [asset.id.padEnd(28), asset.path.padEnd(52), asset.label, cues ? `cues=${cues}` : null]
        .filter(Boolean)
        .join("  "),
    );
  }
}

function tokenize(value) {
  return value
    .replaceAll(/[/_-]+/g, " ")
    .replaceAll(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
}

function titleCase(value) {
  return tokenize(value)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function relativePath(file) {
  return path.relative(ROOT, file).replaceAll("\\", "/");
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
