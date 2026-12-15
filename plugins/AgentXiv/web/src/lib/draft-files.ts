import type { FilePart } from "./api";

/** A file in the composer. Without `file`, the plugin has it already. */
export type DraftFile = Omit<FilePart, "type"> & { file?: File };

export const ACCEPTED_FILES = "image/*,application/pdf,text/plain,text/markdown,.md,.txt";
const MAX_FILES = 5;
const MAX_MEGABYTES = 10;

/** The files that can be sent along with the ones already there, and what to say about the others. */
export function chooseFiles(
  files: readonly File[],
  already: number,
): { added: DraftFile[]; problem?: string } {
  const added: DraftFile[] = [];
  let problem: string | undefined;
  for (const file of files) {
    const mediaType = readMediaType(file);
    if (!mediaType) problem = `“${file.name}” won’t open here. Pictures, PDFs and text do.`;
    else if (file.size > MAX_MEGABYTES * 1024 * 1024)
      problem = `“${file.name}” is too big. Up to ${MAX_MEGABYTES} MB fits.`;
    else if (already + added.length >= MAX_FILES)
      problem = `${MAX_FILES} files fit in one message. Send the rest with the next.`;
    else
      added.push({
        file,
        filename: file.name,
        mediaType,
        size: file.size,
        url: URL.createObjectURL(file),
      });
  }
  return { added, problem };
}

/** Windows doesn't know what a Markdown file is, so its name says it. */
function readMediaType({ name, type }: File): string | undefined {
  if (/^image\/|^application\/pdf$|^text\/(plain|markdown)$/.test(type)) return type;
  return type === "" && /\.(md|txt)$/i.test(name) ? "text/plain" : undefined;
}

/** What the plugin reads: the file itself, or the address it has for it. */
export async function readForSending({ file, filename, mediaType, url }: DraftFile) {
  // A message changed right after it was sent still has the page's own copy.
  const data = file ?? (url.startsWith("blob:") ? await (await fetch(url)).blob() : undefined);
  return {
    filename,
    mediaType,
    url: data ? await readAsDataUrl(data, filename, mediaType) : url,
  };
}

function readAsDataUrl(file: Blob, name: string, mediaType: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      const data = reader.result as string;
      resolve(`data:${mediaType}${data.slice(data.indexOf(";base64,"))}`);
    });
    reader.addEventListener("error", () =>
      reject(new Error(`“${name}” got lost on the way. Add it once more.`)),
    );
    reader.readAsDataURL(file);
  });
}

/** Lets the player choose a window, and takes one picture of it. Nothing when they change their mind. */
export async function takeScreenshot(): Promise<File | undefined> {
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getDisplayMedia({ audio: false, video: true });
  } catch {
    return undefined;
  }
  try {
    const video = document.createElement("video");
    video.muted = true;
    video.srcObject = stream;
    await video.play();
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    const picture = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve));
    return picture ? new File([picture], "screenshot.png", { type: "image/png" }) : undefined;
  } finally {
    for (const track of stream.getTracks()) track.stop();
  }
}
