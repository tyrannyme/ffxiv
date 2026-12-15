import { ArrowUpIcon, ChevronDownIcon, PencilIcon, XIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { Message } from "@/lib/api";
import { cn } from "@/lib/utils";
import { SentMessage } from "./user-message";

/** More than this, and the rest waits behind a button. */
const MAX_SHOWN = 3;

/** Messages that are asked after the answer, at the end of the chat where they will stand. */
export function QueuedMessages({
  editing,
  messages,
  onCancelEdit,
  onEdit,
  onRemove,
  onSendNow,
}: Readonly<{
  /** The one that is in the composer. */
  editing?: string;
  messages: readonly Message[];
  onCancelEdit: () => void;
  onEdit: (message: Message) => void;
  onRemove: (id: string) => void;
  onSendNow: (message: Message) => void;
}>) {
  const [showsAll, setShowsAll] = useState(false);
  if (messages.length === 0) return null;
  const isLong = messages.length > MAX_SHOWN;

  return (
    <section aria-label="Waiting messages" className="flex flex-col gap-2">
      <p aria-live="polite" className="sr-only">
        {messages.length === 1 ? "1 message waits" : `${messages.length} messages wait`}
      </p>
      <ol className="flex flex-col gap-3">
        {messages.slice(0, isLong && !showsAll ? MAX_SHOWN - 1 : undefined).map((message) => (
          <li key={message.id}>
            <SentMessage isEditing={message.id === editing} isWaiting message={message}>
              {message.id === editing ? (
                <>
                  <span className="px-1 text-xs">Editing in the composer</span>
                  <Button onClick={onCancelEdit} size="xs" type="button" variant="ghost">
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    className="text-muted-foreground"
                    onClick={() => onSendNow(message)}
                    size="xs"
                    type="button"
                    variant="ghost"
                  >
                    <ArrowUpIcon aria-hidden="true" />
                    Send now
                  </Button>
                  <Button
                    aria-label="Edit this message"
                    className="text-muted-foreground"
                    onClick={() => onEdit(message)}
                    size="icon-xs"
                    title="Edit"
                    type="button"
                    variant="ghost"
                  >
                    <PencilIcon aria-hidden="true" />
                  </Button>
                  <Button
                    aria-label="Remove this message"
                    className="text-muted-foreground"
                    onClick={() => onRemove(message.id)}
                    size="icon-xs"
                    title="Remove"
                    type="button"
                    variant="ghost"
                  >
                    <XIcon aria-hidden="true" />
                  </Button>
                </>
              )}
            </SentMessage>
          </li>
        ))}
      </ol>
      {isLong ? (
        <Button
          aria-expanded={showsAll}
          className="self-end text-muted-foreground"
          onClick={() => setShowsAll(!showsAll)}
          onPointerDown={(event) => event.preventDefault()}
          size="xs"
          type="button"
          variant="ghost"
        >
          {showsAll ? "Show fewer" : `Show all ${messages.length}`}
          <ChevronDownIcon
            aria-hidden="true"
            className={cn(
              "transition-transform duration-150 motion-reduce:transition-none",
              showsAll && "rotate-180",
            )}
          />
        </Button>
      ) : null}
    </section>
  );
}
