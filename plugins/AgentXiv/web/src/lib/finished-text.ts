import { useEffect, useRef, useState } from "react";

const FENCE = /^\s*(`{3,}|~{3,})/u;
const HEADING = /^\s{0,3}#{1,6}\s/u;
/** GPT likes a bold line as a heading. */
const BOLD_LINE = /^\s{0,3}\*\*[^*]+\*\*:?\s*$/u;
const LIST_ITEM = /^\s*(?:[-*+]|\d{1,9}[.)])\s+\S/u;
const SENTENCE_END = /[.!?…]["'”’)\]*_]*(?=\s|$)/gu;

/**
 * How much of an answer that is still being written can be shown without showing anything half-written. Markdown
 * blocks are finished when the next one starts, and list items are blocks of their own. A heading waits for the text
 * under it. When the model pauses, whole sentences are enough.
 */
export function finishedLength(text: string, paused = false): number {
  let finished = 0;
  let fence: string | undefined;
  let heading: number | undefined;
  let inTable = false;
  let start = 0;

  while (start < text.length) {
    const newline = text.indexOf("\n", start);
    const isWhole = newline >= 0;
    const end = isWhole ? newline + 1 : text.length;
    const line = text.slice(start, isWhole ? newline : end);
    const mark = FENCE.exec(line)?.[1];

    if (fence) {
      if (mark?.startsWith(fence) && isWhole) {
        fence = undefined;
        finished = end;
      }
    } else if (line.trim() === "") {
      inTable = false;
      if (isWhole && heading === undefined) finished = end;
    } else {
      if (mark || heading !== undefined || HEADING.test(line) || LIST_ITEM.test(line)) {
        finished = start;
      }
      fence = mark;
      inTable = !mark && line.trimStart().startsWith("|");
      const isHeading = HEADING.test(line) || (isWhole && BOLD_LINE.test(line));
      heading = isHeading ? start : undefined;
    }
    start = end;
  }

  if (paused && !fence && !inTable) {
    const sentence = [...text.slice(finished).matchAll(SENTENCE_END)].at(-1);
    if (sentence) return finished + sentence.index + sentence[0].length;
  }
  return finished;
}

/** An answer that was stopped can end in the mark of a list item that never came. */
export const removeLooseMark = (text: string) =>
  text.replace(/(^|\n)[ \t]*(?:[-*+]|\d{1,9}[.)])[ \t]*$/u, "");

/** Between two pieces, so that the eye has time to land. */
const GAP_MS = 400;
/** The model has paused, or is looking something up. */
const PAUSE_MS = 800;

/** Releases an answer in finished pieces while it is being written, and all of it once it is complete. */
export function useFinishedText(text: string, isComplete: boolean): string {
  const [length, setLength] = useState(() => finishedLength(text));
  const releasedAt = useRef(0);

  useEffect(() => {
    if (isComplete) return undefined;
    const isReady = finishedLength(text) > length;
    const delay = isReady ? releasedAt.current + GAP_MS - performance.now() : PAUSE_MS;
    const timeout = window.setTimeout(
      () => {
        const next = finishedLength(text, !isReady);
        if (next <= length) return;
        releasedAt.current = performance.now();
        setLength(next);
      },
      Math.max(0, delay),
    );
    return () => window.clearTimeout(timeout);
  }, [isComplete, length, text]);

  return isComplete ? removeLooseMark(text) : text.slice(0, length);
}
