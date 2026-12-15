import { type ReactNode, useEffect, useState } from "react";

import { readText } from "@/lib/read-text";
import { formatMoment, formatTimeLeft, readOccasion } from "@/lib/time-left";

const TICK_MS = 5_000;

/** A moment on the player's clock and how long until then. It stays right, however late the answer is read. */
export function TimeLeft({
  children,
  moment,
}: Readonly<{
  /** What the AI wrote, which can say what happens then. */
  children?: ReactNode;
  moment: Date;
}>) {
  const occasion = readOccasion(readText(children));
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), TICK_MS);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <time className="tabular-nums" dateTime={moment.toISOString()}>
      <b className="font-semibold">{formatMoment(moment, now)}</b>
      {occasion ? ` ${occasion}` : null}
      <span className="whitespace-nowrap text-muted-foreground">
        , {formatTimeLeft(moment, now)}
      </span>
    </time>
  );
}
