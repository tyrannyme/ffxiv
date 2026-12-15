import { createHash } from "node:crypto";

import { generativeUiCatalog, normalizeGenerativeUiSpec, type GenerativeUiSpec } from "./catalog";
import { isFfxivIconRelevantToLabel, isKnownFfxivIconAssetId } from "../ffxiv-icons/search";

export function prepareGenerativeUiDraft(summary: string, spec: GenerativeUiSpec) {
  const validation = generativeUiCatalog.validate(spec);
  if (!validation.success || validation.data === undefined) {
    throw new Error("The draft does not match the Agent XIV UI catalog's spec structure.");
  }

  const normalized = normalizeGenerativeUiSpec(validation.data);
  if (normalized.issues.length > 0) {
    throw new Error(`Fix this UI draft before presenting it: ${normalized.issues.join("; ")}`);
  }

  for (const reference of iconReferences(normalized.spec)) {
    if (!isKnownFfxivIconAssetId(reference.assetId)) {
      throw new Error(
        `${reference.elementKey} references unknown FFXIV icon assetId “${reference.assetId}”. Call search_ffxiv_icons and copy a returned assetId exactly.`,
      );
    }
    if (
      reference.label !== undefined &&
      !isFfxivIconRelevantToLabel(reference.assetId, reference.label)
    ) {
      throw new Error(
        `${reference.elementKey} pairs “${reference.label}” with an unrelated FFXIV icon. Search that exact visible name and choose one of its top matching results.`,
      );
    }
  }

  return {
    receipt: createReceipt(summary, normalized.spec),
    spec: normalized.spec,
  };
}

function createReceipt(summary: string, spec: GenerativeUiSpec) {
  const digest = createHash("sha256").update(stableStringify({ summary, spec })).digest("hex");
  return `ui-v1:${digest}`;
}

function stableStringify(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (value !== null && typeof value === "object") {
    // Object.entries creates a fresh array; sorting it cannot mutate caller-owned data.
    // oxlint-disable-next-line unicorn/no-array-sort
    return `{${Object.entries(value as Record<string, unknown>)
      .toSorted(([left], [right]) => left.localeCompare(right, "en"))
      .map(([key, child]) => `${JSON.stringify(key)}:${stableStringify(child)}`)
      .join(",")}}`;
  }
  return JSON.stringify(value);
}

function iconReferences(spec: GenerativeUiSpec) {
  const references: Array<{ assetId: string; elementKey: string; label?: string }> = [];
  for (const [elementKey, element] of Object.entries(spec.elements)) {
    if (element.type === "Icon") {
      const props = element.props as { assetId?: unknown; label?: unknown };
      if (typeof props.assetId === "string") {
        references.push({
          assetId: props.assetId,
          elementKey,
          ...(typeof props.label === "string" ? { label: props.label } : {}),
        });
      }
      continue;
    }
    if (element.type === "Card") {
      const props = element.props as { iconAssetId?: unknown; title?: unknown };
      if (typeof props.iconAssetId === "string") {
        references.push({
          assetId: props.iconAssetId,
          elementKey,
          ...(typeof props.title === "string" ? { label: props.title } : {}),
        });
      }
      continue;
    }
    if (element.type === "Comparison") {
      const props = element.props as {
        options?: Array<{ icon?: { assetId?: unknown }; title?: unknown }>;
      };
      for (const option of props.options ?? []) {
        if (typeof option.icon?.assetId === "string") {
          references.push({
            assetId: option.icon.assetId,
            elementKey,
            ...(typeof option.title === "string" ? { label: option.title } : {}),
          });
        }
      }
      continue;
    }
    if (element.type === "VisualList") {
      const props = element.props as {
        items?: Array<{ icon?: { assetId?: unknown }; title?: unknown }>;
      };
      for (const item of props.items ?? []) {
        if (typeof item.icon?.assetId === "string") {
          references.push({
            assetId: item.icon.assetId,
            elementKey,
            ...(typeof item.title === "string" ? { label: item.title } : {}),
          });
        }
      }
      continue;
    }
    if (element.type === "AbilityGuide") {
      const props = element.props as {
        entries?: Array<{ icon?: { assetId?: unknown }; title?: unknown }>;
      };
      for (const item of props.entries ?? []) {
        if (typeof item.icon?.assetId === "string") {
          references.push({
            assetId: item.icon.assetId,
            elementKey,
            ...(typeof item.title === "string" ? { label: item.title } : {}),
          });
        }
      }
      continue;
    }
    if (element.type === "Steps") {
      const props = element.props as { items?: Array<{ icon?: { assetId?: unknown } }> };
      for (const item of props.items ?? []) {
        if (typeof item.icon?.assetId === "string") {
          references.push({ assetId: item.icon.assetId, elementKey });
        }
      }
    }
  }
  return references;
}
