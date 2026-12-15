import { useMemo, useSyncExternalStore } from "react";

const CHANGED = "agent-xiv:navigate";

function subscribe(listener: () => void) {
  window.addEventListener("popstate", listener);
  window.addEventListener(CHANGED, listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener(CHANGED, listener);
  };
}

/** The page's query string. The whole interface is one page, so this is all there is to a route. */
export function useSearch() {
  const search = useSyncExternalStore(subscribe, () => window.location.search);
  return useMemo(() => new URLSearchParams(search), [search]);
}

/** Opens links to other parts of the interface without loading the page again, also the ones in answers. */
export function openLinksInPage() {
  const open = (event: MouseEvent) => {
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    const href = link?.getAttribute("href");
    if (!href?.startsWith("/?") || event.defaultPrevented) return;
    // Let the browser open it in a new tab or window when asked to.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    navigate(href);
  };
  document.addEventListener("click", open);
  return () => document.removeEventListener("click", open);
}

export function navigate(href: string, { replace = false } = {}) {
  if (replace) window.history.replaceState(null, "", href);
  else window.history.pushState(null, "", href);
  window.dispatchEvent(new Event(CHANGED));
}
