// The Settings half of the release-notes choice: one device-local switch.
//
// It writes through to localStorage immediately, so the next AppLayout mount
// reads the same answer the switch shows. Turning it back on does not replay an
// already-seen release; it applies to the next one.
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { isChangelogDisabled, setChangelogEnabled } from "@/lib/changelog";

export function ChangelogSettings() {
  const [enabled, setEnabled] = useState(() => !isChangelogDisabled());

  // Re-read after mount: another tab may have changed it while this card was
  // rendering, and the first render cannot have seen a click yet.
  useEffect(() => {
    setEnabled(!isChangelogDisabled());
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Sparkles className="h-4 w-4 text-primary" /> Release notes
        </CardTitle>
        <CardDescription>
          A short note when a new version arrives, with what changed and where to find it.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <Label htmlFor="changelog-enabled" className="text-sm font-medium">
              Show what's new after an update
            </Label>
            <p className="text-xs text-muted-foreground">
              Shown once per version on this device. Turning this off does not affect your
              account or your progress.
            </p>
          </div>
          <Switch
            id="changelog-enabled"
            checked={enabled}
            onCheckedChange={(value) => {
              setChangelogEnabled(value);
              setEnabled(value);
            }}
          />
        </div>
      </CardContent>
    </Card>
  );
}

export default ChangelogSettings;
