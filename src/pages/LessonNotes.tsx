// Per-lesson notes view.
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { SEOHead } from "@/components/SEOHead";
import { openProtectedFile } from "@/lib/contentFiles";
import { toast } from "sonner";
import { PreviewBanner } from "@/components/PreviewBanner";
import { OfflineStrip } from "@/components/OfflineStrip";
import { stackTablesIn } from "@/lib/stackTables";
import { SITE_URL } from "@/lib/seoRoutes";
import { WatermarkOverlay } from "@/components/WatermarkOverlay";
import { useNoteProgress, downloadNote, type NoteRow } from "./Notes";
import { FeedbackNudge } from "@/components/FeedbackNudge";
import { LEVEL_LABELS } from "@/lib/subjects";
import { Download, ExternalLink, CheckCircle2, Circle, ArrowLeft, Pencil, Lock, Sparkles } from "lucide-react";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { ManuscriptHead, ManuscriptSection } from "@/components/StudyManuscript";
import DOMPurify from "dompurify";
import { materialContentToHtml } from "@/lib/objectiveTeach";
import { useMySubjects } from "@/hooks/useMySubjects";
import { SubjectGate } from "@/components/SubjectGate";
import { NotInYourSubjects, useSubjectUnpicked } from "@/components/NotInYourSubjects";
import { StudyLoadError } from "@/components/StudyLoadError";
import { useLoadFailure } from "@/hooks/useLoadFailure";
import { usePlanAccess } from "@/hooks/useSubscription";
import { useTeacherScope } from "@/hooks/useTeacherScope";
import { fetchLessonBodies, fetchNoteBodies } from "@/lib/contentBodies";
import type { Tables } from "@/integrations/supabase/types";

// The lesson row plus the topic → subject_level → subject join the select above returns.
type LessonWithTopic = Pick<Tables<"lessons">, "id" | "title" | "content" | "topic_id"> & {
  topics: {
    name: string;
    subject_levels: { id: string; level: string; subjects: { name: string; slug: string } | null } | null;
  } | null;
};

