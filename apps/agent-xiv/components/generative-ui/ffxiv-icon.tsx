import { DiamondIcon } from "lucide-react";

import { GameImage } from "@/components/game-image";
import { resolveFfxivIconAsset } from "@/lib/ffxiv-icons/assets";
import { cn } from "@/lib/utils";

const iconSizes = {
  large: 56,
  medium: 40,
  small: 24,
  tiny: 16,
} as const;

type FfxivIconSize = keyof typeof iconSizes;

export function FfxivIcon({
  alt,
  assetId,
  className,
  size = "medium",
}: Readonly<{
  alt: string;
  assetId: string;
  className?: string;
  size?: FfxivIconSize;
}>) {
  const asset = resolveFfxivIconAsset(assetId);
  if (!asset) return null;
  const pixels = iconSizes[size];

  return (
    <GameImage
      alt={alt}
      className={cn("shrink-0 object-contain", className)}
      fallback={
        <MissingIcon
          assetId={assetId}
          className={className}
          label={alt}
          pixels={pixels}
          showsJob={size !== "tiny"}
        />
      }
      height={pixels}
      src={asset.path}
      width={pixels}
    />
  );
}

function MissingIcon({
  assetId,
  className,
  label,
  pixels,
  showsJob,
}: Readonly<{
  assetId: string;
  className?: string;
  label: string;
  pixels: number;
  showsJob: boolean;
}>) {
  const job = showsJob ? /^actor:([A-Z]{3})$/.exec(assetId)?.[1] : undefined;
  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label || undefined}
      className={cn("shrink-0 text-muted-foreground", className)}
      role={label ? "img" : undefined}
      style={{ height: pixels, width: pixels }}
    >
      <span className="flex size-full items-center justify-center text-[0.625rem] leading-none font-medium">
        {job ?? <DiamondIcon aria-hidden="true" className="size-1/2" />}
      </span>
    </span>
  );
}
