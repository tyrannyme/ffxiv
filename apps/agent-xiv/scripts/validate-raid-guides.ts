import { statSync } from "node:fs";
import { resolve } from "node:path";

import { createJiti } from "jiti";

import { getRaidGuideContract } from "../lib/raid-mode/contract";
import { encounterGuideSchema } from "../lib/raid-mode/schema";

const jiti = createJiti(import.meta.url, { interopDefault: false });

function getOption(name: string): string | undefined {
  const cliArguments = process.argv.slice(2);
  const index = cliArguments.indexOf(name);

  if (index >= 0) return cliArguments[index + 1];
  return cliArguments.find((argument) => argument.startsWith(`${name}=`))?.slice(name.length + 1);
}

function hasOption(name: string) {
  return process.argv
    .slice(2)
    .some((argument) => argument === name || argument.startsWith(`${name}=`));
}

function formatSchemaErrors(issues: { path: PropertyKey[]; message: string }[]) {
  for (const issue of issues) {
    const path = issue.path.length > 0 ? issue.path.join(".") : "guide";
    console.error(`  ${path}: ${issue.message}`);
  }
}

function isGuideObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getGuideExport(
  moduleExports: Record<string, unknown>,
): Record<string, unknown> | undefined {
  if (isGuideObject(moduleExports.default)) return moduleExports.default;

  if ("schemaVersion" in moduleExports || "id" in moduleExports || "dutyId" in moduleExports) {
    return moduleExports;
  }

  const objectExports = Object.entries(moduleExports).filter(([, value]) => isGuideObject(value));
  const guideExports = objectExports.filter(
    ([name]) => name === "GUIDE" || name.endsWith("_GUIDE"),
  );
  const candidates = guideExports.length > 0 ? guideExports : objectExports;
  const uniqueCandidates = [...new Map(candidates.map(([, value]) => [value, value])).values()];

  if (uniqueCandidates.length === 1) return uniqueCandidates[0];

  if (uniqueCandidates.length === 0) {
    console.error(
      "  Expected a default export, a *_GUIDE named export, or exactly one object export.",
    );
  } else {
    console.error(
      `  Found multiple possible guide exports: ${candidates.map(([name]) => name).join(", ")}.`,
    );
  }

  return undefined;
}

function hasValidateAllGuides(
  value: unknown,
): value is { validateAllGuides: typeof import("../lib/raid-mode/guides").validateAllGuides } {
  return isGuideObject(value) && typeof value.validateAllGuides === "function";
}

function validateFile(fileArgument: string) {
  const filePath = resolve(process.cwd(), fileArgument);

  try {
    if (!statSync(filePath).isFile()) {
      console.error(`✗ ${fileArgument}: not a file`);
      process.exitCode = 1;
      return;
    }
  } catch {
    console.error(`✗ ${fileArgument}: file not found`);
    process.exitCode = 1;
    return;
  }

  let moduleExports: unknown;
  try {
    moduleExports = jiti(filePath);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`✗ ${fileArgument}: could not load module\n  ${message}`);
    process.exitCode = 1;
    return;
  }

  if (!isGuideObject(moduleExports)) {
    console.error(`✗ ${fileArgument}: module did not export a guide object`);
    process.exitCode = 1;
    return;
  }

  const guide = getGuideExport(moduleExports);
  if (!guide) {
    console.error(`✗ ${fileArgument}: could not identify one guide export`);
    process.exitCode = 1;
    return;
  }

  const result = encounterGuideSchema.safeParse(guide);
  if (result.success) {
    console.log(`✓ ${fileArgument} (${result.data.id})`);
    return;
  }

  console.error(`✗ ${fileArgument}`);
  formatSchemaErrors(result.error.issues);
  process.exitCode = 1;
}

const contract = getRaidGuideContract();
if (contract.artifactJsonSchema.type !== "object") {
  console.error("✗ Portable raid guide contract did not produce an object JSON Schema.");
  process.exitCode = 1;
} else {
  console.log(`✓ portable artifact contract v${contract.contractVersion}`);
}

const fileArgument = getOption("--file");

if (hasOption("--file") && !fileArgument) {
  console.error("✗ --file requires a guide module path");
  process.exitCode = 1;
} else if (fileArgument) {
  validateFile(fileArgument);
} else {
  const guidesModule: unknown = jiti("../lib/raid-mode/guides");
  if (!hasValidateAllGuides(guidesModule)) {
    throw new TypeError("Raid guide registry does not export validateAllGuides().");
  }
  const results = guidesModule.validateAllGuides();
  let failed = false;

  for (const { id, result } of results) {
    if (result.success) {
      console.log(`✓ ${id}`);
      continue;
    }

    failed = true;
    console.error(`✗ ${id}`);
    formatSchemaErrors(result.error.issues);
  }

  if (failed) process.exitCode = 1;
}
