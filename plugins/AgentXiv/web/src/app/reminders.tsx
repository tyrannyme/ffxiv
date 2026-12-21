import { BellIcon, ChevronRightIcon } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { describeNotice, describeWhen, type Reminder } from "@/lib/reminders";
import { cn } from "@/lib/utils";
import { ItemIcon } from "./item-name";
import { PlaceButtons } from "./place-buttons";
import { usePlaceOnCard } from "./place-link";
import { dropReminder, useFreshReminders, useReminders } from "./use-reminders";

const TICK_MS = 5_000;

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), TICK_MS);
    return () => window.clearInterval(interval);
  }, []);
  return now;
}

/** What the player waits for, under their goals. A row opens to where it is. */
export function ReminderList() {
  const reminders = useFreshReminders();
  const now = useNow();
  if (reminders.length === 0) return null;
  return (
    <section
      aria-label="What you’re waiting for"
      className="flex max-h-[24dvh] shrink-0 flex-col gap-px overflow-y-auto"
    >
      {reminders.map((reminder) => (
        <ReminderRow key={reminder.id} now={now} reminder={reminder} />
      ))}
    </section>
  );
}

function ReminderRow({ now, reminder }: Readonly<{ now: Date; reminder: Reminder }>) {
  const [isOpen, setIsOpen] = useState(false);
  const details = useId();
  const row = useRef<HTMLDivElement>(null);
  // The list is short, and what a press opened shouldn’t be below its edge.
  useEffect(() => {
    if (isOpen) row.current?.scrollIntoView({ block: "nearest" });
  }, [isOpen]);
  return (
    <div className={cn("rounded-lg", isOpen && "bg-sidebar-accent")} ref={row}>
      <button
        aria-controls={details}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left leading-tight outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-inset"
        onClick={() => setIsOpen(!isOpen)}
        type="button"
      >
        <Picture className="size-8" iconClassName="size-4" picture={reminder.picture} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.95rem] font-semibold">{reminder.name}</span>
          <When className={isOpen ? "" : "truncate"} now={now} reminder={reminder} />
        </span>
        <ChevronRightIcon
          aria-hidden="true"
          className={cn("size-4 shrink-0 text-muted-foreground", isOpen && "rotate-90")}
        />
      </button>
      <div className="px-2.5 pt-1 pb-2.5" hidden={!isOpen} id={details}>
        {isOpen ? <Details reminder={reminder} /> : null}
      </div>
    </div>
  );
}

/** One reminder in an answer, always open. */
export function ReminderCard({ children, id }: Readonly<{ children: ReactNode; id: string }>) {
  const reminder = useReminders().find((one) => one.id === id);
  const now = useNow();
  usePlaceOnCard(reminder?.place);
  // It came and went, the player took it away, or it belongs to another character.
  if (!reminder) return <strong>{children}</strong>;
  return (
    <span className="my-2 block w-full max-w-md rounded-2xl border border-border bg-card p-4">
      <span className="mb-3 flex items-center gap-3">
        <Picture className="size-12" iconClassName="size-6" picture={reminder.picture} />
        <span className="min-w-0 flex-1">
          <span className="block text-xl leading-tight font-bold text-balance">
            {reminder.name}
          </span>
          <When className="mt-0.5" now={now} reminder={reminder} />
        </span>
      </span>
      <Details reminder={reminder} />
    </span>
  );
}

function Picture({
  className,
  iconClassName,
  picture,
}: Readonly<{ className: string; iconClassName: string; picture?: string }>) {
  if (picture) return <ItemIcon className={cn("shrink-0", className)} picture={picture} />;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-[18%] bg-muted text-muted-foreground",
        className,
      )}
    >
      <BellIcon className={iconClassName} />
    </span>
  );
}

function When({
  className,
  now,
  reminder,
}: Readonly<{ className?: string; now: Date; reminder: Reminder }>) {
  return (
    <span className={cn("block text-sm text-muted-foreground tabular-nums", className)}>
      {describeWhen(reminder, now)}
    </span>
  );
}

function Details({ reminder }: Readonly<{ reminder: Reminder }>) {
  const { everyTime, id, isOver, place, spot } = reminder;
  const notice = describeNotice(reminder);
  const where = [spot, place && `${place.zone}, X ${place.x}, Y ${place.y}`].filter(Boolean);
  return (
    <span className="flex flex-col gap-2 text-sm">
      {where.length > 0 ? <span className="block text-pretty">{where.join(" · ")}</span> : null}
      {notice ? <span className="block text-muted-foreground">{notice}</span> : null}
      {place ? (
        <span className="flex flex-wrap items-center gap-2">
          <PlaceButtons place={place} />
        </span>
      ) : null}
      <Button
        className="-mb-1 -ml-2 self-start text-muted-foreground"
        onClick={() => void dropReminder(id)}
        size="sm"
        type="button"
        variant="ghost"
      >
        {isOver ? "Take it off the list" : everyTime ? "Stop telling me" : "Never mind this one"}
      </Button>
    </span>
  );
}
