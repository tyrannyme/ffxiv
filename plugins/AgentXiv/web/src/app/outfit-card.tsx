import { ChevronRightIcon } from "lucide-react";
import { type ReactNode, useContext, useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { findOnePlace, type Outfit, type OutfitPiece } from "@/lib/outfit";
import { cn } from "@/lib/utils";
import { AnswerContext } from "./answer-context";
import { ItemCard } from "./item-card";
import { ItemIcon } from "./item-name";
import { useLiveCard } from "./use-live-card";

/**
 * An outfit, piece by piece. The AI chose it and gave it its name (`children`), and the game says where everything is.
 * Only the player's press shows it on their character: nothing else on the page may send the POST.
 */
export function OutfitCard({ children, id }: Readonly<{ children: ReactNode; id: string }>) {
  const { card, data: outfit, problem } = useLiveCard("outfit", id);
  const place = outfit && findOnePlace(outfit);
  return (
    <span
      className="my-2 block w-full overflow-hidden rounded-2xl border border-border bg-card"
      ref={card}
    >
      <span className="block p-4 pb-3">
        <span className="block text-xl leading-tight font-bold text-balance">{children}</span>
        <span className="mt-1 block text-sm text-muted-foreground empty:hidden">
          {place ? <span className="block first-letter:uppercase">{place}</span> : null}
          {outfit ? null : problem}
        </span>
      </span>
      <span className={cn("item-card-more", outfit && "item-card-open")}>
        <span className="block min-h-0 overflow-hidden">
          {outfit ? (
            <>
              <span className="grid gap-x-4 gap-y-1 px-2 sm:grid-cols-2">
                {outfit.pieces.map((piece, index) => (
                  <Piece key={`${piece.id}-${index}`} piece={piece} showsPlace={!place} />
                ))}
              </span>
              <Dyes dyes={outfit.dyes} />
              <Mirror id={id} />
            </>
          ) : null}
        </span>
      </span>
    </span>
  );
}

function Piece({ piece, showsPlace }: Readonly<{ piece: OutfitPiece; showsPlace: boolean }>) {
  const [isOpen, setIsOpen] = useState(false);
  const details = useId();
  const words = (
    <>
      <ItemIcon className="size-12 shrink-0" picture={piece.picture} />
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block font-semibold">{piece.name}</span>
        {piece.dyes ? (
          <span className="mt-0.5 flex flex-wrap gap-x-2.5 text-sm">
            {piece.dyes.map(({ color, name }) => (
              <span className="inline-flex items-center gap-1.5" key={name}>
                <span
                  aria-hidden="true"
                  className="size-3 rounded-full ring-1 ring-foreground/25"
                  style={{ backgroundColor: color }}
                />
                {name}
              </span>
            ))}
          </span>
        ) : null}
        <span className="mt-0.5 block text-sm text-muted-foreground empty:hidden">
          {piece.isMissing ? (
            "You don’t have this one yet"
          ) : showsPlace && piece.where ? (
            <span className="block first-letter:uppercase">{piece.where}</span>
          ) : null}
        </span>
      </span>
    </>
  );
  if (!piece.isMissing) return <span className="flex items-center gap-3 p-2">{words}</span>;
  return (
    <span className={cn("block", isOpen && "col-span-full")}>
      <button
        aria-controls={details}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-3 rounded-lg p-2 text-left outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        onClick={() => setIsOpen(!isOpen)}
        type="button"
      >
        {words}
        <ChevronRightIcon
          aria-hidden="true"
          className={cn("size-4 shrink-0 text-muted-foreground", isOpen && "rotate-90")}
        />
      </button>
      {isOpen ? (
        <span className="block px-2" id={details}>
          <ItemCard id={`${piece.id}`}>{piece.name}</ItemCard>
        </span>
      ) : null}
    </span>
  );
}

function Dyes({ dyes }: Pick<Outfit, "dyes">) {
  if (!dyes) return null;
  return (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 pt-3 text-sm text-muted-foreground">
      {dyes.map(({ amount, have, name, picture }) => (
        <span className="inline-flex items-center gap-1.5" key={name}>
          <ItemIcon className="size-5" picture={picture} />
          <span>
            {amount > 1 ? `${amount} × ` : null}
            {name}
            {have === undefined ? null : have >= amount ? (
              ", you have it"
            ) : (
              <b className="font-medium text-foreground">, {amount - have} missing</b>
            )}
          </span>
        </span>
      ))}
    </span>
  );
}

/** The buttons. What is only words goes to the AI, as if the player had written it. */
function Mirror({ id }: Readonly<{ id: string }>) {
  const answer = useContext(AnswerContext);
  const [isBusy, setIsBusy] = useState(false);
  const [isShown, setIsShown] = useState(false);
  const [problem, setProblem] = useState<string>();

  const tryOn = async () => {
    setIsBusy(true);
    const result = await api<{ shown?: true; problem?: string }>("POST", `/api/outfit/${id}`).catch(
      (error: Error) => ({ problem: error.message, shown: undefined }),
    );
    setProblem(result.problem);
    setIsShown(result.shown === true);
    setIsBusy(false);
  };

  return (
    <span className="flex flex-wrap items-center gap-2 p-4">
      <Button
        disabled={isBusy}
        onClick={tryOn}
        // The keyboard stays with the composer, so a space typed after a click can't press this again.
        onMouseDown={(event) => event.preventDefault()}
        type="button"
      >
        Try it on
      </Button>
      {answer ? (
        <>
          {isShown ? (
            <Button
              onClick={() => answer("I’m trying it on. How does it look?")}
              type="button"
              variant="secondary"
            >
              How does it look?
            </Button>
          ) : null}
          <Button onClick={() => answer("Show me another one")} type="button" variant="ghost">
            Another one
          </Button>
        </>
      ) : null}
      <span className="text-sm text-muted-foreground empty:absolute" role="status">
        {problem ?? (isShown ? "It’s on you, in the game." : null)}
      </span>
    </span>
  );
}
