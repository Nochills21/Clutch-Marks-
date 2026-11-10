// The card → set map, cached for a week.
//
// `/flashcards` computes its "N due" badges by grouping every card in the estate
// by set, and the estate is 7,481 rows (measured 2026-11-10). That is a
// full-catalogue download on a phone for something that changes only when new
// cards are seeded. Seven days is short enough to notice a seeding run and long
// enough that a student almost never pays the cost twice.
//
// No RPC and no schema change: this caches the same query the page already
// makes, so the worst case is the current behaviour.

import { idbGet, idbPut, indexedDbAvailable } from "./db";

export interface DeckRow {
  id: string;
  set_id: string;
}

interface StoredDeckMap {
  key: string;
  rows: DeckRow[];
  savedAt: number;
}

const KEY = "deck-map:v1";
const TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function isDeckMapFresh(savedAt: number, now = Date.now()): boolean {
  return now - savedAt < TTL_MS;
}

export async function readDeckMap(now = Date.now()): Promise<DeckRow[] | null> {
  if (!indexedDbAvailable()) return null;
  const stored = await idbGet<StoredDeckMap>("decks", KEY);
  if (!stored || !Array.isArray(stored.rows) || !isDeckMapFresh(stored.savedAt, now)) return null;
  return stored.rows;
}

export async function writeDeckMap(rows: DeckRow[]): Promise<void> {
  if (!indexedDbAvailable() || rows.length === 0) return;
  await idbPut("decks", { key: KEY, rows, savedAt: Date.now() } satisfies StoredDeckMap);
}
