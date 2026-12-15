/**
 * Any web page the player opens can send requests to 127.0.0.1, and a hostile
 * domain can point its DNS at it. The app has no accounts, so these headers,
 * which a page cannot forge, decide who may talk to it.
 */
export function isTrustedLocalRequest(request: {
  readonly headers: Headers;
  readonly method: string;
}) {
  if (!isLoopbackHost(request.headers.get("host"))) return false;
  return isSameOrigin(request.headers) || isPageNavigation(request);
}

function isSameOrigin(headers: Headers) {
  const site = headers.get("sec-fetch-site");
  // "none" is the player typing the address or opening a bookmark.
  if (site !== null) return site === "same-origin" || site === "none";

  // Servers and command-line clients send neither header. The port is not compared, because
  // Eve runs on its own port and sees the origin of the page that Next.js serves.
  const origin = headers.get("origin");
  return origin === null || isLoopbackHost(origin.replace(/^https?:\/\//, ""));
}

/** A link from another site may open a page, but not inside a frame. */
function isPageNavigation({ headers, method }: { headers: Headers; method: string }) {
  return (
    method === "GET" &&
    headers.get("sec-fetch-mode") === "navigate" &&
    headers.get("sec-fetch-dest") === "document"
  );
}

function isLoopbackHost(host: string | null) {
  if (host === null) return false;
  const hostname = host.replace(/:\d+$/, "").toLowerCase();
  return hostname === "localhost" || hostname === "[::1]" || /^127(?:\.\d{1,3}){3}$/.test(hostname);
}
