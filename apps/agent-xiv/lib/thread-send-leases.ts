// oxlint-disable-next-line import/no-unassigned-import -- marks this module as server-only to Next.js.
import "server-only";

import { randomUUID } from "node:crypto";

const LEASE_TTL_MS = 90_000;

type ThreadSendLease = {
  expiresAt: number;
  ownerId: string;
  token: string;
};

const globalLeases = globalThis as typeof globalThis & {
  agentXivThreadSendLeases?: Map<string, ThreadSendLease>;
};

function leases() {
  globalLeases.agentXivThreadSendLeases ??= new Map();
  return globalLeases.agentXivThreadSendLeases;
}

function activeLease(threadId: string) {
  const lease = leases().get(threadId);
  if (lease !== undefined && lease.expiresAt <= Date.now()) {
    leases().delete(threadId);
    return undefined;
  }
  return lease;
}

export function acquireThreadSendLease(threadId: string, ownerId: string) {
  const current = activeLease(threadId);
  if (current !== undefined && current.ownerId !== ownerId) return undefined;

  const lease: ThreadSendLease = {
    expiresAt: Date.now() + LEASE_TTL_MS,
    ownerId,
    token: current?.token ?? randomUUID(),
  };
  leases().set(threadId, lease);
  return lease;
}

export function renewThreadSendLease(threadId: string, ownerId: string, token: string) {
  const current = activeLease(threadId);
  if (current === undefined || current.ownerId !== ownerId || current.token !== token) {
    return false;
  }

  leases().set(threadId, { ...current, expiresAt: Date.now() + LEASE_TTL_MS });
  return true;
}

export function releaseThreadSendLease(threadId: string, ownerId: string, token: string) {
  const current = activeLease(threadId);
  if (current?.ownerId === ownerId && current.token === token) leases().delete(threadId);
}

export function getThreadSendLease(threadId: string) {
  return activeLease(threadId);
}

export function clearThreadSendLease(threadId: string) {
  leases().delete(threadId);
}

export function validateThreadSendLease(threadId: string, ownerId: string, token: string) {
  const current = activeLease(threadId);
  return current !== undefined && current.ownerId === ownerId && current.token === token;
}
