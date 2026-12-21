import { AsteriskIcon, RepeatIcon } from "lucide-react";
import { Fragment, type KeyboardEvent, type ReactNode } from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { describeTiming, layOut, type Rotation, shortenName, type Step } from "@/lib/rotation";
import { cn } from "@/lib/utils";
import { ItemIcon } from "./item-name";
import { useLiveCard } from "./use-live-card";

/**
 * An opener or a rotation, as rows of skills from left to right. The AI says which skills in which order, and everything about
 * a skill is the game's. Those that go between two others stand higher and are smaller, as in the guides that players know.
 */
export function RotationCard({ children, id }: Readonly<{ children: ReactNode; id: string }>) {
  const { card, data: rotation, problem } = useLiveCard("rotation", id);
  return (
    <span
      className="my-2 block w-full overflow-hidden rounded-2xl border border-border bg-card"
      ref={card}
    >
      <span className="flex items-center gap-3 p-4 pb-3">
        {rotation ? <ItemIcon className="size-10 shrink-0" picture={rotation.job.picture} /> : null}
        <span className="min-w-0">
          <span className="block text-xl leading-tight font-bold text-balance">{children}</span>
          <span className="block text-sm text-muted-foreground empty:hidden">
            {rotation ? `${rotation.job.name}, level ${rotation.level}` : problem}
          </span>
        </span>
      </span>
      <span className={cn("item-card-more", rotation && "item-card-open")}>
        <span className="block min-h-0 overflow-hidden">
          {rotation?.parts.map((part, index) => (
            <Part key={`${part.name}-${index}`} part={part} things={rotation.things} />
          ))}
          {rotation?.source ? (
            <span className="block border-t border-border px-4 py-3 text-sm text-muted-foreground">
              From{" "}
              <a
                className="font-medium text-foreground underline underline-offset-3"
                href={rotation.source}
                rel="noreferrer"
                target="_blank"
              >
                The Balance
              </a>
              {rotation.patch ? `, written for patch ${rotation.patch}` : null}
            </span>
          ) : null}
        </span>
      </span>
    </span>
  );
}

/** One stop for the Tab key, because a row can have forty steps. The arrows go through it. */
function walk(event: KeyboardEvent<HTMLElement>) {
  const ways: Partial<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1 };
  const way = ways[event.key];
  if (!way) return;
  const row = event.currentTarget.closest(".rotation-row");
  const steps = [...(row?.querySelectorAll<HTMLElement>("[data-step]") ?? [])];
  const next = steps[steps.indexOf(event.currentTarget) + way];
  if (!next) return;
  event.preventDefault();
  for (const step of steps) step.tabIndex = step === next ? 0 : -1;
  next.focus();
}

function Part({
  part,
  things,
}: Readonly<{ part: Rotation["parts"][number]; things: Rotation["things"] }>) {
  const { hasAbilities, pull, row } = layOut(part, things);
  return (
    <span className="block border-t border-border px-4 pt-3 pb-4">
      <span className="block font-semibold">{part.name}</span>
      {part.note ? (
        <span className="block text-sm text-pretty text-muted-foreground">{part.note}</span>
      ) : null}
      <span
        aria-label={part.name}
        className={cn("rotation-row", hasAbilities && "rotation-row-high")}
        role="group"
      >
        {row.map((step, index) => (
          <Fragment key={index}>
            {pull > 0 && index === pull ? <span className="rotation-pull">Pull</span> : null}
            <span className={cn("rotation-step", step.isAbility && "rotation-ability")}>
              <StepButton isFirst={index === 0} step={step} />
              <span className="rotation-after">
                {step.before ? <span className="block tabular-nums">{step.before}</span> : null}
                {step.note ? <span className="block">{step.note}</span> : null}
              </span>
            </span>
          </Fragment>
        ))}
        {part.repeats ? (
          <span className="rotation-step">
            <span className="rotation-press">
              <span className="rotation-icon rotation-choice">
                <RepeatIcon aria-hidden="true" className="size-5" />
              </span>
              <span className="rotation-name">Start again</span>
            </span>
          </span>
        ) : null}
      </span>
    </span>
  );
}

function StepButton({ isFirst, step }: Readonly<{ isFirst: boolean; step: Step }>) {
  const look = (
    <>
      {step.isChoice ? (
        <span className="rotation-icon rotation-choice">
          <AsteriskIcon aria-hidden="true" className="size-5" />
        </span>
      ) : (
        <ItemIcon className="rotation-icon" picture={step.picture} />
      )}
      <span className="rotation-name">{shortenName(step.name)}</span>
    </>
  );
  const timing = describeTiming(step);
  return (
    <Tooltip>
      <TooltipTrigger
        closeDelay={80}
        delay={250}
        render={
          <button
            className="rotation-press"
            data-step
            onKeyDown={walk}
            // The keyboard stays with the composer after a click.
            onMouseDown={(event) => event.preventDefault()}
            tabIndex={isFirst ? 0 : -1}
            type="button"
          />
        }
      >
        {look}
      </TooltipTrigger>
      <TooltipContent className="place-tip" sideOffset={6}>
        <span className="block max-w-80 p-1.5" role="note">
          <span className="block text-sm leading-tight font-semibold">
            {step.isChoice ? `${step.name}: your pick` : step.name}
          </span>
          {timing ? (
            <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums">
              {timing}
            </span>
          ) : null}
          {step.does ? (
            <span className="mt-1.5 block text-xs leading-relaxed whitespace-pre-line">
              {step.does}
            </span>
          ) : null}
        </span>
      </TooltipContent>
    </Tooltip>
  );
}
