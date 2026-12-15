import { useEffect, useState } from "react";

import { formatMoment, formatTimeLeft } from "@/lib/time-left";

const TICK_MS = 5_000;

/** A moment on the player's clock and how long until then. It stays right, however late the answer is read. */
export function TimeLeft({ moment }: Readonly<{ moment: Date }>) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), TICK_MS);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <time className="tabular-nums" dateTime={moment.toISOString()}>
      <b className="font-semibold">{formatMoment(moment, now)}</b>
      <span className="whitespace-nowrap text-muted-foreground">
        , {formatTimeLeft(moment, now)}
      </span>
    </time>
  );
}
