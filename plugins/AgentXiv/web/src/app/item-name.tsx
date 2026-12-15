import type { ReactNode } from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { KnownItem } from "@/lib/items";
import { GamePicture } from "@/raid/game-picture";
import { useItems } from "./use-game-names";

/** The size comes from where it stands. */
export function ItemIcon({
  className = "",
  picture,
}: Readonly<{ className?: string; picture?: string }>) {
  return (
    <span aria-hidden="true" className={`item-icon ${className}`}>
      <GamePicture draggable={false} src={picture} />
    </span>
  );
}

/** What kind of thing it is, in a few words. */
export function describeItem({ itemLevel, kind }: Pick<KnownItem, "itemLevel" | "kind">) {
  return [itemLevel ? `Item level ${itemLevel}` : "", kind].filter(Boolean).join(", ");
}

/** An item in a sentence. */
export function ItemName({ children, id }: Readonly<{ children: ReactNode; id: string }>) {
  const item = useItems()?.find(Number(id));
  if (!item) return children;
  return (
    <Tooltip>
      <TooltipTrigger closeDelay={80} delay={250} render={<span className="item-name" />}>
        <ItemIcon picture={item.picture} />
        {children}
      </TooltipTrigger>
      <TooltipContent className="place-tip" sideOffset={6}>
        <span className="flex max-w-72 items-center gap-3 p-1 pe-2" role="note">
          <ItemIcon className="size-10" picture={item.picture} />
          <span className="min-w-0">
            <span className="block text-sm leading-tight font-semibold">{item.name}</span>
            <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums">
              {describeItem(item)}
            </span>
          </span>
        </span>
      </TooltipContent>
    </Tooltip>
  );
}
