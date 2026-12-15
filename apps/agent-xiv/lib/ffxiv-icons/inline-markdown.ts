import { resolveFfxivIconAsset } from "./assets";

// A same-origin URL-shaped token survives Markdown URL hardening. Nothing serves this namespace:
// the assistant image component intercepts it and resolves it against the local icon catalog.
const INLINE_FFXIV_ICON_PREFIX = "/ffxiv-icon/";
const INLINE_FFXIV_ICON_MARKDOWN = /!\[[^\]\r\n]*\]\(\/ffxiv-icon\/[^)\s]+\)/gu;

export function inlineFfxivIconMarkdown(assetId: string) {
  return `![](${INLINE_FFXIV_ICON_PREFIX}${encodeURIComponent(assetId)})`;
}

export function isInlineFfxivIconUrl(value: string) {
  return value.startsWith(INLINE_FFXIV_ICON_PREFIX);
}

export function parseInlineFfxivIconUrl(value: string) {
  if (!isInlineFfxivIconUrl(value)) return undefined;
  const encodedAssetId = value.slice(INLINE_FFXIV_ICON_PREFIX.length);
  if (
    !encodedAssetId ||
    encodedAssetId.includes("/") ||
    encodedAssetId.includes("?") ||
    encodedAssetId.includes("#")
  ) {
    return undefined;
  }
  let assetId: string;
  try {
    assetId = decodeURIComponent(encodedAssetId);
  } catch {
    return undefined;
  }
  return resolveFfxivIconAsset(assetId)?.id;
}

export function stripInlineFfxivIconMarkdown(value: string) {
  return value
    .replace(INLINE_FFXIV_ICON_MARKDOWN, "")
    .replaceAll(/ {2,}/g, " ")
    .replaceAll(/^ +/gm, "");
}
