import { ArrowLeftIcon, SearchIcon, SwordsIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { buttonVariants, Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CharacterPortrait } from "@/app/character-card";
import { cn } from "@/lib/utils";
import { GamePicture } from "./game-picture";
import { dutyIcon } from "./helpers";
import type { DutyCatalogEntry } from "./types";

const EXPANSIONS = [
  "A Realm Reborn",
  "Heavensward",
  "Stormblood",
  "Shadowbringers",
  "Endwalker",
  "Dawntrail",
];

export function DutyPanel({
  activeId,
  chatHref,
  duties,
  isKnown,
  live,
  onSelect,
  seen,
}: Readonly<{
  activeId?: number;
  chatHref: string;
  duties: readonly DutyCatalogEntry[];
  /** A character was in the game at some time, so the list can say which duties it has cleared. */
  isKnown: boolean;
  live?: DutyCatalogEntry;
  onSelect: (duty: number) => void;
  seen: readonly number[];
}>) {
  const [query, setQuery] = useState("");
  const groups = useMemo(() => {
    const asked = query.trim().toLocaleLowerCase();
    const visible = new Set(seen);
    const found = duties
      .filter((duty) => duty.cfcId !== live?.cfcId)
      // A name that matches would give away a duty the player hasn't met.
      .filter(
        (duty) =>
          !asked || (visible.has(duty.cfcId) && duty.name.toLocaleLowerCase().includes(asked)),
      )
      .toSorted((a, b) => (a.level ?? 0) - (b.level ?? 0) || a.cfcId - b.cfcId);
    return EXPANSIONS.map((expansion) => ({
      expansion,
      duties: found.filter((duty) => duty.expansion === expansion),
    })).filter((group) => group.duties.length > 0);
  }, [duties, live?.cfcId, query, seen]);

  const button = (duty: DutyCatalogEntry, visible: boolean) => (
    <DutyButton
      active={duty.cfcId === activeId}
      duty={duty}
      live={duty.cfcId === live?.cfcId}
      onSelect={() => onSelect(duty.cfcId)}
      visible={visible}
    />
  );

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col gap-2.5 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
      <CharacterPortrait />
      {live ? button(live, true) : null}

      {isKnown ? (
        <label className="flex h-9 shrink-0 cursor-text items-center gap-2 rounded-lg px-2.5 text-muted-foreground focus-within:bg-sidebar-accent focus-within:text-foreground hover:bg-sidebar-accent">
          <SearchIcon aria-hidden="true" className="size-4 shrink-0" />
          <input
            aria-label="Search duties"
            autoComplete="off"
            className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search duties"
            type="search"
            value={query}
          />
        </label>
      ) : null}

      <ScrollArea className="-mx-1 min-h-0 flex-1 px-1">
        <nav aria-label="Duties" className="flex flex-col gap-3">
          {isKnown ? null : (
            <p className="px-2.5 py-2 text-sm text-pretty text-muted-foreground">
              Your duties are here once you’re in the game.
            </p>
          )}
          {(isKnown ? groups : []).map((group) => (
            <section aria-label={group.expansion} key={group.expansion}>
              <h3 className="px-2.5 pb-1 text-sm text-muted-foreground">{group.expansion}</h3>
              <ul className="flex flex-col gap-px">
                {group.duties.map((duty) => (
                  <li className="raid-panel-duty" key={duty.cfcId}>
                    {button(duty, seen.includes(duty.cfcId))}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {groups.length === 0 && query ? (
            <p className="px-2.5 py-2 text-sm text-pretty text-muted-foreground">
              No duty you’ve seen has that name.
            </p>
          ) : null}
        </nav>
      </ScrollArea>

      <a
        className={cn(
          buttonVariants({ variant: "secondary" }),
          "h-10 shrink-0 justify-start gap-2.5 px-3 text-base font-semibold",
        )}
        href={chatHref}
      >
        <ArrowLeftIcon aria-hidden="true" />
        Back to your chats
      </a>
    </div>
  );
}

function DutyButton({
  active,
  duty,
  live,
  onSelect,
  visible,
}: Readonly<{
  active: boolean;
  duty: DutyCatalogEntry;
  live: boolean;
  onSelect: () => void;
  visible: boolean;
}>) {
  return (
    <Button
      aria-current={active ? "page" : undefined}
      aria-label={visible ? duty.name : `A level ${duty.level} duty you haven’t cleared`}
      className={cn(
        "h-10 w-full shrink-0 justify-start gap-2.5 px-2.5 text-sm font-normal hover:bg-sidebar-accent",
        active && "bg-sidebar-accent",
        live && "bg-primary text-primary-foreground hover:bg-primary/85",
      )}
      onClick={onSelect}
      type="button"
      variant="ghost"
    >
      <GamePicture
        className={cn("size-6 shrink-0 object-contain", !visible && "opacity-55 grayscale")}
        fallback={
          <SwordsIcon aria-hidden="true" className="size-6 shrink-0 p-1 text-muted-foreground" />
        }
        loading="lazy"
        src={dutyIcon(duty)}
      />
      <span className="min-w-0 flex-1 truncate text-left">{visible ? duty.name : "???"}</span>
      <span
        className={cn(
          "shrink-0 text-xs tabular-nums",
          live ? "font-semibold" : "text-muted-foreground",
        )}
      >
        {live ? "You’re here" : duty.level}
      </span>
    </Button>
  );
}
