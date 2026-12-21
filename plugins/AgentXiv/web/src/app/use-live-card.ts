import { useCallback, useEffect, useRef, useState } from "react";

import { api } from "@/lib/api";
import type { Closest } from "@/lib/closest";
import type { Duty } from "@/lib/duty";
import type { Outfit } from "@/lib/outfit";
import type { Parties } from "@/lib/parties";
import type { Rotation } from "@/lib/rotation";
import type { Story } from "@/lib/story";
import type { Unlock } from "@/lib/unlock";

const LOOK_MS = 15_000;
/** While something moves in the game and the player watches it here. */
const WATCH_MS = 3_000;

type Cards = {
  closest: Closest;
  duty: Duty;
  outfit: Outfit;
  parties: Parties;
  rotation: Rotation;
  story: Story;
  unlock: Unlock;
};

export function useLiveCard<K extends keyof Cards>(
  kind: K,
  id: string,
  isMoving?: (data: Cards[K]) => boolean,
) {
  const path = `/api/${kind}/${id}`;
  const [data, setData] = useState<Cards[K]>();
  const [problem, setProblem] = useState<string>();
  const card = useRef<HTMLSpanElement>(null);
  const latest = useRef(0);
  const isInView = useRef(false);
  const pause = data && isMoving?.(data) ? WATCH_MS : LOOK_MS;

  const look = useCallback(async () => {
    const request = ++latest.current;
    const answer = await api<Cards[K] | { problem: string }>("GET", path).catch((error: Error) => ({
      problem: error.message,
    }));
    if (request !== latest.current) return;
    // A card can have a problem of its own to tell, and then it still has the rest.
    const isCard = Object.keys(answer).some((key) => key !== "problem");
    setProblem(isCard ? undefined : (answer as { problem: string }).problem);
    if (isCard) setData(answer as Cards[K]);
  }, [path]);

  useEffect(() => {
    void look();
    const update = () => void look();
    const forget = () => {
      latest.current++;
    };
    const observer = new IntersectionObserver(([entry]) => {
      isInView.current = entry?.isIntersecting ?? false;
    });
    if (card.current) observer.observe(card.current);
    window.addEventListener("focus", update);
    return () => {
      forget();
      observer.disconnect();
      window.removeEventListener("focus", update);
    };
  }, [look]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (isInView.current && document.visibilityState === "visible") void look();
    }, pause);
    return () => window.clearInterval(interval);
  }, [look, pause]);

  return { card, data, look, problem };
}
