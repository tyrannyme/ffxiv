#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { access, readFile, readdir } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import { GENERATED_DUTY_CATALOG } from "../lib/raid-mode/generated/duty-catalog";
import { parseCsv } from "./lib/csv.mjs";

/** Reference checkouts, cloned by scripts/prepare-reference-repos.sh at the repository root. */
const REFERENCE_REPOS = join(dirname(fileURLToPath(import.meta.url)), "../../../.repos");

type CsvRow = Record<string, string>;
type Duty = (typeof GENERATED_DUTY_CATALOG)[number];

export function findExactNameRows(rows: CsvRow[], name: string, column = "Singular") {
  const normalized = name.trim().toLocaleLowerCase("en-US");
  return rows.filter((row) => row[column]?.trim().toLocaleLowerCase("en-US") === normalized);
}

type Packet = {
  schemaVersion: 1;
  cfcId: number;
  duty: Duty | null;
  revisions: Record<string, string>;
  route: { path: string; bossNotes: string[] } | null;
  bNpcNameCandidates: Array<{ routeBoss: string; rowIds: string[] }>;
  bossModModules: Array<{
    path: string;
    nameIds: number[];
    aids: Array<{ id: number; symbol: string }>;
  }>;
  actions: Array<{ id: number; name: string; cast100ms: number }>;
  diagnostics: string[];
  boundaries: string[];
};

async function exists(path: string) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

function revision(path: string) {
  try {
    return execFileSync("git", ["-C", path, "rev-parse", "HEAD"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "unavailable (not a git checkout)";
  }
}

async function filesRecursively(path: string): Promise<string[]> {
  const entries = await readdir(path, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const child = join(path, entry.name);
      return entry.isDirectory() ? filesRecursively(child) : [child];
    }),
  );
  return nested.flat();
}

function isRouteFile(
  value: unknown,
): value is { Actions?: Array<{ Name?: string; Note?: string }> } {
  if (typeof value !== "object" || value === null || !("Actions" in value)) return true;
  const actions = value.Actions;
  return (
    actions === undefined ||
    (Array.isArray(actions) &&
      actions.every((action) => typeof action === "object" && action !== null))
  );
}

function parseBossModModule(source: string) {
  const nameIds = [...source.matchAll(/\bNameID\s*=\s*(\d+)/g)].map((match) => Number(match[1]));
  const aids: Array<{ id: number; symbol: string }> = [];
  const enumMatches = source.matchAll(/\benum\s+AID\s*(?::\s*\w+)?\s*\{([\s\S]*?)\}/g);
  for (const enumMatch of enumMatches) {
    for (const member of enumMatch[1].matchAll(
      /\b([A-Za-z_]\w*)\s*=\s*(?:\(\s*uint\s*\)\s*)?(0x[\da-fA-F]+|\d+)/g,
    )) {
      aids.push({ id: Number(member[2]), symbol: member[1] });
    }
  }
  return { nameIds: [...new Set(nameIds)], aids: uniqueAids(aids) };
}

function uniqueAids(aids: Array<{ id: number; symbol: string }>) {
  return aids.filter(
    (aid, index) =>
      aids.findIndex((candidate) => candidate.id === aid.id && candidate.symbol === aid.symbol) ===
      index,
  );
}

