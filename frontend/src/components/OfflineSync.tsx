// Sends what the student did offline.
//
// Mounted once in the shell: without a sender the queue would only grow, which
// is worse than not queueing at all (the student would be told a review was
// saved and it would never leave the phone). Runs on mount and whenever the
// device reports it is back online; a failure keeps the item queued, so this is
// safe to call as often as the events fire.

import { useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { useOnline } from "@/lib/offline/useOnline";
import type { UpsertFn } from "@/lib/offline/outbox";

/** The one bridge between the pure queue and the typed client. Kept here so
 *  `outbox.ts` never imports Supabase and stays unit-testable. RLS on
 *  `flashcard_progress` requires `user_id = auth.uid()` on both insert and
 *  update, so a tampered payload cannot write another student's progress. */
const upsert: UpsertFn = async (_table, payload, onConflict) => {
  const { error } = await supabase
    .from("flashcard_progress")
    .upsert(payload as never, { onConflict });
  return { error };
};

export function OfflineSync() {
  const { user } = useAuth();
  const { online, pending, flushNow } = useOnline(user?.id ?? null);

  useEffect(() => {
    if (!user || !online || pending === 0) return;
    void flushNow(upsert);
  }, [user, online, pending, flushNow]);

  return null;
}
