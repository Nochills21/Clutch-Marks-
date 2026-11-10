// Is the phone online, and what is waiting to be sent?
//
// `navigator.onLine` is coarse on Android (it reports the interface, not
// reachability), so it is used only to choose a wording, never to block a
// request: the online path still runs and its error handling is what queues the
// write. That is why a false "online" is harmless here.

import { useCallback, useEffect, useState } from "react";
import { flush, pendingCount, type FlushResult, type UpsertFn } from "./outbox";

function readOnline(): boolean {
  if (typeof navigator === "undefined") return true;
  return navigator.onLine !== false;
}

export function useOnline(userId?: string | null) {
  const [online, setOnline] = useState<boolean>(readOnline);
  const [pending, setPending] = useState(0);

  const refresh = useCallback(async () => {
    setPending(userId ? await pendingCount(userId) : 0);
  }, [userId]);

  useEffect(() => {
    const up = () => setOnline(true);
    const down = () => setOnline(false);
    window.addEventListener("online", up);
    window.addEventListener("offline", down);
    return () => {
      window.removeEventListener("online", up);
      window.removeEventListener("offline", down);
    };
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  /** Send the queue and report what happened, so a caller can toast honestly. */
  const flushNow = useCallback(
    async (upsert: UpsertFn): Promise<FlushResult | null> => {
      if (!userId) return null;
      const result = await flush(userId, upsert);
      await refresh();
      return result;
    },
    [userId, refresh],
  );

  return { online, pending, refresh, flushNow };
}
