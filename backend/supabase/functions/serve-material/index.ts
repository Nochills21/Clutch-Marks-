// serve-material: streams study PDFs to approved users with a per-user
// watermark burned into every page (tiled diagonal "Clutch Marks" + identity
// footer), then logs the download to the admin audit trail.
//
// Entitlement is enforced here, not just in the UI. Study-material bytes follow
// the same rule as note bodies: an active plan, an admin, or the teacher whose
// subject-level owns the material's topic. A free account receives no bytes at
// all — the old free-preview slice hid rows in the browser but still served the
// complete file to anyone who asked.
//
// Past papers are the exception, deliberately: that bucket holds only the boards'
// mark schemes, and a mark scheme is free reading for any signed-in account. No
// plan check, no admin check. They are also served byte-for-byte and never
// watermarked — they are third-party documents, so stamping our brand and a
// "licensed to" line into them would misstate whose file it is.
//
// The storage policy calls the same `material_file_entitlement` function, so a
// caller cannot bypass this route by signing a Storage URL directly.
//
// Why server-side: client-side watermarks are trivially stripped; stamping the
// bytes at serve time means any re-shared copy still carries the identity.
//
// Request:  POST { bucket, path }
// Auth:     signed-in user whose entitlement covers the requested material.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.97.0";
import { PDFDocument, rgb, StandardFonts, degrees } from "https://esm.sh/pdf-lib@1.17.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cm-timeout-ms",
};

const ALLOWED_BUCKETS = new Set(["study-materials", "past-papers", "quiz-files"]);

