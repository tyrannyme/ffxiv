import { SwordsIcon } from "lucide-react";

import { GameImage } from "@/components/game-image";
import { dutyBannerPath } from "@/lib/raid-mode/duty-images";
import type { DutyCatalogEntry } from "@/lib/raid-mode/types";
import { cn } from "@/lib/utils";

export function DutyBanner({
  className,
  duty,
}: Readonly<{ className?: string; duty: DutyCatalogEntry }>) {
  const src = dutyBannerPath(duty);
  if (!src) return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative aspect-[47/15] w-full overflow-hidden rounded-md border border-border bg-muted",
        className,
      )}
    >
      <GameImage
        alt=""
        className="object-cover opacity-90 saturate-[.9]"
        fallback={
          <SwordsIcon className="absolute inset-0 m-auto size-6 text-muted-foreground opacity-60" />
        }
        fill
        sizes="(min-width: 1024px) 264px, 448px"
        src={src}
      />
    </div>
  );
}
