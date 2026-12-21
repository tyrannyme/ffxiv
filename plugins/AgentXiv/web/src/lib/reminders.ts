import type { Place } from "@/app/place-map";
import { formatMoment, formatTimeLeft } from "./time-left";

/** Something the player waits for. `Game/Reminders/ReminderBook.cs` watches for it. */
export type Reminder = {
  id: string;
  name: string;
  kind: string;
  picture?: string;
  /** In seconds. Without it nobody knows yet, or it is about an amount. */
  at?: number;
  /** Until then it is there. */
  until?: number;
  minutesBefore?: number;
  everyTime?: boolean;
  have?: number;
  need?: number;
  /** What the player was told when it came. */
  told?: string;
  /** It came, and there is no next one. */
  isOver?: boolean;
  spot?: string;
  place?: Place;
};

const REMINDER = /^\/reminder\/([\da-f]{8})(\/inline)?$/u;

/** The reminder that an address in an answer stands for. */
export function readReminder(href: string | undefined) {
  const [, id, inline] = REMINDER.exec(href ?? "") ?? [];
  return id ? { id, isInline: inline !== undefined } : undefined;
}

const number = new Intl.NumberFormat();

/** When it is, in one line. */
export function describeWhen(
  { at, have, isOver, kind, name, need, told, until }: Reminder,
  now: Date,
): string {
  // The player's own words are the name already.
  if (isOver && told && told !== name) return told;
  if (need !== undefined && !isOver) {
    if (kind === "level") return have ? `Level ${have} of ${need}` : `At level ${need}`;
    return have === undefined
      ? `When you have ${number.format(need)}`
      : `${number.format(have)} of ${number.format(need)}`;
  }
  if (at === undefined) return "No time known yet";
  const start = new Date(at * 1000);
  if (start > now || isOver) return `${formatMoment(start, now)}, ${formatTimeLeft(start, now)}`;
  if (until && until * 1000 > now.getTime())
    return `There now, until ${formatMoment(new Date(until * 1000), now)}`;
  return told ?? "Now";
}

/** When the player hears about it, if that isn't simply then. */
export function describeNotice({ everyTime, isOver, minutesBefore }: Reminder) {
  if (isOver) return undefined;
  const early = minutesBefore ? `${minutesBefore} min before` : undefined;
  if (everyTime) return early ? `Every time, ${early}` : "Every time";
  return early && `You’ll hear it ${early}`;
}
