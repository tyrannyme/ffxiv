import { type CSSProperties, useState } from "react";

import { type BagChange, type BagItem, isMoved, placePages } from "@/lib/bag-change";
import { cn } from "@/lib/utils";

export type Moment = "before" | "after";

const SLOT = "calc(var(--slot) - 2px)";
const at = (left: number, top: number): CSSProperties => ({
  translate: `calc(var(--slot) * ${left}) calc(var(--slot) * ${top})`,
});

/** The player's bags as the game shows them. What moved stands out, and glides when the moment changes. */
export function BagsBoard({
  change,
  moment,
  onPoint,
  pointed,
  room,
}: Readonly<{
  change: BagChange;
  moment: Moment;
  onPoint: (item: BagItem | undefined) => void;
  pointed?: BagItem;
  /** How many slots fit next to each other. */
  room: number;
}>) {
  const [board] = useState(() => placePages(change.pages, room));
  const place = (item: BagItem, when: Moment) => {
    const { page, x, y } = item[when];
    const { left, top } = board.pages[page];
    return at(left + x, top + y);
  };
  const other = moment === "after" ? "before" : "after";

  return (
    <div className="@container w-full" style={{ maxWidth: `${board.columns * 1.75}rem` }}>
      <div
        className="relative"
        onPointerLeave={() => onPoint(undefined)}
        onPointerOver={(event) => {
          const index = (event.target as HTMLElement).dataset.item;
          onPoint(index ? change.items[Number(index)] : undefined);
        }}
        style={
          {
            "--slot": `${100 / board.columns}cqw`,
            height: `calc(var(--slot) * ${board.rows})`,
          } as CSSProperties
        }
      >
        {board.pages.map((page) => (
          <div
            className="absolute top-0 left-0"
            key={page.name ?? ""}
            style={at(page.left, page.top)}
          >
            {page.name ? (
              <p className="absolute bottom-full pb-1 text-xs font-medium whitespace-nowrap text-muted-foreground">
                {page.name}
              </p>
            ) : null}
            <div
              className="grid gap-0.5"
              style={{
                gridTemplateColumns: `repeat(${page.columns}, ${SLOT})`,
                gridAutoRows: SLOT,
              }}
            >
              {Array.from({ length: page.columns * page.rows }, (_, slot) => (
                <span className="rounded-[18%] bg-foreground/6" key={slot} />
              ))}
            </div>
          </div>
        ))}
        {change.items.map((item, index) => {
          const moved = isMoved(item);
          const { x, y } = item.after;
          return (
            <img
              alt=""
              className={cn(
                "absolute top-0 left-0 rounded-[18%] transition-[translate,opacity,scale] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
                moved ? "z-1" : "opacity-30",
                item.madeRoom && "opacity-60",
                item.joined && moment === "after" && "scale-50 opacity-0",
                item === pointed && "z-2 opacity-100 outline-2 outline-ring",
              )}
              data-item={index}
              draggable={false}
              // Its place at the start is the only thing about it that never changes.
              key={`${item.before.page}/${item.before.x}/${item.before.y}`}
              src={item.picture}
              style={{
                ...place(item, moment),
                height: SLOT,
                // From the corner down, so that the eye can follow.
                transitionDelay: moved && item !== pointed ? `${(x + y) * 12}ms` : undefined,
                width: SLOT,
              }}
            />
          );
        })}
        {pointed && isMoved(pointed) ? (
          <span
            className="pointer-events-none absolute top-0 left-0 z-2 rounded-[18%] border-2 border-dashed border-ring"
            style={{ ...place(pointed, other), height: SLOT, width: SLOT }}
          />
        ) : null}
      </div>
    </div>
  );
}
