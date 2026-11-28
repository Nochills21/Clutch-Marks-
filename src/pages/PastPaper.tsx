// One permanent page per past paper.
//
// The archive links here, and so does the sitemap. Reading is free for every
// visitor: there is no plan check on this page and no subject-pick gate. The
// only paid action is the AI marker, which is our own service and still gates
// itself.
//
// The question paper opens on the board's own page, exactly like the archive
// cards. The one stored board file this page can offer is the mark scheme, via a
// free "Mark scheme" button: `serve-material` streams it unmodified and free to
// any signed-in reader. `paper_url` is never read here.
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { AlertCircle, ArrowLeft, BookOpen, CalendarDays, Clock, ExternalLink, FileText, GraduationCap, Layers, Loader2, ShieldCheck, Wand2 } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { QueryError } from "@/components/QueryError";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PaperPractice, type PracticePaper } from "@/components/PaperPractice";
import { MarkPaperDialog, type MarkablePaper } from "@/components/MarkPaperDialog";
import { supabase } from "@/integrations/supabase/client";
import { loadFailureMessage } from "@/lib/net";
import {
  SCHEME_ABSENT_NOTE,
  SCHEME_OPEN_LABEL,
  SCHEME_OPEN_TITLE,
  SCHEME_PRESENT_NOTE,
  schemeButtonTitle,
  schemePresence,
} from "@/lib/markSchemeState";
import { openProtectedFile } from "@/lib/contentFiles";
import { useToast } from "@/hooks/useToast";
import { levelLabel } from "@/lib/levels";
import {
  archiveBoard,
  boardPaperAccess,
  EXACT_PAPER_LABEL,
  paperAccessNote,
  paperLinkLabel,
} from "@/lib/pastPaperFiles";
import {
  paperDestinationFor,
  paperHead,
  paperPath,
  paperSubjectPath,
  paperTopicPath,
  type PaperSeoInput,
} from "@/lib/paperSeo";

interface PaperPageRow {
  id: string;
  title: string;
  year: number;
  session: string | null;
  paper_number: string | null;
  topic_id: string | null;
  subject_slug: string | null;
  level: string | null;
  source_url: string | null;
  /** Google Drive file for this paper, when one is linked. */
  drive_file_id: string | null;
  /** Same-origin copy in the site's /papers/ folder, when one is staged. */
  hosted_paper_key: string | null;
  official_paper_url: string | null;
  updated_at: string | null;
  /** `mark_scheme_url is not null`, computed by the table (20261114120000). */
  has_mark_scheme: boolean;
  /** Storage path of the stored scheme, granted to a signed-in reader. */
  mark_scheme_url: string | null;
  topics: {
    name: string | null;
    slug: string | null;
    subject_levels: {
      level: string | null;
      subjects: { name: string | null; slug: string | null } | null;
    } | null;
  } | null;
}

/** A paper number is rendered only once; the stored values already read "Paper 1". */
const paperLabel = (value: string | null) =>
  !value ? "—" : /^(paper|unit)\b/i.test(value) ? value : `Paper ${value}`;

