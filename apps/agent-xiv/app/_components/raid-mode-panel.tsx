"use client";

import { RadioIcon, SearchIcon, ShieldQuestionIcon, SwordsIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";

import { GameImage } from "@/components/game-image";
import { Badge } from "@/components/ui/badge";
import { buttonVariants, Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { dutyTypeIcon } from "@/lib/raid-mode/duty-icons";
import type { DutyCatalogEntry, DutyId } from "@/lib/raid-mode/types";
import { cn } from "@/lib/utils";
import { BridgeNoCharacterCard, CharacterProfileCard } from "./character-profile-card";
import { RAID_BACK_TRANSITION } from "./raid-mode/helpers";
import type { OnlineCharacterProfile } from "./use-character-profile";

export function RaidModePanel({
  activeDutyId,
  chatHref,
  duties: dutyCatalog,
  hasGuide,
  isDutyVisible,
  liveDuty,
  onSelectDuty,
  profile,
  profileStatus,
}: Readonly<{
  activeDutyId: DutyId;
  chatHref: string;
  duties: readonly DutyCatalogEntry[];
  hasGuide: (dutyId: DutyId) => boolean;
  isDutyVisible: (cfcId: number) => boolean;
  liveDuty?: DutyCatalogEntry;
  onSelectDuty: (dutyId: DutyId) => void;
  profile: OnlineCharacterProfile | null;
  profileStatus: string;
}>) {
  const [query, setQuery] = useState("");
  const handleQueryChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value),
    [],
  );
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const duties = useMemo(
    () =>
      dutyCatalog
        .filter((duty) => duty.id !== liveDuty?.id)
        .filter((duty) => {
          if (!normalizedQuery) return true;
          return isDutyVisible(duty.cfcId)
            ? duty.name.toLocaleLowerCase().includes(normalizedQuery)
            : "???".includes(normalizedQuery);
        }),
    [dutyCatalog, isDutyVisible, liveDuty?.id, normalizedQuery],
  );

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col">
      <Link
        aria-label="Return to Agent Mode"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "relative isolate h-12 w-full overflow-hidden rounded-none border-x-0 border-t-0 border-b-sidebar-border px-4 hover:bg-sidebar-accent hover:text-brand-highlight",
        )}
        href={chatHref}
        transitionTypes={RAID_BACK_TRANSITION}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-linear-to-r from-transparent via-brand/20 to-transparent opacity-0 transition-[translate,opacity] duration-500 ease-out group-hover/button:translate-x-[400%] group-hover/button:opacity-100 motion-reduce:hidden"
        />
        <span className="relative flex min-w-0 flex-1 items-center gap-2">
          <Image alt="" height={20} priority src="/favicon.png" width={20} />
          <span className="truncate text-sm font-medium tracking-tight" translate="no">
            Agent XIV
          </span>
        </span>
        <Badge className="relative" variant="outline">
          Raid
        </Badge>
      </Link>

      <section className="min-h-[4.875rem] shrink-0 border-b border-sidebar-border px-2 py-2">
        <h2 className="raid-panel-kicker px-2 pb-1.5">Current duty</h2>
        {liveDuty ? (
          <DutyButton
            active={liveDuty.id === activeDutyId}
            duty={liveDuty}
            guideAvailable={hasGuide(liveDuty.id)}
            live
            onSelect={onSelectDuty}
            visible
          />
        ) : (
          <p className="flex min-h-9 items-center px-2 text-xs text-muted-foreground">
            No active duty
          </p>
        )}
      </section>

      <DutyBrowser
        activeDutyId={activeDutyId}
        duties={duties}
        handleQueryChange={handleQueryChange}
        hasGuide={hasGuide}
        isDutyVisible={isDutyVisible}
        liveDuty={liveDuty}
        onSelectDuty={onSelectDuty}
        query={query}
      />

      {profileStatus === "in_game" && profile ? (
        <div className="min-h-[5.5rem] shrink-0 border-t border-sidebar-border px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <CharacterProfileCard compact profile={profile} />
        </div>
      ) : profileStatus === "no_character" ? (
        <div className="min-h-[5.5rem] shrink-0 border-t border-sidebar-border px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <BridgeNoCharacterCard />
        </div>
      ) : (
        <div className="min-h-[5.5rem] shrink-0 border-t border-sidebar-border px-4 pt-3 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <output className="text-xs text-muted-foreground">Game connection offline</output>
        </div>
      )}
    </div>
  );
}

