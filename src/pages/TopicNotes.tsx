// Per-topic notes page (SEO-friendly URL).
import { useEffect, useMemo, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { SEOHead } from "@/components/SEOHead";
import { TopicBreadcrumb } from "@/components/TopicBreadcrumb";
import { subjectAccent, LEVELS, LEVEL_LABELS, type SubjectLevelCode } from "@/lib/subjects";
import { canonicalLevelSlug, levelAliasCodes, levelNeedsRedirect, pickLevelRow } from "@/lib/levelSlug";
import { uniqueTopicPrefix } from "@/lib/topicLookup";
import { ManuscriptHead } from "@/components/StudyManuscript";
import { topicHead } from "@/lib/topicSeo";
import {
  topicNotesPath,
  topicQuizPath,
  slugifyTopicName,
  topicSlugOf,
} from "@/lib/topicUrls";
import {
  FileText, BookOpen, Play, ArrowRight, Pencil, ExternalLink, Download,
  Layers, Archive, Target, Lock,
} from "lucide-react";
import { usePlanAccess } from "@/components/PreviewLimit";
import { fetchOpenableNoteIdsForLevel, isLockedNote } from "@/lib/noteAccess";
import { fetchLessonBodies, fetchNoteBodies, noteBodyPresence } from "@/lib/contentBodies";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { MaterialPreview } from "@/components/MaterialPreview";
import { openProtectedFile } from "@/lib/contentFiles";
import { topicMasterySummary } from "@/lib/topicMastery";
import { TopicMasteryRing } from "@/components/TopicMasteryRing";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";
import { useMySubjects } from "@/hooks/useMySubjects";
import { useTeacherScope } from "@/hooks/useTeacherScope";
import { SubjectGate } from "@/components/SubjectGate";
import { NotInYourSubjects, useSubjectUnpicked } from "@/components/NotInYourSubjects";
import { StudyLoadError } from "@/components/StudyLoadError";
import { orderNotesForReading, splitSpecRef } from "@/lib/noteOrder";

/** A subtopic note's title with its syllabus reference shown as a chip. */
function NoteTitle({ title }: { title: string }) {
  const split = splitSpecRef(title);
  if (!split) return <>{title}</>;
  return (
    <>
      <span className="mr-2 inline-block rounded-full border border-primary/30 bg-primary/10 px-2 py-px align-middle font-mono text-[11px] font-semibold text-primary">
        {split.ref}
      </span>
      {split.rest}
    </>
  );
}
import type { Tables } from "@/integrations/supabase/types";

export default function TopicNotes() {
  const { slug: subject, level, topic } = useParams<{ slug: string; level: string; topic: string }>();
  const { role } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [subjectMeta, setSubjectMeta] = useState<Tables<"subjects"> | null>(null);
  const [subjectLevel, setSubjectLevel] = useState<Tables<"subject_levels"> | null>(null);
  const [topicTitle, setTopicTitle] = useState<string | null>(null);
  const [topicId, setTopicId] = useState<string | null>(null);
  const topicSlug = slugifyTopicName(topic ?? "");
  const [lessons, setLessons] = useState<Pick<Tables<"lessons">, "id" | "title" | "topic_id" | "video_url" | "zoom_url" | "sort_order">[]>([]);
  const [materials, setMaterials] = useState<Pick<Tables<"study_materials">, "id" | "title" | "material_type" | "file_url" | "preview_url" | "page_count" | "source_range">[]>([]);
  // `content` is no longer a readable column (`20261103130000`): which rows carry
  // a body is a boolean probe, and the bodies themselves are loaded only for an
  // admin, whose inline editor opens with them.
  const [lessonBodies, setLessonBodies] = useState<Map<string, string | null>>(new Map());
  const [noteBodies, setNoteBodies] = useState<Map<string, string | null>>(new Map());
  const [notePresence, setNotePresence] = useState<Map<string, boolean>>(new Map());
  // `questions` is not a column; it is only present if a caller embeds it.
  const [quizzes, setQuizzes] = useState<(Pick<Tables<"quizzes">, "id" | "title" | "exam_type" | "is_published"> & { questions?: unknown[] | null })[]>([]);
  const [masteryRows, setMasteryRows] = useState<{ state: string }[] | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const bumpRevision = () => setReloadKey((k) => k + 1);

  useEffect(() => {
    let active = true;
    const ids = materials.map((m) => m.id);
    if (!ids.length) { setNotePresence(new Map()); return; }
    noteBodyPresence(ids).then((map) => { if (active) setNotePresence(map); });
    return () => { active = false; };
  }, [materials]);

  useEffect(() => {
    if (role !== "admin") { setLessonBodies(new Map()); setNoteBodies(new Map()); return; }
    let active = true;
    Promise.all([
      fetchLessonBodies(lessons.map((l) => l.id)),
      fetchNoteBodies(materials.map((m) => m.id)),
    ]).then(([lessonMap, noteMap]) => {
      if (!active) return;
      setLessonBodies(lessonMap);
      setNoteBodies(noteMap);
    });
    return () => { active = false; };
  }, [role, lessons, materials]);
  // Notes are paid content. Resolve entitlement against the subject-level so this
  // page agrees with the hub and the library; a free reader gets an empty set.
  const { hasPaid } = usePlanAccess();
  // A teacher owns one subject in full; `coversLevel` answers for this level.
  const teacher = useTeacherScope();
  const teacherUnlocksLevel = teacher.coversLevel(subjectLevel?.id);
  const [openableNotes, setOpenableNotes] = useState<Set<string> | null>(null);

  const { user } = useAuth();
  const { loaded: prefsLoaded, isAdmin: isAdminRole, needsSubjectPick } = useMySubjects();
  const unpicked = useSubjectUnpicked(subjectLevel?.id);

  useEffect(() => {
    let cancelled = false;
    // Paid readers, admins and the teacher of this subject have nothing locked
    // (`null` locks nothing).
    const fullLevel = hasPaid || isAdminRole || teacherUnlocksLevel;
    if (fullLevel || !subjectLevel?.id) { setOpenableNotes(null); return; }
    fetchOpenableNoteIdsForLevel(subjectLevel.id, false).then((ids) => {
      if (!cancelled) setOpenableNotes(ids);
    });
    return () => { cancelled = true; };
  }, [hasPaid, isAdminRole, subjectLevel?.id, teacherUnlocksLevel]);

  // This student's objective states for the ring. Objectives exist only for
  // authored topics and the RPC is authenticated-only, so anything else
  // leaves the ring hidden rather than guessing.
  useEffect(() => {
    if (!topicId || !user) {
      setMasteryRows(null);
      return;
    }
    let live = true;
    supabase.rpc("topic_objective_mastery", { _topic_id: topicId }).then(({ data, error }) => {
      if (live && !error) setMasteryRows((data ?? []) as { state: string }[]);
    });
    return () => {
      live = false;
    };
  }, [topicId, user]);

  const mastery = masteryRows && masteryRows.length > 0 ? topicMasterySummary(masteryRows) : null;

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const { data: sub, error: subError } = await supabase
          .from("subjects")
          .select("*")
          .ilike("slug", subject ?? "")
          .limit(1);
        if (subError) throw subError;
        const subjectRow = sub?.[0] ?? null;
        if (!subjectRow) {
          setError("Subject not found");
          setLoading(false);
          return;
        }
        setSubjectMeta(subjectRow);

        const { data: sl, error: slError } = await supabase
          .from("subject_levels")
          .select("*")
          .eq("subject_id", subjectRow.id)
          // `igcse` and `ol` are one qualification (see @/lib/levelSlug): ask for
          // both, then redirect to whichever address the row actually lives at.
          // A subject can own both rows, so the one the address spells wins.
          .in("level", levelAliasCodes(level ?? ""));
        if (slError) throw slError;
        const levelRow = pickLevelRow(sl, level ?? "");
        if (!levelRow) {
          setError("Level not found");
          setLoading(false);
          return;
        }
        setSubjectLevel(levelRow);

        const { data: tps, error: tpsError } = await supabase
          .from("topics")
          .select("*")
          .eq("subject_level_id", levelRow.id)
          .order("sort_order");
        if (tpsError) throw tpsError;
        const topicList = tps ?? [];

        const normalizedTopic = topic?.replace(/-/g, " ") ?? "";
        // A shortened address (`/databases` for `databases-and-data-definition`)
        // resolves only when it points at one topic — see uniqueTopicPrefix.
        const matchedTopic = topicList.find(
          (t) =>
            t.name.toLowerCase() === normalizedTopic.toLowerCase() ||
            topicSlugOf(t) === topicSlug ||
            // Last-resort match for URLs minted before slugs were persisted.
            slugifyTopicName(t.name) === topicSlug,
        ) ?? uniqueTopicPrefix(topicList, topicSlug);
        const topicId = matchedTopic?.id;
        if (!topicId) {
          setError("Topic not found on this level");
          setLoading(false);
          return;
        }
        const topicRow = topicList.find((t) => t.id === topicId) ?? null;
        setTopicTitle(topicRow?.name ?? normalizedTopic);
        setTopicId(topicId);

        const [ls, ms, qz] = await Promise.all([
          topicId && supabase
            .from("lessons")
            .select("id, title, topic_id, video_url, zoom_url, sort_order, topics(name)")
            .eq("topic_id", topicId)
            .order("sort_order"),
          supabase
            .from("study_materials")
            .select("id, title, material_type, file_url, preview_url, page_count, source_range, topic_id, created_at, topics(name)")
            .eq("topic_id", topicId)
            // A paper note is filed against a topic only so the paper map can
            // reach it (`study_materials.paper_id`, `20261120120000`). Listing it
            // beside the topic's own note showed the same topic to the student
            // twice, so every topic surface asks for `paper_id is null`.
            .is("paper_id", null)
            .order("created_at", { ascending: false }),
          supabase
            .from("quizzes")
            .select("id, title, description, exam_type, is_published, is_ai_generated, time_limit_minutes, topic_id, created_at, topics(name)")
            .eq("topic_id", topicId)
            .order("created_at", { ascending: false }),
        ]);

        setLessons((ls.data ?? []).filter(Boolean));
        // Basic before advanced: a summary, then the full note, then the
        // exam-technique sheet. `created_at desc` used to decide this, which is
        // import order, not reading order.
        setMaterials(orderNotesForReading((ms.data ?? []).filter(Boolean)));
        setQuizzes((qz.data ?? []).filter((q) => q.is_published));
      } catch (e) {
        setError(e.message ?? "Failed to load topic content");
      } finally {
        setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [subject, level, topic, topicSlug, reloadKey]);

  if (!isAdminRole && !prefsLoaded) {
    return (
      <div className="flex justify-center py-24">
        <div className="h-8 w-8 rounded-full border-primary/30 border animate-spin" />
      </div>
    );
  }
  // "Does this reader still have to pick subjects?" is asked in one place.
  // A hub and its alias are one page: replace a non-canonical level segment
  // instead of rendering the same topic at two URLs.
  if (subjectLevel && levelNeedsRedirect(subjectLevel.level, level ?? "")) {
    return (
      <Navigate
        replace
        to={`/study/${subject}/${canonicalLevelSlug(subjectLevel.level)}/${topicSlug}/notes`}
      />
    );
  }

  if (needsSubjectPick) {
    return (
      <div className="space-y-6">
        <SEOHead title={`${topicTitle ?? "Revision Notes"} — Clutch Marks`} description="Revision notes and topic questions." path={topicNotesPath(subjectMeta?.slug ?? "", subjectLevel?.level.toLowerCase() ?? "", topicSlug)} />
        <SubjectGate />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  // Students only see topics belonging to a subject-level they picked.
  // Anonymous visitors are not enrolled in any subject yet, so they see the
  // topic regardless; signing in and picking it afterwards personalises the
  // view.
  // Shared with the other four surfaces that can open an unpicked subject —
  // see `useSubjectUnpicked`. `topicId` stays here: without it this is a
  // missing topic, not a missing pick.
  if (topicId && unpicked) {
    return (
      <NotInYourSubjects
        subjectLevelId={subjectLevel.id}
        subjectName={subjectMeta?.name ?? null}
        level={subjectLevel.level}
      />
    );
  }

  if (error || !subjectMeta || !subjectLevel || !topicTitle) {
    return (
      <StudyLoadError
        failure={error}
        loadTitle="Couldn't load this topic"
        missingTitle="Topic not found"
        missingDetail="The topic you are looking for is not yet available."
        onRetry={bumpRevision}
        backTo="/subjects"
        backLabel="Back to subjects"
      />
    );
  }

  const accent = subjectAccent(subjectMeta.color);
  const levelCode = subjectLevel.level as SubjectLevelCode;
  const levelLabel = LEVEL_LABELS[levelCode];
  const topicSeo = topicHead(
    {
      subjectSlug: subjectMeta.slug,
      subjectName: subjectMeta.name,
      level: subjectLevel.level,
      topicSlug,
      topicName: topicTitle,
    },
    "notes",
  );

  const topicLessons = lessons.length;
  const topicNotesCount = materials.length;

  return (
    <div className="cm-study space-y-6">
      {/* Title, description, canonical and JSON-LD all come from topicSeo, which
          is also what the build-time prerenderer writes into this URL's static
          HTML — the head a crawler reads without running JavaScript and the head
          it reads after booting React are the same by construction. */}
      <SEOHead {...topicSeo} />

      <TopicBreadcrumb
        subjectName={subjectMeta.name}
        levelLabel={levelLabel}
        topicName={topicTitle}
        currentLabel="Revision Notes"
        subjectSlug={subjectMeta.slug}
        level={subjectLevel.level.toLowerCase()}
        topicSlug={topicSlug}
      />

      <ManuscriptHead
        eyebrow={`${subjectMeta.name} · ${levelLabel}`}
        title={topicTitle ?? topicSlug}
        lede={`Revision notes and topic questions for ${topicTitle} in ${subjectMeta.name} ${levelLabel}.`}
        actions={
          <Button asChild variant="outline" size="sm" className="gap-2">
            <Link to={`/practice?level=${subjectLevel.id}&topic=${topicId}&mode=incorrect`}>Practise mistakes <ArrowRight className="h-3.5 w-3.5" /></Link>
          </Button>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2"><span className="section-num">01</span><FileText className="h-5 w-5 text-primary" /> Revision Notes & Study Materials</CardTitle>
          <CardDescription>Downloadable notes and materials for {topicTitle}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {materials.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">No revision notes have been uploaded for this topic yet.</p>
          ) : (
            materials.map((m) => {
              // The same entitlement as the subject hub: paid, admin or the
              // teacher of this level. Everything else is locked.
              const locked = isLockedNote(m.id, openableNotes);
              if (locked) {
                return (
                  <div key={m.id} className="rounded-lg border border-dashed bg-muted/20">
                    <div className="flex items-center justify-between gap-2 p-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border bg-muted/40">
                        <Lock className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="min-w-0 flex-1 px-3">
                        <p className="font-medium truncate text-muted-foreground"><NoteTitle title={m.title} /></p>
                        <p className="text-xs text-muted-foreground mt-0.5 capitalize">
                          {m.material_type} · full plan
                        </p>
                      </div>
                      <Button asChild size="sm" variant="outline" className="gap-1 h-8 shrink-0">
                        <Link to="/pricing" title="Notes are part of the full plan — unlock the library">
                          <Lock className="h-3.5 w-3.5" /> Unlock
                        </Link>
                      </Button>
                    </div>
                  </div>
                );
              }
              return (
              // A plain row, not a Link: wrapping the whole card in a link to
              // /notes made every material behave as "go to the library", which
              // threw away the topic the student was reading and hid the fact
              // that a downloadable file exists at all.
              <div
                key={m.id}
                className="rounded-lg border transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center justify-between gap-2 p-3">
                <MaterialPreview
                  fileUrl={m.file_url}
                  previewUrl={m.preview_url}
                  pageCount={m.page_count}
                  sourceRange={m.source_range}
                />
                <div className="min-w-0 flex-1 px-3">
                  <p className="font-medium truncate"><NoteTitle title={m.title} /></p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {topicTitle}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0 ml-4">
                  {role === "admin" && (
                    <ContentEditor
                      entityType="material"
                      entityId={m.id}
                      initialTitle={m.title}
                      initialContent={noteBodies.get(m.id) ?? null}
                      onSaved={bumpRevision}
                      trigger={
                        <Button size="sm" variant="ghost" className="gap-1 h-8" onClick={(e) => e.preventDefault()}>
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </Button>
                      }
                    />
                  )}
                  <Badge
                    variant={m.material_type === "notes" ? "secondary" : "outline"}
                    className="text-[11px] md:text-[10px] capitalize"
                  >
                    {m.material_type}
                  </Badge>
                  {/* Open, not preview. A note whose text lives in the row is
                      opened as its own page; a file-backed material is fetched
                      through the watermarked proxy. Rendering the whole body
                      inline turned the topic page into one long document and
                      buried the flashcards and questions below it. */}
                  {notePresence.get(m.id) && (
                    <Button asChild size="sm" variant="secondary" className="gap-1 h-8">
                      <Link to={`/notes/${m.id}`}>
                        <FileText className="h-3.5 w-3.5" /> Open
                      </Link>
                    </Button>
                  )}
                  {m.file_url && (
                    <>
                      <Button size="sm" variant="ghost" className="gap-1 h-8"
                        onClick={async () => {
                          try {
                            await openProtectedFile("study-materials", m.file_url);
                          } catch (e) {
                            toast.error(e?.message ?? "Could not open this file");
                          }
                        }}>
                        <ExternalLink className="h-3.5 w-3.5" /> Open
                      </Button>
                      <Button size="sm" variant="ghost" className="gap-1 h-8"
                        aria-label={`Download ${m.title}`}
                        title={`Download ${m.title}`}
                        onClick={async () => {
                          try {
                            await openProtectedFile("study-materials", m.file_url, m.title);
                          } catch (e) {
                            toast.error(e?.message ?? "Could not download this file");
                          }
                        }}>
                        <Download className="h-3.5 w-3.5" />
                      </Button>
                    </>
                  )}
                </div>
                </div>
              </div>
              );
            })
          )}
        </CardContent>
      </Card>

      {/* Everything else this topic offers, one click away. These used to be
          scattered across the sidebar: a student reading a note had to remember
          which page held the cards and which held the questions, and the topic
          they were on was lost on the way. */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2"><span className="section-num">02</span> Study this topic</CardTitle>
          <CardDescription>Cards, questions and papers for {topicTitle}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-2">
          {[
            {
              to: `/flashcards?topic=${topicId}`,
              icon: Layers,
              label: "Flashcards",
              hint: "Recall cards for this topic",
            },
            {
              to: topicQuizPath(subjectMeta.slug, subjectLevel.level.toLowerCase(), topicSlug),
              icon: Play,
              label: "Topic questions",
              hint: `${quizzes.length} quiz${quizzes.length === 1 ? "" : "zes"} set on this topic`,
            },
            {
              to: `/practice?level=${subjectLevel.id}&topic=${topicId}&mode=incorrect`,
              icon: Target,
              label: "Practise questions",
              hint: "Drill the bank, one question at a time",
            },
            {
              to: `/past-papers?subject=${subjectMeta.slug}&level=${subjectLevel.level.toUpperCase()}&topic=${topicId}`,
              icon: Archive,
              label: "Past papers",
              hint: "Papers filed under this topic",
            },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="group flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
            >
              <item.icon className={`h-4 w-4 shrink-0 ${accent.text}`} />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{item.label}</span>
                <span className="block truncate text-xs text-muted-foreground">{item.hint}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2"><span className="section-num">03</span><BookOpen className="h-5 w-5 text-primary" /> Lessons</CardTitle>
          <CardDescription>Structured lessons for {topicTitle}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {lessons.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">No lessons have been created for this topic yet.</p>
          ) : (
            lessons.map((l) => (
              <Link
                key={l.id}
                to={`/lessons/${l.id}/notes`}
                className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium truncate">{l.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Lesson · {topicTitle}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0 ml-4">
                  {role === "admin" && (
                    <ContentEditor
                      entityType="lesson"
                      entityId={l.id}
                      initialTitle={l.title}
                      initialContent={lessonBodies.get(l.id) ?? null}
                      onSaved={bumpRevision}
                      trigger={
                        <Button size="sm" variant="ghost" className="gap-1 h-8" onClick={(e) => e.preventDefault()}>
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </Button>
                      }
                    />
                  )}
                  <Badge variant="outline" className="text-[11px] md:text-[10px]">Notes</Badge>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </Link>
            ))
          )}
        </CardContent>
      </Card>

      {mastery && (
        <Card className={mastery.retained ? "border-emerald-500/40" : ""}>
          <CardContent className="flex flex-wrap items-center gap-4 p-4">
            <TopicMasteryRing percent={mastery.percent} band={mastery.band} label={`${topicTitle} mastery ${mastery.percent}%`} />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">
                {mastery.retained ? "Retained" : `${mastery.mastered} of ${mastery.total} objectives mastered`}
              </p>
              <p className="text-xs text-muted-foreground">
                {mastery.retained
                  ? "Every objective is mastered and backed by repeated evidence. Refresh checks keep it that way."
                  : "Master every objective with evidence across several days to retain this topic — wrong answers come back as Strengthen checks."}
              </p>
            </div>
            <Button asChild variant={mastery.retained ? "outline" : "default"} size="sm" className="gap-1.5">
              <Link to="/progress?tab=mastery">
                {mastery.retained ? "Refresh checks" : "Strengthen"} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Lessons", value: topicLessons, icon: BookOpen, color: accent.text },
          { label: "Notes", value: topicNotesCount, icon: FileText, color: accent.text },
          { label: "Topic Questions", value: quizzes.length, icon: Play, color: accent.text },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center gap-3 p-4">
              <s.icon className={`h-5 w-5 ${s.color}`} />
              <div>
                <p className="text-xl font-bold leading-none">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="min-w-0">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2"><span className="section-num">04</span><Play className="h-5 w-5 text-primary" /> Topic Questions</CardTitle>
          <CardDescription>Exam-style questions for {topicTitle}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {quizzes.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">No topic questions have been created for this topic yet.</p>
          ) : (
            quizzes.map((q) => (
              <Link
                key={q.id}
                to={topicQuizPath(subjectMeta.slug, subjectLevel.level.toLowerCase(), topicSlug)}
                className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium truncate">{q.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 capitalize">
                    {(q.exam_type === "ai_bank" ? "AI Bank" : "Quiz")} · {topicTitle}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0 ml-4">
                  <Badge variant="outline" className="text-[11px] md:text-[10px]">{q.questions?.length ?? "Questions"}</Badge>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </Link>
            ))
          )}
          <Button asChild variant="outline" className="gap-2 mt-3 w-full justify-center">
            <Link to={topicQuizPath(subjectMeta.slug, subjectLevel.level.toLowerCase(), topicSlug)}>
              Browse all topic questions <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

