// Reading a note or lesson *body*, which is no longer a column privilege.
//
// `20261103130000` revoked SELECT on `lessons.content` and
// `study_materials.content` from `anon` and `authenticated`, because the
// free-preview rule lived only in `noteAccess.ts` / `lessonAccess.ts`: the
// interface showed a lock and the data layer handed over the corpus to anyone
// holding the publishable key that ships in the bundle.
//
// The entitlement is now decided in SQL, twice — `lesson_bodies()` and
// `note_bodies()` — re-implementing the same rule the two access modules apply
// (admin, active plan, teacher of that subject, or the level's one preview note
// for `note_bodies`). Otherwise notes and lessons are paid content; past papers
// are the free resource. This module is only the transport.
//
// A body the caller may not read comes back as **no row**, not as an error, so a
// locked page renders its lock instead of a failure card. That is deliberate:
// `{ error }` here means the request itself failed, and every caller treats it
// as "no body", which is the same thing the lock renders.
import { supabase } from "@/integrations/supabase/client";
import { cacheBody, readCachedBodies } from "@/lib/offline/cache";

/** id → body, for the ids the caller is entitled to. Absent means refused. */
export type BodyMap = Map<string, string | null>;

/**
 * Offline is opt-in per call: a caller that knows who is reading and under
 * which entitlement passes both, and gets read-through caching. A caller that
 * does not gets exactly the old network-only behaviour.
 */
export interface BodyCacheOptions {
  userId?: string | null;
  /** Entitlement the body is being stored under, e.g. "paid" or "free". */
  scope?: string;
}

function offlineNow(): boolean {
  return typeof navigator !== "undefined" && navigator.onLine === false;
}

async function cachedBodies(
  kind: "note" | "lesson",
  ids: string[],
  opts?: BodyCacheOptions,
): Promise<Map<string, string>> {
  if (!opts?.userId) return new Map();
  return readCachedBodies(kind, ids, opts.userId);
}

async function uniqueIds(ids: string[]): Promise<string[]> {
  return [...new Set(ids.filter((id) => typeof id === "string" && id.length > 0))];
}

export async function fetchLessonBodies(ids: string[], opts?: BodyCacheOptions): Promise<BodyMap> {
  const wanted = await uniqueIds(ids);
  const bodies: BodyMap = new Map();
  if (!wanted.length) return bodies;

  const fallback = await cachedBodies("lesson", wanted, opts);
  if (offlineNow()) {
    for (const [id, body] of fallback) bodies.set(id, body);
    return bodies;
  }

  const { data, error } = await supabase.rpc("lesson_bodies", { _ids: wanted });
  // A dropped request falls back to what was stored; a *refusal* is a successful
  // answer with no row, so it never reaches this branch and is never cached.
  if (error) {
    for (const [id, body] of fallback) bodies.set(id, body);
    return bodies;
  }
  for (const row of (data ?? []) as { id: string; content: string | null }[]) {
    bodies.set(row.id, row.content);
    if (opts?.userId) {
      void cacheBody("lesson", row.id, row.content, {
        userId: opts.userId,
        scope: opts.scope ?? "free",
      });
    }
  }
  return bodies;
}

/**
 * Which of these notes carry a body at all.
 *
 * A presence check, not a body: the topic page needs it to decide whether a row
 * offers "Open", and that question is harmless to answer for every row (the
 * locked ones included, since the lock is the advert). Kept separate so a
 * listing never pulls 4 MB of HTML to render a button.
 */
export async function noteBodyPresence(ids: string[]): Promise<Map<string, boolean>> {
  const wanted = await uniqueIds(ids);
  const presence = new Map<string, boolean>();
  if (!wanted.length) return presence;
  const { data, error } = await supabase.rpc("note_body_presence", { _ids: wanted });
  if (error) return presence;
  for (const row of (data ?? []) as { id: string; has_body: boolean }[]) {
    presence.set(row.id, row.has_body);
  }
  return presence;
}

export async function fetchNoteBodies(ids: string[], opts?: BodyCacheOptions): Promise<BodyMap> {
  const wanted = await uniqueIds(ids);
  const bodies: BodyMap = new Map();
  if (!wanted.length) return bodies;

  const fallback = await cachedBodies("note", wanted, opts);
  if (offlineNow()) {
    for (const [id, body] of fallback) bodies.set(id, body);
    return bodies;
  }

  const { data, error } = await supabase.rpc("note_bodies", { _ids: wanted });
  // Same rule as lessons: an error means "try the cache", an empty answer means
  // "you may not read this" and must never be filled in from a previous session.
  if (error) {
    for (const [id, body] of fallback) bodies.set(id, body);
    return bodies;
  }
  for (const row of (data ?? []) as { id: string; content: string | null }[]) {
    bodies.set(row.id, row.content);
    if (opts?.userId) {
      void cacheBody("note", row.id, row.content, {
        userId: opts.userId,
        scope: opts.scope ?? "free",
      });
    }
  }
  return bodies;
}
