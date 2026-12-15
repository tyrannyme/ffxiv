"use client";

import Image, { type ImageProps } from "next/image";
import { type ReactNode, useState } from "react";

/**
 * Shows `fallback` when the picture cannot be loaded. Game pictures are not part of
 * the repository: `pnpm sync` downloads them. Give the fallback the picture's size.
 */
export function GameImage({
  alt,
  fallback,
  src,
  ...props
}: Readonly<Omit<ImageProps, "onError"> & { fallback: ReactNode }>) {
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"]>();
  if (failedSrc === src) return fallback;
  return <Image {...props} alt={alt} onError={() => setFailedSrc(src)} src={src} />;
}
