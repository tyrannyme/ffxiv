import { useCallback, useMemo, useState } from "react";

import type { Message } from "@/lib/api";
import type { Draft } from "./use-draft";

export type Outgoing = Draft & { id: string };

/** A message on its way. It waits when it is meant to be asked after the answer. */
type Pending = {
  message: Message;
  /** When the waiting message it changes was last changed. */
  replaces?: string;
  waits: boolean;
};

/** The pictures of messages sent from this page, so that they don't load again from the plugin. */
const localUrls = new Map<string, readonly string[]>();
export const findLocalUrl = (messageId: string, index: number) => localUrls.get(messageId)?.[index];

/** Shows a message the moment it is sent. The plugin's own copy has the same ID and takes its place. */
export function useSending({
  deliver,
  messages,
  queue,
}: Readonly<{
  deliver: (outgoing: Outgoing, waits: boolean) => Promise<void>;
  messages: readonly Message[];
  queue: readonly Message[];
}>) {
  const [pending, setPending] = useState<readonly Pending[]>([]);

  const stillPending = pending.filter(
    ({ message: { id }, replaces, waits }) =>
      !messages.some((message) => message.id === id) &&
      !(waits && queue.some((message) => message.id === id && message.createdAt !== replaces)),
  );
  if (stillPending.length < pending.length) setPending(stillPending);

  const send = useCallback(
    async (outgoing: Outgoing, waits: boolean) => {
      const { files, id, text } = outgoing;
      localUrls.set(
        id,
        files.map((file) => file.url),
      );
      const message: Message = {
        createdAt: new Date().toISOString(),
        id,
        parts: [
          ...files.map(({ filename, mediaType, size, url }) => ({
            filename,
            mediaType,
            size,
            type: "file" as const,
            url,
          })),
          ...(text ? [{ text, type: "text" as const }] : []),
        ],
        role: "user",
      };
      setPending((current) => [
        ...current.filter((one) => one.message.id !== id),
        { message, replaces: queue.find((one) => one.id === id)?.createdAt, waits },
      ]);
      try {
        await deliver(outgoing, waits);
      } catch (error) {
        setPending((current) => current.filter((one) => one.message.id !== id));
        throw error;
      }
    },
    [deliver, queue],
  );

  const shown = useMemo(
    () => [...messages, ...pending.filter((one) => !one.waits).map((one) => one.message)],
    [messages, pending],
  );
  const waiting = useMemo(() => {
    const leaving = pending.filter((one) => one.waits).map((one) => one.message);
    return [
      ...queue
        // For a moment it is in the chat and still in the queue.
        .filter(
          ({ id }) =>
            !messages.some((message) => message.id === id) &&
            !pending.some((one) => !one.waits && one.message.id === id),
        )
        // A change keeps its place.
        .map((message) => leaving.find(({ id }) => id === message.id) ?? message),
      ...leaving.filter(({ id }) => !queue.some((message) => message.id === id)),
    ];
  }, [messages, pending, queue]);
  return { send, shown, waiting };
}
