const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
/** The farthest time that an answer names is the weekly reset. */
const AHEAD = 14 * 24 * HOUR;

/**
 * The player's clock, for `Game/PlayerClock.cs`. Offsets are minutes ahead of UTC. `changesAt` is when daylight saving
 * starts or ends, when that is soon.
 */
export function readClock(now = Date.now()) {
  const format = new Intl.DateTimeFormat(undefined, { hour: "numeric" }).resolvedOptions();
  const offset = offsetAt(now);
  let changesAt: number | null = null;
  if (offsetAt(now + AHEAD) !== offset) {
    let [before, after] = [now, now + AHEAD];
    while (after - before > MINUTE) {
      const middle = (before + after) / 2;
      if (offsetAt(middle) === offset) before = middle;
      else after = middle;
    }
    changesAt = Math.round(after / MINUTE) * MINUTE;
  }
  return {
    amPm: format.hour12 === true,
    changesAt,
    offset,
    offsetAfter: offsetAt(now + AHEAD),
    zone: format.timeZone,
  };
}

function offsetAt(time: number) {
  return -new Date(time).getTimezoneOffset();
}

/** "14:32", "yesterday at 14:32", or with the date when it was longer ago. */
export function formatMessageTime(date: Date, now: Date) {
  const time = date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  if (date.toDateString() === now.toDateString()) return time;
  if (date.toDateString() === yesterday.toDateString()) return `yesterday at ${time}`;
  const year = date.getFullYear() === now.getFullYear() ? undefined : "numeric";
  return `${date.toLocaleDateString(undefined, { day: "numeric", month: "short", year })}, ${time}`;
}
