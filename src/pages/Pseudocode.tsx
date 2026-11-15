// Pseudocode lab: write Cambridge pseudocode and run it.
//
// The exam asks students to write an algorithm and trace it by hand. The part
// they cannot check on paper is whether the thing they wrote does what they
// meant — that a FOR loop's end bound is inclusive, that a REPEAT runs at least
// once, that `scores[1]` is the first element. So this page executes the real
// guide's pseudocode, at the level the student is sitting, and shows the output,
// the final state of every variable and any file the program wrote.
//
// Deliberately not an AI feature and not gated: it runs in the browser with no
// network call, so it is useful to a signed-out visitor and costs nothing to
// serve. The interpreter itself lives in `@/lib/pseudocode` and is covered by
// unit tests; this file is the console around it.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SEOHead } from "@/components/SEOHead";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useSearchParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle2, Copy, FileText, Keyboard, Link2, ListChecks, Play, Plus, RotateCcw, Terminal, Trash2, Variable, FlaskConical, MessageSquareWarning, TriangleAlert, Wand2, Wrench, XCircle } from "lucide-react";
import {
  LEVELS,
  LEVEL_INFO,
  SAMPLES,
  runPseudocode,
  formatPseudocode,
  samplesForLevel,
  type Level,
  type RunResult,
  type Sample,
} from "@/lib/pseudocode";
import { decodeProgram, encodeProgram } from "@/lib/pseudocode/share";
import type { BatteryCase, BatteryResult } from "@/lib/pseudocode/battery";
import {
  EXAM_STORAGE_KEY,
  judgeScript,
  type ExamVerdict,
  type StoredExamVerdict,
} from "@/lib/pseudocode/exam";
import { useToast } from "@/hooks/useToast";

/** One line of the syntax reference, tagged with the level that introduces it. */
interface ReferenceRow {
  level: Level;
  syntax: string;
  meaning: string;
}

const REFERENCE: ReferenceRow[] = [
  { level: "igcse", syntax: "DECLARE age : INTEGER", meaning: "Declare a variable with its type. Types: INTEGER, REAL, STRING, CHAR, BOOLEAN, DATE." },
  { level: "igcse", syntax: "DECLARE scores : ARRAY[1:30] OF INTEGER", meaning: "Declare an array. The indexes run from the lower bound to the upper one, both included." },
  { level: "igcse", syntax: "scores[3] ← 12", meaning: "Read or write one element. Index 0 is out of range for a [1:30] array, and the error names the real bounds." },
  { level: "igcse", syntax: "CONSTANT Pi = 3.14", meaning: "A value the program cannot reassign." },
  { level: "igcse", syntax: "total ← total + 1", meaning: "Assignment. <- and = are accepted, but the guide prints ←." },
  { level: "igcse", syntax: "OUTPUT \"Total: \", total", meaning: "Print the values on one line, separated by a space." },
  { level: "igcse", syntax: "INPUT mark", meaning: "Read the next value from the Inputs panel and convert it to the variable's type." },
  { level: "igcse", syntax: "IF … THEN … ELSE … ENDIF", meaning: "Selection. ELSE IF chains share one ENDIF." },
  { level: "igcse", syntax: "CASE OF mark … 1 TO 5 : … OTHERWISE : … ENDCASE", meaning: "Multi-way selection; a branch is one value or a range." },
  { level: "igcse", syntax: "FOR i ← 1 TO 10 STEP 2 … NEXT i", meaning: "Counted loop. The end value is included; STEP may be negative." },
  { level: "igcse", syntax: "WHILE cond DO … ENDWHILE", meaning: "Pre-condition loop — zero or more iterations." },
  { level: "igcse", syntax: "REPEAT … UNTIL cond", meaning: "Post-condition loop — always at least one iteration." },
  { level: "igcse", syntax: "PROCEDURE Name(a : INTEGER) … ENDPROCEDURE", meaning: "A subroutine that does something; run it with CALL Name(3)." },
  { level: "igcse", syntax: "CALL Name(3)", meaning: "Run a procedure. A function is instead called by writing its name inside an expression." },
  { level: "igcse", syntax: "FUNCTION Name(a : INTEGER) RETURNS INTEGER … ENDFUNCTION", meaning: "A subroutine that produces a value; call it inside an expression." },
  { level: "igcse", syntax: "LENGTH, LEFT, RIGHT, MID, UCASE, LCASE", meaning: "String handling. MID and LEFT count from position 1." },
  { level: "igcse", syntax: "Text ← \"Hello\" & \" \" & Name", meaning: "Join strings with &. A number inside a string expression is converted for you." },
  { level: "igcse", syntax: "DIV, MOD, ROUND, INT, ABS, SQRT, RANDOM, RAND", meaning: "Arithmetic. DIV truncates, MOD gives the remainder, ROUND rounds half away from zero." },
  { level: "igcse", syntax: "ASC, CHR", meaning: "Character to code and code to character: the ASC of capital A is 65." },
  { level: "igcse", syntax: "NUM_TO_STR, STR_TO_NUM, IS_NUM", meaning: "Explicit conversion. IS_NUM is the check to write before STR_TO_NUM." },
  { level: "igcse", syntax: "=   <>   <   >   <=   >=   AND   OR   NOT", meaning: "Comparison and logic. Only a BOOLEAN may sit where a condition belongs — 5 is an error, not TRUE." },
  { level: "igcse", syntax: "// explanation", meaning: "A comment to the end of the line, ignored by the run." },
  { level: "as", syntax: "TYPE Student … DECLARE Name : STRING … ENDTYPE", meaning: "A record type. Declare a variable of it, then use pupil.Name." },
  { level: "as", syntax: "DECLARE pupils : ARRAY[1:30] OF Student", meaning: "An array of records, read as pupils[i].Name — one field per element." },
  { level: "as", syntax: "DECLARE grid : ARRAY[1:3, 1:3] OF INTEGER", meaning: "A two-dimensional array, addressed grid[row, col]. Each bound starts where you declared it." },
  { level: "as", syntax: "PROCEDURE Swap(BYREF a : INTEGER, BYREF b : INTEGER)", meaning: "By-reference parameter: the caller's variable changes, not a copy." },
  { level: "as", syntax: "PROCEDURE Show(a : INTEGER)", meaning: "By-value, which is the default: the procedure gets a copy, so the caller's value is unchanged." },
  { level: "a2", syntax: "OPENFILE \"data.txt\" FOR READ", meaning: "Open a file for READ, WRITE (empties it) or APPEND." },
  { level: "a2", syntax: "OPENFILE \"log.txt\" FOR APPEND", meaning: "Add to the end of an existing file instead of replacing it." },
  { level: "a2", syntax: "READFILE \"data.txt\", line", meaning: "Read the next line into a variable." },
  { level: "a2", syntax: "WRITEFILE \"data.txt\", line", meaning: "Write one line to the file." },
  { level: "a2", syntax: "EOF(\"data.txt\")", meaning: "TRUE when there is nothing left to read — the usual WHILE condition." },
  { level: "a2", syntax: "CLOSEFILE \"data.txt\"", meaning: "Close the file when the program has finished with it." },
];

