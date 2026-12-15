import { RadioIcon, SearchIcon, ShieldQuestionIcon, SwordsIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants, Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CharacterCard } from "@/app/character-card";
import { APP_NAME } from "@/lib/app-name";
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
  live,
  onSelect,
  seen,
}: Readonly<{
  activeId?: number;
  chatHref: string;
  duties: readonly DutyCatalogEntry[];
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
    <div className="flex min-h-0 w-full flex-1 flex-col">
      <a
        aria-label="Back to the chat"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "h-12 w-full rounded-none border-x-0 border-t-0 border-b-sidebar-border px-4 hover:bg-sidebar-accent",
        )}
        href={chatHref}
      >
        <img alt="" height={20} src="/favicon.png" width={20} />
        <span
          className="flex-1 truncate text-left text-sm font-medium tracking-tight"
          translate="no"
        >
          {APP_NAME}
        </span>
        <Badge variant="outline">Raid</Badge>
      </a>

      <section className="shrink-0 border-b border-sidebar-border p-2">
        <h2 className="raid-panel-kicker px-2 pb-1.5">Current duty</h2>
        {live ? (
          button(live, true)
        ) : (
          <p className="flex min-h-9 items-center px-2 text-xs text-muted-foreground">
            You’re not in a duty
          </p>
        )}
      </section>

      <div className="flex shrink-0 flex-col gap-2 px-3 pt-3 pb-2">
        <h2 className="text-sm font-medium">Duties</h2>
        <div className="relative">
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label="Search duties"
            autoComplete="off"
            className="h-11 bg-background pl-8 text-base md:h-9 md:text-sm"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search duties…"
            type="search"
            value={query}
          />
        </div>
      </div>

      <ScrollArea className="min-h-0 flex-1 px-2 pb-2">
        <nav aria-label="Duties">
          {groups.map((group) => (
            <section aria-label={group.expansion} className="pt-2" key={group.expansion}>
              <h3 className="raid-panel-kicker px-2 pb-1.5">{group.expansion}</h3>
              <ul className="flex flex-col gap-0.5">
                {group.duties.map((duty) => (
                  <li className="raid-panel-duty" key={duty.cfcId}>
                    {button(duty, seen.includes(duty.cfcId))}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {groups.length === 0 && query ? (
            <p className="px-2 py-4 text-sm text-pretty text-muted-foreground">
              No duty you’ve seen has that name.
            </p>
          ) : null}
        </nav>
      </ScrollArea>
      <CharacterCard compact />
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
        "h-auto min-h-11 w-full justify-start gap-2 rounded-md px-2 py-1.5 text-sm font-normal hover:bg-sidebar-accent md:min-h-9",
        active && "bg-sidebar-accent text-sidebar-accent-foreground",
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
      {live ? (
        <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
          <RadioIcon aria-hidden="true" className="size-3" />
          Live
        </span>
      ) : (
        <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground tabular-nums">
          {visible ? null : <ShieldQuestionIcon aria-hidden="true" className="size-3.5" />}
          {duty.level}
        </span>
      )}
    </Button>
  );
}
