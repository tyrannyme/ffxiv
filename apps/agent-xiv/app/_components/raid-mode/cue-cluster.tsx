import { SkullIcon, TriangleAlertIcon } from "lucide-react";

import { GameImage } from "@/components/game-image";
import { MECHANIC_CUE_ASSETS } from "@/lib/raid-mode/assets";
import type { MechanicCue } from "@/lib/raid-mode/types";
import { cn } from "@/lib/utils";

export function CueCluster({
  cues,
  emphasis,
  fallback = false,
}: Readonly<{
  cues?: readonly MechanicCue[];
  emphasis: "lead" | "support";
  fallback?: boolean;
}>) {
  const first = cues?.[0];
  const second = cues?.[1];
  const size = emphasis === "lead" ? "size-16 sm:size-[4.5rem]" : "size-9";
  const px = emphasis === "lead" ? 72 : 36;

  if (!first && !fallback) return null;

  const primary = first ? MECHANIC_CUE_ASSETS[first] : "/icons/raid/actors/enemy1.png";
  const FallbackIcon = first ? TriangleAlertIcon : SkullIcon;
  const secondary = second ? MECHANIC_CUE_ASSETS[second] : undefined;

  return (
    <span aria-hidden="true" className={cn("relative block shrink-0", size)}>
      <span className="raid-cue-glyph flex size-full items-center justify-center overflow-hidden">
        <GameImage
          alt=""
          className="size-full object-contain"
          fallback={<FallbackIcon className="size-3/5 text-muted-foreground" />}
          height={px}
          src={primary}
          unoptimized
          width={px}
        />
      </span>
      {secondary ? (
        <span
          className={cn(
            // Without its picture the badge says nothing, so it goes away.
            "raid-cue-badge absolute -right-1 -bottom-1 hidden items-center justify-center p-0.5 has-[img]:flex",
            emphasis === "lead" ? "size-7" : "size-5",
          )}
        >
          <GameImage
            alt=""
            className="size-full object-contain"
            fallback={null}
            height={emphasis === "lead" ? 24 : 18}
            src={secondary}
            unoptimized
            width={emphasis === "lead" ? 24 : 18}
          />
        </span>
      ) : null}
    </span>
  );
}
