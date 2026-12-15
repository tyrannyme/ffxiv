import threadIcons from "./thread-icons.json";

/**
 * Golden pictures on dark squares, one next to each conversation, from `public/icons/threads`. The plugin
 * embeds the same JSON file, and its descriptions tell the model which one to pick.
 */
export function getThreadIcon(id: string | null): string {
  return `/icons/threads/${id && Object.hasOwn(threadIcons, id) ? id : "spark"}.png`;
}
