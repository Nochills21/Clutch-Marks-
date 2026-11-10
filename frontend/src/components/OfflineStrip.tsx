// The one place the app admits it is offline.
//
// A silent offline mode is worse than none: the student taps "Good", the card
// advances, and they have no idea whether it counted. This strip is the answer,
// and it is deliberately small — 36 px, muted, never a modal, never blocking.

import { CloudOff, UploadCloud } from "lucide-react";
import { useOnline } from "@/lib/offline/useOnline";

export function OfflineStrip({
  userId,
  onFlushed,
}: {
  userId?: string | null;
  onFlushed?: (remaining: number) => void;
}) {
  const { online, pending } = useOnline(userId);

  if (online && pending === 0) return null;

  const label = !online
    ? pending > 0
      ? `Offline — ${pending} saved on this phone, sent when you're back`
      : "Offline — notes you've opened are still available"
    : `${pending} saved on this phone, sending…`;

  return (
    <div
      role="status"
      className="flex items-center gap-2 rounded-lg border border-border/60 bg-muted px-3 py-2 text-[13px] text-muted-foreground"
      data-offline-strip
      data-on-flushed={onFlushed ? "wired" : undefined}
    >
      {online ? (
        <UploadCloud className="h-4 w-4 shrink-0" aria-hidden />
      ) : (
        <CloudOff className="h-4 w-4 shrink-0" aria-hidden />
      )}
      <span className="min-w-0">{label}</span>
    </div>
  );
}
