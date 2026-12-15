"use client";

import { useEffect, useState, type CSSProperties } from "react";

const STORAGE_PREFIX = "agent-xiv:raid-clear-celebrated";
const celebratedRuns = new Set<string>();
const PARTICLE_COUNT = 96;
const BURST_CLEANUP_MS = 4_200;
const SHAPES = ["strip", "chip", "dot"] as const;

type ConfettiProperties = CSSProperties & {
  "--confetti-burst-x": string;
  "--confetti-burst-y": string;
  "--confetti-delay": string;
  "--confetti-drift-x": string;
  "--confetti-duration": string;
  "--confetti-fall-y": string;
  "--confetti-h": string;
  "--confetti-origin-x": string;
  "--confetti-origin-y": string;
  "--confetti-spin-end": string;
  "--confetti-spin-mid": string;
  "--confetti-w": string;
};

const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, index) => {
  // Two waves: a dense center burst, then a wider trailing cascade.
  const wave = index < 58 ? 0 : 1;
  const waveIndex = wave === 0 ? index : index - 58;
  const angle = (((waveIndex * 137.508 + wave * 41) % 360) * Math.PI) / 180;
  const radius = wave === 0 ? 14 + ((waveIndex * 47) % 52) : 28 + ((waveIndex * 53) % 46);
  const lift = (wave === 0 ? 12 : 6) + ((waveIndex * 19) % 24);
  const burstX = Math.cos(angle) * radius;
  const burstY = Math.sin(angle) * radius * 0.7 - lift;
  const sway = (waveIndex % 2 === 0 ? 1 : -1) * (4 + (waveIndex % 6) * 1.8);
  const driftX = burstX * (1.12 + ((waveIndex * 7) % 22) / 100) + sway;
  const fallY = 54 + ((waveIndex * 23) % 42) + wave * 8;
  const spinDir = waveIndex % 2 === 0 ? 1 : -1;
  const spinEnd = spinDir * (280 + ((waveIndex * 83) % 620));
  const delay =
    wave === 0
      ? (waveIndex % 10) * 16 + ((waveIndex * 5) % 12)
      : 180 + (waveIndex % 12) * 28 + ((waveIndex * 3) % 20);
  const duration = (wave === 0 ? 1_860 : 2_100) + ((waveIndex * 41) % (wave === 0 ? 820 : 980));
  const shape = SHAPES[(waveIndex + wave) % SHAPES.length];
  // Slight origin jitter so the fountain isn't a single pixel.
  const originX = ((waveIndex * 17) % 9) - 4 + (wave === 1 ? ((waveIndex % 5) - 2) * 3 : 0);
  const originY = ((waveIndex * 13) % 7) - 3 - wave * 2;
  const style: ConfettiProperties = {
    "--confetti-burst-x": `${burstX.toFixed(2)}vmin`,
    "--confetti-burst-y": `${burstY.toFixed(2)}vmin`,
    "--confetti-delay": `${delay}ms`,
    "--confetti-drift-x": `${driftX.toFixed(2)}vmin`,
    "--confetti-duration": `${duration}ms`,
    "--confetti-fall-y": `${fallY}vh`,
    "--confetti-h": shapeHeight(shape, waveIndex),
    "--confetti-origin-x": `${originX}%`,
    "--confetti-origin-y": `${originY}%`,
    "--confetti-spin-end": `${spinEnd}deg`,
    "--confetti-spin-mid": `${(spinEnd * 0.34).toFixed(1)}deg`,
    "--confetti-w": shapeWidth(shape, waveIndex),
  };

  return {
    id: index,
    shape,
    style,
    tone: (waveIndex + wave * 2) % 6,
  };
});

export function DutyClearConfetti({
  cleared,
  runKey,
}: Readonly<{ cleared: boolean; runKey?: string }>) {
  const [burstKey, setBurstKey] = useState<string>();

  useEffect(() => {
    if (!cleared || !runKey) return;
    const storageKey = `${STORAGE_PREFIX}:${runKey}`;
    if (celebratedRuns.has(storageKey) || readCelebrated(storageKey)) return;

    celebratedRuns.add(storageKey);
    writeCelebrated(storageKey);
    setBurstKey(storageKey);
  }, [cleared, runKey]);

  useEffect(() => {
    if (!burstKey) return undefined;
    const timeout = window.setTimeout(() => setBurstKey(undefined), BURST_CLEANUP_MS);
    return () => window.clearTimeout(timeout);
  }, [burstKey]);

  if (!burstKey) return null;

  return (
    <div aria-hidden="true" className="raid-clear-confetti" key={burstKey}>
      {PARTICLES.map((particle) => {
        return (
          <span
            className="raid-clear-confetti-piece"
            data-shape={particle.shape}
            data-tone={particle.tone}
            key={particle.id}
            style={particle.style}
          />
        );
      })}
    </div>
  );
}

function shapeWidth(shape: (typeof SHAPES)[number], index: number) {
  if (shape === "strip") return `${(0.3 + (index % 4) * 0.06).toFixed(2)}rem`;
  if (shape === "chip") return `${(0.52 + (index % 4) * 0.08).toFixed(2)}rem`;
  return `${(0.36 + (index % 4) * 0.06).toFixed(2)}rem`;
}

function shapeHeight(shape: (typeof SHAPES)[number], index: number) {
  if (shape === "strip") return `${(0.82 + (index % 5) * 0.12).toFixed(2)}rem`;
  if (shape === "chip") return `${(0.34 + (index % 3) * 0.07).toFixed(2)}rem`;
  return shapeWidth(shape, index);
}

function readCelebrated(key: string) {
  try {
    return window.sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function writeCelebrated(key: string) {
  try {
    window.sessionStorage.setItem(key, "1");
  } catch {
    // The in-memory set still prevents duplicate bursts for this page lifetime.
  }
}
