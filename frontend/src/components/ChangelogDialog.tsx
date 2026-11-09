// The release-notes dialog: the latest entry, once per version.
//
// It is mounted in AppLayout, so it can open anywhere in the signed-in shell,
// but it never renders for a signed-out visitor on a public content page. The
// first run of a build marks the version seen as it opens; a reload while
// reading therefore does not bring it back. Settings owns the off switch.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Sparkles } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  currentChangelog,
  markChangelogSeen,
  shouldShowChangelog,
  type ChangelogEntry,
} from "@/lib/changelog";

export function ChangelogDialog() {
  const { user } = useAuth();
  const [entry, setEntry] = useState<ChangelogEntry | null>(null);

  useEffect(() => {
    if (!user) return;
    const latest = currentChangelog();
    if (!latest || !shouldShowChangelog(latest)) return;
    // Mark on open, not on close: a reload mid-read should not nag.
    markChangelogSeen(latest.version);
    setEntry(latest);
  }, [user]);

  if (!entry) return null;

  return (
    <Dialog open onOpenChange={(open) => { if (!open) setEntry(null); }}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Sparkles className="h-5 w-5 text-primary" /> {entry.title}
          </DialogTitle>
          <DialogDescription>
            Version {entry.version} is here. A quick look at what changed.
          </DialogDescription>
        </DialogHeader>

        <ul className="space-y-3 py-1">
          {entry.changes.map((change) => (
            <li key={change} className="flex gap-2.5 text-sm leading-relaxed">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
              <span>{change}</span>
            </li>
          ))}
        </ul>

        <DialogFooter className="items-center gap-2 sm:justify-between">
          <DialogClose asChild>
            <Link
              to="/settings"
              className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Turn release notes off in Settings
            </Link>
          </DialogClose>
          <DialogClose asChild>
            <Button size="sm">Got it</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ChangelogDialog;
