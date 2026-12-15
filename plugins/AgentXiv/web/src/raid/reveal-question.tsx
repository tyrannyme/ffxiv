import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Asks before it shows the bosses of a duty that this character hasn't cleared. */
export function RevealQuestion({
  className,
  onKeep,
  onReveal,
}: Readonly<{ className?: string; onKeep: () => void; onReveal: () => void }>) {
  return (
    <section aria-label="Show the bosses" className={cn("raid-tracker-reveal", className)}>
      <p className="text-sm text-pretty">
        This character hasn’t cleared this duty. Show its bosses and what they do?
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <Button onClick={onReveal} size="sm" type="button">
          Show them
        </Button>
        <Button onClick={onKeep} size="sm" type="button" variant="ghost">
          Keep hidden
        </Button>
      </div>
    </section>
  );
}
