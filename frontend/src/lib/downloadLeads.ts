// The formula-sheet gate on /downloads used to keep the address in
// localStorage alone, so the lead existed only on the visitor's own device and
// every one of them was lost. This writes it to `public.download_leads`
// (`20261125190000`): `anon` may insert, only an admin may read.
//
// The write never blocks the download. A lead we failed to store costs us a
// contact; a gate that refuses the sheets because a request failed costs the
// student the sheets.
import { supabase } from "@/integrations/supabase/client";

/** Which page asked for the address; the column that makes a repeat entry a no-op. */
export const FORMULA_SHEET_SOURCE = "formula-sheets";

/** The address to store, or null when the field is not one. */
export function normalizeLeadEmail(value: string): string | null {
  const email = value.trim().toLowerCase();
  if (email.length < 3 || email.length > 254) return null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

/**
 * Stores the address for this source. `true` means it is on the server now:
 * either this call wrote it, or an earlier visit did (23505 on the unique
 * `(email_normalized, source)` index).
 */
export async function saveDownloadLead(value: string): Promise<boolean> {
  const email = normalizeLeadEmail(value);
  if (!email) return false;
  const { error } = await supabase
    .from("download_leads")
    .insert({ email, source: FORMULA_SHEET_SOURCE });
  return !error || error.code === "23505";
}
