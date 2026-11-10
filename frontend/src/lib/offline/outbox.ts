// Study writes made with no connection.
//
// Two writes matter offline: a flashcard rating (SM-2 progress) and a practice
// attempt. Both target tables that are UNIQUE on (user_id, flashcard_id) and
// (user_id, question_id) — measured on the live schema — so replaying a queue is
// an upsert and cannot double-count. That is why this queue can be "last write
// wins" per card without losing a review: a card rated twice offline keeps the
// later schedule, which is exactly what the student saw.
//
// The queue never invents a result: the payload is the same object the online
// path would have written, computed by the same SM-2 function.

import { idbAll, idbDelete, idbPut, indexedDbAvailable } from "./db";

/**
 * `flashcard_progress` is the only table a browser may write directly, so it is
 * the only one this queue can carry. `practice_attempts` is deliberately absent:
 * measured on the live schema, it has SELECT policies but **no INSERT or UPDATE
 * policy for a user**, so a queued attempt would fail on every flush — the write
 * is meant to go through the server-side RPC that also awards XP. Queueing it
 * here would have been a silent data loss, which the security review caught.
 */
export type QueueTable = "flashcard_progress";

export interface QueueItem {
  key: string;
  table: QueueTable;
  userId: string;
  payload: Record<string, unknown>;
  /** PostgREST conflict target, so the flush is an upsert, not an insert. */
  onConflict: string;
  queuedAt: number;
  attempts: number;
  lastError?: string;
}

/** Injected so this module stays testable and does not import the Supabase
 *  client (which would drag the whole typed client into a unit test). */
export type UpsertFn = (
  table: QueueTable,
  payload: Record<string, unknown>,
  onConflict: string,
) => Promise<{ error: unknown }>;

export const CONFLICT_TARGET: Record<QueueTable, string> = {
  flashcard_progress: "user_id,flashcard_id",
};

/** One row per (table, user, item): a later rating replaces the earlier one
 *  instead of stacking two schedules for the same card. */
export function outboxKey(table: QueueTable, userId: string, itemId: string): string {
  return `${table}:${userId}:${itemId}`;
}

export async function enqueue(
  table: QueueTable,
  userId: string,
  itemId: string,
  payload: Record<string, unknown>,
): Promise<QueueItem | null> {
  if (!indexedDbAvailable()) return null;
  const item: QueueItem = {
    key: outboxKey(table, userId, itemId),
    table,
    userId,
    payload,
    onConflict: CONFLICT_TARGET[table],
    queuedAt: Date.now(),
    attempts: 0,
  };
  await idbPut("outbox", item);
  return item;
}

export async function pendingItems(userId: string): Promise<QueueItem[]> {
  if (!indexedDbAvailable()) return [];
  const all = await idbAll<QueueItem>("outbox");
  return all.filter((i) => i.userId === userId).sort((a, b) => a.queuedAt - b.queuedAt);
}

export async function pendingCount(userId: string): Promise<number> {
  return (await pendingItems(userId)).length;
}

export interface FlushResult {
  sent: number;
  failed: number;
  remaining: number;
}

/** Send what is queued. A failure keeps the item (and counts the attempt) so a
 *  dropped connection does not silently discard a review. */
export async function flush(userId: string, upsert: UpsertFn): Promise<FlushResult> {
  const items = await pendingItems(userId);
  let sent = 0;
  let failed = 0;

  for (const item of items) {
    const { error } = await upsert(item.table, item.payload, item.onConflict);
    if (!error) {
      await idbDelete("outbox", item.key);
      sent += 1;
      continue;
    }
    failed += 1;
    await idbPut("outbox", {
      ...item,
      attempts: item.attempts + 1,
      lastError: errorMessage(error),
    });
  }

  return { sent, failed, remaining: await pendingCount(userId) };
}

export async function clearOutbox(userId: string): Promise<number> {
  if (!indexedDbAvailable()) return 0;
  const items = await pendingItems(userId);
  await Promise.all(items.map((i) => idbDelete("outbox", i.key)));
  return items.length;
}

function errorMessage(error: unknown): string {
  if (typeof error === "string") return error;
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message ?? "unknown");
  }
  return "unknown";
}
