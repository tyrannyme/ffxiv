export type Party = {
  id: string;
  words: string;
  terms?: { term: string; meaning: string }[];
  members: number;
  size: number;
  endsAt: number;
  joined: { name: string; picture: string }[];
  itemLevel?: number;
  host: string;
  notes?: string[];
};

export type Parties = {
  name: string;
  picture: string;
  job: string;
  seenAt?: number;
  fits: Party[];
  others?: { count: number; why: string[] };
};

export function readParties(href: string | undefined) {
  const [, id, inline] = /^\/parties\/(\d+)(\/inline)?$/u.exec(href ?? "") ?? [];
  return id ? { id, isInline: inline !== undefined } : undefined;
}

export function timeLeft(ms: number) {
  const minutes = Math.ceil(ms / 60_000);
  return `${minutes} minute${minutes === 1 ? "" : "s"} left`;
}

export function describeOthers(count: number, hasFits: boolean) {
  return `${count}${hasFits ? " more" : ""} ${count === 1 ? "doesn’t" : "don’t"} fit`;
}

export function describeParty({ host, itemLevel, notes }: Party) {
  return [host, itemLevel && `Item level ${itemLevel}`, ...(notes ?? [])]
    .filter(Boolean)
    .join(" · ");
}
