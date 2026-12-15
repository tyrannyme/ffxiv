"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { CharacterProfileResponse } from "@/app/api/character-profile/route";

export type OnlineCharacterProfile = Extract<CharacterProfileResponse, { status: "in_game" }>;

const POLL_MS = 15_000;
/** Keep last in-game profile through brief bridge hangs / timeouts. */
const STALE_IN_GAME_MS = 90_000;
/** Ignore a brief explicit no-character response during zoning / player-state reloads. */
const NO_CHARACTER_GRACE_MS = 30_000;

export function useCharacterProfile() {
  const [profile, setProfile] = useState<CharacterProfileResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const lastInGameRef = useRef<{ at: number; profile: OnlineCharacterProfile } | null>(null);

  const refresh = useCallback(async (signal: AbortSignal) => {
    try {
      const res = await fetch("/api/character-profile", {
        signal,
        headers: { Accept: "application/json" },
        cache: "no-store",
      });
      if (!res.ok) {
        setProfile(recentOrOffline(lastInGameRef.current));
        return;
      }
      const body = (await res.json()) as CharacterProfileResponse;
      if (signal.aborted) return;
      if (!body || typeof body !== "object" || !("status" in body) || !body.status) {
        setProfile(recentOrOffline(lastInGameRef.current));
        return;
      }

      if (body.status === "in_game") {
        const previous = lastInGameRef.current?.profile;
        const sameCharacter = previous?.name === body.name && previous.world === body.world;
        const stabilized = sameCharacter
          ? {
              ...body,
              location: body.location === "Unknown location" ? previous.location : body.location,
              portraitUrl: body.portraitUrl ?? previous.portraitUrl,
              faceUrl: body.faceUrl ?? previous.faceUrl,
              lodestoneId: body.lodestoneId ?? previous.lodestoneId,
              lodestoneUrl: body.lodestoneUrl ?? previous.lodestoneUrl,
            }
          : body;
        lastInGameRef.current = { at: Date.now(), profile: stabilized };
        setProfile(stabilized);
        return;
      }

      if (body.status === "no_character") {
        const last = lastInGameRef.current;
        if (last && Date.now() - last.at < NO_CHARACTER_GRACE_MS) {
          setProfile(last.profile);
          return;
        }
        // Sustained title/character select — drop the stale portrait.
        lastInGameRef.current = null;
        setProfile(body);
        return;
      }

      // offline — keep recent in-game card so a hung Wine listener doesn't blank the rail
      setProfile(recentOrOffline(lastInGameRef.current));
    } catch {
      if (signal.aborted) return;
      setProfile(recentOrOffline(lastInGameRef.current));
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    const update = () => void refresh(ctrl.signal);
    update();
    window.addEventListener("focus", update);

    const interval = window.setInterval(update, POLL_MS);

    return () => {
      ctrl.abort();
      window.removeEventListener("focus", update);
      window.clearInterval(interval);
    };
  }, [refresh]);

  return {
    loading,
    /** Set only while a character is in the world. */
    profile: profile?.status === "in_game" ? profile : null,
    status: profile?.status ?? "offline",
  };
}

function recentOrOffline(
  last: { at: number; profile: OnlineCharacterProfile } | null,
): CharacterProfileResponse {
  if (last && Date.now() - last.at < STALE_IN_GAME_MS) {
    return last.profile;
  }
  return { status: "offline", online: false };
}
