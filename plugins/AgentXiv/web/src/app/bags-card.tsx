import { ChevronDownIcon, Undo2Icon } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { type BagChange, type BagItem, describeChange } from "@/lib/bag-change";
import { cn } from "@/lib/utils";
import { BagsBoard, type Moment } from "./bags-board";

/** The first time, the pictures come from the game's files one by one. */
const MAX_WAIT_MS = 1200;
const sleep = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const number = new Intl.NumberFormat();

type Answer = { problem?: string; stays?: BagChange["putBack"]["stays"]; stopped?: string };

/** What moved in the player's bags, with the button that puts it back. `isNew` shows it happening. */
export function BagsCard({
  children = null,
  id,
  isNew,
}: Readonly<{
  /** Stands here until the bags are known. */
  children?: ReactNode;
  id: string;
  isNew: boolean;
}>) {
  const [change, setChange] = useState<BagChange | { problem: string }>();
  // Kept here, because the card starts over when it is put back.
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    let stopped = false;
    const look = () =>
      void api<BagChange | { problem: string }>("GET", `/api/inventory/changes/${id}`)
        .catch((error: Error) => ({ problem: error.message }))
        .then((answer) => {
          // What was there stays when the game can't be asked again.
          if (!stopped)
            setChange((known) =>
              known && !("problem" in known) && "problem" in answer ? known : answer,
            );
          return undefined;
        });
    look();
    // What can go back changes while they are in the game.
    window.addEventListener("focus", look);
    return () => {
      stopped = true;
      window.removeEventListener("focus", look);
    };
  }, [id]);

  if (!change) return children;
  if ("problem" in change) return <p className="text-sm text-muted-foreground">{change.problem}</p>;
  return (
    <LoadedCard
      change={change}
      isNew={isNew}
      isOpen={isOpen}
      key={`${change.putBack.done}`}
      onOpenChange={setIsOpen}
    />
  );
}