function json(body: object, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

/**
 * HTTP-safe filename for `Content-Disposition`.
 *
 * The original used a PDF-string escaper here, which escapes backslashes and
 * parentheses — the wrong alphabet for an HTTP header. A filename containing a
 * quote or a newline could break out of the quoted value, so this strips
 * anything that is not plainly safe instead.
 */
function safeFilename(name: string): string {
  const cleaned = name
    .replace(/[^\w.\- ]+/g, "_")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120);
  return cleaned || "file";
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    // ── Auth: caller must hold a valid session JWT ─────────────────────────
    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
    });
    const { data: { user }, error: authError } = await userClient.auth.getUser();
    if (authError || !user) return json({ error: "Not authenticated" }, 401);

    const adminClient = createClient(supabaseUrl, serviceKey);

    // ── Request validation ─────────────────────────────────────────────────
    const { bucket, path } = await req.json().catch(() => ({ bucket: null, path: null }));
    if (!ALLOWED_BUCKETS.has(bucket) || typeof path !== "string" || !path.trim()) {
      return json({ error: "Invalid bucket or path" }, 400);
    }
    // Path traversal hard-stop: no matter what storage would do with it.
    if (path.includes("..") || path.startsWith("/")) {
      return json({ error: "Invalid path" }, 400);
    }

    // ── Mark schemes are free to read ─────────────────────────────────────
    // The `past-papers` bucket holds nothing but the boards' schemes at
    // `mark-schemes/…`, and those are open to every signed-in reader: the
    // question papers themselves still live on the board's own site
    // (`officialPaperPage` in frontend/src/lib/pastPaperFiles.ts), and the plan
    // gate sits on the AI marker, which is our own work. Deliberately no plan
    // check and no admin check on this bucket — a mark scheme is not what the
    // subscription sells.

    // ── Study-material bytes follow the note-body entitlement ──────────────
    // The row metadata stays readable so a locked material can advertise the
    // plan, but the bytes are for an active plan, an admin, or the teacher of
    // the material's subject-level. The storage policy calls the same function,
    // so knowing a path is not a way around this check.
    if (bucket === "study-materials") {
      const { data: entitled, error: entitlementError } = await adminClient.rpc(
        "material_file_entitlement",
        { _user_id: user.id, _path: path },
      );
      if (entitlementError) {
        console.error("study-material entitlement check failed:", entitlementError.message);
        return json({ error: "Could not verify access" }, 500);
      }
      if (!entitled) {
        return json(
          {
            error: "This study material is part of the full plan.",
            code: "plan_required",
            upgrade: true,
          },
          403,
        );
      }
    }

    // ── Fetch the original PDF (service role: buckets are private) ─────────
    const { data: fileData, error: dlError } = await adminClient.storage
      .from(bucket)
      .download(path);
    if (dlError || !fileData) return json({ error: "File not found" }, 404);

    // Non-PDFs are streamed unchanged (images used for previews/thumbnails).
    const buf = new Uint8Array(await fileData.arrayBuffer());
    const isPdf = buf.length > 4 && buf[0] === 0x25 && buf[1] === 0x50 && buf[2] === 0x44 && buf[3] === 0x46; // "%PDF"

    // Board mark schemes leave unmodified, for the reason in the header: they
    // are the boards' documents, not ours to stamp. The audit row is the only
    // thing we add.
    const rawLabel = path.split("/").pop() ?? "file";
    if (!isPdf || bucket === "past-papers") {
      const { error: auditError } = await adminClient.rpc("audit_admin_action", {
        p_action: "download",
        p_entity: bucket,
        p_entity_id: null,
        p_entity_label: rawLabel,
        p_details: { path, user_id: user.id, pages: null, unmodified: true },
        p_actor_id: user.id,
        p_actor_username: user.email ?? user.id,
      });
      if (auditError) console.error("audit log failed:", auditError.message);

      return new Response(buf, {
        headers: {
          // corsHeaders is REQUIRED here: the caller is the app origin, so a
          // response without Access-Control-Allow-Origin is blocked by the
          // browser even after a successful preflight.
          ...corsHeaders,
          "Content-Type": isPdf ? "application/pdf" : (fileData.type || "application/octet-stream"),
          "Content-Disposition": `inline; filename="${safeFilename(rawLabel)}"`,
          "Cache-Control": "private, no-store",
        },
      });
    }

    // ── Identity string burned into the document ───────────────────────────
    const stamp = `Licensed to ${user.email ?? user.id} · Clutch Marks LLC`;
    const now = new Date();
    const utc = now.toISOString().replace("T", " ").slice(0, 19) + " UTC";

    // updateMetadata:false stops pdf-lib overwriting Producer with its own URL on save.
    const pdf = await PDFDocument.load(buf, { updateMetadata: false });
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    const pages = pdf.getPages();

    for (const page of pages) {
      const { width, height } = page.getSize();

      // Tiled diagonal "Clutch Marks" — large, rotated, low-contrast so they
      // sit behind the content instead of over it.
      const stepX = 260;
      const stepY = 170;
      const fontSize = 15;
      for (let y = -stepY; y < height + stepY; y += stepY) {
        for (let x = -stepX; x < width + stepX; x += stepX) {
          // Stagger alternate rows for a woven look.
          const offsetX = (Math.round(y / stepY) % 2 === 0) ? 0 : stepX / 2;
          page.drawText("CLUTCH MARKS", {
            x: x + offsetX,
            y,
            size: fontSize,
            font,
            color: rgb(0.72, 0.72, 0.78),
            opacity: 0.14,
            rotate: degrees(45),
          });
        }
      }

      // Per-user footer on every page — the traceability layer.
      page.drawText(`${stamp}  ·  ${utc}`, {
        x: 24,
        y: 18,
        size: 7.5,
        font,
        color: rgb(0.45, 0.45, 0.5),
        opacity: 0.85,
      });
    }

    // Traceable metadata (survives many PDF tools even when visuals are cropped).
    pdf.setTitle(path.split("/").pop() ?? "Clutch Marks material");
    pdf.setProducer("Clutch Marks serve-material");
    pdf.setKeywords([`license:${user.email ?? user.id}`, `ts:${now.toISOString()}`]);

    // useObjectStreams:false keeps the info dictionary plaintext — the
    // traceability metadata stays greppable in any PDF inspector.
    const stamped = await pdf.save({ useObjectStreams: false });

    // ── Audit: attribute this serve to the receiving account ───────────────
    // Awaited (not fire-and-forget): the isolate can terminate right after the
    // response is returned, which would drop the log row.
    const label = path.split("/").pop() ?? path;
    const { error: rpcError } = await adminClient.rpc("audit_admin_action", {
      p_action: "download",
      p_entity: bucket,
      p_entity_id: null,
      p_entity_label: label,
      p_details: { path, user_id: user.id, pages: pages.length },
      p_actor_id: user.id,
      p_actor_username: user.email ?? user.id,
    });
    if (rpcError) console.error("audit log failed:", rpcError.message);

    return new Response(stamped as unknown as BodyInit, {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${safeFilename(label)}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (e) {
    console.error("serve-material error:", e);
    return json({ error: "Internal error" }, 500);
  }
});
