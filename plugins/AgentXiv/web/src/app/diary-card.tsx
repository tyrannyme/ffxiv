import { type ReactNode, useEffect, useState } from "react";

import { api } from "@/lib/api";
import {
  describeDay,
  describeResult,
  describeTimes,
  describeTitle,
  describeUnder,
  type DiaryLine,
  type DiaryPage,
  formatClock,
} from "@/lib/diary";
import { cn } from "@/lib/utils";
import { GamePicture } from "@/raid/game-picture";
import { ItemIcon } from "./item-name";

const GIL = "/game/icon/65002.png";
/** The diary is written once a minute. */
const LOOK_MS = 60_000;
const MOST_NAMES = 3;
const HAS_AM_PM = formatClock(0).length > 5;
const gil = new Intl.NumberFormat(undefined, { signDisplay: "always" });

/**
 * One time that the player played. Every time and number comes from the diary and never from the AI, whose words
 * (`children`) only stand here until it has arrived.
 */
export function DiaryCard({ children, id }: Readonly<{ children: ReactNode; id: string }>) {
  const [page, setPage] = useState<DiaryPage>();
  const [problem, setProblem] = useState<string>();
  const isNow = page?.isNow === true;

  useEffect(() => {
    let stopped = false;
    const look = async () => {
      const answer = await api<DiaryPage | { problem: string }>("GET", `/api/diary/${id}`).catch(
        (error: Error) => ({ problem: error.message }),
      );
      if (stopped) return;
      // What was there stays when the diary can't be read again.
      setProblem("problem" in answer ? answer.problem : undefined);
      if (!("problem" in answer)) setPage(answer);
    };
    void look();
    // What is over doesn't change.
    const interval = isNow
      ? window.setInterval(() => {
          if (document.visibilityState === "visible") void look();
        }, LOOK_MS)
      : undefined;
    return () => {
      stopped = true;
      window.clearInterval(interval);
    };
  }, [id, isNow]);

  return (
    <span className="my-2 block w-full overflow-hidden rounded-2xl border border-border bg-card">
      <span className={cn("item-card-more", page && "item-card-open")}>
        <span className="block min-h-0 overflow-hidden">
          {/* The game's pictures fade out at their edges. */}
          <GamePicture
            className="block h-36 w-full scale-110 object-cover sm:h-40"
            src={page?.picture}
          />
        </span>
      </span>
      <span className="block p-4">
        <span className="block text-xl leading-tight font-bold text-balance">
          {page ? describeDay(page, new Date()) : children}
        </span>
        <span className="mt-1 block text-sm text-muted-foreground tabular-nums">
          {page ? describeTimes(page) : (problem ?? " ")}
        </span>
      </span>
      <span className={cn("item-card-more", page && "item-card-open")}>
        <span className="block min-h-0 overflow-hidden">
          {page && page.lines.length > 0 ? (
            <span className="block border-t border-border px-4 py-2">
              {page.lines.map((line) => (
                <Line key={`${line.at}${line.kind}${line.name}`} line={line} />
              ))}
            </span>
          ) : null}
          {page && (page.gil || !isNow) ? (
            <span className="block border-t border-border px-4 py-2">
              <Row at={page.end} picture={page.gil ? GIL : undefined}>
                <span className="min-w-0 flex-1 leading-tight">
                  {page.place
                    ? `${isNow ? "You’re" : "You stopped"} in ${page.place}`
                    : isNow
                      ? "So far"
                      : "You stopped"}
                </span>
                {page.gil ? (
                  <span className="shrink-0 tabular-nums">
                    {gil.format(page.gil)}
                    <span className="text-sm text-muted-foreground"> gil</span>
                  </span>
                ) : null}
              </Row>
            </span>
          ) : null}
        </span>
      </span>
    </span>
  );
}

function Row({
  at,
  children,
  picture,
}: Readonly<{ at: number; children: ReactNode; picture?: string }>) {
  return (
    <span className="flex items-center gap-2.5 py-1.5">
      <span
        className={cn(
          "shrink-0 text-sm text-muted-foreground tabular-nums",
          HAS_AM_PM ? "w-16" : "w-10",
        )}
      >
        {formatClock(at)}
      </span>
      {picture ? <ItemIcon className="size-8" picture={picture} /> : <span className="size-8" />}
      {children}
    </span>
  );
}

function Line({ line }: Readonly<{ line: DiaryLine }>) {
  const under = describeUnder(line);
  const result = describeResult(line);
  return (
    <Row at={line.at} picture={line.picture}>
      <span className="min-w-0 flex-1 leading-tight">
        {describeTitle(line)}
        {under ? <span className="block text-sm text-muted-foreground">{under}</span> : null}
        {line.names ? <Names names={line.names} /> : null}
      </span>
      {line.minutes ? (
        <span className="shrink-0 text-right leading-tight tabular-nums">
          {result}
          <span className="block text-sm text-muted-foreground">{line.minutes} min</span>
        </span>
      ) : null}
    </Row>
  );
}

/** The quests by name. An evening can have dozens, so the rest of them waits for a press. */
function Names({ names }: Readonly<{ names: string[] }>) {
  const [isOpen, setIsOpen] = useState(false);
  const rest = names.length - MOST_NAMES;
  return (
    <span className="block text-sm text-pretty text-muted-foreground">
      {(isOpen ? names : names.slice(0, MOST_NAMES)).join(", ")}
      {rest > 0 && !isOpen ? (
        <>
          {" "}
          <button
            className="rounded-sm text-foreground underline underline-offset-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            onClick={() => setIsOpen(true)}
            type="button"
          >
            and {rest} more
          </button>
        </>
      ) : null}
    </span>
  );
}