export default function PastPaper() {
  const { paperId } = useParams<{ paperId: string }>();
  const [practicePaper, setPracticePaper] = useState<PracticePaper | null>(null);
  const [markPaper, setMarkPaper] = useState<MarkablePaper | null>(null);
  const { toast } = useToast();

  /** Free to open: any signed-in account, no plan. */

  const paperQuery = useQuery({
    queryKey: ["past_paper", paperId],
    enabled: Boolean(paperId),
    queryFn: async (): Promise<PaperPageRow | null> => {
      const { data, error } = await supabase
        .from("past_papers")
        // `paper_url` is deliberately absent (private bucket path);
        // `official_paper_url` is the board's own public file for the paper.
        .select(
          "id, title, year, session, paper_number, topic_id, subject_slug, level, source_url, drive_file_id, hosted_paper_key, official_paper_url, updated_at, has_mark_scheme, mark_scheme_url, topics(name, slug, subject_levels(level, subjects(name, slug)))",
        )
        .eq("id", paperId!)
        // A quarantined row is not in the archive, so its page is not either.
        .is("quarantined_at", null)
        .maybeSingle();
      if (error) throw error;
      return (data as PaperPageRow | null) ?? null;
    },
  });

  const paper = paperQuery.data;
  const seoInput = useMemo<PaperSeoInput | null>(() => {
    if (!paper) return null;
    const level = paper.level ?? paper.topics?.subject_levels?.level ?? null;
    return {
      id: paper.id,
      title: paper.title,
      year: paper.year ?? null,
      session: paper.session,
      paperNumber: paper.paper_number,
      subjectSlug:
        paper.subject_slug ?? paper.topics?.subject_levels?.subjects?.slug ?? null,
      subjectName: paper.topics?.subject_levels?.subjects?.name ?? null,
      level,
      topicName: paper.topics?.name ?? null,
      topicSlug: paper.topics?.slug ?? null,
      sourceUrl: paper.source_url,
      driveFileId: paper.drive_file_id,
      hostedPaperKey: paper.hosted_paper_key,
      officialPaperUrl: paper.official_paper_url,
      updated: paper.updated_at ? String(paper.updated_at).slice(0, 10) : null,
    };
  }, [paper]);

  const head = seoInput ? paperHead(seoInput) : null;
  const destination = seoInput ? paperDestinationFor(seoInput) : null;
  const exact = destination?.exact === true;
  const access = seoInput
    ? boardPaperAccess({
        title: seoInput.title,
        session: seoInput.session,
        year: seoInput.year,
        source_url: seoInput.sourceUrl,
      })
    : null;
  // The sign-in note describes the board's page; the paper itself needs none.
  const accessNote = access && !exact ? paperAccessNote(access) : null;
  const board = seoInput
    ? archiveBoard({
        title: seoInput.title,
        session: seoInput.session,
        year: seoInput.year,
        source_url: seoInput.sourceUrl,
      })
    : null;
  const subjectPath = seoInput ? paperSubjectPath(seoInput) : null;
  const topicPath = seoInput ? paperTopicPath(seoInput) : null;
  // Also covers an invalid/missing id, for which the query is disabled and never
  // succeeds: that page must not be indexable as a soft 404.
  const notFound = !paperQuery.isLoading && !paperQuery.isError && !paper;
  const path = paperId ? paperPath(paperId) : "/past-papers";

  /** Free to open: any signed-in account, no plan. */
  const openScheme = async () => {
    if (!paper?.mark_scheme_url) return;
    try {
      await openProtectedFile("past-papers", paper.mark_scheme_url);
    } catch (error) {
      toast({
        title: "Could not open the mark scheme",
        description: error instanceof Error ? error.message : "Please try again.",
        variant: "destructive",
      });
    }
  };

  const openPractice = () => {
    if (!paper) return;
    setPracticePaper({
      id: paper.id,
      title: paper.title,
      session: paper.session,
      year: paper.year ?? 0,
      paper_number: paper.paper_number,
    });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <SEOHead
        path={path}
        title={head?.title ?? "Past paper — Clutch Marks"}
        description={
          head?.description ??
          "Find a past paper and its mark scheme on the exam board's own site. Every paper is free to browse on Clutch Marks."
        }
        jsonLd={head?.jsonLd}
        noindex={notFound}
      />

      <Link
        to="/past-papers"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> All past papers
      </Link>

      {paperQuery.isLoading ? (
        <Card>
          <CardContent className="space-y-4 py-10">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-10 w-40" />
          </CardContent>
        </Card>
      ) : paperQuery.isError ? (
        <QueryError
          message={loadFailureMessage("this past paper", paperQuery.error)}
          onRetry={() => paperQuery.refetch()}
        />
      ) : notFound || !paper || !seoInput || !head ? (
        <Card>
          <CardHeader>
            <CardTitle>Paper not found</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              This paper is not in the archive. It may have been removed, or the
              link may be incomplete.
            </p>
            <Button asChild>
              <Link to="/past-papers">Browse every past paper</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardHeader className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {seoInput.level && (
                  <Badge variant="outline" className="uppercase tracking-[0.08em]">
                    {levelLabel(seoInput.level)}
                  </Badge>
                )}
                <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {[seoInput.session, seoInput.year].filter(Boolean).join(" ")}
                </span>
              </div>
              <CardTitle className="text-2xl leading-tight md:text-3xl">
                {seoInput.title}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {destination?.drive
                  ? "Free to find and free to read. This paper opens in Google Drive, free, without an account."
                  : destination?.hosted
                    ? "Free to find and free to read. This paper is hosted on Clutch Marks, so it opens here rather than on the board's site."
                  : "Free to find and free to read. The paper is published by the exam board, so this page links to the board's own copy instead of mirroring it."}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <dl className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Exam board
                  </dt>
                  <dd className="flex items-center gap-1.5 text-sm">
                    <GraduationCap className="h-4 w-4 text-primary" />
                    {board}
                  </dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Paper
                  </dt>
                  <dd className="flex items-center gap-1.5 text-sm">
                    <FileText className="h-4 w-4 text-primary" />
                    {paperLabel(seoInput.paperNumber)}
                  </dd>
                </div>
                {seoInput.subjectName && (
                  <div className="space-y-1">
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Subject
                    </dt>
                    <dd className="flex items-center gap-1.5 text-sm">
                      <BookOpen className="h-4 w-4 text-primary" />
                      {seoInput.subjectName}
                    </dd>
                  </div>
                )}
                {seoInput.topicName && (
                  <div className="space-y-1">
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Topic
                    </dt>
                    <dd className="flex items-center gap-1.5 text-sm">
                      <Layers className="h-4 w-4 text-primary" />
                      {seoInput.topicName}
                    </dd>
                  </div>
                )}
              </dl>

              {accessNote && (
                <p className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-2.5 text-sm text-muted-foreground">
                  {accessNote}
                </p>
              )}

              {schemePresence(paper.has_mark_scheme) !== "unknown" && (
                <p
                  className={
                    schemePresence(paper.has_mark_scheme) === "absent"
                      ? "flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-sm text-amber-700 dark:text-amber-400"
                      : "flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-700 dark:text-emerald-300"
                  }
                >
                  {schemePresence(paper.has_mark_scheme) === "absent" ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {schemePresence(paper.has_mark_scheme) === "absent"
                      ? SCHEME_ABSENT_NOTE
                      : SCHEME_PRESENT_NOTE}
                  </span>
                </p>
              )}

              <div className="flex flex-wrap gap-2">
                {destination ? (
                  <Button asChild className="gap-1.5">
                    <a
                      href={destination.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={
                        destination.drive
                          ? `Open ${seoInput.title} on Google Drive`
                          : destination.hosted
                            ? `Open ${seoInput.title}, hosted on Clutch Marks`
                            : `Open ${seoInput.title} on the board's own site`
                      }
                    >
                      {exact
                        ? EXACT_PAPER_LABEL
                        : access
                          ? paperLinkLabel(access)
                          : "Open on the board's site"}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                ) : (
                  <Button asChild variant="outline">
                    <Link to="/past-papers">Find it in the archive</Link>
                  </Button>
                )}
                {paper.has_mark_scheme && paper.mark_scheme_url && (
                  <Button variant="outline" className="gap-1.5" title={SCHEME_OPEN_TITLE} onClick={openScheme}>
                    <FileText className="h-4 w-4" /> {SCHEME_OPEN_LABEL}
                  </Button>
                )}
                <Button variant="outline" className="gap-1.5" onClick={openPractice}>
                  <Clock className="h-4 w-4" /> Practise under a timer
                </Button>
                <Button
                  variant="outline"
                  className="gap-1.5"
                  title={schemeButtonTitle(paper.has_mark_scheme)}
                  onClick={() => setMarkPaper(paper)}
                >
                  <Wand2 className="h-4 w-4" /> Submit for marking
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Keep going</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {topicPath && (
                <Button asChild variant="outline" size="sm">
                  <Link to={topicPath}>More {seoInput.topicName ?? "topic"} papers</Link>
                </Button>
              )}
              {subjectPath && (
                <Button asChild variant="outline" size="sm">
                  <Link to={subjectPath}>
                    {seoInput.subjectName ?? "Subject"} revision hub
                  </Link>
                </Button>
              )}
              <Button asChild variant="outline" size="sm">
                <Link to="/past-papers">Every past paper</Link>
              </Button>
            </CardContent>
          </Card>

          <PaperPractice
            paper={practicePaper}
            open={practicePaper !== null}
            onOpenChange={(open) => {
              if (!open) setPracticePaper(null);
            }}
          />
          <MarkPaperDialog
            paper={markPaper}
            open={markPaper !== null}
            onOpenChange={(open) => {
              if (!open) setMarkPaper(null);
            }}
          />
        </>
      )}
    </div>
  );
}