export function LoadedCard({
  change,
  isNew,
  isOpen,
  onOpenChange,
}: Readonly<{
  change: BagChange;
  isNew: boolean;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}>) {
  const details = useId();
  // Until the player has seen it happen, or presses something.
  const [isWaiting, setIsWaiting] = useState(isNew && !change.putBack.done);
  const [moment, setMoment] = useState<Moment>(isNew || change.putBack.done ? "before" : "after");
  const [pointed, setPointed] = useState<BagItem>();
  const card = useRef<HTMLDivElement>(null);
  const show = useCallback((next: Moment) => {
    setIsWaiting(false);
    setMoment(next);
  }, []);
  const back = usePutBack(change, () => show("before"));
  const { more, title } = describeChange(change);

  useEffect(() => {
    const element = card.current;
    if (!isWaiting || !element) return undefined;
    let timeout: number;
    let stopped = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const pictures = [...element.querySelectorAll("img")].map((picture) => picture.decode());
        void Promise.race([Promise.allSettled(pictures), sleep(MAX_WAIT_MS)]).then(() => {
          if (!stopped) timeout = window.setTimeout(() => show("after"), 500);
          return undefined;
        });
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => {
      stopped = true;
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, [isWaiting, show]);

  return (
    <div className="my-2 w-full rounded-2xl border border-border bg-card p-4" ref={card}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xl leading-tight font-bold">{title}</p>
          {more ? <p className="mt-1 text-sm text-muted-foreground">{more}</p> : null}
          {change.stopped ? <p className="mt-1 text-sm text-warn">{change.stopped}</p> : null}
        </div>
        <Button
          aria-controls={details}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Hide the bags" : "Show the bags"}
          className="-my-1 shrink-0 aria-expanded:bg-transparent aria-expanded:hover:bg-muted"
          onClick={() => onOpenChange(!isOpen)}
          size="icon-sm"
          title={isOpen ? "Hide the bags" : "Show the bags"}
          type="button"
          variant="ghost"
        >
          <ChevronDownIcon
            aria-hidden="true"
            className={cn(
              "transition-transform motion-reduce:transition-none",
              isOpen && "rotate-180",
            )}
          />
        </Button>
      </div>
      <div className={cn("mt-4 flex flex-wrap gap-x-6 gap-y-4", !isOpen && "hidden")} id={details}>
        <BagsBoard
          change={change}
          moment={moment}
          onPoint={setPointed}
          pointed={pointed}
          room={window.matchMedia("(min-width: 40rem)").matches ? 21 : 10}
        />
        <div
          className={cn(
            "flex flex-1 flex-col items-start gap-4",
            // Beside one page, and below two.
            change.pages.length > 1
              ? "min-w-full sm:flex-row sm:items-center sm:justify-between sm:*:mt-0"
              : "min-w-56",
          )}
        >
          <MomentSwitch moment={moment} onChange={show} />
          <Pointed item={pointed} moment={moment} />
          <PutBack back={back} change={change} />
        </div>
      </div>
    </div>
  );
}

export function usePutBack(change: BagChange, onDone: () => void) {
  const [state, setState] = useState<"ready" | "busy" | "done">(
    change.putBack.done ? "done" : "ready",
  );
  const [answer, setAnswer] = useState<Answer>();
  const press = () => {
    setState("busy");
    void api<Answer>("POST", `/api/inventory/changes/${change.id}/back`)
      .catch((error: Error): Answer => ({ problem: error.message }))
      .then((result) => {
        setAnswer(result);
        setState(result.problem ? "ready" : "done");
        if (!result.problem) onDone();
        return undefined;
      });
  };
  return { answer, press, state };
}

export function PutBack({
  back: { answer, press, state },
  change: { putBack },
}: Readonly<{ back: ReturnType<typeof usePutBack>; change: BagChange }>) {
  const problem =
    answer?.problem ?? answer?.stopped ?? (putBack.done ? undefined : putBack.problem);
  const stays = answer?.stays ?? putBack.stays ?? [];
  return (
    <div className="mt-auto flex shrink-0 flex-col items-start gap-2">
      {stays.length > 0 ? (
        <p className="text-sm text-muted-foreground">
          {stays.map(({ name, reason }) => `${name}: ${reason}`).join(" ")}
        </p>
      ) : null}
      {problem ? <p className="text-sm text-muted-foreground">{problem}</p> : null}
      {state === "done" ? (
        <p className="flex h-9 items-center text-sm font-medium">It’s back the way it was.</p>
      ) : (
        <Button
          disabled={state === "busy" || putBack.count === 0}
          onClick={press}
          type="button"
          variant="outline"
        >
          <Undo2Icon aria-hidden="true" />
          {state === "busy" ? "Putting it back" : "Put it back"}
        </Button>
      )}
    </div>
  );
}

export function MomentSwitch({
  moment,
  onChange,
}: Readonly<{ moment: Moment; onChange: (moment: Moment) => void }>) {
  return (
    <div className="relative grid shrink-0 grid-cols-2 rounded-lg bg-muted p-0.5 text-sm font-medium">
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-md bg-card shadow-sm transition-[translate] duration-200 motion-reduce:transition-none dark:bg-foreground/15",
          moment === "after" && "translate-x-full",
        )}
      />
      {(["before", "after"] as const).map((one) => (
        <button
          aria-pressed={moment === one}
          className={cn(
            "relative rounded-md px-4 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-ring",
            moment !== one && "text-muted-foreground hover:text-foreground",
          )}
          key={one}
          onClick={() => onChange(one)}
          type="button"
        >
          {one === "before" ? "Before" : "After"}
        </button>
      ))}
    </div>
  );
}

export function Pointed({ item, moment }: Readonly<{ item?: BagItem; moment: Moment }>) {
  if (!item)
    return (
      <p className="flex min-h-11 items-center text-sm text-muted-foreground">
        Point at one to see its name.
      </p>
    );
  return (
    <p className="flex min-h-11 items-center gap-3">
      <img alt="" className="size-10 shrink-0 rounded-lg" src={item.picture} />
      <span className="min-w-0 leading-tight">
        <b className="font-semibold">{item.name}</b>
        <span className="block text-sm text-muted-foreground tabular-nums">
          {[item.hq ? "High quality" : "", `×${number.format(item[moment].amount)}`]
            .filter(Boolean)
            .join(" ")}
        </span>
      </span>
    </p>
  );
}
