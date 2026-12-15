import { ExternalLinkIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { api } from "@/lib/api";
import { cn } from "@/lib/utils";
import { GamePicture } from "@/raid/game-picture";
import { jobIcon } from "@/raid/helpers";

/** `Server/App.cs` writes it. It is empty while no character is in the world. */
type Character = {
  name: string;
  job: string | null;
  level: number | null;
  world: string | null;
  companyTag: string | null;
  location: string | null;
  /** The portrait, kept by the plugin. */
  picture: string | null;
  /** The character on the Lodestone. */
  page: string | null;
  looking: boolean;
};

const POLL_MS = 15_000;
const LOOKING_POLL_MS = 1_500;
/** The character is gone for a moment between two zones. */
const GRACE_MS = 30_000;
const STORAGE_KEY = "agent-xiv:character";

/** Who it was last time, so that the card is there before the game has answered. */
function loadLast(): Character | undefined {
  try {
    return (
      (JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Character | null) ?? undefined
    );
  } catch {
    return undefined;
  }
}

/** `inGame` is undefined until the game has answered. */
function useCharacter() {
  const [state, setState] = useState<{ character?: Character; inGame?: boolean }>(() => ({
    character: loadLast(),
  }));
  useEffect(() => {
    let timer = 0;
    let stopped = false;
    let seenAt = 0;
    const ask = async () => {
      window.clearTimeout(timer);
      const answer = await api<Partial<Character>>("GET", "/api/character").catch(
        (): Partial<Character> => ({}),
      );
      if (stopped) return;
      if (answer.name) {
        seenAt = Date.now();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(answer));
        setState({ character: answer as Character, inGame: true });
      } else if (Date.now() - seenAt > GRACE_MS) {
        setState((last) => ({ ...last, inGame: false }));
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => void ask(), answer.looking ? LOOKING_POLL_MS : POLL_MS);
    };
    const update = () => void ask();
    update();
    window.addEventListener("focus", update);
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      window.removeEventListener("focus", update);
    };
  }, []);
  return state;
}

/**
 * The player's character, below the chats and below the duties. The Lodestone's portrait is the whole figure, which
 * is tiny here, so the card shows the face and shoulders of it.
 */
export function CharacterCard({ compact = false }: Readonly<{ compact?: boolean }>) {
  const { character, inGame } = useCharacter();
  if (!character) {
    return inGame === false ? (
      <div className="shrink-0 border-t border-sidebar-border p-4 text-xs text-muted-foreground">
        Your character shows here once you’re in the game.
      </div>
    ) : null;
  }

  const details = [[character.job, character.level].filter(Boolean).join(" "), character.world]
    .filter(Boolean)
    .join(" · ");
  const card = (
    <div
      className={cn(
        "rounded-lg px-2 py-2 text-left transition-colors",
        compact
          ? "grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-2"
          : "flex flex-col gap-2.5",
        character.page && "group-hover/profile:bg-sidebar-accent",
      )}
    >
      <div className="relative">
        <div
          className={cn(
            "relative overflow-hidden rounded-md bg-muted ring-1",
            inGame === false ? "ring-border" : "ring-emerald-500/40 dark:ring-emerald-400/35",
            compact ? "size-14" : "h-44 w-full",
          )}
        >
          <GamePicture
            className={cn(
              "absolute inset-0 size-full origin-[center_12%] scale-[2.15] object-cover object-[center_12%]",
              inGame === false && "saturate-50",
            )}
            fallback={
              <span className="flex size-full items-center justify-center">
                <GamePicture
                  className={compact ? "size-10" : "size-20"}
                  fallback={
                    <span className="text-sm font-medium text-muted-foreground">
                      {character.name[0]}
                    </span>
                  }
                  src={jobIcon(character)}
                />
              </span>
            }
            src={character.picture ?? undefined}
          />
        </div>
        {inGame === false ? null : <Presence />}
      </div>

      <div className="flex min-w-0 items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm leading-tight font-medium" translate="no">
            {character.name}
            {character.companyTag ? (
              <span className="ms-1 font-normal text-muted-foreground">
                «{character.companyTag}»
              </span>
            ) : null}
          </p>
          <p className="mt-1 flex min-w-0 items-center gap-1.5 text-xs leading-tight">
            <span
              aria-hidden="true"
              className={cn(
                "mt-px size-1.5 shrink-0 rounded-full",
                inGame === false ? "bg-muted-foreground/50" : "bg-emerald-500 dark:bg-emerald-400",
              )}
            />
            <span className="truncate">
              <span className="font-medium text-foreground">
                {inGame === false ? "Not in game" : "In game"}
              </span>
              {inGame !== false && character.location ? (
                <span className="text-muted-foreground"> · {character.location}</span>
              ) : null}
            </span>
          </p>
          {details ? (
            <p className="mt-0.5 truncate text-xs text-muted-foreground tabular-nums">{details}</p>
          ) : null}
        </div>
        {character.page ? (
          <ExternalLinkIcon
            aria-hidden="true"
            className="mt-0.5 size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover/profile:opacity-100"
          />
        ) : null}
      </div>
    </div>
  );

  return (
    <div className="shrink-0 border-t border-sidebar-border px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      {character.page ? (
        <a
          aria-label={`${character.name} on the Lodestone`}
          className="group/profile block rounded-lg focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none"
          href={character.page}
          rel="noreferrer"
          target="_blank"
        >
          {card}
        </a>
      ) : (
        card
      )}
    </div>
  );
}

/** A dot cut out of the portrait's corner. */
function Presence() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-1.5 bottom-1.5 flex size-3.5 items-center justify-center"
    >
      <span className="absolute size-3.5 rounded-full bg-sidebar transition-colors group-hover/profile:bg-sidebar-accent" />
      <span className="absolute size-2.5 animate-[presence-breathe_2.8s_ease-in-out_infinite] rounded-full bg-emerald-400/50 motion-reduce:hidden" />
      <span className="relative size-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
    </span>
  );
}
