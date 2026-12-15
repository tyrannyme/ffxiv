import { useState } from "react";

import { cn } from "@/lib/utils";

/**
 * The address on our own server for a picture in an answer. The page never loads a picture from anywhere else.
 * Models know XIVAPI's icon addresses but often guess the number, so for those the item's name decides.
 */
function findAddress(src: string | undefined, alt: string | undefined): string | undefined {
  if (!src) return undefined;
  if (/^\/(?:game|files)\//.test(src)) return src;
  if (!/^https?:\/\/(?:[\w-]+\.)*xivapi\.com\//i.test(src)) return undefined;
  const name = alt?.replace(/\s+icon$/i, "").trim();
  return name ? `/game/item-icon?name=${encodeURIComponent(name)}` : undefined;
}

/** A picture in an answer. One that can't load leaves no trace. */
export function MessagePicture({
  alt,
  src,
}: Readonly<{ alt?: string | undefined; src?: string | Blob | undefined }>) {
  const address = findAddress(typeof src === "string" ? src : undefined, alt);
  const [loaded, setLoaded] = useState<string>();
  const [failed, setFailed] = useState<string>();
  if (!address || failed === address) return null;
  const isIcon = /^\/game\/(?:icon|item-icon)\b/.test(address);
  return (
    <img
      alt={alt ?? ""}
      className={cn(
        isIcon
          ? "-my-[0.2em] mr-[0.1em] inline-block size-[1.5em] rounded-[0.2em] bg-muted align-[-0.35em]"
          : "my-3 block max-h-96 max-w-full rounded-lg",
        // An icon's place is known before it is there, so the text beside it doesn't jump.
        loaded !== address && !isIcon && "hidden",
        loaded === address && "bg-transparent",
      )}
      onError={() => setFailed(address)}
      onLoad={() => setLoaded(address)}
      src={address}
    />
  );
}
