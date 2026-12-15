import type { DutyCatalogEntry, DutyDifficulty, DutyId } from "./types";
import { GENERATED_DUTY_CATALOG } from "./generated/duty-catalog";

export const DUTY_CATALOG = GENERATED_DUTY_CATALOG satisfies readonly DutyCatalogEntry[];

export const DEFAULT_DUTY_ID: DutyId = "cfc:825";

export function getDutyById(id: string | null | undefined): DutyCatalogEntry | undefined {
  return DUTY_CATALOG.find((duty) => duty.id === id);
}

function getDutyByCfcId(cfcId: number | null | undefined): DutyCatalogEntry | undefined {
  return DUTY_CATALOG.find((duty) => duty.cfcId === cfcId);
}

export function getDutyByLocation(
  location: string | null | undefined,
): DutyCatalogEntry | undefined {
  const normalized = location?.trim().toLocaleLowerCase();
  if (!normalized) return undefined;
  return DUTY_CATALOG.find((duty) => duty.name.toLocaleLowerCase() === normalized);
}

/**
 * Preserve the game's stable CFC identity even before a duty has a local catalog row.
 * This is intentionally sparse: authoring/generation can enrich it later without
 * blocking the live duty from becoming Raid Mode's current selection.
 */
export function liveDutyCatalogEntry(
  cfcId: number | null | undefined,
  name: string | null | undefined,
): DutyCatalogEntry | undefined {
  if (!cfcId) return undefined;
  const known = getDutyByCfcId(cfcId);
  if (known) return known;

  const liveName = capitalizeDutyName(name?.trim() || `Duty #${cfcId}`);
  return {
    schemaVersion: 1,
    id: `cfc:${cfcId}`,
    cfcId,
    territoryIds: [],
    name: liveName,
    expansion: "Current duty",
    contentType: "other",
    difficulty: difficultyFromName(liveName),
  };
}

function difficultyFromName(name: string): DutyDifficulty {
  const normalized = name.toLocaleLowerCase("en");
  if (normalized.includes("(ultimate)")) return "ultimate";
  if (normalized.includes("(savage)")) return "savage";
  if (normalized.includes("(chaotic)")) return "chaotic";
  if (normalized.includes("(extreme)")) return "extreme";
  if (normalized.includes("(hard)")) return "hard";
  return "normal";
}

function capitalizeDutyName(name: string) {
  return name.length > 0 ? `${name[0].toLocaleUpperCase("en")}${name.slice(1)}` : name;
}
