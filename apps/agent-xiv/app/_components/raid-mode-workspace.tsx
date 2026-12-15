"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { startTransition, useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  DUTY_CATALOG,
  DEFAULT_DUTY_ID,
  getDutyById,
  getDutyByLocation,
  liveDutyCatalogEntry,
} from "@/lib/raid-mode/catalog";
import { guideSections } from "@/lib/raid-mode/authoring";
import { getGuideForDuty } from "@/lib/raid-mode/guides";
import type { DutyCatalogEntry, DutyId } from "@/lib/raid-mode/types";
import { RaidMode } from "./raid-mode";
import type { RaidModeView } from "./raid-mode/helpers";
import { RaidModePanel } from "./raid-mode-panel";
import { useCharacterProfile } from "./use-character-profile";
import { useDutySpoilers } from "./use-duty-spoilers";
import { useRaidEncounterTracking } from "./use-raid-encounter-tracking";
import { useRaidModeStatus } from "./use-raid-mode-status";
import { useRuntimeRaidGuides } from "./use-runtime-raid-guides";

type RaidUrlState = {
  dutyId: DutyId;
  view: RaidModeView;
  encounterId?: string;
};

export function RaidModeWorkspace({ chatHref }: Readonly<{ chatHref: string }>) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileDutiesOpen, setMobileDutiesOpen] = useState(false);
  const autoSelectedRunRef = useRef<string | null>(null);
  const autoSelectionPendingDutyRef = useRef<DutyId | null>(null);
  const { loading: profileLoading, profile, status: profileStatus } = useCharacterProfile();
  const { data: raidStatus } = useRaidModeStatus();
  const runtimeLibrary = useRuntimeRaidGuides();

  const liveDuty =
    liveDutyCatalogEntry(raidStatus?.liveDuty?.cfcId, raidStatus?.liveDuty?.name) ??
    getDutyByLocation(profile?.location);
  const [lastLiveDuty, setLastLiveDuty] = useState<DutyCatalogEntry | undefined>(liveDuty);
  useEffect(() => {
    if (!liveDuty) return;
    setLastLiveDuty((current) =>
      current?.id === liveDuty.id && current.name === liveDuty.name ? current : liveDuty,
    );
  }, [liveDuty]);
  const characterKey = raidStatus?.characterKey ?? characterProfileKey(profile);
  const liveCompletedCfcIds = raidStatus?.completedCfcIds;
  const { isDutyVisible, revealDuty } = useDutySpoilers({
    characterKey,
    liveCompletedCfcIds,
  });

  const urlState = readRaidUrlState(searchParams, liveDuty?.id);

  const selectedDuty =
    (urlState.dutyId === liveDuty?.id ? liveDuty : undefined) ??
    runtimeLibrary.duties.get(urlState.dutyId) ??
    getDutyById(urlState.dutyId) ??
    (urlState.dutyId === lastLiveDuty?.id ? lastLiveDuty : undefined) ??
    getDutyById(DEFAULT_DUTY_ID)!;
  const guideRevealed =
    Boolean(raidStatus?.completedCfcIds.includes(selectedDuty.cfcId)) ||
    isDutyVisible(selectedDuty.cfcId);
  const visible = liveDuty?.id === selectedDuty.id || guideRevealed;
  const guide = visible
    ? (runtimeLibrary.guides.get(selectedDuty.id) ?? getGuideForDuty(selectedDuty.id))
    : undefined;
  const dutyCatalog = useMemo(() => {
    const duties = new Map<DutyId, DutyCatalogEntry>(DUTY_CATALOG.map((duty) => [duty.id, duty]));
    for (const duty of runtimeLibrary.duties.values()) duties.set(duty.id, duty);
    return [...duties.values()];
  }, [runtimeLibrary.duties]);
  const hasGuide = useCallback(
    (dutyId: DutyId) => runtimeLibrary.guides.has(dutyId) || Boolean(getGuideForDuty(dutyId)),
    [runtimeLibrary.guides],
  );
  const bossSections = useMemo(() => (guide ? guideSections(guide, "boss") : []), [guide]);
  const activeEncounterId =
    bossSections.find((encounter) => encounter.id === urlState.encounterId)?.id ??
    bossSections[0]?.id;

  const writeUrl = useCallback(
    (next: RaidUrlState, mode: "push" | "replace") => {
      const params = new URLSearchParams(window.location.search);
      params.set("mode", "raid");
      params.set("duty", next.dutyId);
      params.set("view", next.view);
      if (next.view === "fight" && next.encounterId) {
        params.set("encounter", next.encounterId);
      } else {
        params.delete("encounter");
      }
      router[mode](`?${params.toString()}`, {
        scroll: false,
        transitionTypes: ["raid-content"],
      });
    },
    [router],
  );

  useEffect(() => {
    const runId = raidStatus?.liveDuty?.runId;
    if (!liveDuty || !runId || autoSelectedRunRef.current === runId) return;
    autoSelectedRunRef.current = runId;
    autoSelectionPendingDutyRef.current = liveDuty.id;
    writeUrl({ dutyId: liveDuty.id, view: "prep" }, "replace");
  }, [liveDuty, raidStatus?.liveDuty?.runId, writeUrl]);

  useEffect(() => {
    if (!raidStatus || profileLoading) return;
    const pendingDutyId = autoSelectionPendingDutyRef.current;
    if (pendingDutyId && selectedDuty.id !== pendingDutyId) return;
    if (pendingDutyId === selectedDuty.id) autoSelectionPendingDutyRef.current = null;
    const nextView = guide ? urlState.view : "prep";
    const nextEncounter =
      guide && nextView === "fight"
        ? (bossSections.find((encounter) => encounter.id === urlState.encounterId)?.id ??
          bossSections[0]?.id)
        : undefined;
    const next: RaidUrlState = {
      dutyId: selectedDuty.id,
      view: nextView,
      encounterId: nextEncounter,
    };
    const params = new URLSearchParams(window.location.search);
    const current = `${params.get("duty")}|${params.get("view")}|${params.get("encounter") ?? ""}`;
    const desired = `${next.dutyId}|${next.view}|${next.encounterId ?? ""}`;
    if (current !== desired) writeUrl(next, "replace");
  }, [
    guide,
    bossSections,
    profileLoading,
    raidStatus,
    selectedDuty.id,
    urlState.encounterId,
    urlState.view,
    writeUrl,
  ]);

  const closeMobileDuties = useCallback(() => setMobileDutiesOpen(false), []);
  const openMobileDuties = useCallback(() => setMobileDutiesOpen(true), []);
  const revealSelectedDuty = useCallback(
    () => startTransition(() => revealDuty(selectedDuty.cfcId)),
    [revealDuty, selectedDuty.cfcId],
  );

  const selectDuty = useCallback(
    (dutyId: DutyId) => {
      autoSelectionPendingDutyRef.current = null;
      writeUrl({ dutyId, view: "prep" }, "push");
      closeMobileDuties();
    },
    [closeMobileDuties, writeUrl],
  );

  const changeView = useCallback(
    (nextView: RaidModeView) => {
      writeUrl(
        {
          dutyId: selectedDuty.id,
          view: nextView,
          encounterId: nextView === "fight" ? activeEncounterId : undefined,
        },
        "push",
      );
    },
    [activeEncounterId, selectedDuty.id, writeUrl],
  );

  const changeEncounter = useCallback(
    (encounterId: string) => {
      writeUrl(
        {
          dutyId: selectedDuty.id,
          view: "fight",
          encounterId,
        },
        "push",
      );
    },
    [selectedDuty.id, writeUrl],
  );

  const autoNavigate = useCallback(
    (navigation: { view: "prep" } | { view: "fight"; encounterId: string }) => {
      writeUrl(
        navigation.view === "fight"
          ? {
              dutyId: selectedDuty.id,
              view: "fight",
              encounterId: navigation.encounterId,
            }
          : { dutyId: selectedDuty.id, view: "prep" },
        "replace",
      );
    },
    [selectedDuty.id, writeUrl],
  );
  const tracking = useRaidEncounterTracking({
    dutyId: selectedDuty.id,
    guide,
    onAutoNavigate: autoNavigate,
    status: raidStatus,
  });

  const panel = (
    <RaidModePanel
      activeDutyId={selectedDuty.id}
      chatHref={chatHref}
      duties={dutyCatalog}
      hasGuide={hasGuide}
      isDutyVisible={isDutyVisible}
      liveDuty={liveDuty}
      onSelectDuty={selectDuty}
      profile={profile}
      profileStatus={profileStatus}
    />
  );

  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-background text-foreground">
      <aside
        aria-label="Raid duties"
        className="hidden w-64 shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground md:flex"
      >
        {panel}
      </aside>

      <Sheet onOpenChange={setMobileDutiesOpen} open={mobileDutiesOpen}>
        <SheetContent className="w-[min(20rem,88vw)] gap-0 overscroll-contain p-0" side="left">
          <SheetHeader className="sr-only">
            <SheetTitle>Duties</SheetTitle>
            <SheetDescription>Select a duty to view in Raid Mode.</SheetDescription>
          </SheetHeader>
          {panel}
        </SheetContent>
      </Sheet>

      <div className="min-w-0 flex-1">
        <RaidMode
          activeEncounterId={activeEncounterId}
          chatHref={chatHref}
          duty={selectedDuty}
          guideRevealed={guideRevealed}
          guide={guide}
          liveDuty={liveDuty}
          onEncounterChange={changeEncounter}
          onOpenDuties={openMobileDuties}
          onRevealDuty={revealSelectedDuty}
          onViewChange={changeView}
          status={raidStatus}
          tracking={tracking}
          view={urlState.view}
          visible={visible}
        />
      </div>
    </div>
  );
}

function readRaidUrlState(
  params: Readonly<{ get: (key: string) => string | null }>,
  liveDutyId?: DutyId,
): RaidUrlState {
  const requested = params.get("duty");
  const dutyId: DutyId =
    requested && isDutyId(requested) ? requested : (liveDutyId ?? DEFAULT_DUTY_ID);
  const requestedView = params.get("view");
  const view: RaidModeView =
    requestedView === "prep" || requestedView === "fight" ? requestedView : "prep";
  const encounterId = params.get("encounter") ?? undefined;
  return { dutyId, view, encounterId };
}

function isDutyId(value: string): value is DutyId {
  return /^cfc:\d+$/.test(value);
}

function characterProfileKey(profile: ReturnType<typeof useCharacterProfile>["profile"]) {
  return profile ? `${profile.name}@${profile.world}` : null;
}
