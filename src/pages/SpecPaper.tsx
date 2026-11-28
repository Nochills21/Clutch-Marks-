// One page per specification paper, listing both kinds of note that reach it.
//
// Paper notes are stored with `paper_id` set and `topic_id` null, and every
// topic surface filters them out (the hub and the library both ask for
// `paper_id is null`) because a paper note already covers the topics it spans.
// That left them reachable only by id. This page is the address the subject hub
// links to: the paper's own code and name, how many specification points it
// maps, the notes written for it alone — and the notes on the topics those
// points belong to.
//
// The second list is why the page existed but was empty for half the estate.
// 142 topics map to more than one paper (Cambridge AS Computer Science's nine
// do), and a topic's note is stored once, on the topic, never on each paper. A
// page that listed only `paper_id` rows therefore read "no notes" on a paper
// whose whole specification is taught — which is what students reported. The
// mapping is already in `paper_statements`, so the page derives its topics from
// the board's own paper split instead of keeping a second, hand-filed list.
import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { SEOHead } from "@/components/SEOHead";
import { StudyLoadError } from "@/components/StudyLoadError";
import { NotInYourSubjects, useSubjectUnpicked } from "@/components/NotInYourSubjects";
import { SubjectGate } from "@/components/SubjectGate";
import { useMySubjects } from "@/hooks/useMySubjects";
import { LEVEL_LABELS, subjectAccent, subjectIcon, type SubjectLevelCode } from "@/lib/subjects";
import { canonicalLevelSlug, levelAliasCodes, levelNeedsRedirect, pickLevelRow } from "@/lib/levelSlug";
import { specPaperSlug } from "@/lib/specPaperUrls";
import { orderNotesForReading, orderTopicNotes } from "@/lib/noteOrder";
import { loadFailureMessage } from "@/lib/net";
import { ArrowLeft, ArrowRight, BookOpen, FileText } from "lucide-react";

type SpecPaper = Pick<Tables<"spec_papers">, "id" | "code" | "name" | "scope" | "sort_order">;
type PaperNote = Pick<Tables<"study_materials">, "id" | "title" | "material_type">;

/** What each shelf material is called on this page. `notes` is the full note. */
const MATERIAL_LABEL: Record<string, string> = {
  summary: "Summary",
  notes: "Revision note",
  "exam-technique": "Exam technique",
};
type TPaperNote = PaperNote & { topic_id: string | null; topic_name: string | null };

const SCOPE_LABELS: Record<string, string> = {
  partition: "Part of the specification",
  "whole-spec": "Whole specification",
  practical: "Practical paper",
};