export default function LessonNotes() {
  const { lessonId } = useParams();
  const { user, role } = useAuth();
  const { hasPaid, loading: planLoading } = usePlanAccess();
  const { loading: teacherLoading, coversLevel } = useTeacherScope();
  // Wait for the plan and teacher grant before storing a body: the scope is
  // part of the cache entry, and "not loaded yet" must not be recorded as free.
  const accessResolved = !user || (!planLoading && !teacherLoading);
  const { failure, report } = useLoadFailure("this lesson");
  const [reloadKey, setReloadKey] = useState(0);
  const bump = () => setReloadKey((k) => k + 1);
  const [lesson, setLesson] = useState<LessonWithTopic | null>(null);
  const [notes, setNotes] = useState<NoteRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [lessonDone, setLessonDone] = useState(false);
  const { done, toggle } = useNoteProgress();
  const { loaded: prefsLoaded, isAdmin: isAdminRole, needsSubjectPick } = useMySubjects();
  const unpicked = useSubjectUnpicked(lesson?.topics?.subject_levels?.id);

  useEffect(() => {
    if (!lessonId || !accessResolved) return;
    const load = async () => {
      setLoading(true);
      const { data: l, error: lessonError } = await supabase
        .from("lessons")
        .select("id, title, topic_id, topics(name, subject_levels(id, level, subjects(name, slug)))")
        .eq("id", lessonId)
        .maybeSingle();
      // Report before bailing, and always settle `loading` — returning here
      // with the spinner still on left the page stuck.
      if (lessonError) { report(lessonError); setLoading(false); return; }
      // The body is an entitlement-checked read, not a column (`20261103130000`).
      // Store it under the entitlement that produced it so a downgrade can drop
      // it, matching the note reader.
      const levelId = l?.topics?.subject_levels?.id ?? null;
      const scope =
        role === "admin" || hasPaid
          ? "paid"
          : coversLevel(levelId)
            ? `teacher:${levelId}`
            : "free";
      const cache = { userId: user?.id ?? null, scope };
      const lessonBody = (await fetchLessonBodies([lessonId], cache)).get(lessonId) ?? null;
      setLesson(l ? { ...l, content: lessonBody } : null);
      if (l?.topic_id) {
        const { data, error: notesError } = await supabase
          .from("study_materials")
          .select("id, title, file_url, topic_id, material_type")
          .eq("material_type", "notes")
          .eq("topic_id", l.topic_id)
          // Topic notes only — a paper note would read as a second note here too.
          .is("paper_id", null)
          .order("title");
        if (notesError) { report(notesError); setLoading(false); return; }
        const bodies = await fetchNoteBodies((data ?? []).map((m) => m.id), cache);
        const t = l;
        setNotes((data ?? []).map((m) => ({
          id: m.id,
          title: m.title,
          file_url: m.file_url,
          content: bodies.get(m.id) ?? null,
          material_type: m.material_type ?? "notes",
          topic_id: m.topic_id,
          topic_name: t.topics?.name ?? "",
          subject_name: t.topics?.subject_levels?.subjects?.name ?? "",
          subject_id: "",
          subject_level_id: t.topics?.subject_levels?.id ?? "",
          level: t.topics?.subject_levels?.level ?? "",
        })));
      }
      if (user) {
        const { data: p, error: progressError } = await supabase
          .from("lesson_progress")
          .select("completed")
          .eq("user_id", user.id)
          .eq("lesson_id", lessonId)
          .maybeSingle();
        if (progressError) { report(progressError); setLoading(false); return; }
        setLessonDone(!!p?.completed);
      }
      setLoading(false);
    };
    load();
  }, [lessonId, user, role, hasPaid, accessResolved, coversLevel, reloadKey, report]);

  const toggleLesson = async () => {
    if (!user || !lessonId) return;
    const next = !lessonDone;
    setLessonDone(next);
    if (next) {
      await supabase.from("lesson_progress").upsert({
        user_id: user.id, lesson_id: lessonId, completed: true, completed_at: new Date().toISOString(),
      });
    } else {
      await supabase.from("lesson_progress").delete().eq("user_id", user.id).eq("lesson_id", lessonId);
    }
  };

  if (!isAdminRole && !prefsLoaded) {
    return (
      <div className="flex justify-center py-24">
        <div className="h-8 w-8 rounded-full border-primary/30 border animate-spin" />
      </div>
    );
  }
  // "Does this reader still have to pick subjects?" is asked in one place.
  if (needsSubjectPick) {
    return (
      <div className="space-y-6">
        <SEOHead title="Lesson Notes — Clutch Marks" description="View and download the uploaded notes for this lesson." path={`/lessons/${lessonId}/notes`} />
        <SubjectGate />
      </div>
    );
  }

  if (loading) {
    return <div className="space-y-3"><Skeleton className="h-10 w-48" /><Skeleton className="h-40 rounded-xl" /></div>;
  }

  if (failure || !lesson) {
    return (
      <div className="space-y-4">
        <SEOHead title="Lesson Notes — Clutch Marks" description="View and download the uploaded notes for this lesson." path={`/lessons/${lessonId}/notes`} />
        <StudyLoadError
          failure={failure}
          loadTitle="Couldn't load this lesson"
          missingTitle="Lesson not found"
          missingDetail="This lesson is no longer available."
          onRetry={bump}
          backTo="/lessons"
          backLabel="Back to Lessons"
        />
      </div>
    );
  }

  // Students only see lessons belonging to a subject-level they picked. The
  // signed-in test lives in `useSubjectUnpicked`: this page used to leave it out
  // and showed an anonymous visitor a "not your subject" card over a lesson they
  // are allowed to read.
  const lessonLevel = lesson?.topics?.subject_levels;
  if (lessonLevel?.id && unpicked) {
    return (
      <NotInYourSubjects
        subjectLevelId={lessonLevel.id}
        subjectName={lessonLevel.subjects?.name ?? null}
        level={lessonLevel.level}
        backTo="/lessons"
        backLabel="Back to Lessons"
      />
    );
  }

  const level = lesson.topics?.subject_levels?.level;

  // The body is decided on the server (`lesson_bodies`, `20261103130000`), which
  // answers an unentitled caller with no row. So a lesson that exists and has no
  // body is a locked lesson — not a broken page — and this URL is shareable, so
  // it has to say so rather than render nothing.
  if (!lesson.content) {
    return (
      <div className="cm-study space-y-5">
        <SEOHead
          title={`${lesson.title} — Notes | Clutch Marks`}
          description="View and download the uploaded notes for this lesson and track your completion."
          path={`/lessons/${lessonId}/notes`}
        />
        <Button variant="ghost" asChild className="gap-2"><Link to="/lessons"><ArrowLeft className="h-4 w-4" /> Back to Lessons</Link></Button>
        <ManuscriptHead
          eyebrow={
            lesson.topics?.subject_levels?.subjects?.name
              ? `${lesson.topics.subject_levels.subjects.name}${level ? ` · ${LEVEL_LABELS[level as "OL"] ?? level}` : ""}`
              : "Lesson notes"
          }
          title={lesson.title}
          lede={lesson.topics?.name ? `Lesson · ${lesson.topics.name}` : null}
        />
        <Card className="neon-border border-dashed">
          <CardContent className="flex flex-col items-center py-12 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10">
              <Lock className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mb-1 font-semibold">This lesson is part of the full plan</h3>
            <p className="mb-5 max-w-md text-sm text-muted-foreground">
              Unlock every lesson, note, quiz and flashcard set for this subject and level.
            </p>
            <Button asChild size="sm" className="gap-2 bg-gradient-to-r from-primary to-[hsl(var(--neon-purple))] text-primary-foreground">
              <Link to="/pricing"><Sparkles className="h-4 w-4" /> View plans</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="cm-study space-y-5">
      <PreviewBanner />
      <OfflineStrip userId={user?.id ?? null} />
      <WatermarkOverlay />
      <SEOHead
        title={`${lesson.title} — Notes | Clutch Marks`}
        description="View and download the uploaded notes for this lesson and track your completion."
        path={`/lessons/${lessonId}/notes`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: `${lesson.title} — Notes`,
          url: `${SITE_URL}/lessons/${lessonId}/notes`,
          learningResourceType: "Lesson notes",
          educationalLevel:
            (level && (LEVEL_LABELS[level as "OL"] ?? level)) || undefined,
          about: lesson.topics?.name
            ? { "@type": "Thing", name: lesson.topics.name }
            : undefined,
          inLanguage: "en",
          provider: {
            "@type": "EducationalOrganization",
            name: "Clutch Marks",
            url: `${SITE_URL}/`,
          },
        }}
      />

      <Button variant="ghost" asChild className="gap-2"><Link to="/lessons"><ArrowLeft className="h-4 w-4" /> Back to Lessons</Link></Button>

      <ManuscriptHead
        eyebrow={
          lesson.topics?.subject_levels?.subjects?.name
            ? `${lesson.topics.subject_levels.subjects.name}${level ? ` · ${LEVEL_LABELS[level as "OL"] ?? level}` : ""}`
            : "Lesson notes"
        }
        title={lesson.title}
        lede={lesson.topics?.name ? `Lesson · ${lesson.topics.name}` : null}
        actions={
          <>
            {role === "admin" && (
              <ContentEditor
                entityType="lesson"
                entityId={lesson.id}
                initialTitle={lesson.title}
                initialContent={lesson.content ?? null}
                onSaved={bump}
                trigger={
                  <Button variant="outline" className="gap-2">
                    <Pencil className="h-4 w-4" /> Edit lesson
                  </Button>
                }
              />
            )}
            <Button onClick={toggleLesson} variant={lessonDone ? "outline" : "default"} className="gap-2">
              {lessonDone ? <><CheckCircle2 className="h-4 w-4" /> Completed</> : "Mark lesson complete"}
            </Button>
          </>
        }
      />

      {role === "admin" && lesson.content && (
        <ManuscriptSection
          eyebrow="Lesson notes"
          actions={
            <ContentEditor
              entityType="lesson"
              entityId={lesson.id}
              initialTitle={lesson.title}
              initialContent={lesson.content}
              onSaved={bump}
            />
          }
        >
          {/* Sanitised like every other content surface (`Lessons` renders the
              same row through the same two steps). This one was raw, which put
              a stored `<script>` in the admin preview's DOM — admin-only, so
              not a student-facing XSS, but the lesson body is exactly the kind
              of value that gets pasted from elsewhere. */}
          <div
            ref={(el) => {
              if (el) stackTablesIn(el);
            }}
            className="cm-notes"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(materialContentToHtml(lesson.content)),
            }}
          />
        </ManuscriptSection>
      )}

      {lessonDone && <FeedbackNudge tool="notes" toolLabel={lesson.title} />}

      <ManuscriptSection eyebrow="Study materials" title="Uploaded notes">
        <div className="space-y-3">
          {notes.length === 0 ? (
            <p className="text-sm text-muted-foreground">No notes have been uploaded for this topic yet.</p>
          ) : notes.map((n) => (
            <div key={n.id} className="flex flex-wrap items-center gap-3 rounded-lg border p-3">
              <button onClick={() => toggle(n.id)} aria-label={done[n.id] ? "Mark as not studied" : "Mark as studied"} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md hover:bg-muted md:h-8 md:w-8">
                {done[n.id] ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
              </button>
              <p className="min-w-0 flex-1 truncate text-sm font-medium">{n.title}</p>
              <div className="flex gap-2">
                {role === "admin" && (
                  <ContentEditor
                    entityType="material"
                    entityId={n.id}
                    initialTitle={n.title}
                    initialContent={n.content ?? null}
                    onSaved={bump}
                  />
                )}
                <Button size="sm" variant="outline" className="gap-1" disabled={!n.file_url}
                  onClick={async () => {
                    if (!n.file_url) return;
                    try {
                      await openProtectedFile("study-materials", n.file_url);
                    } catch (e) {
                      toast.error(e?.message ?? "Could not open this file");
                    }
                  }}>
                  <ExternalLink className="h-3.5 w-3.5" /> Open
                </Button>
                <Button size="sm" variant="ghost" className="gap-1" disabled={!n.file_url}
                  onClick={() => downloadNote(n).catch((e) => toast.error(e?.message ?? "Could not download this file"))}>
                  <Download className="h-3.5 w-3.5" /> Download
                </Button>
              </div>
            </div>
          ))}
        </div>
      </ManuscriptSection>

    </div>
  );
}
