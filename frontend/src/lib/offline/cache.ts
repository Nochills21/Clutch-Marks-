// What a student may read offline: note bodies, lesson bodies and the decks
// they have opened.
//
// The rule this module exists to protect: **only a body the server actually
// returned for this user is ever stored.** A locked note answers with no row
// (`contentBodies.ts`), and a refusal must never become a cached copy — that
// would turn the offline cache into a way around the paid gate. Every write goes
// through `shouldCacheBody`, and every entry carries the entitlement scope it
// was stored under so a plan change can drop it.

import { idbAll, idbClear, idbDelete, idbGet, idbPut, indexedDbAvailable, type StoreName } from "./db";

export type ContentKind = "note" | "lesson" | "deck-map";

export interface CachedEntry {
  key: string;
  kind: ContentKind;
  id: string;
  userId: string;
  /** Entitlement the body was stored under, e.g. "paid", "free", "teacher:ol". */
  scope: string;
  body: string;
  savedAt: number;
  bytes: number;
}

/** 40 MB: comfortably under a phone's pressure point, and far more than the
 *  handful of notes a student reads in a week. */
export const MAX_CACHE_BYTES = 40 * 1024 * 1024;
const MAX_AGE_DAYS = 60;

export function contentKey(kind: ContentKind, id: string): string {
  return `${kind}:${id}`;
}

/** A body is cacheable only when the server gave us real text. `null`, `""` and
 *  the no-row case all mean "you may not have this", and none of them may be
 *  stored. */
export function shouldCacheBody(body: string | null | undefined): body is string {
  return typeof body === "string" && body.trim().length > 0;
}

export function isFresh(savedAt: number, now = Date.now()): boolean {
  return now - savedAt < MAX_AGE_DAYS * 24 * 60 * 60 * 1000;
}

/** Entries to evict so the store fits the budget, oldest first. Pure so the
 *  policy can be tested without a browser. */
export function planPrune(entries: CachedEntry[], maxBytes = MAX_CACHE_BYTES): string[] {
  if (entries.length === 0) return [];
  const now = Date.now();
  const stale = entries.filter((e) => !isFresh(e.savedAt, now)).map((e) => e.key);
  const fresh = entries.filter((e) => isFresh(e.savedAt, now)).sort((a, b) => a.savedAt - b.savedAt);
  let total = fresh.reduce((sum, e) => sum + e.bytes, 0);
  const evicted = [...stale];
  for (const entry of fresh) {
    if (total <= maxBytes) break;
    evicted.push(entry.key);
    total -= entry.bytes;
  }
  return evicted;
}

export async function readCachedBody(kind: ContentKind, id: string, userId: string): Promise<string | null> {
  if (!indexedDbAvailable()) return null;
  const entry = await idbGet<CachedEntry>("content", contentKey(kind, id));
  if (!entry || entry.userId !== userId || !isFresh(entry.savedAt)) return null;
  return entry.body;
}

export async function readCachedBodies(
  kind: ContentKind,
  ids: string[],
  userId: string,
): Promise<Map<string, string>> {
  const found = new Map<string, string>();
  if (!indexedDbAvailable() || ids.length === 0) return found;
  await Promise.all(
    ids.map(async (id) => {
      const body = await readCachedBody(kind, id, userId);
      if (body) found.set(id, body);
    }),
  );
  return found;
}

export async function cacheBody(
  kind: ContentKind,
  id: string,
  body: string | null | undefined,
  meta: { userId: string; scope: string },
): Promise<void> {
  if (!indexedDbAvailable() || !shouldCacheBody(body)) return;
  const entry: CachedEntry = {
    key: contentKey(kind, id),
    kind,
    id,
    userId: meta.userId,
    scope: meta.scope,
    body,
    savedAt: Date.now(),
    bytes: body.length,
  };
  await idbPut("content", entry);
  await pruneCache();
}

/** Drop cached bodies stored under a scope this student no longer has. Called
 *  when the plan or teacher scope changes: a body read under a paid plan must
 *  not survive the downgrade. */
export async function dropScopesExcept(userId: string, keep: string[]): Promise<number> {
  if (!indexedDbAvailable()) return 0;
  const entries = await idbAll<CachedEntry>("content");
  const doomed = entries.filter((e) => e.userId === userId && !keep.includes(e.scope));
  await Promise.all(doomed.map((e) => idbDelete("content", e.key)));
  return doomed.length;
}

export async function cacheSize(userId: string): Promise<number> {
  if (!indexedDbAvailable()) return 0;
  const entries = await idbAll<CachedEntry>("content");
  return entries.filter((e) => e.userId === userId).reduce((sum, e) => sum + e.bytes, 0);
}

export async function pruneCache(maxBytes = MAX_CACHE_BYTES): Promise<number> {
  if (!indexedDbAvailable()) return 0;
  const entries = await idbAll<CachedEntry>("content");
  const doomed = planPrune(entries, maxBytes);
  await Promise.all(doomed.map((key) => idbDelete("content", key)));
  return doomed.length;
}

/**
 * Remove every local trace of the signed-out account: cached bodies, deck maps,
 * queued reviews and local metadata. This runs on sign-out, on a rejected
 * refresh token, and when another device takes over the live session. Clearing
 * only `content` would leave a queued review or a deck from the previous reader
 * on a shared phone.
 *
 * Deletion is best-effort like the rest of the offline layer: a private-mode or
 * blocked IndexedDB must not make sign-out fail.
 */
export async function clearOfflineData(): Promise<void> {
  if (!indexedDbAvailable()) return;
  const stores: StoreName[] = ["content", "decks", "outbox", "meta"];
  await Promise.all(stores.map((store) => idbClear(store)));
}
