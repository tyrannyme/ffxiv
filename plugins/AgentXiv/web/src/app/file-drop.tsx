import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const hasFiles = (event: DragEvent) => event.dataTransfer?.types.includes("Files") === true;

/** Takes files that are dropped anywhere on the page, and says so while they are over it. */
export function FileDrop({ onFiles }: Readonly<{ onFiles: (files: File[]) => void }>) {
  const [isOver, setIsOver] = useState(false);
  const depth = useRef(0);

  useEffect(() => {
    const move = (by: number) => {
      depth.current = Math.max(0, depth.current + by);
      setIsOver(depth.current > 0);
    };
    const handlers = {
      dragenter: (event: DragEvent) => {
        if (hasFiles(event)) move(1);
      },
      dragleave: (event: DragEvent) => {
        if (hasFiles(event)) move(-1);
      },
      dragover: (event: DragEvent) => {
        if (hasFiles(event)) event.preventDefault();
      },
      drop: (event: DragEvent) => {
        if (!hasFiles(event)) return;
        event.preventDefault();
        move(-depth.current);
        onFiles([...(event.dataTransfer?.files ?? [])]);
      },
    };
    const entries = Object.entries(handlers) as [keyof typeof handlers, (e: DragEvent) => void][];
    for (const [type, handler] of entries) document.addEventListener(type, handler);
    return () => {
      for (const [type, handler] of entries) document.removeEventListener(type, handler);
    };
  }, [onFiles]);

  return isOver
    ? createPortal(
        <output className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-3">
          <span className="flex size-full items-center justify-center rounded-2xl border-2 border-dashed border-brand text-lg font-medium">
            Drop files to send them
          </span>
        </output>,
        document.body,
      )
    : null;
}
