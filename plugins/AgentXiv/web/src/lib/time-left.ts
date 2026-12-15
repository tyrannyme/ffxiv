const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** The moment that a link in an answer stands for, such as `/time/1765810800`. */
export function readTime(href: string | undefined) {
  const seconds = /^\/time\/(\d{9,10})$/u.exec(href ?? "")?.[1];
  return seconds ? new Date(Number(seconds) * 1000) : undefined;
}

const CLOCK = String.raw`\d{1,2}(?:[:.]\d{2})?\s*[ap]\.?m\b\.?|\d{1,2}[:.]\d{2}`;
const DAY_NAME = String.raw`(?:today|tonight|tomorrow|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\b`;
const MONTH = String.raw`(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*`;
/** The moment as the AI wrote it, with the small word in front that belongs to it. */
const WRITTEN = new RegExp(
  String.raw`\b(?:(?:at|on|by|until|from)\s+)?(?:${CLOCK}|${DAY_NAME}|\d{1,2}(?:st|nd|rd|th)?\s+${MONTH}\b|${MONTH}\s+\d{1,2}\b)|\bin\s+\d.*$`,
  "giu",
);

/** What the words of a link to a moment say besides the moment, such as "weekly reset" in "08:00 weekly reset". */
export function readOccasion(words: string) {
  const rest = words
    .replace(WRITTEN, " ")
    .replace(/\s+/gu, " ")
    .replace(/^[\s,.:;()–—-]+|[\s,.:;()–—-]+$/gu, "");
  return /\p{L}{2}/u.test(rest) ? rest : undefined;
}

/** "15:00" today, "Friday 15:00" in the days around it, and else with the date. */
export function formatMoment(moment: Date, now: Date) {
  const time = moment.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  if (moment.toDateString() === now.toDateString()) return time;
  const days = Math.abs(moment.getTime() - now.getTime()) / DAY;
  if (days < 6) return `${moment.toLocaleDateString(undefined, { weekday: "long" })} ${time}`;
  return `${moment.toLocaleDateString(undefined, { day: "numeric", month: "long" })}, ${time}`;
}

/** "in 3 h 10 min". It says no more than two things, because nobody plans by the minute three days ahead. */
export function formatTimeLeft(moment: Date, now: Date) {
  const left = moment.getTime() - now.getTime();
  // Until it's there, a started minute still counts.
  const minutes = left > 0 ? Math.ceil(left / MINUTE) : Math.floor(-left / MINUTE);
  if (minutes === 0) return "now";
  const days = Math.floor(minutes / (24 * 60));
  const hours = Math.floor(minutes / 60) % 24;
  const parts = [
    days > 0 ? `${days} ${days === 1 ? "day" : "days"}` : "",
    hours > 0 ? `${hours} h` : "",
    days === 0 && minutes % 60 > 0 ? `${minutes % 60} min` : "",
  ].filter(Boolean);
  return left > 0 ? `in ${parts.join(" ")}` : `${parts.join(" ")} ago`;
}
