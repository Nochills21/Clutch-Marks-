// Subject/level catalog.
//
// This page used to render a heading and the "My subjects" button and nothing
// else — for an admin it rendered no interactive content at all — so the
// sidebar's "Subjects" entry led to a blank page.
//
// It now lists subjects, each with its own levels. It used to be one card per
// subject-level, so Mathematics appeared three times and the page read as a flat
// list of qualifications; the subject is the card and the level is a small
// toggle inside it, which is the shape of the choice a student is making.
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { SubjectPicker } from "@/components/SubjectPicker";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { subjectIcon } from "@/lib/subjects";
import { STATIC_HUB_INDEX_ID, SUBJECT_HUB_GROUPS } from "@/lib/subjectHubs";
import { defaultLevel, hasPickedLevel, subjectFamilies, type SubjectLevelChoice } from "@/lib/subjectCards";
import { useAuth } from "@/lib/auth";
import { useMySubjects } from "@/hooks/useMySubjects";
import { useSubjectLevelOptions } from "@/hooks/useSubjectLevelOptions";
import { useToast } from "@/hooks/useToast";
import { ArrowRight, ChevronRight, Info, Loader2, Plus } from "lucide-react";
import { useUI } from "@/components/UIProvider";
import { cn } from "@/lib/utils";

