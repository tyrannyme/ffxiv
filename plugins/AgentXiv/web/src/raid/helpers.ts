import type { Now } from "./game";
import type { DutyCatalogEntry, GuideCard, PlayerRole } from "./types";

/** The numbers of the jobs in the game. Their icons are 62100 and up. */
const JOBS: Readonly<Record<string, { id: number; role: PlayerRole }>> = {
  PLD: { id: 19, role: "tank" },
  MNK: { id: 20, role: "melee" },
  WAR: { id: 21, role: "tank" },
  DRG: { id: 22, role: "melee" },
  BRD: { id: 23, role: "ranged" },
  WHM: { id: 24, role: "healer" },
  BLM: { id: 25, role: "caster" },
  SMN: { id: 27, role: "caster" },
  SCH: { id: 28, role: "healer" },
  NIN: { id: 30, role: "melee" },
  MCH: { id: 31, role: "ranged" },
  DRK: { id: 32, role: "tank" },
  AST: { id: 33, role: "healer" },
  SAM: { id: 34, role: "melee" },
  RDM: { id: 35, role: "caster" },
  BLU: { id: 36, role: "caster" },
  GNB: { id: 37, role: "tank" },
  DNC: { id: 38, role: "ranged" },
  RPR: { id: 39, role: "melee" },
  SGE: { id: 40, role: "healer" },
  VPR: { id: 41, role: "melee" },
  PCT: { id: 42, role: "caster" },
};

export const roleOf = (now: Now | undefined) => (now?.job ? JOBS[now.job]?.role : undefined);
export const jobIcon = (now: { job: string | null } | undefined) =>
  now?.job && JOBS[now.job] ? `/game/icon/${62_100 + JOBS[now.job].id}.png` : undefined;

const ROLE_LABELS: Readonly<Record<PlayerRole, string>> = {
  caster: "Caster",
  healer: "Healer",
  melee: "Melee",
  ranged: "Physical ranged",
  tank: "Tank",
};
export const roleLabel = (role: PlayerRole) => ROLE_LABELS[role];

export function describePlayer(now: Now | undefined) {
  if (!now) return "No character in the game";
  const role = roleOf(now);
  const job = [now.job, now.level].filter(Boolean).join(" ");
  return [role && roleLabel(role), job].filter(Boolean).join(" · ");
}

export function cardLabel(card: GuideCard) {
  if (card.type === "lead" || card.type === "mechanic") return card.mechanicName;
  return card.type === "duty-note" ? card.when : card.label;
}

/** The icon the Duty Finder has for this kind of duty. */
export function dutyIcon(duty: DutyCatalogEntry) {
  if (duty.difficulty === "extreme" || duty.difficulty === "chaotic") return "/game/icon/61806.png";
  if (duty.contentType === "trial") return "/game/icon/61804.png";
  return duty.contentType === "dungeon" ? "/game/icon/61801.png" : "/game/icon/61802.png";
}
