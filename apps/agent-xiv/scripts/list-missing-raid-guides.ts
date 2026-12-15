#!/usr/bin/env node

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

import { DUTY_CATALOG } from "../lib/raid-mode/catalog";

const root = join(import.meta.dirname, "..");
const guideDir = join(root, "lib", "raid-mode", "guides");
const expansion = readOption("--expansion");
const limit = Number(readOption("--limit") ?? 30);
const authoredIds = new Set<string>();

const guideFiles = (await readdir(guideDir)).filter((file) => file.endsWith(".ts"));
const guideSources = await Promise.all(
  guideFiles.map(async (file) => readFile(join(guideDir, file), "utf8")),
);
for (const source of guideSources) {
  const dutyId = source.match(/\bdutyId: "(cfc:\d+)"/)?.[1];
  if (dutyId) authoredIds.add(dutyId);
}

const scope = expansion
  ? DUTY_CATALOG.filter((duty) => duty.expansion === expansion)
  : DUTY_CATALOG;
const missing = scope.filter((duty) => !authoredIds.has(duty.id));
const byExpansion = Map.groupBy(scope, (duty) => duty.expansion);

for (const [name, duties] of byExpansion) {
  const authored = duties.filter((duty) => authoredIds.has(duty.id)).length;
  console.log(`${name}: ${authored}/${duties.length} authored`);
}

console.log(`\nNext ${Math.min(limit, missing.length)} missing duties:`);
for (const duty of missing.slice(0, limit)) {
  console.log(
    `${duty.id.padEnd(9)} ${duty.contentType.padEnd(13)} ${duty.difficulty.padEnd(8)} ${duty.name}`,
  );
}

function readOption(name: string) {
  const index = process.argv.indexOf(name);
  if (index >= 0) return process.argv[index + 1];
  return process.argv.find((argument) => argument.startsWith(`${name}=`))?.slice(name.length + 1);
}
