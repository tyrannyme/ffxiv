import type { DutyCatalogEntry } from "./types";

/**
 * Duty Finder banners are mirrored locally by CFC identity. Runtime-generated
 * duties can omit the optional image ID and retain the complete text UI.
 */
export function dutyBannerPath(duty: DutyCatalogEntry): string | undefined {
  if (!duty.bannerImageId) return undefined;
  return `/images/raid-mode/duties/cfc-${duty.cfcId}.png`;
}
