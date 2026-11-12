import { SITE } from "@/lib/site";

/** The copyright line used by the public shell, the app sidebar and auth. */
export function SiteCopyright({ className = "" }: { className?: string }) {
  return (
    <p className={className || "text-xs text-muted-foreground"}>
      © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
    </p>
  );
}
