import { FileIcon, XIcon } from "lucide-react";

import type { DraftFile } from "@/lib/draft-files";
import { formatBytes } from "@/lib/format-bytes";
import { PictureButton } from "./picture-viewer";

const APPEAR =
  "transition-[opacity,scale] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none starting:scale-95 starting:opacity-0";

/** What goes with the message, above its text. */
export function ComposerFiles({
  files,
  onRemove,
}: Readonly<{ files: readonly DraftFile[]; onRemove: (file: DraftFile) => void }>) {
  if (files.length === 0) return null;
  const pictures = files.filter((file) => file.mediaType.startsWith("image/"));

  return (
    <ul className="flex flex-wrap gap-2 px-3 pt-3">
      {files.map((file) => (
        <li className={APPEAR} key={file.url}>
          {file.mediaType.startsWith("image/") ? (
            <span className="relative block size-16 overflow-hidden rounded-lg border border-border/80">
              <PictureButton
                className="block size-full cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                index={pictures.indexOf(file)}
                pictures={pictures.map(({ filename, url }) => ({ name: filename, url }))}
              >
                <img alt={file.filename} className="size-full object-cover" src={file.url} />
              </PictureButton>
              <RemoveButton
                className="absolute top-1 right-1 bg-black/65 text-white ring-1 ring-white/20 hover:bg-black/80"
                file={file}
                onRemove={onRemove}
              />
            </span>
          ) : (
            <span className="flex h-16 max-w-64 items-center gap-3 rounded-lg border border-border/80 px-3">
              <FileIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{file.filename}</span>
                <span className="block text-xs text-muted-foreground tabular-nums">
                  {formatBytes(file.size)}
                </span>
              </span>
              <RemoveButton
                className="text-muted-foreground hover:bg-muted hover:text-foreground"
                file={file}
                onRemove={onRemove}
              />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function RemoveButton({
  className,
  file,
  onRemove,
}: Readonly<{ className: string; file: DraftFile; onRemove: (file: DraftFile) => void }>) {
  return (
    <button
      aria-label={`Remove ${file.filename}`}
      className={`flex size-5 shrink-0 items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
      onClick={() => onRemove(file)}
      // The player goes on typing.
      onPointerDown={(event) => event.preventDefault()}
      type="button"
    >
      <XIcon aria-hidden="true" className="size-3.5" />
    </button>
  );
}
