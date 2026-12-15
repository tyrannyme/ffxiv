import { type ReactNode, useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { GamePicture } from "@/raid/game-picture";

/** What the game says about one aetheryte. `problem` is why it can't go there now. */
type Place = { name?: string; gil?: number; problem?: string; started?: boolean };

/** The picture on the game's own Teleport. */
const TELEPORT_ICON = "/game/icon/111.png";
const CAST_MS = 5_000;
const number = new Intl.NumberFormat();

/** The aetheryte that a link in an answer goes to. */
export function readTeleport(href: string | undefined) {
  return /^\/teleport\/(\d+)$/u.exec(href ?? "")?.[1];
}

/**
 * The game's own Teleport. Only the player's press starts it: nothing else on the page may send the POST. `children` is
 * what the AI wrote, and stands here only until the game has said which place this is.
 */
export function TeleportButton({ children, id }: Readonly<{ children: ReactNode; id: string }>) {
  const [place, setPlace] = useState<Place>();
  const [isCasting, setIsCasting] = useState(false);
  const problem = place?.problem;

  const ask = useCallback(
    async (method: "GET" | "POST") => {
      try {
        const answer = await api<Place>(method, `/api/teleport/${id}`);
        setPlace(answer);
        return answer;
      } catch (error) {
        setPlace((known) => ({ ...known, problem: (error as Error).message }));
        return undefined;
      }
    },
    [id],
  );

  // A fight ends and gil comes in while this is on screen, so a problem is looked at again.
  useEffect(() => {
    const look = () => {
      if (!document.hidden) void ask("GET");
    };
    look();
    window.addEventListener("focus", look);
    const interval = problem ? window.setInterval(look, 5_000) : undefined;
    return () => {
      window.removeEventListener("focus", look);
      window.clearInterval(interval);
    };
  }, [ask, problem]);

  useEffect(() => {
    if (!isCasting) return undefined;
    const timeout = window.setTimeout(() => setIsCasting(false), CAST_MS);
    return () => window.clearTimeout(timeout);
  }, [isCasting]);

  const teleport = async () => {
    setIsCasting(true);
    const answer = await ask("POST");
    if (!answer?.started) setIsCasting(false);
  };

  return (
    <span className="my-1 inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 align-middle">
      <Button
        className="relative h-10 max-w-full gap-2.5 overflow-hidden rounded-xl pr-3.5 pl-1.5 text-base disabled:opacity-100"
        disabled={!place || !!problem || isCasting}
        onClick={teleport}
        // The keyboard stays with the composer, so a space typed after a click can't press this again.
        onMouseDown={(event) => event.preventDefault()}
        type="button"
        variant="secondary"
      >
        {isCasting && <span aria-hidden="true" className="teleport-cast" />}
        <GamePicture
          className={
            problem ? "size-7 rounded-md opacity-50 grayscale" : "relative size-7 rounded-md"
          }
          src={TELEPORT_ICON}
        />
        <span className={problem ? "truncate text-muted-foreground" : "relative truncate"}>
          {place?.name ? `${isCasting ? "Teleporting" : "Teleport"} to ${place.name}` : children}
          {place?.gil !== undefined && !isCasting && (
            <span className="font-normal text-muted-foreground">
              , {number.format(place.gil)} gil
            </span>
          )}
        </span>
      </Button>
      <span className="text-sm text-muted-foreground empty:absolute" role="status">
        {!isCasting && problem}
      </span>
    </span>
  );
}
