import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { Children, type ReactNode } from "react";

import { describeNow, type Story } from "@/lib/story";
import { cn } from "@/lib/utils";
import { GamePicture } from "@/raid/game-picture";
import { PlaceButtons } from "./place-buttons";
import { usePlaceOnCard } from "./place-link";
import { useLiveCard } from "./use-live-card";

const row = "flex w-full items-center gap-3 px-4 py-2.5 leading-tight";
const badge = "grid size-6 shrink-0 place-items-center rounded-full";
const quiet = "text-sm text-muted-foreground";

/** What happened until now. The AI tells it, and the game says what is done, so nothing ahead of the player is ever shown. */
export function StoryCard({ children, ids }: Readonly<{ children: ReactNode; ids: number[] }>) {
  const { card, data: story, problem } = useLiveCard("story", ids.join(","));
  const events = Children.toArray(children).map((words, index) => ({ id: ids[index], words }));
  const past = events.filter(({ id }) => !story || story.done.includes(id));

  return (
    <span
      className="my-2 block w-full overflow-hidden rounded-2xl border border-border bg-card"
      ref={card}
    >
      {story || problem ? (
        <>
          {story?.picture ? (
            <span className="block overflow-hidden">
              <GamePicture
                className="block h-36 w-full scale-110 object-cover sm:h-40"
                src={story.picture}
              />
            </span>
          ) : null}
          <span className={cn(quiet, "block px-4 pt-3 pb-1 font-medium")}>
            {problem ?? "The story so far"}
          </span>
          {past.map(({ id, words }) => (
            <span className={cn(row, "border-b border-border")} key={id}>
              <span className={cn(badge, "bg-good/15 text-good")}>
                <CheckIcon aria-hidden="true" className="size-4" />
              </span>
              <span className="min-w-0 flex-1">{words}</span>
            </span>
          ))}
          {story ? (
            <Now now={story.now} words={events.find(({ id }) => id === story.now?.id)?.words} />
          ) : null}
        </>
      ) : (
        <span className={cn(quiet, "block p-4")}>Opening your journal…</span>
      )}
    </span>
  );
}

function Now({ now, words }: Readonly<{ now: Story["now"]; words: ReactNode }>) {
  usePlaceOnCard(now?.place);
  return (
    <span className="block">
      <span className={row}>
        <span className={cn(badge, "bg-primary text-primary-foreground")}>
          {now ? (
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          ) : (
            <CheckIcon aria-hidden="true" className="size-4" />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <b className="block font-semibold">
            {now ? `You are here: ${now.name}` : "You’ve seen it all"}
          </b>
          {now ? (
            // The name of the quest is there already, so only what the AI says about it is left.
            <>
              <span className="[&>span>span:first-child]:hidden">{words}</span>
              <span className={cn(quiet, "block empty:hidden")}>{describeNow(now)}</span>
            </>
          ) : (
            <span className={quiet}>The next part comes with a patch</span>
          )}
        </span>
      </span>
      {now?.place ? (
        <span className="flex flex-wrap items-center gap-2 pe-4 pb-3 ps-13 text-sm">
          <PlaceButtons place={now.place} />
        </span>
      ) : null}
    </span>
  );
}
