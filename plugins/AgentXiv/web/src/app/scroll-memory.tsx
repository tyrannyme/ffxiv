import { type RefObject, useEffectEvent, useLayoutEffect } from "react";

/** A message, and how far its top was from the top of the view. */
type Place = { messageId: string; offset: number };

/** Where the player left each chat. One they left at the end isn't here: it opens at the end. */
const places = new Map<string, Place>();
export const hasPlace = (chatId: string) => places.has(chatId);

const END = 40;
const MAX_FRAMES = 60;
/** The player wants to be somewhere else. */
const SIGNS = ["wheel", "pointerdown", "keydown", "touchmove"] as const;

const findItems = (viewport: Element) =>
  viewport.querySelectorAll<HTMLElement>("[data-message-id]");
const measure = (item: Element, viewport: Element) =>
  item.getBoundingClientRect().top - viewport.getBoundingClientRect().top;

function readPlace(viewport: Element): Place | undefined {
  if (viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop <= END) return undefined;
  for (const item of findItems(viewport)) {
    const offset = measure(item, viewport);
    const { messageId } = item.dataset;
    if (messageId && offset + item.offsetHeight > 0) return { messageId, offset };
  }
  return undefined;
}

/** Opens a chat where the player left it, before it is painted. Following the end waits until that is done. */
export function ScrollMemory({
  chatId,
  onDone,
  viewportRef,
}: Readonly<{
  chatId: string;
  onDone: () => void;
  viewportRef: RefObject<HTMLDivElement | null>;
}>) {
  const finish = useEffectEvent(onDone);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const place = places.get(chatId);
    if (!viewport || !place) return undefined;
    let frame = 0;
    let left = MAX_FRAMES;
    // Messages out of view have no real height otherwise.
    viewport.dataset.restoring = "";

    const stop = () => {
      cancelAnimationFrame(frame);
      for (const sign of SIGNS) window.removeEventListener(sign, stop);
      delete viewport.dataset.restoring;
      finish();
    };
    // Pictures can still push it away, so it has to stay for three frames.
    const restore = () => {
      const item = [...findItems(viewport)].find(
        (one) => one.dataset.messageId === place.messageId,
      );
      if (!item || left <= 0) {
        stop();
        return;
      }
      const distance = measure(item, viewport) - place.offset;
      left = Math.abs(distance) < 1 ? Math.min(left - 1, 2) : left - 1;
      viewport.scrollTop += distance;
      frame = requestAnimationFrame(restore);
    };
    for (const sign of SIGNS) window.addEventListener(sign, stop, { passive: true });
    restore();
    return () => {
      cancelAnimationFrame(frame);
      for (const sign of SIGNS) window.removeEventListener(sign, stop);
    };
  }, [chatId, viewportRef]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;
    return () => {
      const place = readPlace(viewport);
      if (place) places.set(chatId, place);
      else places.delete(chatId);
    };
  }, [chatId, viewportRef]);
  return null;
}
