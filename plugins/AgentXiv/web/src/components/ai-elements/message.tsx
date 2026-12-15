import { cjk } from "@streamdown/cjk";
import { type ComponentProps, memo, useMemo } from "react";
import { defaultRehypePlugins, Streamdown } from "streamdown";

import { ItemCard, readItem } from "@/app/item-card";
import { PlaceLink } from "@/app/place-link";
import { readTeleport, TeleportButton } from "@/app/teleport-button";
import { TimeLeft } from "@/app/time-left";
import { useZones } from "@/app/use-zones";
import { linkPlaces, readFlag, repairFlagLinks } from "@/lib/places";
import { readTime } from "@/lib/time-left";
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
  if (moment) return <TimeLeft moment={moment} />;
  const item = readItem(href);
  if (item) return <ItemCard id={item}>{children}</ItemCard>;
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
    const zones = useZones();
    const rehypePlugins = useMemo<MessageResponseProps["rehypePlugins"]>(
      () =>
        [
          ...Object.values(defaultRehypePlugins),
          ...(zones ? [[linkPlaces, { zones }] as const] : []),
        ] as never,
      [zones],
    );
    return (
      <Streamdown
        className={cn("size-full [&>*:first-child]:mt-0 [&>*:last-child]:mb-0", className)}
        components={streamdownComponents}
        controls={{ table: false }}
        linkSafety={{ enabled: false }}
        plugins={streamdownPlugins}
        rehypePlugins={rehypePlugins}
        {...props}
      >
        {children && repairFlagLinks(children)}
      </Streamdown>
    );
  },
  (prevProps, nextProps) =>
    prevProps.children === nextProps.children && nextProps.isAnimating === prevProps.isAnimating,
);

MessageResponse.displayName = "MessageResponse";
