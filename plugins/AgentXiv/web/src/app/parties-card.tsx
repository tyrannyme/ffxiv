import { ChevronRightIcon, MinusIcon } from "lucide-react";
import { type ReactNode, useId, useState } from "react";

import { describeOthers, describeParty, type Parties, type Party, timeLeft } from "@/lib/parties";
import { cn } from "@/lib/utils";
import { GamePicture } from "@/raid/game-picture";
import { useLiveCard } from "./use-live-card";

const quiet = "block text-sm text-muted-foreground";
const row = "flex w-full items-center gap-3 px-4 py-2.5 text-left leading-tight";

export function PartiesCard({ children, id }: Readonly<{ children: ReactNode; id: string }>) {
  const { card, data, problem } = useLiveCard("parties", id);
  return (
    <span
      ref={card}
      className="my-2 block w-full overflow-hidden rounded-2xl border border-border bg-card wrap-anywhere"
    >
      {data ? <Listings data={data} /> : <span className="block p-4">{problem ?? children}</span>}
    </span>
  );
}

function Listings({ data }: Readonly<{ data: Parties }>) {
  // The card looks again every few seconds, so this needs no clock of its own.
  const now = Date.now();
  const fits = data.fits.filter((party) => party.endsAt > now);
  const others = data.others;
  return (
    <>
      <span className="block overflow-hidden">
        <GamePicture className="block h-32 w-full scale-110 object-cover" src={data.picture} />
      </span>
      <span className={cn(quiet, "px-4 pt-3")}>{data.name}</span>
      {fits.length ? (
        fits.map((party, i) => (
          <PartyRow key={party.id} party={party} first={i === 0} now={now} job={data.job} />
        ))
      ) : (
        <span className="block px-4 pt-1 pb-4">
          {others?.count
            ? "No parties fit you right now."
            : "Open Party Finder in the game, and the parties you see there show up here."}
        </span>
      )}
      {others?.count ? (
        <span className={cn(row, "border-t border-border")}>
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-secondary">
            <MinusIcon aria-hidden="true" className="size-4" />
          </span>
          <span>
            <b className="font-semibold">{describeOthers(others.count, fits.length > 0)}</b>
            <span className={quiet}>{others.why.join(" · ")}</span>
          </span>
        </span>
      ) : null}
    </>
  );
}

function PartyRow({
  party,
  first,
  now,
  job,
}: Readonly<{ party: Party; first: boolean; now: number; job: string }>) {
  const [open, setOpen] = useState(false);
  const details = useId();
  const expanded = first || open;
  const quote = party.words.trim() ? `“${party.words}”` : "";
  const summary = (
    <>
      <span className="min-w-0 flex-1">
        {expanded ? (
          <>
            <b className="block text-xl font-bold">Fits you</b>
            {quote && <span className={quiet}>{quote}</span>}
          </>
        ) : (
          <>
            <b className="block truncate font-semibold">{quote || party.host}</b>
            <span className={cn(quiet, "truncate")}>{quote ? party.host : "Fits you"}</span>
          </>
        )}
      </span>
      <span className="shrink-0 text-right tabular-nums">
        <b className="font-semibold">
          {party.members} / {party.size}
        </b>
        <span className={quiet}>{timeLeft(party.endsAt - now)}</span>
      </span>
    </>
  );
  return (
    <span className={cn("block", !first && "border-t border-border")}>
      {first ? (
        <span className={cn(row, "items-start pt-1")}>{summary}</span>
      ) : (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={details}
          className={cn(
            row,
            "outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
          )}
          onClick={() => setOpen(!open)}
        >
          <ChevronRightIcon
            aria-hidden="true"
            className={cn("size-4 shrink-0 text-muted-foreground", open && "rotate-90")}
          />
          {summary}
        </button>
      )}
      <span id={details} hidden={!expanded}>
        {expanded && (
          <span className="grid gap-3 px-4 pt-1.5 pb-3 text-sm">
            <span className="flex flex-wrap items-center gap-1">
              {party.joined.map(({ name, picture }, index) => (
                <img key={index} className="size-7" src={picture} alt={name} title={name} />
              ))}
              <span
                className="grid h-7 place-items-center rounded-md bg-primary px-2 font-semibold text-primary-foreground"
                title={job}
              >
                you
              </span>
              {Array.from({ length: party.size - party.members - 1 }, (_, index) => (
                <span
                  key={index}
                  aria-hidden="true"
                  className="grid size-7 place-items-center rounded-md bg-secondary font-semibold"
                >
                  ?
                </span>
              ))}
            </span>
            {party.terms?.length ? (
              <span className="flex flex-wrap gap-x-3 gap-y-2 text-muted-foreground">
                {party.terms.map(({ term, meaning }) => (
                  <span key={term}>
                    <b className="inline-block rounded-md bg-secondary px-2 py-1 font-semibold text-foreground">
                      {term}
                    </b>{" "}
                    {meaning}
                  </span>
                ))}
              </span>
            ) : null}
            <span className="text-muted-foreground">{describeParty(party)}</span>
          </span>
        )}
      </span>
    </span>
  );
}
