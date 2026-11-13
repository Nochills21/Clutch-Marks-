// Preview limiting for free users: renders the first `limit` children of a
// list, then an upgrade card for the rest. Full-plan users see everything.
// Usage:
//   const visible = usePreviewSlice(items);            // sliced array
//   const { slice, hiddenCount } = usePreviewSliceWithLimit(items, limit); // sliced array + hidden count
//   <PreviewLimit hiddenCount={items.length - visible.length} />
import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock, Sparkles } from "lucide-react";
import { FREE_PREVIEW_LIMIT, usePlanAccess } from "@/hooks/useSubscription";
import { cheapestPerMonth } from "@/lib/plans";

/** Slice a list to the plan's preview limit. */
export function usePreviewSlice<T>(items: T[]): T[] {
  const { previewLimit, loading } = usePlanAccess();
  if (loading || !items) return items ?? [];
  return items.slice(0, previewLimit);
}

/** Slice a list to the first `limit` items (plan-aware). */
export function usePreviewSliceWithLimit<T>(items: T[], limit: number): {
  slice: T[];
  hiddenCount: number;
} {
  const { loading, previewLimit, isPreview } = usePlanAccess();
  // Full-access users (paid or admin) see everything; the numeric limit only
  // matters for the free plan. The page-level FREE_PREVIEW_LIMIT is the value
  // to use.
  const limitForSlice = !isPreview
    ? items.length
    : Math.max(0, Math.min(limit, previewLimit));
  if (loading || !items) return { slice: items ?? [], hiddenCount: 0 };
  const slice = items.slice(0, limitForSlice);
  const hiddenCount = items.length - slice.length;
  return { slice, hiddenCount };
}

/** The upgrade card shown after the preview slice when items were hidden. */
export function PreviewLimit({
  hiddenCount,
  what = "items",
}: {
  hiddenCount: number;
  what?: string;
}) {
  const { isPreview, loading } = usePlanAccess();
  if (loading || !isPreview || hiddenCount <= 0) return null;
  // "from $8.33/month" — the cheapest rate on offer, straight from the plan
  // snapshot rather than a number that has to be remembered here.
  const cheapest = cheapestPerMonth();

  return (
    <Card className="neon-border border-dashed">
      <CardContent className="flex flex-col items-center py-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 mb-4">
          <Lock className="h-6 w-6 text-primary" />
        </div>
        <h3 className="mb-1 font-semibold">This is part of the paid plan</h3>
        <p className="text-sm text-muted-foreground max-w-md mb-5">
          Unlock {hiddenCount} {what} and the rest of the full plan — every
          subject, level, note, lesson, quiz and deck. From{" "}
          {cheapest?.label ?? "the paid plan"}/month on the{" "}
          {cheapest?.plan.name.toLowerCase() ?? "annual"} plan. Past papers stay
          free.
        </p>
        <Button asChild size="sm" className="gap-2 bg-gradient-to-r from-primary to-[hsl(var(--neon-purple))] text-primary-foreground">
          <Link to="/pricing"><Sparkles className="h-4 w-4" /> Go to Upgrade</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

export { FREE_PREVIEW_LIMIT, usePlanAccess };
