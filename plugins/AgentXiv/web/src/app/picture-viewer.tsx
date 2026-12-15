import { Dialog } from "@base-ui/react/dialog";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";
import { type MouseEvent, type ReactNode, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { Button } from "@/components/ui/button";

export type Picture = { name: string; url: string };

const ON_PICTURE =
  "border-transparent bg-black/65 text-white shadow-sm ring-1 ring-white/20 hover:bg-black/80 hover:text-white";

/** Opens a picture at full size. The others beside it are one arrow key away. */
export function PictureButton({
  children,
  className,
  index = 0,
  pictures,
}: Readonly<{
  children: ReactNode;
  className?: string;
  index?: number;
  pictures: readonly Picture[];
}>) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button
        aria-label={`Show ${pictures[index]?.name ?? "the picture"}`}
        className={className}
        onClick={() => setIsOpen(true)}
        // The keyboard stays with the composer, also after the picture was closed.
        onMouseDown={(event) => event.preventDefault()}
        type="button"
      >
        {children}
      </button>
      {isOpen ? (
        <PictureViewer first={index} onClose={() => setIsOpen(false)} pictures={pictures} />
      ) : null}
    </>
  );
}

function PictureViewer({
  first,
  onClose,
  pictures,
}: Readonly<{ first: number; onClose: () => void; pictures: readonly Picture[] }>) {
  const [index, setIndex] = useState(first);
  const [returnTo] = useState(() => document.activeElement as HTMLElement | null);
  const popup = useRef<HTMLDivElement>(null);
  const picture = pictures[index];
  const turn = (by: number) =>
    setIndex((current) => (current + by + pictures.length) % pictures.length);
  if (!picture) return null;

  return (
    <Dialog.Root onOpenChange={(open) => !open && onClose()} open>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/80 transition-opacity duration-200 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-2 p-4 outline-none transition-[opacity,scale] duration-200 data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:transition-none sm:px-16"
          finalFocus={() => returnTo}
          initialFocus={popup}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          onKeyDown={(event) => {
            if (pictures.length < 2) return;
            if (event.key === "ArrowLeft") turn(-1);
            if (event.key === "ArrowRight") turn(1);
          }}
          ref={popup}
        >
          <Dialog.Title className="sr-only">Picture</Dialog.Title>
          <div className="flex min-w-56 max-w-full flex-col gap-2">
            <div className="flex items-center gap-2 contain-inline-size">
              <p aria-live="polite" className="me-auto truncate text-sm font-medium text-white/90">
                {picture.name}
                {pictures.length > 1 ? ` (${index + 1}/${pictures.length})` : null}
              </p>
              <Button
                aria-label="Close"
                className={ON_PICTURE}
                onClick={onClose}
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <XIcon aria-hidden="true" />
              </Button>
            </div>
            <ZoomPicture key={picture.url} picture={picture} />
          </div>
          {pictures.length > 1 ? (
            <>
              <Button
                aria-label="Previous picture"
                className="absolute bottom-4 left-4 size-10 text-white/90 hover:bg-white/10 hover:text-white sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
                onClick={() => turn(-1)}
                size="icon"
                type="button"
                variant="ghost"
              >
                <ChevronLeftIcon aria-hidden="true" className="size-5" />
              </Button>
              <Button
                aria-label="Next picture"
                className="absolute right-4 bottom-4 size-10 text-white/90 hover:bg-white/10 hover:text-white sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
                onClick={() => turn(1)}
                size="icon"
                type="button"
                variant="ghost"
              >
                <ChevronRightIcon aria-hidden="true" className="size-5" />
              </Button>
            </>
          ) : null}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** As large as the window allows. A press doubles that around the pointer, and then it can be dragged. */
function ZoomPicture({ picture }: Readonly<{ picture: Picture }>) {
  const frame = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const drag = useRef<{ left: number; moved: boolean; top: number; x: number; y: number }>(
    undefined,
  );
  const [size, setSize] = useState<{ height: number; width: number }>();

  const toggle = (event: MouseEvent) => {
    const box = frame.current;
    if (drag.current?.moved || !box || !image.current) return;
    if (size) {
      setSize(undefined);
      return;
    }
    const { height, left, top, width } = image.current.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;
    // It has to be large before it can be scrolled.
    flushSync(() => setSize({ height, width }));
    box.scrollLeft = x;
    box.scrollTop = y;
  };

  return (
    // Escape and the buttons do everything a keyboard needs here; the zoom is only for a pointer.
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      className="overflow-auto overscroll-contain rounded-lg bg-background shadow-2xl ring-1 ring-white/15"
      onClick={toggle}
      onPointerDown={(event) => {
        const { scrollLeft, scrollTop } = event.currentTarget;
        drag.current = {
          left: scrollLeft,
          moved: false,
          top: scrollTop,
          x: event.clientX,
          y: event.clientY,
        };
        if (size && event.pointerType === "mouse")
          event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const from = drag.current;
        if (!from || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
        if (Math.hypot(event.clientX - from.x, event.clientY - from.y) > 4) from.moved = true;
        event.currentTarget.scrollLeft = from.left - (event.clientX - from.x);
        event.currentTarget.scrollTop = from.top - (event.clientY - from.y);
      }}
      ref={frame}
      style={size ? { ...size, cursor: "grab" } : { cursor: "zoom-in" }}
    >
      <img
        alt={picture.name}
        className={size ? "max-w-none" : "max-h-[calc(100dvh-7rem)] max-w-full"}
        draggable={false}
        ref={image}
        src={picture.url}
        style={size && { height: size.height * 2, width: size.width * 2 }}
      />
    </div>
  );
}
