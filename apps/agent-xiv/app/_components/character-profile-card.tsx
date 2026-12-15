"use client";

import { ExternalLinkIcon } from "lucide-react";

import { GameImage } from "@/components/game-image";
import { cn } from "@/lib/utils";
import type { OnlineCharacterProfile } from "./use-character-profile";

/**
 * Sidebar character strip when a local character is in the world.
 *
 * Lodestone fl0 portraits are ~880×1200 full-body. A matching 3:4 box shows
 * the whole figure tiny — so we zoom the upper frame (face + shoulders).
 *
 * Presence is dual-cued (not color-only): a cutout on the portrait plus
 * “In game” in the meta line. Not shown on title / character select.
 */
export function CharacterProfileCard({
  profile,
  className,
  compact = false,
}: Readonly<{
  profile: OnlineCharacterProfile;
  className?: string;
  compact?: boolean;
}>) {
  // Prefer full Lodestone portrait (fl0); face crop is too tight for shoulders.
  const imageUrl = profile.portraitUrl ?? profile.faceUrl;
  const initials = profile.name
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const initialsTile = (
    <span
      aria-hidden="true"
      className="flex size-full items-center justify-center text-sm font-medium text-muted-foreground"
    >
      {initials || "?"}
    </span>
  );

  const jobLine = [
    [profile.jobAbbreviation || profile.job, profile.level > 0 ? String(profile.level) : ""]
      .filter(Boolean)
      .join(" "),
    profile.world || null,
  ]
    .filter(Boolean)
    .join(" · ");

  const content = (
    <div
      className={cn(
        "rounded-lg px-2 py-2 text-left transition-colors",
        compact
          ? "grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-2"
          : "flex flex-col gap-2.5",
        profile.lodestoneUrl && "hover:bg-sidebar-accent",
        className,
      )}
    >
      {/*
        Portrait root is not overflow-clipped so the presence cutout can sit on
        the corner with a clean sidebar-colored ring (Discord-style, without a
        glass label over the face).
      */}
      <div className="relative">
        <div
          className={cn(
            "relative overflow-hidden rounded-md bg-muted ring-1 ring-emerald-500/40 dark:ring-emerald-400/35",
            compact ? "size-14" : "h-44 w-full",
          )}
        >
          {imageUrl ? (
            /*
              fl0 is full-body (~3:4). Cover alone still shows most of the figure
              in this wide frame; scale from the upper body so the face fills the
              card (roughly the top third of the source portrait).
            */
            <GameImage
              alt=""
              className="absolute inset-0 size-full origin-[center_12%] scale-[2.15] object-cover object-[center_12%]"
              fallback={initialsTile}
              height={440}
              referrerPolicy="no-referrer"
              src={imageUrl}
              unoptimized
              width={240}
            />
          ) : (
            initialsTile
          )}
        </div>
        <PresenceCutout />
      </div>

      <div className="flex min-w-0 items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium leading-tight" translate="no">
            {profile.name}
            {profile.companyTag ? (
              <span className="ml-1 font-normal text-muted-foreground">«{profile.companyTag}»</span>
            ) : null}
          </p>
          <p className="mt-1 flex min-w-0 items-center gap-1.5 text-xs leading-tight">
            <LiveDot />
            <span className="truncate">
              <span className="font-medium text-foreground">In game</span>
              {profile.location ? (
                <span className="text-muted-foreground"> · {profile.location}</span>
              ) : null}
            </span>
          </p>
          {jobLine ? (
            <p className="mt-0.5 truncate text-xs text-muted-foreground tabular-nums">{jobLine}</p>
          ) : null}
        </div>
        {profile.lodestoneUrl ? (
          <ExternalLinkIcon
            aria-hidden="true"
            className="mt-0.5 size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover/profile:opacity-100"
          />
        ) : null}
      </div>
    </div>
  );

  if (profile.lodestoneUrl) {
    return (
      <a
        aria-label={`${profile.name}, in game at ${profile.location || "unknown location"} — open Lodestone profile`}
        className="group/profile block focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none"
        href={profile.lodestoneUrl}
        rel="noreferrer"
        target="_blank"
      >
        {content}
      </a>
    );
  }

  return content;
}

/**
 * Portrait corner presence — solid core, soft breath (not a noisy ping),
 * punched out with a sidebar ring so it reads against any outfit/background.
 */
function PresenceCutout() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-1.5 bottom-1.5 flex size-3.5 items-center justify-center"
      title="In game"
    >
      {/* Disc that punches through the portrait against the rail surface */}
      <span className="absolute size-3.5 rounded-full bg-sidebar transition-colors group-hover/profile:bg-sidebar-accent" />
      {/* Soft breath — opacity/scale only; off under reduced motion */}
      <span className="absolute size-2.5 rounded-full bg-emerald-400/50 motion-reduce:hidden animate-[presence-breathe_2.8s_ease-in-out_infinite]" />
      {/* Hard core */}
      <span className="relative size-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
    </span>
  );
}

/** Inline meta-line cue — same green as the cutout, no motion. */
function LiveDot() {
  return (
    <span
      aria-hidden="true"
      className="mt-px size-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400"
    />
  );
}

/**
 * Bridge is reachable but no local character (title / character select / loading).
 * Quiet chrome — no fake profile.
 */
export function BridgeNoCharacterCard({
  className,
}: Readonly<{
  className?: string;
}>) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg px-2 py-2 text-left text-xs text-muted-foreground",
        className,
      )}
      role="status"
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-muted-foreground/50" />
      <span className="min-w-0 leading-snug">
        <span className="font-medium text-foreground/80">Bridge connected</span>
        <span className="text-muted-foreground"> · not in game</span>
      </span>
    </div>
  );
}
