type Requirements = { name: string; picture: string; level?: number; itemLevel?: number };

export type DutyQueue = {
  /** Whether the player waits for what is on this card. */
  isThis: boolean;
  names: string[];
  step: "joining" | "waiting" | "reservingserver" | "ready" | "accepted";
  waitedSeconds?: number;
  /** Such as "#7". */
  position?: string;
  /** Such as "12 minutes". */
  average?: string;
  /** Such as "tanks 1/2". */
  found?: string[];
};

export type Duty = {
  /** `hasBonus` is missing when it never has one. */
  roulette?: Requirements & { hasBonus?: boolean };
  duties?: (Requirements & { kind?: string; icon?: string; isNew?: true })[];
  job?: { name: string; level: number };
  /** What is on in the settings of the Duty Finder. */
  settings?: string[];
  /** Why they can't join now. */
  problem?: string;
  queue?: DutyQueue;
};

/** Up to five duties or a roulette, and the job it's for: `/duty/825-PCT`, `/duty/4.5.6` or `/duty/r1`. */
export const DUTY = String.raw`duty\/(?:r\d{1,3}|\d{1,6}(?:\.\d{1,6}){0,4})(?:-[A-Z]{3})?`;
const LINK = new RegExp(String.raw`^\/${DUTY}(\/inline)?$`, "u");

/** What an address in an answer lets the player queue for. */
export function readDuty(href: string | undefined) {
  const [address, inline] = LINK.exec(href ?? "") ?? [];
  return address ? { id: address.split("/")[2] ?? "", isInline: inline !== undefined } : undefined;
}

const and = new Intl.ListFormat("en", { type: "conjunction" });

export function describeDuty({
  kind,
  level,
  itemLevel,
}: Readonly<{ kind?: string; level?: number; itemLevel?: number }>) {
  return [kind, level && `level ${level}`, itemLevel && `item level ${itemLevel}`]
    .filter(Boolean)
    .join(", ");
}

/** So that nobody goes in alone by accident: these stay on from the last time. */
export function describeSettings(settings: readonly string[] = []) {
  if (settings.length === 0) return undefined;
  const alone = settings.includes("Unrestricted Party")
    ? ", so you’d go in with your own party and nobody else"
    : "";
  return `${and.format(settings)} ${settings.length === 1 ? "is" : "are"} on in your Duty Finder${alone}.`;
}

/** What to say about the queue, in one line. */
export function describeQueue({ isThis, names, step }: DutyQueue) {
  if (step === "ready") return "It’s ready! Press Commence in the game.";
  if (step === "accepted") return "You’re in. Waiting for the others.";
  if (!isThis)
    return `You’re in the queue for ${names.length ? and.format(names) : "another duty"}.`;
  if (step === "joining") return "Getting you in the queue";
  return step === "reservingserver" ? "Everybody’s here. Any moment now." : "You’re in the queue";
}

export function formatWait(seconds: number) {
  const whole = Math.max(0, Math.floor(seconds));
  const rest = `${whole % 60}`.padStart(2, "0");
  const minutes = Math.floor(whole / 60);
  return minutes < 60
    ? `${minutes}:${rest}`
    : `${Math.floor(minutes / 60)}:${`${minutes % 60}`.padStart(2, "0")}:${rest}`;
}
