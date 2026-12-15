import { CheckIcon, CopyIcon, DownloadIcon, FileIcon } from "lucide-react";
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { FilePart, Message } from "@/lib/api";
import { formatMessageTime } from "@/lib/clock";
import { formatBytes } from "@/lib/format-bytes";
import { cn } from "@/lib/utils";
import { PictureButton } from "./picture-viewer";
import { readMessage } from "./use-draft";
import { findLocalUrl } from "./use-sending";

/** A message only folds when opening it shows at least this much more. */
const FOLDED_HEIGHT = 176;

export function UserMessage({ message }: Readonly<{ message: Message }>) {
  const { text } = readMessage(message);
  return (
    <SentMessage message={message}>
      <div className="flex items-center gap-1 opacity-0 transition-opacity duration-200 group-hover/sent:opacity-100 focus-within:opacity-100 motion-reduce:transition-none pointer-coarse:opacity-100">
        <MessageTime date={message.createdAt} />
        {text ? <CopyButton text={text} /> : null}
      </div>
    </SentMessage>
  );
}

/** What the player wrote: the pictures, then the files, then the words, as one message. */
export function SentMessage({
  children,
  isEditing = false,
  isWaiting = false,
  message,
}: Readonly<{
  /** What can be done with it, below it. */
  children: ReactNode;
  isEditing?: boolean;
  /** It isn't sent yet, so it is only an outline. */
  isWaiting?: boolean;
  message: Message;
}>) {
  const files = message.parts
    .filter((part) => part.type === "file")
    .map((file, index) => ({ ...file, url: findLocalUrl(message.id, index) ?? file.url }));
  const pictures = files.filter((file) => file.mediaType.startsWith("image/"));
  const others = files.filter((file) => !file.mediaType.startsWith("image/"));
  const text = readMessage(message).text.trim();

  return (
    <div className="group/sent flex flex-col items-end gap-1">
      <h2 className="sr-only">You</h2>
      {pictures.length > 0 ? (
        <SentPictures
          className={cn((text || others.length > 0) && "rounded-br-md", isWaiting && "opacity-60")}
          pictures={pictures}
        />
      ) : null}
      {others.map((file, index) => (
        <SentFile
          className={cn(
            (text || index < others.length - 1) && "rounded-br-md",
            isWaiting && "opacity-60",
          )}
          file={file}
          key={file.url}
        />
      ))}
      {text ? (
        <div
          className={cn(
            "max-w-[80%] min-w-0 rounded-2xl p-3",
            isWaiting
              ? "border border-dashed border-muted-foreground/50 text-muted-foreground"
              : "bg-primary text-primary-foreground",
            isEditing && "border-ring text-foreground",
            files.length > 0 && "rounded-tr-md",
          )}
        >
          <FoldedText>{text}</FoldedText>
        </div>
      ) : null}
      <div className="flex items-center gap-1 pe-1">{children}</div>
    </div>
  );
}

/** One picture keeps its own shape. Several share one, with hairlines between them. */
function SentPictures({
  className,
  pictures: files,
}: Readonly<{ className?: string; pictures: readonly FilePart[] }>) {
  const pictures = files.map((file) => ({ name: file.filename, url: file.url }));
  const { length } = files;
  return (
    <div
      className={cn(
        "sent-pictures relative max-w-[80%] overflow-hidden rounded-2xl",
        length > 1 && "grid w-80 gap-px bg-border",
        length === 2 && "auto-rows-[12rem] grid-cols-2",
        length === 3 && "auto-rows-[calc(6rem-0.5px)] grid-cols-[3fr_2fr]",
        length > 3 && "auto-rows-[6rem] grid-cols-2",
        className,
      )}
    >
      {files.map((file, index) => (
        <PictureButton
          className={cn(
            "block cursor-zoom-in overflow-hidden bg-muted outline-none focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
            length === 3 && index === 0 && "row-span-2",
            length > 3 && length % 2 === 1 && index === length - 1 && "col-span-2",
          )}
          index={index}
          key={file.url}
          pictures={pictures}
        >
          <img
            alt={file.filename}
            className={
              length === 1
                ? "block h-48 w-auto max-w-full min-w-24 object-contain"
                : "block size-full object-cover"
            }
            decoding="async"
            src={file.url}
          />
        </PictureButton>
      ))}
    </div>
  );
}

function SentFile({ className, file }: Readonly<{ className?: string; file: FilePart }>) {
  const type = file.filename.includes(".") ? file.filename.split(".").at(-1)?.toUpperCase() : "";
  return (
    <a
      className={cn(
        "group/file flex w-64 max-w-[80%] items-center gap-3 rounded-2xl bg-secondary p-2 pe-3 text-secondary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      download={file.filename}
      href={file.url}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background/60">
        <FileIcon aria-hidden="true" className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium group-hover/file:underline">
          {file.filename}
        </span>
        <span className="block text-xs text-muted-foreground tabular-nums">
          {type ? `${type} · ` : null}
          {formatBytes(file.size)}
        </span>
      </span>
      <DownloadIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    </a>
  );
}

function FoldedText({ children }: Readonly<{ children: ReactNode }>) {
  const text = useRef<HTMLParagraphElement>(null);
  const [isLong, setIsLong] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useLayoutEffect(() => {
    const element = text.current;
    if (!element) return undefined;
    const measure = () => setIsLong(element.scrollHeight >= FOLDED_HEIGHT * 2);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [children]);

  const isFolded = isLong && !isOpen;
  return (
    <>
      <div
        className={cn(
          isFolded &&
            "max-h-44 overflow-hidden mask-[linear-gradient(to_bottom,black_calc(100%-1.75rem),transparent)]",
        )}
      >
        <p className="leading-normal wrap-anywhere whitespace-pre-wrap" ref={text}>
          {children}
        </p>
      </div>
      {isLong ? (
        <div className="mt-1.5 flex justify-end">
          <button
            aria-expanded={isOpen}
            className="rounded-md px-1.5 py-0.5 text-xs opacity-75 outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-current"
            onClick={() => setIsOpen(!isOpen)}
            type="button"
          >
            {isOpen ? "Show less" : "Show full message"}
          </button>
        </div>
      ) : null}
    </>
  );
}

export function MessageTime({ date }: Readonly<{ date: string }>) {
  return (
    <time
      className="text-xs text-muted-foreground tabular-nums"
      dateTime={date}
      title={new Date(date).toLocaleString()}
    >
      {formatMessageTime(new Date(date), new Date())}
    </time>
  );
}

export function CopyButton({ text }: Readonly<{ text: string }>) {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return undefined;
    const timeout = window.setTimeout(() => setIsCopied(false), 1_500);
    return () => window.clearTimeout(timeout);
  }, [isCopied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
    } catch {
      toast.error("Your browser wouldn’t copy it. Select the text and press Ctrl+C.");
    }
  };

  return (
    <Button
      aria-label={isCopied ? "Copied" : "Copy message"}
      onClick={copy}
      size="icon-xs"
      type="button"
      variant="ghost"
    >
      {isCopied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
    </Button>
  );
}
