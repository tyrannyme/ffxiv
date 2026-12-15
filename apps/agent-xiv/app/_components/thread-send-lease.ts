"use client";

import { useCallback, useEffect, useState } from "react";

import { THREAD_LEASE_TOKEN_HEADER, threadClientHeaders } from "./chat-thread-store";

const LEASE_RENEW_INTERVAL_MS = 20_000;
const LOCK_STATUS_POLL_INTERVAL_MS = 3_000;

export class ThreadBusyError extends Error {
  constructor() {
    super("This conversation is active in another tab. Wait for it to finish, then retry.");
    this.name = "ThreadBusyError";
  }
}

export function useThreadSendLease(threadId: string) {
  const [lockedByOther, setLockedByOther] = useState(false);

  const refreshStatus = useCallback(async () => {
    try {
      const response = await fetch(`/api/threads/${encodeURIComponent(threadId)}/lease`, {
        headers: threadClientHeaders(),
      });
      if (!response.ok) return;
      const result: unknown = await response.json();
      setLockedByOther(readBoolean(result, "lockedByOther") === true);
    } catch {
      // A status probe is advisory. The lease acquisition remains authoritative.
    }
  }, [threadId]);

  useEffect(() => {
    void refreshStatus();
    const interval = window.setInterval(() => void refreshStatus(), LOCK_STATUS_POLL_INTERVAL_MS);
    const refreshWhenFocused = () => void refreshStatus();
    window.addEventListener("focus", refreshWhenFocused);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", refreshWhenFocused);
    };
  }, [refreshStatus]);

  const runWithLease = useCallback(
    async <T>(operation: (leaseHeaders: Headers) => Promise<T>): Promise<T> => {
      const path = `/api/threads/${encodeURIComponent(threadId)}/lease`;
      const acquired = await fetch(path, { headers: threadClientHeaders(), method: "POST" });
      if (acquired.status === 409) {
        setLockedByOther(true);
        throw new ThreadBusyError();
      }
      if (!acquired.ok)
        throw new Error(await responseError(acquired, "Couldn’t reserve this conversation."));

      const token = readString(await acquired.json(), "token");
      if (!token) throw new Error("The thread lease response was invalid.");
      setLockedByOther(false);
      const leaseHeaders = threadClientHeaders({ [THREAD_LEASE_TOKEN_HEADER]: token });
      let renewalFailed = false;
      const renew = window.setInterval(() => {
        void fetch(path, { headers: leaseHeaders, method: "PUT" })
          .then((response) => {
            if (!response.ok) renewalFailed = true;
            return undefined;
          })
          .catch(() => {
            renewalFailed = true;
          });
      }, LEASE_RENEW_INTERVAL_MS);

      try {
        const result = await operation(leaseHeaders);
        if (renewalFailed) void refreshStatus();
        return result;
      } finally {
        window.clearInterval(renew);
        await fetch(path, { headers: leaseHeaders, method: "DELETE", keepalive: true }).catch(
          () => undefined,
        );
        void refreshStatus();
      }
    },
    [refreshStatus, threadId],
  );

  return { lockedByOther, runWithLease };
}

async function responseError(response: Response, fallback: string) {
  try {
    const body: unknown = await response.json();
    return readString(body, "error") ?? fallback;
  } catch {
    return fallback;
  }
}

function readString(value: unknown, key: string) {
  if (!isRecord(value)) return undefined;
  const candidate = value[key];
  return typeof candidate === "string" ? candidate : undefined;
}

function readBoolean(value: unknown, key: string) {
  if (!isRecord(value)) return undefined;
  const candidate = value[key];
  return typeof candidate === "boolean" ? candidate : undefined;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
