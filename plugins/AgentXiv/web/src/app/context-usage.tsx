import { Button } from "@/components/ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";
import type { Usage } from "@/lib/api";
import { cn } from "@/lib/utils";

/** Beyond this a conversation gets slow and forgetful, whatever the model allows. */
const FULL_TOKENS = 200_000;
const CIRCUMFERENCE = 2 * Math.PI * 10;

const compact = new Intl.NumberFormat(undefined, { notation: "compact" });
const percent = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1, style: "percent" });

/** How full the conversation is. */
export function ContextUsage({ usage }: Readonly<{ usage?: Usage }>) {
  const used = usage?.contextTokens ?? 0;
  const share = Math.min(1, used / FULL_TOKENS);
  const color =
    share >= 0.9
      ? "text-destructive"
      : share >= 0.75
        ? "text-brand-highlight"
        : "text-muted-foreground";

  return (
    <HoverCard>
      <HoverCardTrigger
        render={
          <Button
            aria-label={`Conversation size: ${percent.format(share)}`}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <svg
              aria-hidden="true"
              className={cn("-rotate-90", color)}
              fill="none"
              height="20"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="20"
            >
              <circle cx="12" cy="12" opacity="0.25" r="10" />
              <circle
                cx="12"
                cy="12"
                opacity="0.7"
                r="10"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - share)}
                strokeLinecap="round"
              />
            </svg>
          </Button>
        }
      />
      <HoverCardContent align="end" className="min-w-60 p-3 text-xs" side="top" sideOffset={8}>
        <div className="mb-2 flex justify-between gap-3">
          <span>{percent.format(share)}</span>
          <span className="font-mono text-muted-foreground">
            {compact.format(used)} / {compact.format(FULL_TOKENS)}
          </span>
        </div>
        <Progress className="bg-muted" value={share * 100} />
        {usage ? (
          <dl className="mt-3 grid grid-cols-2 gap-y-1.5 [&_dd]:text-right [&_dt]:text-muted-foreground">
            <dt>Last answer read</dt>
            <dd>{compact.format(usage.inputTokens)}</dd>
            <dt>Last answer wrote</dt>
            <dd>{compact.format(usage.outputTokens)}</dd>
            <dt>From cache</dt>
            <dd>{compact.format(usage.cachedTokens)}</dd>
          </dl>
        ) : null}
      </HoverCardContent>
    </HoverCard>
  );
}
