import { useEffect, useRef, useState } from "react";

import { api } from "@/lib/api";
import type { Outfit } from "@/lib/outfit";
import type { Parties } from "@/lib/parties";
import type { Story } from "@/lib/story";
import type { Unlock } from "@/lib/unlock";

const LOOK_MS = 15_000;

type Cards = { outfit: Outfit; parties: Parties; story: Story; unlock: Unlock };

export function useLiveCard<K extends keyof Cards>(kind: K, id: string) {
  const path = `/api/${kind}/${id}`;
  const [data, setData] = useState<Cards[K]>();
  const [problem, setProblem] = useState<string>();
  const card = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let latest = 0;
    let isInView = false;
    const look = async () => {
      const request = ++latest;
      const answer = await api<Cards[K] | { problem: string }>("GET", path).catch(
        (error: Error) => ({
          problem: error.message,
        }),
      );
      if (request !== latest) return;
      setProblem("problem" in answer ? answer.problem : undefined);
      if (!("problem" in answer)) setData(answer);
    };
    const update = () => void look();
    update();
    const observer = new IntersectionObserver(([entry]) => {
      isInView = entry?.isIntersecting ?? false;
    });
    if (card.current) observer.observe(card.current);
    const interval = window.setInterval(() => {
      if (isInView && document.visibilityState === "visible") update();
    }, LOOK_MS);
    window.addEventListener("focus", update);
    return () => {
      latest++;
      observer.disconnect();
      window.clearInterval(interval);
      window.removeEventListener("focus", update);
    };
  }, [path]);

  return { card, data, problem };
}
