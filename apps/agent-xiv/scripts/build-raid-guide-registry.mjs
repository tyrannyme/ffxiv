#!/usr/bin/env node

import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const GUIDE_DIR = join(ROOT, "lib", "raid-mode", "guides");
const CATALOG_PATH = join(ROOT, "lib", "raid-mode", "generated", "duty-catalog.ts");
const OUT_PATH = join(ROOT, "lib", "raid-mode", "guides.ts");
const check = process.argv.includes("--check");

const catalogSource = await readFile(CATALOG_PATH, "utf8");
const dutyOrder = new Map(
  [...catalogSource.matchAll(/\bcfcId: (\d+),/g)].map((match, index) => [Number(match[1]), index]),
);
const guideFiles = (await readdir(GUIDE_DIR)).filter((file) => file.endsWith(".ts"));
const guides = await Promise.all(
  guideFiles.map(async (file) => {
    const source = await readFile(join(GUIDE_DIR, file), "utf8");
    const exportName = source.match(/export const ([A-Z][A-Z0-9_]*_GUIDE)\s*=/)?.[1];
    const cfcId = Number(source.match(/\bdutyId: "cfc:(\d+)"/)?.[1]);
    if (!exportName || !cfcId) {
      throw new Error(`${file} must export one *_GUIDE constant with a cfc dutyId.`);
    }
    if (!dutyOrder.has(cfcId)) throw new Error(`${file} uses out-of-scope CFC ${cfcId}.`);
    return { cfcId, exportName, slug: file.slice(0, -3) };
  }),
);

guides.sort((left, right) => dutyOrder.get(left.cfcId) - dutyOrder.get(right.cfcId));
const duplicates = Map.groupBy(guides, (guide) => guide.cfcId);
for (const [cfcId, matches] of duplicates) {
  if (matches.length > 1) throw new Error(`Multiple guide files use CFC ${cfcId}.`);
}

const imports = guides
  .map((guide) => `import { ${guide.exportName} } from "./guides/${guide.slug}";`)
  .join("\n");
const entries = guides
  .map((guide) => `  [${guide.exportName}.dutyId, ${guide.exportName}],`)
  .join("\n");
const output = `${imports}\nimport { encounterGuideSchema } from "./schema";\nimport type { DutyId, EncounterGuide } from "./types";\n\nconst GUIDES: ReadonlyMap<DutyId, EncounterGuide> = new Map<DutyId, EncounterGuide>([\n${entries}\n]);\n\nexport function getGuideForDuty(dutyId: DutyId): EncounterGuide | undefined {\n  return GUIDES.get(dutyId);\n}\n\nexport function validateGuide(guide: EncounterGuide) {\n  return encounterGuideSchema.safeParse(guide);\n}\n\nexport function validateAllGuides() {\n  return [...GUIDES.values()].map((guide) => ({\n    id: guide.id,\n    result: validateGuide(guide),\n  }));\n}\n`;

const current = await readFile(OUT_PATH, "utf8").catch(() => "");
if (check) {
  if (current !== output) {
    console.error("Raid guide registry is stale. Run pnpm guides:registry.");
    process.exitCode = 1;
  } else {
    console.log(`Raid guide registry is current (${guides.length} guides).`);
  }
} else {
  await writeFile(OUT_PATH, output);
  console.log(`Wrote ${guides.length} guides to ${OUT_PATH}`);
}
