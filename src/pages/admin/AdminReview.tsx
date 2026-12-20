// Review queue for the content publication lifecycle.
//
// Every content row is draft → under review → approved → published, and only a
// published row under a published topic reaches a student. This page is where
// an admin moves rows along that path: it lists rows by status and type,
// offers only the moves `set_content_status` accepts, asks before any move that
// changes what students see, and shows the version snapshots each publish
// writes so a bad edit can be restored (restored text returns as a draft).
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { SEOHead } from "@/components/SEOHead";
import { useToast } from "@/hooks/useToast";
import { format } from "date-fns";
import { ClipboardCheck, History, RefreshCw, Search } from "lucide-react";
import {
  CONTENT_STATUSES,
  ENTITY_LABEL,
  ENTITY_TITLE_COLUMN,
  LIFECYCLE_ENTITIES,
  STATUS_LABEL,
  allowedTransitions,
  isStudentVisible,
  restoreContentVersion,
  setContentStatus,
  type ContentStatus,
  type LifecycleEntity,
  type Transition,
} from "@/lib/contentLifecycle";

const PAGE_SIZE = 50;

const STATUS_STYLE: Record<ContentStatus, string> = {
  draft: "bg-muted text-muted-foreground",
  under_review: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  approved: "bg-sky-500/15 text-sky-700 dark:text-sky-400",
  published: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  unpublished: "bg-orange-500/15 text-orange-700 dark:text-orange-400",
  archived: "bg-zinc-500/15 text-zinc-600",
};

/** Where each kind of row is edited. */
const EDITOR_PATH: Partial<Record<LifecycleEntity, string>> = {
  study_materials: "/admin/materials",
  lessons: "/admin/lessons",
  quizzes: "/admin/quizzes",
  flashcard_sets: "/admin/flashcards",
  topics: "/admin/subjects",
};

type QueueRow = {
  id: string;
  title: string;
  status: ContentStatus;
  updated_at: string | null;
  submitted_at: string | null;
  review_notes: string | null;
  context: string | null;
  /** Official specification statements only: the verbatim extract and the paraphrase. */
  official?: string | null;
  paraphrase?: string | null;
  paraphraseKind?: string | null;
};

type VersionRow = {
  id: string;
  version: number;
  status: ContentStatus;
  note: string | null;
  created_at: string;
};

type Pending = { rows: QueueRow[]; transition: Transition };

const asText = (v: unknown) => (typeof v === "string" ? v : v == null ? null : String(v));

async function fetchQueue(
  entity: LifecycleEntity,
  status: ContentStatus,
  search: string,
  page: number,
): Promise<{ rows: QueueRow[]; total: number }> {
  const titleCol = ENTITY_TITLE_COLUMN[entity];
  const from = page * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;
  const term = search.trim();

  if (entity === "spec_statements") {
    let q = supabase
      .from("spec_statements")
      .select(
        "id, record_key, official_ref, topic, subtopic, wording_internal, display_text, display_text_kind, status, updated_at, submitted_at, review_notes, spec_sources(spec_code, qualification_title)",
        { count: "exact" },
      )
      .eq("status", status)
      .order("record_key")
      .range(from, to);
    if (term) q = q.or(`record_key.ilike.%${term.replace(/[%,()]/g, "")}%,wording_internal.ilike.%${term.replace(/[%,()]/g, "")}%`);
    const { data, error, count } = await q;
    if (error) throw new Error(error.message);
    const rows = (data ?? []).map((r) => {
      const src = (r as { spec_sources?: { spec_code?: string; qualification_title?: string } | null }).spec_sources;
      return {
        id: r.id,
        title: `${r.record_key}${r.official_ref ? ` · ${r.official_ref}` : ""}`,
        status: r.status,
        updated_at: r.updated_at,
        submitted_at: r.submitted_at,
        review_notes: r.review_notes,
        context: [src?.spec_code, r.topic, r.subtopic].filter(Boolean).join(" · ") || null,
        official: r.wording_internal,
        paraphrase: r.display_text,
        paraphraseKind: r.display_text_kind,
      } satisfies QueueRow;
    });
    return { rows, total: count ?? rows.length };
  }

  // The other tables share the lifecycle columns; their name column differs.
  const embed = entity === "topics" ? "subject_levels(level, subjects(name))" : "topics(name)";
  let q = supabase
    .from(entity)
    .select(`id, ${titleCol}, status, updated_at, submitted_at, review_notes, ${embed}`, { count: "exact" })
    .eq("status", status)
    .order("updated_at", { ascending: false })
    .range(from, to);
  if (term) q = q.ilike(titleCol, `%${term.replace(/[%_]/g, (c) => `\\${c}`)}%`);
  const { data, error, count } = await q;
  if (error) throw new Error(error.message);
  const rows = ((data ?? []) as unknown as Record<string, unknown>[]).map((r) => {
    const topic = r.topics as { name?: string } | null | undefined;
    const level = r.subject_levels as { level?: string; subjects?: { name?: string } | null } | null | undefined;
    const context = topic?.name ?? (level ? [level.subjects?.name, level.level].filter(Boolean).join(" ") : null);
    return {
      id: String(r.id),
      title: asText(r[titleCol]) ?? "(untitled)",
      status: r.status as ContentStatus,
      updated_at: asText(r.updated_at),
      submitted_at: asText(r.submitted_at),
      review_notes: asText(r.review_notes),
      context: context || null,
    } satisfies QueueRow;
  });
  return { rows, total: count ?? rows.length };
}