export async function buildPacket(cfcId: number, repos = REFERENCE_REPOS): Promise<Packet> {
  const dataRoot = join(repos, "ffxiv-datamining", "csv", "en");
  const autoDutyRoot = join(repos, "AutoDuty", "AutoDuty", "Paths");
  const bossModRoot = join(repos, "BossMod", "BossMod", "Modules");
  const diagnostics: string[] = [];
  const duty = GENERATED_DUTY_CATALOG.find((candidate) => candidate.cfcId === cfcId) ?? null;
  if (!duty) diagnostics.push(`No generated duty-catalog entry for CFC ${cfcId}.`);

  const [bnpcExists, actionExists, routeExists, modulesExist] = await Promise.all([
    exists(join(dataRoot, "BNpcName.csv")),
    exists(join(dataRoot, "Action.csv")),
    exists(autoDutyRoot),
    exists(bossModRoot),
  ]);
  if (!bnpcExists) diagnostics.push("Missing local BNpcName.csv mirror.");
  if (!actionExists) diagnostics.push("Missing local Action.csv mirror.");
  if (!routeExists) diagnostics.push("Missing local AutoDuty Paths mirror.");
  if (!modulesExist) diagnostics.push("Missing local BossMod Modules mirror.");

  let route: Packet["route"] = null;
  if (duty && routeExists) {
    const territory = duty.territoryIds[0];
    const routeFiles = (await readdir(autoDutyRoot))
      .filter((file) => file.startsWith(`(${territory}) `) && file.endsWith(".json"))
      .toSorted();
    if (routeFiles.length === 0) {
      diagnostics.push(`No AutoDuty route named for territory ${territory}.`);
    } else {
      const routePath = join(autoDutyRoot, routeFiles[0]);
      try {
        const parsed: unknown = JSON.parse(await readFile(routePath, "utf8"));
        if (!isRouteFile(parsed)) throw new Error("route JSON does not contain an Actions array");
        const bossNotes = (parsed.Actions ?? [])
          .filter((action) => action.Name === "Boss" && action.Note?.trim())
          .map((action) => action.Note!.trim());
        route = { path: relative(repos, routePath), bossNotes };
        if (routeFiles.length > 1)
          diagnostics.push(
            `Multiple AutoDuty routes matched territory ${territory}; used ${routeFiles[0]}.`,
          );
      } catch (error) {
        diagnostics.push(
          `Could not parse AutoDuty route: ${error instanceof Error ? error.message : String(error)}`,
        );
      }
    }
  }

  const bnpcRows = bnpcExists
    ? parseCsv(await readFile(join(dataRoot, "BNpcName.csv"), "utf8"))
    : [];
  const bNpcNameCandidates = (route?.bossNotes ?? []).map((routeBoss) => ({
    routeBoss,
    rowIds: findExactNameRows(bnpcRows, routeBoss).map((row) => row["#"]),
  }));
  for (const candidate of bNpcNameCandidates)
    if (candidate.rowIds.length === 0)
      diagnostics.push(
        `No exact case-insensitive BNpcName row for AutoDuty boss note ${JSON.stringify(candidate.routeBoss)}.`,
      );

  let bossModModules: Packet["bossModModules"] = [];
  if (modulesExist) {
    const moduleFiles = (await filesRecursively(bossModRoot)).filter((path) =>
      path.endsWith(".cs"),
    );
    const matches = await Promise.all(
      moduleFiles.map(async (path) => {
        const source = await readFile(path, "utf8");
        const attributes = [...source.matchAll(/\[ModuleInfo\(([\s\S]*?)\)\]/g)].map(
          (match) => match[1],
        );
        const matchesCfc = attributes.some(
          (attribute) =>
            /GroupType\s*=\s*BossModuleInfo\.GroupType\.CFC/.test(attribute) &&
            new RegExp(`GroupID\\s*=\\s*${cfcId}\\b`).test(attribute),
        );
        if (!matchesCfc) return null;
        const parsed = parseBossModModule(source);
        return { path: relative(repos, path), nameIds: parsed.nameIds, aids: parsed.aids };
      }),
    );
    bossModModules = matches
      .filter((match): match is NonNullable<typeof match> => match !== null)
      .toSorted((a, b) => a.path.localeCompare(b.path));
    if (bossModModules.length === 0)
      diagnostics.push(`No BossMod CFC module files matched GroupID ${cfcId}.`);
  }

  const actionRows = actionExists
    ? parseCsv(await readFile(join(dataRoot, "Action.csv"), "utf8"))
    : [];
  const actionById = new Map(actionRows.map((row) => [Number(row["#"]), row]));
  const actionIds = [
    ...new Set(bossModModules.flatMap((module) => module.aids.map((aid) => aid.id))),
  ].toSorted((a, b) => a - b);
  const actions = actionIds.map((id) => {
    const row = actionById.get(id);
    if (!row) diagnostics.push(`AID ${id} was not found in local Action.csv.`);
    return { id, name: row?.Name ?? "", cast100ms: Number(row?.Cast100ms ?? 0) };
  });

  return {
    schemaVersion: 1,
    cfcId,
    duty,
    revisions: {
      "ffxiv-datamining": revision(join(repos, "ffxiv-datamining")),
      AutoDuty: revision(join(repos, "AutoDuty")),
      BossMod: revision(join(repos, "BossMod")),
    },
    route,
    bNpcNameCandidates,
    bossModModules,
    actions,
    diagnostics,
    boundaries: [
      "This packet cannot establish Duty Information objective indexes.",
      "This packet cannot establish live cast visibility or whether a cast is a useful player cue.",
      "This packet cannot establish current practitioner truth.",
      "This packet cannot establish arena orientation.",
      "This packet cannot establish editorial priority.",
      "BossMod OIDs and BNpcBase IDs are not BNpcName row IDs and are intentionally not substituted here.",
    ],
  };
}

