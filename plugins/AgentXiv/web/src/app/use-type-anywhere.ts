import { type RefObject, useEffect } from "react";

/** The composer has the keyboard when a chat opens, and gets it back when the player types with nothing selected. */
export function useTypeAnywhere(textareaRef: RefObject<HTMLTextAreaElement | null>) {
  useEffect(() => {
    // On a touch screen this would open the keyboard over the chat.
    if (!window.matchMedia("(pointer: coarse)").matches) textareaRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
      if (event.key.length !== 1 || event.key === " ") return;
      if (document.activeElement !== document.body) return;
      // The browser writes the character into the field that now has the keyboard.
      textareaRef.current?.focus();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [textareaRef]);
}
