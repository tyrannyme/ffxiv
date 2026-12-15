import type { EncounterGuide, GuideCard, GuideCardPlacement, GuideSection } from "./types";

export function guideSections(
  guide: EncounterGuide,
  kind: GuideSection["kind"],
): readonly GuideSection[] {
  return guide.sections.filter((section) => section.kind === kind);
}

export function sectionCards(
  section: GuideSection,
  placement: GuideCardPlacement,
): readonly GuideCard[] {
  return section.cards.filter((card) => card.placement === placement);
}

export function sectionLead(section: GuideSection): GuideCard {
  return sectionCards(section, "lead")[0] ?? section.cards[0];
}