async function fetchCounts(entity: LifecycleEntity): Promise<Record<ContentStatus, number>> {
  const entries = await Promise.all(
    CONTENT_STATUSES.map(async (s) => {
      const { count, error } = await supabase
        .from(entity)
        .select("id", { count: "exact", head: true })
        .eq("status", s);
      if (error) throw new Error(error.message);
      return [s, count ?? 0] as const;
    }),
  );
  return Object.fromEntries(entries) as Record<ContentStatus, number>;
}

export default function AdminReview() {
  const { toast } = useToast();
  const [entity, setEntity] = useState<LifecycleEntity>("study_materials");
  const [status, setStatus] = useState<ContentStatus>("under_review");
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rows, setRows] = useState<QueueRow[]>([]);
  const [total, setTotal] = useState(0);
  const [counts, setCounts] = useState<Record<ContentStatus, number> | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [pending, setPending] = useState<Pending | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [historyFor, setHistoryFor] = useState<QueueRow | null>(null);
  const [versions, setVersions] = useState<VersionRow[] | null>(null);
  const [restoring, setRestoring] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const [queue, c] = await Promise.all([
        fetchQueue(entity, status, appliedSearch, page),
        fetchCounts(entity),
      ]);
      setRows(queue.rows);
      setTotal(queue.total);
      setCounts(c);
    } catch (e) {
      setRows([]);
      setLoadError(e instanceof Error ? e.message : "Could not load the queue");
    }
    setSelected(new Set());
    setLoading(false);
  }, [entity, status, appliedSearch, page]);

  useEffect(() => { load(); }, [load]);

  // A new filter starts at the first page.
  useEffect(() => { setPage(0); }, [entity, status, appliedSearch]);

  const shared = useMemo(() => allowedTransitions(status, "admin"), [status]);
  const chosen = rows.filter((r) => selected.has(r.id));

  const run = async () => {
    if (!pending) return;
    setBusy(true);
    let done = 0;
    const failures: string[] = [];
    // One call per row: each move is checked, audited and (on publish)
    // snapshotted by the database on its own.
    for (const row of pending.rows) {
      try {
        await setContentStatus(entity, row.id, pending.transition.to, note);
        done += 1;
      } catch (e) {
        failures.push(`${row.title}: ${e instanceof Error ? e.message : "failed"}`);
      }
    }
    setBusy(false);
    setPending(null);
    setNote("");
    if (failures.length) {
      toast({
        title: `${done} moved, ${failures.length} refused`,
        description: failures.slice(0, 3).join("\n"),
        variant: "destructive",
      });
    } else {
      toast({
        title: `${done} ${done === 1 ? "item" : "items"} → ${STATUS_LABEL[pending.transition.to]}`,
        description: isStudentVisible(pending.transition.to)
          ? "Students can now see this content (where its topic is published)."
          : pending.transition.to === "unpublished"
            ? "Hidden from students. The last published version is kept."
            : undefined,
      });
    }
    load();
  };

  const openHistory = async (row: QueueRow) => {
    setHistoryFor(row);
    setVersions(null);
    const { data, error } = await supabase
      .from("content_versions")
      .select("id, version, status, note, created_at")
      .eq("entity_type", entity)
      .eq("entity_id", row.id)
      .order("version", { ascending: false });
    if (error) {
      toast({ title: "Could not load history", description: error.message, variant: "destructive" });
      setVersions([]);
      return;
    }
    setVersions((data ?? []) as VersionRow[]);
  };

  const restore = async (v: VersionRow) => {
    setRestoring(v.id);
    try {
      await restoreContentVersion(v.id);
      toast({
        title: `Version ${v.version} restored as a draft`,
        description: "Review it and publish again when it is ready.",
      });
      setHistoryFor(null);
      load();
    } catch (e) {
      toast({ title: "Could not restore", description: e instanceof Error ? e.message : "", variant: "destructive" });
    }
    setRestoring(null);
  };

  const ask = (rowsToMove: QueueRow[], transition: Transition) => {
    if (!rowsToMove.length) return;
    setNote("");
    setPending({ rows: rowsToMove, transition });
  };

  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const editorPath = EDITOR_PATH[entity];

  return (
    <div className="space-y-6">
      <SEOHead
        title="Content review — Admin Console"
        description="Move content through draft, review, approval and publication."
        path="/admin/review"
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <ClipboardCheck className="h-6 w-6 text-primary" /> Content review
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            New content starts as a draft and students never see it until it is approved and
            published here. Publishing keeps a version you can restore; unpublishing hides a
            row without deleting it.
          </p>
        </div>
        <Button variant="outline" size="sm" className="gap-2" onClick={load} disabled={loading}>
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh
        </Button>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <Select value={entity} onValueChange={(v) => setEntity(v as LifecycleEntity)}>
          <SelectTrigger className="md:w-72" aria-label="Content type">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {LIFECYCLE_ENTITIES.map((e) => (
              <SelectItem key={e} value={e}>{ENTITY_LABEL[e]}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <form
          className="relative flex-1"
          onSubmit={(e) => { e.preventDefault(); setAppliedSearch(search); }}
        >
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={entity === "spec_statements" ? "Search record key (e.g. 9702:) or wording" : "Search titles"}
            className="pl-9"
            aria-label="Search"
          />
        </form>
      </div>

      <div className="grid gap-2 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" role="tablist" aria-label="Status">
        {CONTENT_STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={status === s}
            onClick={() => setStatus(s)}
            className={`rounded-lg border p-3 text-left transition-colors ${status === s ? "border-primary bg-primary/5" : "hover:bg-muted/50"}`}
          >
            <p className="text-xl font-bold leading-none">{counts ? counts[s].toLocaleString() : "–"}</p>
            <p className="text-xs text-muted-foreground mt-1">{STATUS_LABEL[s]}</p>
          </button>
        ))}
      </div>

      {shared.length > 0 && rows.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">
            {chosen.length ? `${chosen.length} selected:` : "Select rows to move several at once."}
          </span>
          {chosen.length > 0 && shared.map((t) => (
            <Button key={t.to} size="sm" variant={t.confirm ? "default" : "outline"} onClick={() => ask(chosen, t)}>
              {t.label}
            </Button>
          ))}
        </div>
      )}

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="space-y-2 p-4">
              {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
          ) : loadError ? (
            <p className="p-6 text-sm text-destructive">{loadError}</p>
          ) : rows.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">
              Nothing is {STATUS_LABEL[status].toLowerCase()} in {ENTITY_LABEL[entity].toLowerCase()}s.
            </p>
          ) : (
            <ul className="divide-y">
              <li className="flex items-center gap-3 px-4 py-2 text-xs text-muted-foreground">
                <Checkbox
                  aria-label="Select all on this page"
                  checked={selected.size === rows.length}
                  onCheckedChange={(v) => setSelected(v ? new Set(rows.map((r) => r.id)) : new Set())}
                />
                <span>{total.toLocaleString()} {total === 1 ? "row" : "rows"}</span>
              </li>
              {rows.map((row) => (
                <li key={row.id} className="flex flex-col gap-2 px-4 py-3 md:flex-row md:items-start">
                  <div className="flex flex-1 gap-3 min-w-0">
                    <Checkbox
                      className="mt-1"
                      aria-label={`Select ${row.title}`}
                      checked={selected.has(row.id)}
                      onCheckedChange={(v) => setSelected((cur) => {
                        const next = new Set(cur);
                        if (v) next.add(row.id); else next.delete(row.id);
                        return next;
                      })}
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium break-words">{row.title}</span>
                        <Badge className={STATUS_STYLE[row.status]} variant="secondary">{STATUS_LABEL[row.status]}</Badge>
                      </div>
                      {row.context && <p className="text-xs text-muted-foreground">{row.context}</p>}
                      {entity === "spec_statements" && (
                        <div className="grid gap-2 pt-1 md:grid-cols-2">
                          <div className="rounded-md bg-muted/50 p-2 text-sm">
                            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                              Official wording (staff only)
                            </p>
                            <p className="whitespace-pre-line">{row.official}</p>
                          </div>
                          <div className="rounded-md border p-2 text-sm">
                            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                              Student text ({row.paraphraseKind === "official_permitted" ? "official, permitted" : "Clutch Marks summary"})
                            </p>
                            <p className={row.paraphrase ? "" : "text-muted-foreground italic"}>
                              {row.paraphrase ?? "No student text yet — this cannot be published."}
                            </p>
                          </div>
                        </div>
                      )}
                      {row.review_notes && (
                        <p className="text-xs"><span className="text-muted-foreground">Review note:</span> {row.review_notes}</p>
                      )}
                      <p className="text-[11px] text-muted-foreground">
                        {row.submitted_at ? `Submitted ${format(new Date(row.submitted_at), "d MMM yyyy HH:mm")} · ` : ""}
                        {row.updated_at ? `Updated ${format(new Date(row.updated_at), "d MMM yyyy HH:mm")}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 md:justify-end md:max-w-sm">
                    {allowedTransitions(row.status, "admin").map((t) => (
                      <Button
                        key={t.to}
                        size="sm"
                        variant={t.to === "published" ? "default" : "outline"}
                        disabled={
                          entity === "spec_statements" && t.to === "published" && !row.paraphrase
                        }
                        onClick={() => ask([row], t)}
                      >
                        {t.label}
                      </Button>
                    ))}
                    <Button size="sm" variant="ghost" className="gap-1" onClick={() => openHistory(row)}>
                      <History className="h-4 w-4" /> History
                    </Button>
                    {editorPath && (
                      <Button size="sm" variant="ghost" asChild>
                        <Link to={editorPath}>Edit</Link>
                      </Button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      {pages > 1 && (
        <div className="flex items-center justify-end gap-2 text-sm">
          <Button size="sm" variant="outline" disabled={page === 0 || loading} onClick={() => setPage((p) => p - 1)}>
            Previous
          </Button>
          <span className="text-muted-foreground">Page {page + 1} of {pages}</span>
          <Button size="sm" variant="outline" disabled={page + 1 >= pages || loading} onClick={() => setPage((p) => p + 1)}>
            Next
          </Button>
        </div>
      )}

      <Dialog open={pending !== null} onOpenChange={(o) => { if (!o && !busy) setPending(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {pending?.transition.label} — {pending?.rows.length} {pending?.rows.length === 1 ? "item" : "items"}
            </DialogTitle>
            <DialogDescription>
              {pending && isStudentVisible(pending.transition.to)
                ? "Students will see this content as soon as you confirm (where its topic is also published). A version snapshot is saved."
                : pending?.transition.to === "unpublished"
                  ? "Students will stop seeing this content immediately. Nothing is deleted."
                  : pending?.transition.to === "archived"
                    ? "Archived content is hidden from students and from the review queue. It can be restored to draft."
                    : "Nothing changes for students."}
            </DialogDescription>
          </DialogHeader>
          {pending && pending.rows.length <= 5 && (
            <ul className="text-sm list-disc pl-5">
              {pending.rows.map((r) => <li key={r.id} className="break-words">{r.title}</li>)}
            </ul>
          )}
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Review note (optional) — kept with the row and the version"
            aria-label="Review note"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setPending(null)} disabled={busy}>Cancel</Button>
            <Button onClick={run} disabled={busy}>
              {busy ? "Working…" : pending?.transition.label}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={historyFor !== null} onOpenChange={(o) => { if (!o) setHistoryFor(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Published versions</DialogTitle>
            <DialogDescription className="break-words">{historyFor?.title}</DialogDescription>
          </DialogHeader>
          {versions === null ? (
            <Skeleton className="h-16 w-full" />
          ) : versions.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No versions yet. A snapshot is saved each time this item is published through review.
            </p>
          ) : (
            <ul className="divide-y text-sm">
              {versions.map((v) => (
                <li key={v.id} className="flex items-center justify-between gap-3 py-2">
                  <div>
                    <p className="font-medium">Version {v.version}</p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(v.created_at), "d MMM yyyy HH:mm")}{v.note ? ` · ${v.note}` : ""}
                    </p>
                  </div>
                  <Button size="sm" variant="outline" disabled={restoring !== null} onClick={() => restore(v)}>
                    {restoring === v.id ? "Restoring…" : "Restore as draft"}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
