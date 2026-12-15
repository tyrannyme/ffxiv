"use client";

import { useEffect, useMemo, useState } from "react";

import { raidGuideArtifactSchema } from "@/lib/raid-mode/schema";
import type {
  DutyCatalogEntry,
  DutyId,
  EncounterGuide,
  RaidGuideArtifact,
} from "@/lib/raid-mode/types";

const REFRESH_MS = 5_000;

export function useRuntimeRaidGuides() {
  const [artifacts, setArtifacts] = useState<readonly RaidGuideArtifact[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    let lastBody: string | undefined;
    const refresh = async () => {
      try {
        const response = await fetch("/api/raid-mode/guides", {
          cache: "no-store",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });
        if (!response.ok) return;
        const body = await response.text();
        if (controller.signal.aborted || body === lastBody) return;
        const valid = artifactCandidates(JSON.parse(body)).flatMap((candidate) => {
          const parsed = raidGuideArtifactSchema.safeParse(candidate);
          return parsed.success ? [parsed.data] : [];
        });
        lastBody = body;
        setArtifacts(valid);
      } catch {
        // Keep the last valid guides while the local server restarts.
      }
    };
    void refresh();
    const timer = window.setInterval(() => void refresh(), REFRESH_MS);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, []);

  return useMemo(() => {
    const duties = new Map<DutyId, DutyCatalogEntry>();
    const guides = new Map<DutyId, EncounterGuide>();
    for (const artifact of artifacts) {
      duties.set(artifact.duty.id, artifact.duty);
      guides.set(artifact.guide.dutyId, artifact.guide);
    }
    return { duties, guides };
  }, [artifacts]);
}

function artifactCandidates(value: unknown): unknown[] {
  if (!value || typeof value !== "object" || !("artifacts" in value)) return [];
  return Array.isArray(value.artifacts) ? value.artifacts : [];
}
