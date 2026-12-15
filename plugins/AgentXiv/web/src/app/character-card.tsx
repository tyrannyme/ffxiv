import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";

import { api } from "@/lib/api";
import { cn } from "@/lib/utils";
import { GamePicture } from "@/raid/game-picture";
import { jobIcon } from "@/raid/helpers";

/** `Server/App.cs` writes it. It is empty while no character is in the world. */
type Character = {
  name: string;
  job: string | null;
  jobName?: string | null;
  jobIcon?: string | null;
  /** Gives the interface its color. */
  role?: string | null;
  level: number | null;
  itemLevel?: number | null;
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

type State = { character?: Character; inGame?: boolean };

const CharacterContext = createContext<State>({});
/** `inGame` is undefined until the game has answered. */
export const useCharacter = () => useContext(CharacterContext);

/** Asks the game who the player is, and gives the interface the color of their role. */
export function CharacterProvider({ children }: Readonly<{ children: ReactNode }>) {
  const state = usePolledCharacter();
  const role = state.character?.role;
  useLayoutEffect(() => {
    if (role) document.documentElement.dataset.role = role;
  }, [role]);
  return <CharacterContext value={state}>{children}</CharacterContext>;
}

function usePolledCharacter() {
  const [state, setState] = useState<State>(() => ({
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

/** The player's character, on top of the chats. The Lodestone's portrait is the whole figure, so this shows the top of it. */
export function CharacterPortrait() {
  const { character, inGame } = useCharacter();
  if (!character) {
    return inGame === false ? (
      <p className="rounded-xl bg-muted p-4 text-sm text-muted-foreground">
        Your character stands here once you’re in the game.
      </p>
    ) : null;
  }

  const isAway = inGame === false;
  const job = [character.jobName ?? character.job, character.level].filter(Boolean).join(" ");
  const place = [character.location, character.world].filter(Boolean).join(", ");
  const hasPicture = Boolean(character.picture);
  return (
    <Profile
      character={character}
      className={cn(
        "group/me relative isolate block shrink-0 overflow-hidden rounded-xl bg-primary text-white",
        hasPicture
          ? "h-[clamp(11rem,38dvh,17rem)] [@media(max-height:30rem)]:h-28"
          : "min-h-28 [@media(max-height:30rem)]:min-h-20",
      )}
    >
      <GamePicture
        className={cn(
          "absolute inset-0 -z-10 size-full origin-[center_10%] scale-[1.85] object-cover object-[center_10%] transition-[filter] duration-500",
          isAway && "grayscale",
        )}
        src={character.picture ?? undefined}
      />
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 p-3.5",
          hasPicture && "bg-linear-to-t from-black/85 via-black/55 to-transparent pt-14",
        )}
      >
        <p className="truncate text-xl leading-tight font-bold" translate="no">
          {character.name}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-sm leading-tight">
          <GamePicture className="size-6 shrink-0" src={character.jobIcon ?? jobIcon(character)} />
          <span className="truncate">{job}</span>
          {character.itemLevel ? (
            <span className="ms-auto shrink-0 text-white/75">Item level {character.itemLevel}</span>
          ) : null}
        </p>
        <p className="mt-1 flex gap-2 text-sm leading-tight text-white/75">
          <span className="truncate">{isAway ? "Not in the game" : place}</span>
          {character.companyTag ? (
            <span className="ms-auto shrink-0" translate="no">
              «{character.companyTag}»
            </span>
          ) : null}
        </p>
      </div>
    </Profile>
  );
}

/** One line of the same, below the duties in Raid Mode. */
export function CharacterLine() {
  const { character, inGame } = useCharacter();
  if (!character) return null;
  return (
    <Profile
      character={character}
      className="flex shrink-0 items-center gap-3 border-t border-sidebar-border p-3"
    >
      <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-primary">
        <GamePicture
          className="size-full origin-[center_12%] scale-[2.15] object-cover object-[center_12%]"
          fallback={
            <GamePicture className="m-2 size-8" src={character.jobIcon ?? jobIcon(character)} />
          }
          src={character.picture ?? undefined}
        />
      </span>
      <span className="min-w-0 text-sm leading-tight">
        <span className="block truncate font-semibold" translate="no">
          {character.name}
        </span>
        <span className="mt-1 block truncate text-muted-foreground">
          {inGame === false
            ? "Not in the game"
            : [character.jobName ?? character.job, character.level].filter(Boolean).join(" ")}
        </span>
      </span>
    </Profile>
  );
}

/** Opens the character on the Lodestone, when the plugin has found it there. */
function Profile({
  character,
  children,
  className,
}: Readonly<{ character: Character; children: ReactNode; className: string }>) {
  if (!character.page) return <div className={className}>{children}</div>;
  return (
    <a
      aria-label={`${character.name} on the Lodestone`}
      className={cn(className, "outline-none focus-visible:ring-3 focus-visible:ring-ring")}
      href={character.page}
      rel="noreferrer"
      target="_blank"
      title="Open on the Lodestone"
    >
      {children}
    </a>
  );
}
