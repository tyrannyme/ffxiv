import type { RaidModeStatusResponse } from "@/app/api/raid-mode/status/route";
import type { GuideCard, PlayerRole } from "@/lib/raid-mode/types";

export type RaidModeView = "prep" | "fight";

/** Plays the page transition backwards when leaving Raid Mode. */
export const RAID_BACK_TRANSITION = ["raid-back"];

export function cardLabel(card: GuideCard) {
  if (card.type === "lead" || card.type === "mechanic") return card.mechanicName;
  if (card.type === "duty-note") return card.when;
  return card.label;
}

export function roleForJob(job: string | null | undefined): PlayerRole | undefined {
  if (!job) return undefined;
  if (["PLD", "WAR", "DRK", "GNB"].includes(job)) return "tank";
  if (["WHM", "SCH", "AST", "SGE"].includes(job)) return "healer";
  if (["MNK", "DRG", "NIN", "SAM", "RPR", "VPR"].includes(job)) return "melee";
  if (["BRD", "MCH", "DNC"].includes(job)) return "ranged";
  if (["BLM", "SMN", "RDM", "PCT", "BLU"].includes(job)) return "caster";
  return undefined;
}

export function supportedJob(job: string | null | undefined) {
  if (!job) return undefined;
  return [
    "AST",
    "BLM",
    "BLU",
    "BRD",
    "BST",
    "DNC",
    "DRG",
    "DRK",
    "GNB",
    "MCH",
    "MNK",
    "NIN",
    "PCT",
    "PLD",
    "RDM",
    "RPR",
    "SAM",
    "SCH",
    "SGE",
    "SMN",
    "VPR",
    "WAR",
    "WHM",
  ].includes(job)
    ? job
    : undefined;
}

export function roleLabel(role: PlayerRole) {
  return role === "ranged" ? "Physical ranged" : capitalize(role);
}

export function shortEncounterName(name: string) {
  const shortNames: Readonly<Record<string, string>> = {
    "Ambrose the Undeparted": "Ambrose",
    "Ser Adelphel Brightblade": "Ser Adelphel",
    "Ser Grinnaux the Bull": "Ser Grinnaux",
  };
  return shortNames[name] ?? name;
}

export function playerMeta(
  status: RaidModeStatusResponse | undefined,
  role: PlayerRole | undefined,
) {
  if (!status || status.status === "offline") return "Offline · manual browse";
  if (status.status === "no_character") return "Waiting for character";
  const job = status.job && status.level ? `${status.job} ${status.level}` : status.job;
  return [role ? roleLabel(role) : null, job].filter(Boolean).join(" · ") || "In game";
}

export function connectionLabel(options: {
  selectedIsLive: boolean;
  status?: RaidModeStatusResponse;
}) {
  const { selectedIsLive, status } = options;
  if (status?.status === "offline") return "Offline";
  if (status?.status === "no_character") return "No character";
  return selectedIsLive ? "Live" : "Manual";
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
