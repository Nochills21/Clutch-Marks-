// The three-bar mark: three ascending bars plus the dot on the tallest.
//
// Shared because it appears in two places that must not drift — the appearance
// preview and the hero eyebrow — and it is drawn rather than imported so it
// inherits `currentColor` (gold in classic, cobalt in studio) with no asset.
export function BrandBars({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 22 18" aria-hidden focusable="false" className={className}>
      <rect x="0" y="9" width="5" height="9" rx="2.5" fill="currentColor" opacity="0.85" />
      <rect x="8" y="5" width="5" height="13" rx="2.5" fill="currentColor" opacity="0.85" />
      <rect x="16" y="0" width="5" height="18" rx="2.5" fill="currentColor" />
      <circle cx="18.5" cy="3.2" r="2.5" fill="hsl(var(--signal))" />
    </svg>
  );
}
