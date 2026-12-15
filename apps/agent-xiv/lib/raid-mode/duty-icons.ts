import type { DutyCatalogEntry } from "./types";

const DUTY_ICONS = {
  dungeon: "/icons/ffxiv/duties/dungeon.png",
  trial: "/icons/ffxiv/duties/trial.png",
  raid: "/icons/ffxiv/duties/raid.png",
  highEnd: "/icons/ffxiv/duties/high-end-duty.png",
  ultimate: "/icons/ffxiv/duties/ultimate.png",
} as const;

/** Match the familiar Duty/Party Finder category icon players already recognize. */
export function dutyTypeIcon(duty: DutyCatalogEntry) {
  if (duty.difficulty === "ultimate" || duty.contentType === "ultimate") {
    return DUTY_ICONS.ultimate;
  }
  if (
    duty.difficulty === "extreme" ||
    duty.difficulty === "chaotic" ||
    duty.difficulty === "savage"
  ) {
    return DUTY_ICONS.highEnd;
  }
  if (duty.contentType === "trial") return DUTY_ICONS.trial;
  if (duty.contentType === "raid" || duty.contentType === "alliance-raid") {
    return DUTY_ICONS.raid;
  }
  return DUTY_ICONS.dungeon;
}