function DutyBrowser({
  activeDutyId,
  duties,
  handleQueryChange,
  hasGuide,
  isDutyVisible,
  liveDuty,
  onSelectDuty,
  query,
}: Readonly<{
  activeDutyId: DutyId;
  duties: readonly DutyCatalogEntry[];
  handleQueryChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  hasGuide: (dutyId: DutyId) => boolean;
  isDutyVisible: (cfcId: number) => boolean;
  liveDuty?: DutyCatalogEntry;
  onSelectDuty: (dutyId: DutyId) => void;
  query: string;
}>) {
  const dutyGroups = duties.reduce<Array<{ expansion: string; duties: DutyCatalogEntry[] }>>(
    (groups, duty) => {
      const current = groups.at(-1);
      if (current?.expansion === duty.expansion) current.duties.push(duty);
      else groups.push({ expansion: duty.expansion, duties: [duty] });
      return groups;
    },
    [],
  );

  return (
    <>
      <div className="flex shrink-0 flex-col gap-2 px-3 pt-3 pb-2">
        <h2 className="text-sm font-medium">Duties</h2>
        <label className="sr-only" htmlFor="raid-duty-search">
          Search duties
        </label>
        <div className="relative">
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            autoComplete="off"
            className="h-11 bg-background pl-8 text-base md:h-9 md:text-sm"
            id="raid-duty-search"
            name="raid-duty-search"
            onChange={handleQueryChange}
            placeholder="Search duties…"
            type="search"
            value={query}
          />
        </div>
      </div>

      <ScrollArea className="min-h-0 flex-1 px-2 pb-2">
        <nav aria-label="Duties">
          {dutyGroups.map((group, groupIndex) => (
            <section aria-label={group.expansion} key={group.expansion}>
              <h3
                className={cn("raid-panel-kicker px-2 pb-1.5", groupIndex === 0 ? "pt-1" : "pt-3")}
              >
                {group.expansion}
              </h3>
              <ul className="flex flex-col gap-0.5">
                {group.duties.map((duty) => (
                  <li key={duty.id}>
                    <DutyButton
                      active={duty.id === activeDutyId}
                      duty={duty}
                      guideAvailable={hasGuide(duty.id)}
                      live={duty.id === liveDuty?.id}
                      onSelect={onSelectDuty}
                      visible={isDutyVisible(duty.cfcId) || duty.id === liveDuty?.id}
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {duties.length === 0 ? (
            <p className="px-2 py-4 text-sm text-muted-foreground">No duties match your search.</p>
          ) : null}
        </nav>
      </ScrollArea>
    </>
  );
}

function DutyButton({
  active,
  duty,
  guideAvailable,
  live,
  onSelect,
  visible,
}: Readonly<{
  active: boolean;
  duty: DutyCatalogEntry;
  guideAvailable: boolean;
  live: boolean;
  onSelect: (dutyId: DutyId) => void;
  visible: boolean;
}>) {
  const handleSelect = useCallback(() => onSelect(duty.id), [duty.id, onSelect]);
  return (
    <Button
      aria-current={active ? "page" : undefined}
      aria-label={visible ? `View ${duty.name}` : "View undiscovered duty"}
      className={cn(
        "h-auto min-h-11 w-full justify-start gap-2 rounded-md px-2 py-1.5 text-sm font-normal hover:bg-sidebar-accent md:min-h-9",
        active && "bg-sidebar-accent text-sidebar-accent-foreground",
      )}
      onClick={handleSelect}
      type="button"
      variant="ghost"
    >
      <GameImage
        alt=""
        aria-hidden="true"
        className={cn("size-6 shrink-0 object-contain", !visible && "grayscale opacity-55")}
        fallback={
          <SwordsIcon aria-hidden="true" className="size-6 shrink-0 p-1 text-muted-foreground" />
        }
        height={24}
        src={dutyTypeIcon(duty)}
        unoptimized
        width={24}
      />
      <span className="min-w-0 flex-1 truncate text-left">{visible ? duty.name : "???"}</span>
      {live ? (
        <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
          <RadioIcon aria-hidden="true" className="size-3" />
          Live
        </span>
      ) : visible && guideAvailable ? (
        <span className="shrink-0 text-xs text-muted-foreground">Guide</span>
      ) : !visible ? (
        <ShieldQuestionIcon
          aria-hidden="true"
          className="size-3.5 shrink-0 text-muted-foreground"
        />
      ) : null}
    </Button>
  );
}
