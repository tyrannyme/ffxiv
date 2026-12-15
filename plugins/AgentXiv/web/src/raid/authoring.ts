import type { EncounterGuide, GuideSection } from "./types";

export function guideSections(
  guide: EncounterGuide,
  kind: GuideSection["kind"],
): readonly GuideSection[] {
  return guide.sections.filter((section) => section.kind === kind);
}