function markdown(packet: Packet) {
  const duty = packet.duty;
  const lines = [`# Raid Mode authoring packet: CFC ${packet.cfcId}`, "", "## Duty identity", ""];
  lines.push(
    duty
      ? `- ${duty.name} (${duty.id}); territory ${duty.territoryIds.join(", ")}; ${duty.contentType}/${duty.difficulty}; level ${duty.level}${duty.itemLevel ? `; iLvl ${duty.itemLevel}` : ""}${duty.bannerImageId ? `; banner ${duty.bannerImageId}` : ""}`
      : "- No generated catalog identity.",
  );
  lines.push(
    "",
    "## Local revisions",
    "",
    ...Object.entries(packet.revisions).map(([name, value]) => `- ${name}: \`${value}\``),
  );
  lines.push("", "## AutoDuty route", "", packet.route ? `- \`${packet.route.path}\`` : "- None.");
  if (packet.route)
    lines.push(
      ...packet.route.bossNotes.map((note, index) => `${index + 1}. Name: Boss; Note: ${note}`),
    );
  lines.push(
    "",
    "## Exact BNpcName candidates",
    "",
    ...packet.bNpcNameCandidates.map(
      (candidate) =>
        `- ${candidate.routeBoss}: ${candidate.rowIds.length ? candidate.rowIds.join(", ") : "none"}`,
    ),
  );
  lines.push(
    "",
    "## BossMod CFC modules",
    "",
    ...(packet.bossModModules.length
      ? packet.bossModModules.flatMap((module) => [
          `- \`${module.path}\`; NameID: ${module.nameIds.join(", ") || "none"}; AID: ${module.aids.map((aid) => `${aid.symbol}=${aid.id}`).join(", ") || "none"}`,
        ])
      : ["- None."]),
  );
  lines.push(
    "",
    "## Parsed Action data",
    "",
    "| AID | Name | Cast100ms |",
    "| ---: | --- | ---: |",
    ...packet.actions.map(
      (action) => `| ${action.id} | ${action.name || "(missing)"} | ${action.cast100ms} |`,
    ),
  );
  lines.push(
    "",
    "## Diagnostics",
    "",
    ...(packet.diagnostics.length
      ? packet.diagnostics.map((diagnostic) => `- ${diagnostic}`)
      : ["- None."]),
  );
  lines.push("", "## Boundaries", "", ...packet.boundaries.map((boundary) => `- ${boundary}`), "");
  return lines.join("\n");
}

async function main() {
  const args = process.argv.slice(2);
  const cfc = readOption(args, "--cfc");
  const format = readOption(args, "--format") ?? "md";
  const output = readOption(args, "--out");
  if (!cfc || !/^\d+$/.test(cfc) || !["md", "json"].includes(format))
    throw new Error("Usage: pnpm guides:packet -- --cfc <id> [--format md|json] [--out <path>]");
  const packet = await buildPacket(Number(cfc));
  const result = format === "json" ? `${JSON.stringify(packet, null, 2)}\n` : markdown(packet);
  if (output) await import("node:fs/promises").then(({ writeFile }) => writeFile(output, result));
  else process.stdout.write(result);
}

function readOption(args: string[], name: string) {
  const index = args.indexOf(name);
  return index >= 0
    ? args[index + 1]
    : args.find((argument) => argument.startsWith(`${name}=`))?.slice(name.length + 1);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1])
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