export default function SpecPaper() {
  const { slug = "", level = "", paper: paperParam = "" } = useParams();
  const levelCode = level.toUpperCase() as SubjectLevelCode;

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const [subject, setSubject] = useState<Tables<"subjects"> | null>(null);
  const [subjectLevel, setSubjectLevel] = useState<Tables<"subject_levels"> | null>(null);
  const [papers, setPapers] = useState<SpecPaper[]>([]);
  const [notes, setNotes] = useState<PaperNote[]>([]);
  const [topicNotes, setTopicNotes] = useState<TPaperNote[]>([]);
  const [statementCount, setStatementCount] = useState<number | null>(null);

  const { loaded: prefsLoaded, isAdmin: isAdminRole, needsSubjectPick } = useMySubjects();
  const unpicked = useSubjectUnpicked(subjectLevel?.id);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setLoadError(null);
      const { data: subj, error: subjError } = await supabase
        .from("subjects")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (!active) return;
      if (subjError) {
        setLoadError(loadFailureMessage("this paper", subjError));
        setLoading(false);
        return;
      }
      setSubject(subj ?? null);
      if (!subj) {
        setLoading(false);
        return;
      }

      const { data: sl, error: slError } = await supabase
        .from("subject_levels")
        .select("*")
        .eq("subject_id", subj.id)
        .in("level", levelAliasCodes(level));
      if (!active) return;
      if (slError) {
        setLoadError(loadFailureMessage("this paper", slError));
        setLoading(false);
        return;
      }
      const levelRow = pickLevelRow(sl, level);
      setSubjectLevel(levelRow);
      if (!levelRow) {
        setLoading(false);
        return;
      }

      const { data: paperRows, error: paperError } = await supabase
        .from("spec_papers")
        .select("id, code, name, scope, sort_order")
        .eq("subject_level_id", levelRow.id)
        .order("sort_order");
      if (!active) return;
      if (paperError) {
        setLoadError(loadFailureMessage("this paper", paperError));
        setLoading(false);
        return;
      }
      const rows = paperRows ?? [];
      setPapers(rows);
      // The slug is derived from the code, so the URL never changes when a paper
      // is renamed; an old code's address simply stops resolving.
      const row = rows.find((paper) => specPaperSlug(paper.code) === paperParam) ?? null;
      if (!row) {
        setLoading(false);
        return;
      }

      const [notesRes, statementRowsRes] = await Promise.all([
        supabase
          .from("study_materials")
          .select("id, title, material_type")
          .eq("paper_id", row.id)
          .eq("material_type", "notes"),
        supabase
          .from("paper_statements")
          .select("statement_id")
          .eq("paper_id", row.id),
      ]);
      if (!active) return;
      if (notesRes.error) {
        setLoadError(loadFailureMessage("this paper's notes", notesRes.error));
        setLoading(false);
        return;
      }
      setNotes(orderNotesForReading(notesRes.data ?? []));
      if (statementRowsRes.error) setStatementCount(null);

      // The paper's specification points own its topic list. `sort_order` on the
      // statement is the board's own order, so the first point a topic appears
      // under is the rank the topic is read at on this paper.
      const statementIds = (statementRowsRes.data ?? []).map((s) => s.statement_id);
      const topicRank = new Map<string, number>();
      const topicIds: string[] = [];
      if (statementIds.length) {
        const { data: statements } = await supabase
          .from("syllabus_statements")
          .select("id, topic_id, sort_order")
          .in("id", statementIds)
          .order("sort_order");
        if (!active) return;
        const rows = statements ?? [];
        setStatementCount(statementRowsRes.error ? null : rows.length);
        for (const s of rows) {
          if (!s.topic_id || topicRank.has(s.topic_id)) continue;
          topicRank.set(s.topic_id, s.sort_order ?? 0);
          topicIds.push(s.topic_id);
        }
      } else if (!statementRowsRes.error) {
        setStatementCount(0);
      }

      if (topicIds.length) {
        // Topic notes only (`paper_id is null`): the paper's own notes were the
        // first query and are listed separately, so a row filed under the paper
        // is not shown twice.
        const { data: topicRows } = await supabase
          .from("study_materials")
          .select("id, title, material_type, topic_id, topics(name)")
          .in("topic_id", topicIds)
          .is("paper_id", null)
          // All three kinds the caption below promises, in reading order:
          // summary, full note, then the exam-technique sheet.
          .in("material_type", ["notes", "summary", "exam-technique"]);
        if (!active) return;
        const withTopic = ((topicRows ?? []) as unknown as { id: string; title: string; material_type: string | null; topic_id: string | null; topics: { name: string | null } | { name: string | null }[] | null }[]).map((m) => ({
          id: m.id,
          title: m.title,
          material_type: m.material_type,
          topic_id: m.topic_id,
          topic_name: (Array.isArray(m.topics) ? m.topics[0]?.name : m.topics?.name) ?? null,
        }));
        setTopicNotes(orderTopicNotes(withTopic, topicRank));
      } else {
        setTopicNotes([]);
      }
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [slug, level, paperParam, retryKey]);

  const paper = useMemo(
    () => papers.find((row) => specPaperSlug(row.code) === paperParam) ?? null,
    [papers, paperParam],
  );

  if (!isAdminRole && !prefsLoaded) {
    return (
      <div className="flex justify-center py-24">
        <div className="h-8 w-8 rounded-full border-primary/30 border animate-spin" />
      </div>
    );
  }

  if (subjectLevel && levelNeedsRedirect(subjectLevel.level, level)) {
    return (
      <Navigate
        replace
        to={`/study/${slug}/${canonicalLevelSlug(subjectLevel.level)}/paper/${paperParam}`}
      />
    );
  }

  if (needsSubjectPick) {
    return (
      <div className="space-y-6">
        <SEOHead
          title={`${paper?.code ?? "Specification paper"} — Clutch Marks`}
          description="The notes written for one specification paper."
          path={`/study/${slug}/${level}/paper/${paperParam}`}
          noindex
        />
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

  if (subjectLevel && unpicked) {
    return (
      <NotInYourSubjects
        subjectLevelId={subjectLevel.id}
        subjectName={subject?.name ?? null}
        level={subjectLevel.level}
        backTo={`/study/${slug}/${level}`}
        backLabel="Back to the subject hub"
      />
    );
  }

  if (loadError || !subject || !subjectLevel || !paper) {
    return (
      <StudyLoadError
        failure={loadError}
        loadTitle="Couldn't load this paper"
        missingTitle="Paper not found"
        missingDetail="This subject level has no paper with that code."
        onRetry={() => setRetryKey((k) => k + 1)}
        backTo={`/study/${slug}/${level}`}
        backLabel="Back to the subject hub"
      />
    );
  }

  const Icon = subjectIcon(subject.icon);
  const accent = subjectAccent(subject.color);
  const hubPath = `/study/${subject.slug}/${subjectLevel.level.toLowerCase()}`;

  return (
    <div className="space-y-6">
      <SEOHead
        title={`${paper.code}: ${paper.name} — ${subject.name} ${LEVEL_LABELS[levelCode]}`}
        description={`The notes written for ${paper.code} of ${subject.name} ${LEVEL_LABELS[levelCode]}.`}
        path={hubPath + `/paper/${paperParam}`}
        noindex
      />

      <div className={`glass-card p-6 flex flex-wrap items-center gap-4 ${accent.border}`}>
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${accent.border} ${accent.bg} ${accent.text}`}>
          <Icon className="h-7 w-7" />
        </div>
        <div className="flex-1 min-w-[200px]">
          <p className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            Specification paper · {LEVEL_LABELS[levelCode]}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">{paper.code}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{paper.name}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{subject.name}</Badge>
            <Badge variant="outline">{SCOPE_LABELS[paper.scope] ?? paper.scope}</Badge>
            {statementCount !== null && (
              <Badge variant="outline">
                {statementCount} specification point{statementCount === 1 ? "" : "s"}
              </Badge>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm" className="gap-2">
            <Link to={hubPath}>
              <ArrowLeft className="h-4 w-4" /> Subject hub
            </Link>
          </Button>
        </div>
      </div>

      {notes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" /> Written for {paper.code}
            </CardTitle>
            <CardDescription>
              A paper note is not listed on its topic pages, because it spans every topic the paper
              examines.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {notes.map((note) => (
              <Link
                key={note.id}
                to={`/notes/${note.id}`}
                className="flex items-center justify-between gap-3 rounded-lg border p-3 transition-colors hover:border-primary/40"
              >
                <div className="min-w-0">
                  {/* Wrap instead of clamp: a two-line clamp still read
                      "AS Level Computer Science (Cambridge):…" at 390px. */}
                  <p className="font-medium break-words">{note.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {MATERIAL_LABEL[note.material_type ?? ""] ?? note.material_type}
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-1 text-sm text-primary">
                  <BookOpen className="h-3.5 w-3.5" /> Open <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" /> Notes for this paper's topics
          </CardTitle>
          <CardDescription>
            The topics the specification places in {paper.code}, in the board's order: a summary
            first, then the full note, then exam technique.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {topicNotes.length > 0 ? (
            topicNotes.map((note) => (
              <Link
                key={note.id}
                to={`/notes/${note.id}`}
                className="flex items-center justify-between gap-3 rounded-lg border p-3 transition-colors hover:border-primary/40"
              >
                <div className="min-w-0">
                  {/* Wrap instead of truncate: at 390px a truncated line read
                      "AS Level Computer Sc…" on every row, so the note's own
                      subject was lost. */}
                  <p className="font-medium break-words">{note.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {MATERIAL_LABEL[note.material_type ?? ""] ?? note.material_type}
                    {note.topic_name ? ` · ${note.topic_name}` : ""}
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-1 text-sm text-primary">
                  <BookOpen className="h-3.5 w-3.5" /> Open <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))
          ) : notes.length > 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              This paper's topics are covered by the notes written for the paper itself.
            </p>
          ) : (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No notes have been written for this paper's topics yet.
            </p>
          )}
        </CardContent>
      </Card>

      {papers.length > 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Other papers on this level</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {papers
              .filter((row) => row.id !== paper.id)
              .map((row) => (
                <Button key={row.id} asChild variant="outline" size="sm">
                  <Link to={`${hubPath}/paper/${specPaperSlug(row.code)}`}>{row.code}</Link>
                </Button>
              ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
