// Gathers what proves or disproves a raid guide, one folder for each duty:
//   node .claude/skills/update-xiv-facts/guide-proof.mjs <folder to write to> <Action sheet> [guide ...]
// The Action sheet is what "DevHost find <sqpack folder> Action ." prints, saved to a file. Without names it takes all guides.
import { execFileSync } from "node:child_process";
import { existsSync, globSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";
import { setTimeout as wait } from "node:timers/promises";

const CODE = {
  bossmod: "awgil/ffxiv_bossmod",
  reborn: "FFXIV-CombatReborn/BossmodReborn",
  cactbot: "OverlayPlugin/cactbot",
};
const SHAPES = {
  1: "no area",
  2: "circle around the target",
  3: "cone",
  4: "line",
  5: "circle around the caster",
  6: "circle",
  7: "circle on the floor",
  8: "charge in a line",
  10: "donut: the middle is safe",
  11: "cross",
  12: "line",
  13: "cone",
};
const guides = new URL("../../../plugins/AgentXiv/guides/", import.meta.url);

const [folder, sheet, ...names] = process.argv.slice(2);
if (!sheet) throw new Error("Give a folder to write to, and the file with the Action sheet.");

const code = (name) => join(folder, "code", name);
for (const [name, repository] of Object.entries(CODE)) {
  const from = `https://github.com/${repository}`;
  if (!existsSync(code(name)))
    execFileSync("git", ["clone", "--quiet", "--depth", "1", from, code(name)]);
}

const actions = new Map(
  read(sheet)
    .split("\n")
    .map((line) => Object.fromEntries(line.split("\t").map((cell) => cell.split(/=(.*)/su))))
    .map((row) => [Number(row.RowId), row]),
);

// Which files are about which duty: BossMod names its number, and cactbot the zone.
const modules = new Map();
for (const name of ["bossmod", "reborn"])
  for (const file of globSync(join(code(name), "**/*.cs")))
    for (const [, duty] of read(file).matchAll(/GroupID = (\d+)/gu)) add(`${name} ${duty}`, file);
const zones = new Map(
  [...read(join(code("cactbot"), "resources/zone_id.ts")).matchAll(/'?(\w+)'?: (\d+),/gu)].map(
    ([, zone, id]) => [zone, id],
  ),
);
for (const file of globSync(join(code("cactbot"), "ui/raidboss/data/**/*.ts")))
  for (const [, zone] of read(file).matchAll(/ZoneId\.(\w+)/gu))
    add(`cactbot ${zones.get(zone)}`, file);

const slugs = names.length
  ? names
  : globSync("*.json", { cwd: guides }).map((file) => basename(file, ".json"));
for (const slug of slugs.toSorted()) {
  const { duty, guide } = JSON.parse(read(new URL(`${slug}.json`, guides)));
  const to = join(folder, slug);
  mkdirSync(to, { recursive: true });

  const own = find(`bossmod ${duty.cfcId}`);
  const bossmod = withNeighbours(own.length ? own : find(`reborn ${duty.cfcId}`));
  const cactbot = [...new Set(duty.territoryIds.flatMap((id) => find(`cactbot ${id}`)))];
  // The timeline is a text next to the triggers.
  const timelines = cactbot.map((file) => file.replace(/\.ts$/u, ".txt")).filter(existsSync);
  const casts = bossmod.flatMap((file) =>
    [...(/enum AID[^{]*\{(.*?)\n\}/su.exec(read(file))?.[1] ?? "").matchAll(/(\w+) = (\d+)/gu)].map(
      ([, , id]) => Number(id),
    ),
  );
  const known = new Set([
    ...casts,
    ...[...cactbot, ...timelines].flatMap((file) =>
      [...read(file).matchAll(/\b[0-9A-F]{3,4}\b/gu)].map(([id]) => Number.parseInt(id, 16)),
    ),
  ]);
  const cards = guide.sections.flatMap((section) => section.cards);
  const strangers = cards.flatMap((card) =>
    (card.castActionIds ?? [])
      .filter((id) => known.size > 0 && !known.has(id))
      .map((id) => `  ${card.id}: ${describe(id)}`),
  );

  const proof = [
    `${duty.name}: ${duty.expansion}, ${duty.difficulty}, level ${duty.level}`,
    "\nCode about this duty:",
    ...[...bossmod, ...cactbot, ...timelines].map(short),
    "\nCasts in the guide that this code doesn't have. They may be from another difficulty:",
    ...strangers,
    "\nCasts in the guide:",
    ...cards.flatMap((card) => card.castActionIds ?? []).map(describe),
    "\nAll casts in BossMod:",
    ...[...new Set(casts)].map(describe),
  ];
  writeFileSync(join(to, "proof.txt"), `${proof.join("\n")}\n`);

  const page = new URL("https://ffxiv.consolegameswiki.com/mediawiki/api.php");
  page.search = new URLSearchParams({
    action: "parse",
    prop: "wikitext|revid",
    format: "json",
    redirects: "1",
    page: duty.name[0].toUpperCase() + duty.name.slice(1),
  });
  const { parse } = await (await fetch(page, { headers: { "User-Agent": "Mozilla/5.0" } })).json();
  writeFileSync(
    join(to, "wiki.txt"),
    parse ? `${parse.title}, revision ${parse.revid}\n${parse.wikitext["*"]}` : "No page.",
  );
  console.log(
    `${slug}: ${bossmod.length} BossMod, ${cactbot.length} cactbot${parse ? "" : ", no wiki page"}`,
  );
  await wait(500);
}

function describe(id) {
  const row = actions.get(id);
  if (!row) return `${id}: no such action`;
  const { Name = "no name", Cast100ms = 0, CastType = 1, EffectRange = 0, XAxisModifier } = row;
  const width = XAxisModifier ? `, ${XAxisModifier} wide` : "";
  return `${id}: ${Name}, ${Cast100ms / 10} s, ${SHAPES[CastType] ?? `shape ${CastType}`}, ${EffectRange}${width}`;
}

/** A hard fight has a folder of its own with several files. Others share theirs with many duties. */
function withNeighbours(files) {
  const all = files.flatMap((file) =>
    /^(Trial|Dungeon|Raid|Alliance)$/u.test(basename(dirname(file)))
      ? [file]
      : globSync(join(dirname(file), "*.cs")),
  );
  return [...new Set(all)];
}

function add(key, file) {
  modules.set(key, (modules.get(key) ?? new Set()).add(file));
}

function find(key) {
  return [...(modules.get(key) ?? [])];
}

function short(file) {
  return `  ${relative(folder, file)}`;
}

function read(file) {
  return readFileSync(file, "utf8");
}
