import { CheckIcon, TargetIcon } from "lucide-react";
import { type ReactNode, useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { describeNow, type Goal, type GoalTask } from "@/lib/goals";
import { cn } from "@/lib/utils";
import { ItemIcon } from "./item-name";
import { dropGoal, pinGoal, useFreshGoals, useGoals } from "./use-goals";

/** What the player wants, under their character. A row opens to what it takes. */
export function GoalList() {
  const goals = useFreshGoals();
  if (goals.length === 0) return null;
  return (
    <section
      aria-label="Your goals"
      className="flex max-h-[32dvh] shrink-0 flex-col gap-px overflow-y-auto"
    >
      {goals.map((goal) => (
        <GoalRow goal={goal} key={goal.id} />
      ))}
    </section>
  );
}

function GoalRow({ goal }: Readonly<{ goal: Goal }>) {
  const [isOpen, setIsOpen] = useState(false);
  const details = useId();
  const now = describeNow(goal);
  return (
    <div className={cn("rounded-lg", isOpen && "bg-sidebar-accent")}>
      <button
        aria-controls={details}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-inset"
        onClick={() => setIsOpen(!isOpen)}
        type="button"
      >
        <ItemIcon className="size-8 shrink-0" picture={goal.picture} />
        <span className="min-w-0 flex-1 leading-tight">
          <span className="flex items-baseline gap-2">
            <span className="truncate text-[0.95rem] font-semibold">{goal.name}</span>
            <span className="ms-auto text-xs text-muted-foreground tabular-nums">
              {goal.percent}%
            </span>
          </span>
          <Bar className="my-1" percent={goal.percent} />
          {now && !isOpen ? <Task task={now} /> : null}
        </span>
      </button>
      <div className="px-2.5 pt-1 pb-2.5" hidden={!isOpen} id={details}>
        {isOpen ? <GoalDetails goal={goal} /> : null}
      </div>
    </div>
  );
}

/** One goal in an answer, always open. */
export function GoalCard({ children, id }: Readonly<{ children: ReactNode; id: string }>) {
  const goal = useGoals().find((one) => one.id === id);
  // It was dropped since, or it belongs to another character.
  if (!goal) return <strong>{children}</strong>;
  return (
    <span className="my-2 block w-full max-w-md rounded-2xl border border-border bg-card p-4">
      <span className="mb-3 flex items-center gap-3">
        <ItemIcon className="size-12 shrink-0" picture={goal.picture} />
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline gap-3">
            <span className="text-xl leading-tight font-bold text-balance">{goal.name}</span>
            <span className="ms-auto tabular-nums">{goal.percent}%</span>
          </span>
          <Bar className="mt-1.5" percent={goal.percent} />
        </span>
      </span>
      <GoalDetails goal={goal} />
    </span>
  );
}

function GoalDetails({ goal }: Readonly<{ goal: Goal }>) {
  return (
    <span className="flex flex-col gap-2 text-sm">
      {goal.parts.map((part, index) => (
        <span className="flex items-center gap-2" key={`${part.name}-${index}`}>
          {part.name === goal.name ? null : (
            <ItemIcon className="size-6 shrink-0" picture={part.picture} />
          )}
          <span className="min-w-0 flex-1 leading-tight">
            {part.name === goal.name ? null : <span className="block">{part.name}</span>}
            <span className="block text-muted-foreground tabular-nums">{part.text}</span>
          </span>
          {part.percent >= 100 ? (
            <CheckIcon aria-label="Done" className="size-4 shrink-0 text-good" />
          ) : null}
        </span>
      ))}
      {goal.how && !goal.isDone ? <span className="block text-pretty">{goal.how}</span> : null}
      {goal.today?.map((task) => (
        <Task key={task.text} task={task} />
      ))}
      <Button
        className="-mb-1 -ml-2 self-start text-muted-foreground"
        onClick={() => void dropGoal(goal.id)}
        size="sm"
        type="button"
        variant="ghost"
      >
        {goal.isDone ? "Take it off the list" : "Not a goal anymore"}
      </Button>
    </span>
  );
}

function Task({ task }: Readonly<{ task: GoalTask }>) {
  return (
    <span className="flex items-center gap-1.5 text-sm leading-tight text-muted-foreground">
      {task.isDone ? (
        <CheckIcon aria-hidden="true" className="size-3.5 shrink-0 text-good" />
      ) : null}
      <span>{task.text}</span>
    </span>
  );
}

function Bar({ className, percent }: Readonly<{ className?: string; percent: number }>) {
  return (
    <span
      aria-hidden="true"
      className={cn("block h-1 overflow-hidden rounded-full bg-foreground/15", className)}
    >
      <span
        className={cn("block h-full rounded-full", percent >= 100 ? "bg-good" : "bg-brand")}
        style={{ width: `${percent}%` }}
      />
    </span>
  );
}

/** On the card of an item or of something to unlock. Gone once it is a goal, which then stands under the character. */
export function PinGoalButton({
  name,
  what,
}: Readonly<{ name: string; what: Parameters<typeof pinGoal>[0] }>) {
  const isGoal = useGoals().some((goal) => goal.name === name);
  const [isBusy, setIsBusy] = useState(false);
  return (
    <Button
      aria-label={isGoal ? `${name} is one of your goals` : `Make ${name} a goal`}
      aria-pressed={isGoal}
      className={cn(
        "shrink-0 self-start",
        isGoal ? "text-brand-highlight" : "text-muted-foreground",
      )}
      disabled={isBusy || isGoal}
      onClick={() => {
        setIsBusy(true);
        void pinGoal(what).finally(() => setIsBusy(false));
      }}
      size="icon-sm"
      title={isGoal ? "One of your goals" : "Make it a goal"}
      type="button"
      variant="ghost"
    >
      <TargetIcon aria-hidden="true" />
    </Button>
  );
}
