import { cjk } from "@streamdown/cjk";
import { type ComponentProps, memo, useMemo } from "react";
import { defaultRehypePlugins, Streamdown } from "streamdown";

import { ClosestCard } from "@/app/closest-card";
import { CraftCard } from "@/app/craft-card";
import { DiaryCard } from "@/app/diary-card";
import { DutyCard } from "@/app/duty-card";
import { GoalCard } from "@/app/goals";
import { ItemCard } from "@/app/item-card";
import { ItemName } from "@/app/item-name";
import { OutfitCard } from "@/app/outfit-card";
import { PartiesCard } from "@/app/parties-card";
import { PlaceLink } from "@/app/place-link";
import { ReminderCard } from "@/app/reminders";
import { RotationCard } from "@/app/rotation-card";
import { StoryCard } from "@/app/story-card";
import { readTeleport, TeleportButton } from "@/app/teleport-button";
import { TimeLeft } from "@/app/time-left";
import { UnlockCard, UnlocksCard } from "@/app/unlock-card";
import { useItems, useZones } from "@/app/use-game-names";
import { readClosest } from "@/lib/closest";
import { readDiary } from "@/lib/diary";
import { readDuty } from "@/lib/duty";
import { readGoal } from "@/lib/goals";
import { linkItems, readCraft, readItem } from "@/lib/items";
import { readOutfit } from "@/lib/outfit";
import { readParties } from "@/lib/parties";
import { linkPlaces, readFlag, repairFlagLinks } from "@/lib/places";
import { readReminder } from "@/lib/reminders";
import { readRotation } from "@/lib/rotation";
import { readStory } from "@/lib/story";
import { readTime } from "@/lib/time-left";
import { foldUnlocks, readUnlock, readUnlocks } from "@/lib/unlock";
import { cn } from "@/lib/utils";
import { MessagePicture } from "./message-picture";

type MessageResponseProps = ComponentProps<typeof Streamdown>;

const streamdownPlugins = { cjk };
const streamdownComponents = { a: MessageLink, img: MessagePicture };

function MessageLink({ children, href }: ComponentProps<"a">) {
  const spot = readFlag(href, useZones());
  if (spot) return spot === "unknown" ? children : <PlaceLink spot={spot}>{children}</PlaceLink>;
  const aetheryte = readTeleport(href);
  if (aetheryte) return <TeleportButton id={aetheryte}>{children}</TeleportButton>;
  const moment = readTime(href);
  if (moment) return <TimeLeft moment={moment}>{children}</TimeLeft>;
  const craft = readCraft(href);
  if (craft)
    return (
      <CraftCard amount={craft.amount} id={craft.id}>
        {children}
      </CraftCard>
    );
  const unlock = readUnlock(href);
  if (unlock)
    return unlock.isInline ? (
      children
    ) : (
      <UnlockCard key={href} id={unlock.id} kind={unlock.kind}>
        {children}
      </UnlockCard>
    );
  const unlocks = readUnlocks(href);
  if (unlocks) return <UnlocksCard ids={unlocks}>{children}</UnlocksCard>;
  const goal = readGoal(href);
  if (goal) return goal.isInline ? children : <GoalCard id={goal.id}>{children}</GoalCard>;
  const reminder = readReminder(href);
  if (reminder)
    return reminder.isInline ? children : <ReminderCard id={reminder.id}>{children}</ReminderCard>;
  const closest = readClosest(href);
  if (closest)
    return closest.isInline ? (
      children
    ) : (
      <ClosestCard key={href} id={closest.id}>
        {children}
      </ClosestCard>
    );
  const outfit = readOutfit(href);
  if (outfit)
    return outfit.isInline ? (
      children
    ) : (
      <OutfitCard key={href} id={outfit.id}>
        {children}
      </OutfitCard>
    );
  const duty = readDuty(href);
  if (duty)
    return duty.isInline ? (
      children
    ) : (
      <DutyCard key={href} id={duty.id}>
        {children}
      </DutyCard>
    );
  const parties = readParties(href);
  if (parties)
    return parties.isInline ? (
      children
    ) : (
      <PartiesCard key={href} id={parties.id}>
        {children}
      </PartiesCard>
    );
  const rotation = readRotation(href);
  if (rotation)
    return rotation.isInline ? (
      children
    ) : (
      <RotationCard key={href} id={rotation.id}>
        {children}
      </RotationCard>
    );
  const story = readStory(href);
  if (story) return <StoryCard ids={story}>{children}</StoryCard>;
  const day = readDiary(href);
  if (day) return day.isInline ? children : <DiaryCard id={day.id}>{children}</DiaryCard>;
  const item = readItem(href);
  if (item?.isInline) return <ItemName id={item.id}>{children}</ItemName>;
  if (item) return <ItemCard id={item.id}>{children}</ItemCard>;
  return (
    <a
      className="font-medium wrap-anywhere text-brand-highlight underline underline-offset-3"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}

export const MessageResponse = memo(
  ({ children, className, ...props }: MessageResponseProps) => {
    const items = useItems();
    const zones = useZones();
    const rehypePlugins = useMemo<MessageResponseProps["rehypePlugins"]>(
      () =>
        [
          ...Object.values(defaultRehypePlugins),
          ...(zones ? [[linkPlaces, { zones }] as const] : []),
          [linkItems, { items }] as const,
        ] as never,
      [items, zones],
    );
    return (
      <Streamdown
        className={cn("size-full [&>*:first-child]:mt-0 [&>*:last-child]:mb-0", className)}
        components={streamdownComponents}
        controls={{ table: false }}
        // It doesn't look at new plugins by itself, so what was shown before the names came would stay without them.
        key={`${!!items}${!!zones}`}
        linkSafety={{ enabled: false }}
        plugins={streamdownPlugins}
        rehypePlugins={rehypePlugins}
        {...props}
      >
        {children && foldUnlocks(repairFlagLinks(children))}
      </Streamdown>
    );
  },
  (prevProps, nextProps) =>
    prevProps.children === nextProps.children && nextProps.isAnimating === prevProps.isAnimating,
);

MessageResponse.displayName = "MessageResponse";
