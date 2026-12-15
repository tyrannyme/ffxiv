import { type ComponentProps, type ReactNode, useState } from "react";

/** A picture from the player's game files. Shows something else of the same size when the game doesn't have it. */
export function GamePicture({
  fallback = null,
  src,
  ...props
}: Readonly<Omit<ComponentProps<"img">, "alt" | "onError"> & { fallback?: ReactNode }>) {
  const [failed, setFailed] = useState<string>();
  if (!src || failed === src) return fallback;
  return <img {...props} alt="" onError={() => setFailed(src)} src={src} />;
}
