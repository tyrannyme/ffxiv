/**
 * Map opaque transport / SDK error strings into chat-banner copy.
 * Display only — do not throw; unknown messages pass through with a generic title.
 */

export type FormattedChatRequestError = {
  title: string;
  description: string;
  /** Original message when it adds something the description doesn't already say. */
  detail?: string;
};

export function formatChatRequestError(raw: string): FormattedChatRequestError {
  const message = raw.trim();
  if (!message) {
    return {
      title: "Request failed",
      description: "Something went wrong. Try sending your message again.",
    };
  }

  const lower = message.toLowerCase();

  if (isNetworkFailure(lower)) {
    return {
      title: "Connection lost",
      description:
        "The chat stream to the local Agent XIV server dropped before the reply finished. " +
        "Confirm the app is still running, then send again — or refresh if a turn was already in progress.",
      detail: isOpaqueNetworkLabel(lower) ? undefined : message,
    };
  }

  if (isAbort(lower)) {
    return {
      title: "Request stopped",
      description: "The request was cancelled before it finished.",
      detail: isOpaqueAbortLabel(lower) ? undefined : message,
    };
  }

  if (isTimeout(lower)) {
    return {
      title: "Request timed out",
      description:
        "The server took too long to respond. Try again — long tool or subagent turns can outlive a short stream.",
      detail: message,
    };
  }

  const status = extractHttpStatus(message);
  if (status === 502 || status === 503 || status === 504) {
    return {
      title: "Server unavailable",
      description:
        "Agent XIV couldn’t reach its backend (often a restart or brief outage). Wait a moment and send again.",
      detail: message,
    };
  }
  if (status === 401 || status === 403) {
    return {
      title: "Not authorized",
      description:
        "This request wasn’t allowed. Check local auth or API credentials, then try again.",
      detail: message,
    };
  }
  if (status !== undefined && status >= 400) {
    return {
      title: "Request failed",
      description:
        "The server rejected the request. Try again; if it keeps happening, check the app logs.",
      detail: message,
    };
  }

  return {
    title: "Request failed",
    description: message,
  };
}

function isNetworkFailure(lower: string): boolean {
  return (
    lower === "network error" ||
    lower === "networkerror" ||
    lower === "failed to fetch" ||
    lower === "load failed" ||
    lower.includes("networkerror when attempting to fetch") ||
    lower.includes("net::err_") ||
    lower.includes("econnrefused") ||
    lower.includes("econnreset") ||
    lower.includes("socket hang up") ||
    lower.includes("connection reset") ||
    lower.includes("connection refused") ||
    /fetch failed/i.test(lower)
  );
}

function isOpaqueNetworkLabel(lower: string): boolean {
  return (
    lower === "network error" ||
    lower === "networkerror" ||
    lower === "failed to fetch" ||
    lower === "load failed"
  );
}

function isAbort(lower: string): boolean {
  return (
    lower.includes("aborterror") ||
    lower === "aborted" ||
    lower.includes("the operation was aborted") ||
    lower.includes("request was aborted") ||
    lower.includes("body stream aborted")
  );
}

function isOpaqueAbortLabel(lower: string): boolean {
  return lower === "aborted" || lower.includes("aborterror");
}

function isTimeout(lower: string): boolean {
  return (
    lower.includes("timeout") ||
    lower.includes("timed out") ||
    lower.includes("etimedout") ||
    lower.includes("deadline exceeded")
  );
}

function extractHttpStatus(message: string): number | undefined {
  const patterns = [
    /\bstatus(?: code)?\s*[:=]?\s*(\d{3})\b/i,
    /\bHTTP\s+(\d{3})\b/i,
    /\b(\d{3})\s+(?:Bad Gateway|Service Unavailable|Gateway Timeout|Internal Server Error|Unauthorized|Forbidden|Not Found)\b/i,
  ];
  for (const pattern of patterns) {
    const match = message.match(pattern);
    if (!match?.[1]) continue;
    const code = Number.parseInt(match[1], 10);
    if (code >= 400 && code <= 599) return code;
  }
  return undefined;
}