const KEYBOARD_SHORTCUT = "Ctrl/⌘ + Enter";

export default function Pseudocode() {
  const [level, setLevel] = useState<Level>("igcse");
  const samples = useMemo(() => samplesForLevel(level), [level]);
  const [sampleId, setSampleId] = useState<string>(samples[0]?.id ?? "");
  const [source, setSource] = useState<string>(samples[0]?.code ?? "");
  const [inputsText, setInputsText] = useState<string>((samples[0]?.inputs ?? []).join("\n"));
  const [files, setFiles] = useState<Record<string, string[]>>(samples[0]?.files ?? {});
  const [result, setResult] = useState<RunResult | null>(null);
  const [batteryCases, setBatteryCases] = useState<BatteryCase[]>([
    { id: "case-1", name: "Case 1", inputs: "", expected: "" },
  ]);
  const [battery, setBattery] = useState<BatteryResult | null>(null);
  // The exam-style verdict for the same run: a mark, not a pass count.
  const [exam, setExam] = useState<ExamVerdict | null>(null);
  const nextBatteryId = useRef(2);
  // The fix is opt-in: after a failed run the student reads the error first,
  // and asks for the remedy when they want it rather than being handed both
  // at once. Reset on every run so a stale fix cannot outlive its error.
  const [showFix, setShowFix] = useState(false);
  const [fileName, setFileName] = useState("");
  const [fileBody, setFileBody] = useState("");
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  const editorRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const sample: Sample | undefined = samples.find((s) => s.id === sampleId);

  // A shared link (`/pseudocode?p=…`) carries the program, its level and its
  // inputs, which is how a teacher hands out an exercise and how a student asks
  // for help without pasting 30 lines into a chat. Read once on mount: after the
  // first edit the URL is already out of date, and re-reading it would fight the
  // typing.
  useEffect(() => {
    const shared = decodeProgram(searchParams.get("p"));
    if (!shared) return;
    setLevel(shared.level);
    setSampleId("");
    setSource(shared.source);
    setInputsText(shared.inputs.join("\n"));
    setResult(null);
    // Mount only on purpose — the payload is initial state, not a binding.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copyLink = useCallback(async () => {
    const encoded = encodeProgram({
      level,
      source,
      inputs: inputsText.split("\n").map((line) => line.trim()).filter(Boolean),
    });
    if (!encoded) {
      toast({
        title: "Nothing to share yet",
        description: source.trim()
          ? "That program is too long for a link — try a shorter one."
          : "Write a program first, then copy a link to it.",
        variant: "destructive",
      });
      return;
    }
    const url = `${window.location.origin}/pseudocode?p=${encoded}`;
    try {
      await navigator.clipboard.writeText(url);
      toast({
        title: "Link copied",
        description: "It opens the lab with this program, its level and its inputs.",
      });
    } catch {
      // A refused clipboard still has to be usable: show the link itself.
      toast({ title: "Copy this link", description: url });
    }
  }, [inputsText, level, source, toast]);

  const copyOutput = useCallback(async () => {
    if (!result || result.output.length === 0) return;
    const text = result.output.join("\n");
    try {
      await navigator.clipboard.writeText(text);
      toast({ title: "Output copied", description: `${result.output.length} line(s).` });
    } catch {
      toast({ title: "Could not copy", description: "Select the output and copy it by hand.", variant: "destructive" });
    }
  }, [result, toast]);

  const loadSample = useCallback((next: Sample) => {
    setSampleId(next.id);
    setSource(next.code);
    setInputsText((next.inputs ?? []).join("\n"));
    setFiles(next.files ?? {});
    setResult(null);
  }, []);

  // Switching level keeps whatever the student typed, unless they are still on
  // an untouched example — then the new level's own example is more useful.
  const changeLevel = (next: Level) => {
    const untouched = sample && source === sample.code;
    setLevel(next);
    const first = samplesForLevel(next)[0];
    if (untouched && first) loadSample(first);
    else setSampleId("");
    setResult(null);
  };

  const run = useCallback(() => {
    setShowFix(false);
    const inputs = inputsText.split("\n").map((line) => line.trim()).filter((line) => line.length > 0);
    setResult(
      runPseudocode(source, {
        level,
        inputs,
        files,
        stepLimit: 200_000,
        callDepthLimit: 200,
      }),
    );
  }, [inputsText, source, level, files]);

  // A result belongs to the source, inputs and files that produced it.
  // Clearing it on an edit stops an old pass from looking like a verdict on
  // the new program; the battery result has the same ownership.
  useEffect(() => {
    setResult(null);
    setShowFix(false);
    setBattery(null);
    setExam(null);
  }, [source, level, inputsText, files]);

  // A mark belongs to the program it was awarded for, so a stored verdict is
  // restored only while that program is still in the editor.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(EXAM_STORAGE_KEY);
      if (!raw) return;
      const stored = JSON.parse(raw) as StoredExamVerdict;
      if (stored && stored.source === source && stored.level === level && Number.isFinite(stored.mark)) {
        setExam({
          mark: stored.mark,
          total: stored.total,
          grade: stored.grade,
          headline: stored.headline,
          detail: stored.detail,
          battery: null,
        });
      }
    } catch {
      // A corrupt or unavailable store is not an error the student can act on.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateBatteryCase = (id: string, patch: Partial<BatteryCase>) => {
    setBatteryCases((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));
    setBattery(null);
  };

  const addBatteryCase = () => {
    const id = `case-${nextBatteryId.current}`;
    nextBatteryId.current += 1;
    setBatteryCases((current) => [...current, { id, name: `Case ${current.length + 1}`, inputs: "", expected: "" }]);
    setBattery(null);
  };

  const removeBatteryCase = (id: string) => {
    if (batteryCases.length <= 1) return;
    setBatteryCases((current) => current.filter((item) => item.id !== id));
    setBattery(null);
  };

  const runCases = () => {
    const verdict = judgeScript(source, level, batteryCases, files);
    setBattery(verdict.battery);
    setExam(verdict);
    try {
      const stored: StoredExamVerdict = {
        mark: verdict.mark,
        total: verdict.total,
        grade: verdict.grade,
        headline: verdict.headline,
        detail: verdict.detail,
        level,
        source,
        at: new Date().toISOString(),
      };
      window.localStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // A full or blocked store does not change the mark on screen.
    }
  };

  // Ctrl/⌘ + Enter runs from anywhere on the page, which is the muscle memory a
  // student brings from any other editor.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [run]);

  const lineNumbers = useMemo(
    () => Array.from({ length: Math.max(source.split("\n").length, 1) }, (_, i) => i + 1),
    [source],
  );

  const addFile = () => {
    const name = fileName.trim();
    if (!name) return;
    setFiles((current) => ({ ...current, [name]: fileBody.split("\n") }));
    setFileName("");
    setFileBody("");
  };

  const writtenFiles = result ? Object.keys(result.files) : Object.keys(files);

  // The report carries what only this page knows: the level, the program and the
  // error. A blank form makes the student retype a 30-line program from the page
  // they are looking at, which is where most reports stop.
  const reportHref = useMemo(() => {
    const errorLine = result?.error
      ? `Error: ${result.error.message} (line ${result.error.line})${result.error.hint ? ` — ${result.error.hint}` : ""}`
      : "No error: the program ran but the result looks wrong.";
    const body = [
      `Pseudocode lab (${LEVEL_INFO[level].label} ${LEVEL_INFO[level].codes}) — beta`,
      errorLine,
      "",
      "What happened:",
      "",
      "What I expected (the guide's behaviour):",
      "",
      "Program:",
      // Long enough for any exam answer, short enough for a URL.
      source.slice(0, 1200),
    ].join("\n");
    const params = new URLSearchParams({
      tool: "pseudocode",
      rating: "error",
      label: `${LEVEL_INFO[level].label} ${LEVEL_INFO[level].codes}`,
      message: body,
    });
    return `/feedback?${params.toString()}`;
  }, [level, source, result]);

  return (
    <div className="space-y-6">
      <SEOHead path="/pseudocode" />
      <div>
        <h1 className="flex items-center gap-2 text-3xl font-bold">
          <Terminal className="h-7 w-7 text-primary" /> Pseudocode lab
          <Badge
            variant="outline"
            className="border-amber-500/40 text-[12px] font-semibold uppercase tracking-wide text-amber-600"
          >
            Beta
          </Badge>
        </h1>
        <p className="mt-1 max-w-3xl text-muted-foreground">
          Write the pseudocode you would write in the exam and run it. The output, the final value of
          every variable and any file the program wrote are shown below the editor — so a loop that
          never runs, or an index that starts at the wrong end, stops being a guess.
        </p>
      </div>

      {/* Honesty about where this stands. The lab is a real interpreter, but
          "real" is not "exactly what the board prints", and a student who finds
          a mismatch needs a route to report it that does not mean retyping the
          program into a blank form. */}
      <div className="flex flex-col gap-2 rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-sm sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <p className="flex items-center gap-2 font-medium text-amber-600">
            <FlaskConical className="h-4 w-4" /> Beta — still being tested
          </p>
          <p className="text-muted-foreground">
            It is not guaranteed to match the board's pseudocode 100% yet: a construct may behave
            differently, or the guide may accept something this lab rejects. Treat the output as a
            check on your reasoning, not as the mark scheme. If something looks wrong, tell us — the
            report opens with your program and the error already filled in.
          </p>
        </div>
        <Button asChild size="sm" variant="outline" className="shrink-0 gap-1.5">
          <Link to={reportHref}>
            <MessageSquareWarning className="h-3.5 w-3.5" /> Report a problem
          </Link>
        </Button>
      </div>

      <Tabs defaultValue="run" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList>
            <TabsTrigger
              value="run"
              className="gap-1.5"
              // The tab is the control a student reaches for: it is labelled Run and it
              // sits where the action belongs. It used to only switch tab, so pressing
              // it on the Run tab did nothing at all and read as a broken button. It now
              // selects the tab AND runs, so choosing "Run" from the Reference tab runs
              // the program instead of only showing it.
              onClick={() => run()}
              title="Run the program"
            >
              <Play className="h-3.5 w-3.5" /> Run
            </TabsTrigger>
            <TabsTrigger value="tests" className="gap-1.5">
              <ListChecks className="h-3.5 w-3.5" /> Test cases
            </TabsTrigger>
            <TabsTrigger value="reference" className="gap-1.5">
              <FileText className="h-3.5 w-3.5" /> Reference
            </TabsTrigger>
            <TabsTrigger value="limits" className="gap-1.5">
              <TriangleAlert className="h-3.5 w-3.5" /> Limits
            </TabsTrigger>
          </TabsList>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Qualification level">
            {LEVELS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => changeLevel(id)}
                aria-pressed={level === id}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                  level === id
                    ? "border-primary/60 bg-primary/15 text-primary"
                    : "border-border/60 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
                title={LEVEL_INFO[id].adds}
              >
                {LEVEL_INFO[id].label} <span className="font-mono opacity-60">{LEVEL_INFO[id].codes}</span>
              </button>
            ))}
          </div>
        </div>

        <TabsContent value="run" className="space-y-4">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{LEVEL_INFO[level].label}:</span>{" "}
            {LEVEL_INFO[level].adds} A construct from a higher level is refused with a message naming
            the level that has it.
          </p>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,23rem)]">
            {/* ---- editor ---- */}
            <Card className="overflow-hidden">
              <CardHeader className="flex-row flex-wrap items-center justify-between gap-2 space-y-0 pb-3">
                <div className="min-w-0">
                  <CardTitle className="text-base">Program</CardTitle>
                  <CardDescription className="truncate">
                    {sample ? sample.blurb : "Your own program"}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5"
                    onClick={copyLink}
                    title="Copy a link that opens the lab with this program"
                  >
                    <Link2 className="h-3.5 w-3.5" /> Share
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5"
                    onClick={() => setSource((current) => formatPseudocode(current))}
                    title="Reindent the program without changing what it does"
                  >
                    <Wand2 className="h-3.5 w-3.5" /> Format
                  </Button>
                  <Button onClick={run} size="sm" className="gap-1.5">
                    <Play className="h-3.5 w-3.5" /> Run
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5"
                    onClick={() => (sample ? loadSample(sample) : setSource(""))}
                    title={sample ? "Restore this example" : "Clear the editor"}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {sample ? "Reset" : "Clear"}
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="space-y-3 p-0 pb-4">
                <div className="flex border-y border-border/60 bg-secondary/20">
                  <div
                    ref={gutterRef}
                    aria-hidden
                    className="w-10 shrink-0 select-none overflow-hidden py-3 text-right font-mono text-[12px] leading-6 text-muted-foreground/50"
                  >
                    {lineNumbers.map((n) => (
                      <div key={n} className="pr-2">
                        {n}
                      </div>
                    ))}
                  </div>
                  <Textarea
                    ref={editorRef}
                    value={source}
                    onChange={(event) => setSource(event.target.value)}
                    onScroll={() => {
                      if (gutterRef.current && editorRef.current) {
                        gutterRef.current.scrollTop = editorRef.current.scrollTop;
                      }
                    }}
                    onKeyDown={(event) => {
                      // Tab indents rather than leaving the editor, and the indent
                      // is two spaces because that is what the guide's listings use.
                      if (event.key === "Tab") {
                        event.preventDefault();
                        const target = event.currentTarget;
                        const { selectionStart, selectionEnd, value } = target;
                        const next = `${value.slice(0, selectionStart)}  ${value.slice(selectionEnd)}`;
                        setSource(next);
                        requestAnimationFrame(() => {
                          target.selectionStart = selectionStart + 2;
                          target.selectionEnd = selectionStart + 2;
                        });
                      }
                    }}
                    spellCheck={false}
                    autoCapitalize="off"
                    autoCorrect="off"
                    aria-label="Pseudocode program"
                    className="min-h-[22rem] flex-1 resize-y rounded-none border-0 bg-transparent px-3 py-3 font-mono text-[13px] leading-6 shadow-none focus-visible:ring-0"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5 px-4">
                  <span className="text-[12px] md:text-[11px] font-semibold uppercase tracking-wide text-muted-foreground/70">
                    {LEVEL_INFO[level].label} examples
                  </span>
                  {samples.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => loadSample(item)}
                      aria-pressed={sampleId === item.id}
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-[12px] md:text-[11px] transition-colors",
                        sampleId === item.id
                          ? "border-primary/60 bg-primary/10 text-primary"
                          : "border-border/60 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                      )}
                    >
                      {item.title}
                    </button>
                  ))}
                  <span className="ml-auto flex items-center gap-1 text-[12px] md:text-[11px] text-muted-foreground/70">
                    <Keyboard className="h-3 w-3" /> {KEYBOARD_SHORTCUT}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* ---- results column ---- */}
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center justify-between gap-2 text-base">
                    Output
                    {result && (
                      <Badge
                        variant={result.ok ? "secondary" : "destructive"}
                        className="gap-1 font-mono text-[11px] md:text-[10px]"
                      >
                        {result.ok ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <AlertTriangle className="h-3 w-3" />
                        )}
                        {result.steps.toLocaleString()} steps
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {!result ? (
                    <p className="text-sm text-muted-foreground">Press Run to see what the program does.</p>
                  ) : (
                    <div className="space-y-3">
                      {result.error && (
                        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <p className="flex items-start gap-2 font-medium text-destructive">
                              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                              <span>
                                Error on line {result.error.line}: {result.error.message}
                              </span>
                            </p>
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              className="shrink-0 gap-1.5"
                              aria-expanded={showFix}
                              onClick={() => setShowFix((current) => !current)}
                            >
                              <Wrench className="h-3.5 w-3.5" />
                              {showFix ? "Hide fix" : "Show fix"}
                            </Button>
                          </div>

                          {/* The line itself, quoted, because "line 7" means nothing
                              while the editor is scrolled somewhere else. */}
                          {source.split("\n")[result.error.line - 1] !== undefined && (
                            <pre className="mt-2 overflow-x-auto rounded bg-background/60 px-2 py-1 font-mono text-[12px] text-foreground/80">
                              {source.split("\n")[result.error.line - 1]}
                            </pre>
                          )}

                          {showFix && (
                            <div className="mt-2 space-y-1.5 border-t border-destructive/30 pt-2">
                              <p className="font-medium text-foreground">How to fix it</p>
                              <p className="text-muted-foreground">
                                {result.error.hint ?? "Check the line shown above against the Reference tab: the construct may belong to a higher level, or a bracket, ENDIF, NEXT or ENDPROCEDURE may be missing."}
                              </p>
                              <button
                                type="button"
                                className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary underline underline-offset-2"
                                onClick={() => {
                                  // Put the caret where the error is, so fixing it means
                                  // typing, not hunting.
                                  const editor = editorRef.current;
                                  if (!editor) return;
                                  const lines = source.split("\n");
                                  const index = Math.max(0, result.error!.line - 1);
                                  const offset = lines.slice(0, index).join("\n").length + (index > 0 ? 1 : 0);
                                  editor.focus();
                                  editor.setSelectionRange(offset, offset + (lines[index]?.length ?? 0));
                                }}
                              >
                                Select line {result.error.line} in the editor
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {result.output.length > 0 && (
                        <div className="flex justify-end">
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            className="h-7 gap-1 px-2 text-xs"
                            onClick={copyOutput}
                          >
                            <Copy className="h-3 w-3" /> Copy output
                          </Button>
                        </div>
                      )}

                      <div
                        aria-live="polite"
                        aria-label="Program output"
                        className="max-h-64 overflow-auto rounded-lg bg-secondary/40 p-3 font-mono text-[13px] leading-6"
                      >
                        {result.output.length === 0 ? (
                          <span className="text-muted-foreground">(no output)</span>
                        ) : (
                          result.output.map((line, index) => (
                            <div key={`${index}-${line}`} className="whitespace-pre-wrap break-words">
                              {line}
                            </div>
                          ))
                        )}
                      </div>

                      {result.warnings.length > 0 && (
                        <div className="space-y-1 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
                          {result.warnings.map((warning) => (
                            <p key={warning} className="flex items-start gap-1.5">
                              <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" /> {warning}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Variable className="h-4 w-4 text-primary" /> Variables after the run
                  </CardTitle>
                  <CardDescription>
                    The trace table, filled in for you — every global variable and its final value.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {!result || result.variables.length === 0 ? (
                    <p className="text-sm text-muted-foreground">Nothing declared yet.</p>
                  ) : (
                    <div className="max-h-56 overflow-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="text-muted-foreground">
                          <tr>
                            <th className="pb-1 pr-2 font-medium">Name</th>
                            <th className="pb-1 pr-2 font-medium">Type</th>
                            <th className="pb-1 font-medium">Value</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono">
                          {result.variables.map((variable) => (
                            <tr key={variable.name} className="border-t border-border/40">
                              <td className="py-1 pr-2">{variable.name}</td>
                              <td className="py-1 pr-2 text-muted-foreground">{variable.type}</td>
                              <td className="py-1 break-all">{variable.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* ---- inputs and files ---- */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Inputs</CardTitle>
                <CardDescription>
                  One value per line, used in order by INPUT. A number is converted to the variable's
                  declared type, so typing <span className="font-mono">fifteen</span> for an INTEGER is
                  reported rather than stored as text.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={inputsText}
                  onChange={(event) => setInputsText(event.target.value)}
                  spellCheck={false}
                  aria-label="Input values, one per line"
                  className="min-h-[7rem] font-mono text-[13px]"
                  placeholder={"82\n64\n51"}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Files</CardTitle>
                <CardDescription>
                  For the A2 file handling. Files a program writes are kept after the run, so the next
                  program can read them.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {writtenFiles.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No files yet.</p>
                ) : (
                  <div className="space-y-1.5">
                    {writtenFiles.map((name) => (
                      <details key={name} className="rounded-md border border-border/60 px-2.5 py-1.5">
                        <summary className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono">{name}</span>
                          <span className="flex items-center gap-2 text-muted-foreground">
                            {(result?.files ?? files)[name]?.length ?? 0} line(s)
                            <button
                              type="button"
                              aria-label={`Remove ${name}`}
                              className="text-muted-foreground/60 hover:text-destructive"
                              onClick={() => {
                                setFiles((current) => {
                                  const next = { ...current };
                                  delete next[name];
                                  return next;
                                });
                              }}
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </span>
                        </summary>
                        <pre className="mt-1 max-h-32 overflow-auto whitespace-pre-wrap break-words font-mono text-[12px] md:text-[11px] text-muted-foreground">
                          {(result?.files ?? files)[name]?.join("\n") ?? ""}
                        </pre>
                      </details>
                    ))}
                  </div>
                )}

                <div className="flex gap-1.5">
                  <Input
                    value={fileName}
                    onChange={(event) => setFileName(event.target.value)}
                    placeholder="results.txt"
                    aria-label="File name"
                    className="h-8 flex-1 font-mono text-xs"
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="h-8 gap-1"
                    onClick={addFile}
                    disabled={!fileName.trim()}
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </Button>
                </div>
                <Textarea
                  value={fileBody}
                  onChange={(event) => setFileBody(event.target.value)}
                  spellCheck={false}
                  aria-label="File contents, one line per line"
                  placeholder="Contents the program will read (one line per line)"
                  className="min-h-[4.5rem] font-mono text-xs"
                />
              </CardContent>
            </Card>
          </div>

          <p className="text-xs text-muted-foreground">
            This runs the board's pseudocode, not a programming language. There is no CLASS block
            because the guide defines none — object-oriented questions stay conceptual. Files live in
            memory for the session, and a run stops after 200,000 steps so a loop whose condition never
            changes reports itself instead of hanging. Output, strings and arrays also have high
            safety caps so a runaway program cannot freeze the tab.
          </p>
        </TabsContent>

        <TabsContent value="tests" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Test cases</CardTitle>
              <CardDescription>
                Add the inputs and the output you expect. The battery runs every case and names the
                one that fails, with the expected and actual lines side by side. Expected output is
                compared line by line; trailing spaces and trailing blank lines are ignored.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {batteryCases.map((testCase, index) => (
                <div key={testCase.id} className="space-y-3 rounded-lg border border-border/60 p-3">
                  <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                    <div className="space-y-1">
                      <label htmlFor={`battery-name-${testCase.id}`} className="text-xs font-medium text-muted-foreground">
                        Case name
                      </label>
                      <Input
                        id={`battery-name-${testCase.id}`}
                        value={testCase.name}
                        onChange={(event) => updateBatteryCase(testCase.id, { name: event.target.value })}
                        placeholder={`Case ${index + 1}`}
                        className="h-8"
                      />
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="h-8 gap-1.5"
                      aria-label={`Remove case ${index + 1}`}
                      onClick={() => removeBatteryCase(testCase.id)}
                      disabled={batteryCases.length <= 1}
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </Button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label htmlFor={`battery-inputs-${testCase.id}`} className="text-xs font-medium text-muted-foreground">
                        Inputs
                      </label>
                      <Textarea
                        id={`battery-inputs-${testCase.id}`}
                        value={testCase.inputs}
                        onChange={(event) => updateBatteryCase(testCase.id, { inputs: event.target.value })}
                        spellCheck={false}
                        className="min-h-[5rem] font-mono text-xs"
                        placeholder="One value per line"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor={`battery-expected-${testCase.id}`} className="text-xs font-medium text-muted-foreground">
                        Expected output
                      </label>
                      <Textarea
                        id={`battery-expected-${testCase.id}`}
                        value={testCase.expected}
                        onChange={(event) => updateBatteryCase(testCase.id, { expected: event.target.value })}
                        spellCheck={false}
                        className="min-h-[5rem] font-mono text-xs"
                        placeholder="One output line per line"
                      />
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="outline" size="sm" className="gap-1.5" onClick={addBatteryCase}>
                  <Plus className="h-3.5 w-3.5" /> Add case
                </Button>
                <Button type="button" size="sm" className="gap-1.5" onClick={runCases}>
                  <Play className="h-3.5 w-3.5" /> Run all cases
                </Button>
              </div>

              {exam && (
                <div
                  className="rounded-lg border border-border/60 bg-muted/30 p-3"
                  aria-live="polite"
                  aria-label="Teacher mark"
                >
                  <p className="text-sm font-semibold">Teacher mark: {exam.headline}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{exam.detail}</p>
                </div>
              )}

              {battery && (
                <div className="space-y-3" aria-live="polite" aria-label="Test case results">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium">
                      {battery.passed} of {battery.results.length} test case{battery.results.length === 1 ? "" : "s"} pass
                    </p>
                    <Badge variant={battery.ok ? "secondary" : "destructive"}>
                      {battery.ok ? "All pass" : `${battery.failed} fail`}
                    </Badge>
                  </div>
                  {battery.message && <p className="text-sm text-muted-foreground">{battery.message}</p>}
                  <div className="space-y-2">
                    {battery.results.map((caseResult) => (
                      <div
                        key={caseResult.id}
                        className={cn(
                          "rounded-lg border p-3",
                          caseResult.ok
                            ? "border-emerald-500/40 bg-emerald-500/5"
                            : "border-destructive/40 bg-destructive/5",
                        )}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="flex items-center gap-1.5 text-sm font-medium">
                            {caseResult.ok ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            ) : (
                              <XCircle className="h-4 w-4 text-destructive" />
                            )}
                            {caseResult.name}
                          </p>
                          <Badge variant={caseResult.ok ? "secondary" : "destructive"}>
                            {caseResult.ok ? "PASS" : "FAIL"}
                          </Badge>
                        </div>
                        {caseResult.error && (
                          <p role="alert" className="mt-2 text-sm text-destructive">
                            Error{caseResult.error.line ? ` on line ${caseResult.error.line}` : ""}:{" "}
                            {caseResult.error.message}
                            {caseResult.error.hint ? ` ${caseResult.error.hint}` : ""}
                          </p>
                        )}
                        <div className="mt-2 grid gap-2 sm:grid-cols-2">
                          <div>
                            <p className="text-[12px] md:text-[11px] font-semibold uppercase tracking-wide text-muted-foreground/70">
                              Expected
                            </p>
                            <pre className="mt-1 max-h-32 overflow-auto rounded bg-background/60 p-2 font-mono text-xs whitespace-pre-wrap break-words">
                              {caseResult.expected.length === 0 ? "(no output)" : caseResult.expected.join("\n")}
                            </pre>
                          </div>
                          <div>
                            <p className="text-[12px] md:text-[11px] font-semibold uppercase tracking-wide text-muted-foreground/70">
                              Actual
                            </p>
                            <pre className="mt-1 max-h-32 overflow-auto rounded bg-background/60 p-2 font-mono text-xs whitespace-pre-wrap break-words">
                              {caseResult.actual.length === 0 ? "(no output)" : caseResult.actual.join("\n")}
                            </pre>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reference" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">What you can write</CardTitle>
              <CardDescription>
                The constructs the interpreter understands, grouped by the level that introduces them.
                Field names, values and conditions below are examples, not fixed.
                Press <span className="font-medium text-foreground">Format</span> above the editor to
                reindent a program — it changes whitespace only, never what the program does.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {LEVELS.map((id) => (
                <div key={id} className="space-y-2">
                  <h3 className="flex items-center gap-2 text-sm font-semibold">
                    <Badge variant="outline" className="font-mono text-[11px] md:text-[10px]">
                      {LEVEL_INFO[id].label} {LEVEL_INFO[id].codes}
                    </Badge>
                    <span className="text-muted-foreground">{LEVEL_INFO[id].adds}</span>
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <tbody>
                        {REFERENCE.filter((row) => row.level === id).map((row) => (
                          <tr key={row.syntax} className="border-t border-border/40 align-top">
                            <td className="w-1/2 break-words py-1.5 pr-4 font-mono text-[12px] text-primary">
                              {row.syntax}
                            </td>
                            <td className="py-1.5 text-muted-foreground">{row.meaning}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="limits" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">What it deliberately does not do</CardTitle>
              <CardDescription>
                Being explicit about the edges is more useful than a claim of completeness: these are
                the places the lab differs from the guide on purpose, or has not caught up yet.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">No CLASS blocks.</span> The 9618 guide
                defines no class syntax, so object-oriented questions stay conceptual rather than
                being taught syntax the board never prints.
              </p>
              <p>
                <span className="font-medium text-foreground">Files are in memory.</span> They last
                for the browser session and are never uploaded — nothing leaves the tab.
              </p>
              <p>
                <span className="font-medium text-foreground">INPUT reads the Inputs panel</span> in
                order, converting to the declared type. It does not prompt inside the output.
              </p>
              <p>
                <span className="font-medium text-foreground">A run is capped</span> at 200,000
                statements and 200 nested calls, so an endless loop reports itself instead of
                freezing the tab. Output, strings and arrays have separate safety caps, far above
                any exam answer, for the same reason.
              </p>
              <p>
                <span className="font-medium text-foreground">Two things are strict on purpose:</span>
                a condition must be BOOLEAN, and a REAL assigned to an INTEGER variable is refused
                rather than truncated — those are the mistakes that cost marks.
              </p>
              <p>
                Anything else that looks wrong is worth reporting: the button at the top of the page
                opens the feedback form with your program attached.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