export default function Subjects() {
  const { user } = useAuth();
  const { pickedIds, loaded, isAdmin, savePicks } = useMySubjects();
  const { data: options = [], isLoading } = useSubjectLevelOptions();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { version } = useUI();
  const exam = version === "exam";
  const [adding, setAdding] = useState<string | null>(null);
  // Which level each subject card is showing. Keyed by subject family so the
  // choice survives a re-render, and left empty until the reader clicks: the
  // default comes from their picks (see defaultLevel).
  const [chosenLevel, setChosenLevel] = useState<Record<string, string>>({});

  const cards = useMemo(() => {
    const families = subjectFamilies(options, pickedIds);
    return families.sort(
      (a, b) => Number(hasPickedLevel(b)) - Number(hasPickedLevel(a)),
    );
  }, [options, pickedIds]);

  // A student who has not picked this level yet has to join it on the way
  // through — subject pages only open subjects the student has picked, so
  // linking them straight into one they have not chosen lands on "You haven't
  // selected this subject yet". Signed-out visitors and admins have nothing to
  // save, so the same action becomes a plain open.
  const open = async (level: SubjectLevelChoice) => {
    if (!user || isAdmin || pickedIds.has(level.id)) {
      navigate(level.href);
      return;
    }
    setAdding(level.id);
    try {
      await savePicks([...pickedIds, level.id]);
      navigate(level.href);
    } catch (e) {
      toast({
        title: "Could not add that subject",
        description: (e as Error)?.message ?? "Check your connection and try again.",
        variant: "destructive",
      });
    } finally {
      setAdding(null);
    }
  };

  const pickedCount = options.filter((o) => pickedIds.has(o.id)).length;

  // The prerendered /subjects document carries a static copy of this index (real
  // links, for crawlers and for anyone whose JS has not run). This page renders
  // the same list below, so the copy leaves as soon as React owns the page —
  // otherwise every visitor would read it twice.
  useEffect(() => {
    document.getElementById(STATIC_HUB_INDEX_ID)?.remove();
  }, []);

  return (
    <div className={cn("space-y-6", exam && "exam-subjects")}>
      <SEOHead path="/subjects" />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className={exam ? "max-w-2xl" : undefined}>
          {exam && <p className="exam-kicker">Subject index</p>}
          <h1 className={exam ? "exam-page-title" : "text-2xl font-bold tracking-tight"}>
            {exam ? "Choose your paper." : "Choose a subject"}
          </h1>
          <p className={exam ? "exam-page-lede" : "text-muted-foreground"}>
            {exam
              ? "Pick a subject and level. Your desk narrows to that syllabus — notes, questions, papers and progress."
              : "Pick a subject, then the level you are studying. Your own subjects are listed first."}
          </p>
        </div>
        <SubjectPicker />
      </div>

      {!isAdmin && loaded && pickedCount > 0 && pickedCount < options.length && (
        <div className="flex items-start gap-2 rounded-lg border border-border/60 bg-secondary/40 px-3 py-2 text-xs text-muted-foreground">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
          <span>
            Lessons, practice and past papers only show your {pickedCount} selected
            subject{pickedCount === 1 ? "" : "s"}. Opening another level below adds it to
            your subjects, and you can change the selection with "My subjects".
          </span>
        </div>
      )}

      {isLoading ? (
        <div className={exam ? "exam-subject-grid" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full rounded-xl" />
          ))}
        </div>
      ) : cards.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            No subjects are available yet. Please check back shortly.
          </CardContent>
        </Card>
      ) : (
        <div className={exam ? "exam-subject-grid" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
          {cards.map((card) => {
            const Icon = subjectIcon(card.label);
            const fallback = defaultLevel(card);
            const levelCount = new Set(card.levels.map((level) => level.levelLabel)).size;
            const selectedId = chosenLevel[card.family] ?? fallback.id;
            const selected = card.levels.find((l) => l.id === selectedId) ?? fallback;
            const yours = !isAdmin && !!user && hasPickedLevel(card);
            // The action depends on the level that is actually selected, not on
            // whether some other level of this subject is already picked.
            const opensDirectly = isAdmin || !user || pickedIds.has(selected.id);

            return (
              <Card
                key={card.family}
                className={cn(
                  "flex h-full w-full min-w-0 cursor-pointer flex-col transition-colors",
                  exam && "exam-subject-card",
                  opensDirectly ? "hover:border-primary/50" : "opacity-90 hover:opacity-100",
                )}
                onClick={(e) => {
                  // The card is the pointer target. Its level toggles and the
                  // action button handle their own clicks; the button stays the
                  // focusable path for keyboard users.
                  if (adding || (e.target as HTMLElement).closest("button, a")) return;
                  void open(selected);
                }}
              >
                <CardContent className="flex h-full flex-col gap-3 py-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="exam-subject-title line-clamp-2 font-medium leading-snug">
                        {card.label}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                        <p className="text-xs text-muted-foreground">
                          {levelCount} level{levelCount === 1 ? "" : "s"}
                        </p>
                        {yours && (
                          <Badge variant="secondary" className="shrink-0 text-[11px] md:text-[10px]">
                            Yours
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* The level toggle. Each board gets its own row so Cambridge
                      and OxfordAQA can both offer IGCSE or AS without becoming
                      the same choice. */}
                  <div className="space-y-1.5">
                    {card.qualifications.map((qualification) => (
                      <div
                        key={qualification.board}
                        className="flex flex-wrap items-center gap-2"
                      >
                        {card.qualifications.length > 1 && (
                          <span
                            className="w-24 shrink-0 text-[11px] leading-tight text-muted-foreground"
                            title={`${card.label} ${qualification.boardLabel}`}
                          >
                            {qualification.boardLabel}
                          </span>
                        )}
                        <div
                          role="group"
                          aria-label={`${card.label} ${qualification.boardLabel} level`}
                          className="flex flex-wrap gap-1.5"
                        >
                          {qualification.levels.map((level) => {
                            const active = level.id === selected.id;
                            return (
                              <button
                                key={level.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() =>
                                  setChosenLevel((prev) => ({ ...prev, [card.family]: level.id }))
                                }
                                className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                                  active
                                    ? "border-primary/50 bg-primary/10 font-medium text-foreground"
                                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                                }`}
                              >
                                {level.levelLabel}
                                {level.picked && (
                                  <span className="ml-1" aria-hidden="true">
                                    ✓
                                  </span>
                                )}
                                {level.picked && <span className="sr-only"> (in your subjects)</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-1">
                    <Button
                      size="sm"
                      variant={opensDirectly ? "outline" : "default"}
                      className={cn(
                        "exam-subject-action w-full",
                        opensDirectly ? "exam-subject-action--open" : "exam-subject-action--add",
                      )}
                      disabled={adding !== null}
                      aria-busy={adding === selected.id}
                      aria-label={`${opensDirectly ? "Open" : "Add"} ${selected.levelLabel} for ${card.label}`}
                      onClick={() => void open(selected)}
                    >
                      {adding === selected.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <span className="exam-subject-action-copy" aria-hidden="true">
                            <span className="exam-subject-action-verb">
                              {opensDirectly ? "Open" : "Add"}
                            </span>{" "}
                            <span className="exam-subject-action-level">
                              {selected.levelLabel}
                            </span>
                          </span>
                          {opensDirectly ? (
                            <ArrowRight className="exam-subject-action-icon" aria-hidden="true" />
                          ) : (
                            <Plus className="exam-subject-action-icon" aria-hidden="true" />
                          )}
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Every subject+level hub, as real links. The prerendered document carries
          an identical list (frontend/src/lib/subjectHubs.ts) so a crawler, and
          anyone whose JS has not run, reaches the study pages without going
          through the sitemap; the copy is removed on mount, leaving this one. */}
      {(isAdmin || !user) && (
        <section aria-labelledby="hub-index-heading" className={exam ? "exam-hub-index space-y-5 pt-2" : "space-y-5 pt-2"}>
          <div className="space-y-1">
            <h2 id="hub-index-heading" className="text-lg font-semibold">
              Browse by subject and level
            </h2>
            <p className="text-sm text-muted-foreground">
              Each subject and level has its own hub with the topic list, notes, quizzes and past papers.
            </p>
          </div>
          <div className="space-y-4">
            {SUBJECT_HUB_GROUPS.map((group) => (
              <div key={group.subjectSlug} className="space-y-2">
                <h3 className="text-sm font-semibold">{group.subjectName}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.hubs.map((hub) => (
                    <li key={hub.path}>
                      <Link
                        to={hub.path}
                        aria-label={`${group.subjectName} ${hub.levelLabel}`}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm transition-colors hover:border-primary/50 hover:text-primary",
                          exam && "exam-hub-link",
                        )}
                      >
                        {hub.levelLabel}
                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
