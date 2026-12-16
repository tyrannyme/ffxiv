export type DiaryLine = {
  at: number;
  kind: "duty" | "level" | "quest" | "mount" | "minion" | "accessory" | "emote";
  name: string;
  picture: string;
  /** How often they went in, when it was more than once. */
  times?: number;
  /** For quests: whether they are the main story, and their names when there are several. */
  story?: boolean;
  names?: string[];
  job?: string;
  /** How often they cleared it. Missing for a duty that can also be lost. */
  cleared?: number;
  minutes?: number;
  wipes?: number;
  wipedOn?: string[];
  /** The level before, which is 0 for a new job, and the level after. */
  from?: number;
  to?: number;
};

export type DiaryPage = {
  start: number;
  end: number;
  isNow?: boolean;
  picture?: string;
  /** Where they stopped. */
  place?: string;
  /** How much gil came in or went out. */
  gil?: number;
  lines: DiaryLine[];
};

const HOUR = 3_600_000;
/** Who plays at 2 in the morning says that it is still the night before. */
const DAY_STARTS = 5 * HOUR;
/** Longer than this isn't a morning or an evening anymore. */
const LONG = 6 * HOUR;

/** The page that a link in an answer stands for. */
export function readDiary(href: string | undefined) {
  const [, id, inline] = /^\/diary\/(\d+)(\/inline)?$/u.exec(href ?? "") ?? [];
  return id ? { id, isInline: inline !== undefined } : undefined;
}

/** "Yesterday evening", as the player would call it. */
export function describeDay({ end, start }: Pick<DiaryPage, "end" | "start">, now: Date) {
  const day = new Date(start - DAY_STARTS);
  const today = new Date(now.getTime() - DAY_STARTS);
  const ago = Math.round((midnight(today) - midnight(day)) / (24 * HOUR));
  const part = end - start > LONG ? undefined : partOfDay(new Date(start).getHours());
  if (ago === 0) return !part ? "Today" : part === "night" ? "Tonight" : `This ${part}`;
  if (ago === 1) return !part ? "Yesterday" : part === "night" ? "Last night" : `Yesterday ${part}`;
  if (ago < 7) {
    const weekday = day.toLocaleDateString("en", { weekday: "long" });
    return part ? `${weekday} ${part}` : weekday;
  }
  const date = day.toLocaleDateString("en", { day: "numeric", month: "long" });
  return part ? `The ${part} of ${date}` : date;
}

const midnight = (day: Date) => Date.UTC(day.getFullYear(), day.getMonth(), day.getDate());

function partOfDay(hour: number) {
  if (hour < 5 || hour >= 22) return "night";
  if (hour < 12) return "morning";
  return hour < 17 ? "afternoon" : "evening";
}

/** "20:10 to 23:14, 3 hours and 4 minutes" */
export function describeTimes({ end, isNow, start }: DiaryPage) {
  return `${formatClock(start)} to ${isNow ? "now" : formatClock(end)}, ${describeSpan(minute(end) - minute(start))}`;
}

export function formatClock(at: number) {
  return new Date(at).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

/** Counted as the clock shows it, or 14:00 to 15:24 could be 85 minutes. */
const minute = (at: number) => Math.floor(at / 60_000);

function describeSpan(minutes: number) {
  const all = Math.max(1, minutes);
  const hours = Math.floor(all / 60);
  return [count(hours, "hour"), count(all % 60, "minute")].filter(Boolean).join(" and ");
}

const count = (many: number, what: string) =>
  many > 0 ? `${many} ${many === 1 ? what : `${what}s`}` : "";

export function describeTitle({ from, kind, name, names, story, to }: DiaryLine) {
  if (kind === "level") return from === 0 ? `${name} ${to}` : `${name} ${from} to ${to}`;
  return kind === "quest" && names ? `${names.length} ${story ? "story quests" : "quests"}` : name;
}

/** The small line under the title. */
export function describeUnder({ from, job, kind, names, story, times, wipedOn, wipes }: DiaryLine) {
  switch (kind) {
    case "duty": {
      const tries = times ? `${times} runs` : "";
      const on = wipedOn ? ` on ${new Intl.ListFormat("en").format(wipedOn)}` : "";
      return [job, tries, wipes ? `${count(wipes, "wipe")}${on}` : ""].filter(Boolean).join(", ");
    }
    case "level":
      return from === 0 ? "New job" : "";
    case "quest":
      return names ? "" : story ? "Story quest" : "Quest";
    case "mount":
    case "minion":
    case "emote":
      return `New ${kind}`;
    case "accessory":
      return "New fashion accessory";
  }
  return kind satisfies never;
}

/** What stands on the right of a duty. Who just looked in or has nothing to clear there gets nothing. */
export function describeResult({ cleared, times = 1, wipes = 0 }: DiaryLine) {
  if (cleared === undefined) return undefined;
  if (cleared > 1)
    return cleared === times ? `Cleared ${cleared} times` : `Cleared ${cleared} of ${times}`;
  return cleared === 1 ? "Cleared" : wipes > 0 ? "Not cleared" : undefined;
}
