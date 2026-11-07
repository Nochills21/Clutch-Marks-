// Security signals: the trail an attack leaves, read from the tables that
// already record it.
//
// The point is that none of this needed new instrumentation. `rate_limit_events`
// holds every charge of every budget, `quiz_attempts` every graded submission,
// `email_suppressions` every bounce and complaint, `admin_audit_log` every
// privileged action, and `auth.users.created_at` every account. They were being
// written and never read, so an extraction attempt was inferable but not
// visible. This page reads them live, the same way /admin/content-integrity
// reads the content tables — a stale "all clear" would be worse than no panel.
//
// It is a prompt to look, not a verdict: a launch day is a signup spike, and a
// student cramming is a quiz-volume spike. Only the combination — one account
// maxing `quiz_grade` while `practice_check` runs at four calls per question —
// is the shape of the bulk answer-key extraction the limits were added for.
import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { SEOHead } from "@/components/SEOHead";
import { QueryError } from "@/components/QueryError";
import { useLoadFailure } from "@/hooks/useLoadFailure";
import { format } from "date-fns";
import { Activity, AlertTriangle, CheckCircle2, Gauge, MailX, PenLine, RefreshCw, ShieldCheck, Users } from "lucide-react";

type Signal = {
  section: string;
  label: string;
  detail: string | null;
  metric: number;
  severity: string;
};

const SECTIONS: Array<{
  key: string;
  title: string;
  blurb: string;
  label: string;
  icon: typeof Users;
}> = [
  {
    key: "signup",
    title: "Signups per hour",
    label: "Hour",
    icon: Users,
    blurb:
      "Accounts created in the last 24 hours. Twenty in one hour is flagged — that is a launch day or a script, and the domains tell you which.",
  },
  {
    key: "throttle",
    title: "Throttled actions",
    label: "Account",
    icon: Gauge,
    blurb:
      "Who has spent a per-account budget in the last 24 hours. An outlier on quiz_grade or practice_check is the shape of bulk answer extraction.",
  },
  {
    key: "grading",
    title: "Quiz submissions",
    label: "Account",
    icon: PenLine,
    blurb:
      "Graded submissions per account. Every quiz reveals its own answers, so the volume here is the extraction signal, not the count of correct answers.",
  },
  {
    key: "email",
    title: "Email suppressions",
    label: "Reason",
    icon: MailX,
    blurb:
      "Bounced and complained addresses over seven days. A spike usually means accounts were made with addresses nobody owns.",
  },
  {
    key: "audit",
    title: "Privileged actions",
    label: "Action",
    icon: Activity,
    blurb:
      "Admin actions over seven days, by kind. An action you did not expect to see is the reason this is on the page.",
  },
];

export default function AdminSecurity() {
  const [rows, setRows] = useState<Signal[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkedAt, setCheckedAt] = useState<Date | null>(null);
  const { failure, report, clear } = useLoadFailure("the security report");

  const load = useCallback(async () => {
    setLoading(true);
    clear();
    const { data, error } = await supabase.rpc("security_signals");
    // A failed read must not look like an empty trail.
    if (error) {
      report(error);
      setRows([]);
      setCheckedAt(null);
      setLoading(false);
      return;
    }
    setRows((data ?? []) as Signal[]);
    setCheckedAt(new Date());
    setLoading(false);
  }, [clear, report]);

  useEffect(() => { load(); }, [load]);

  const bySection = useMemo(() => {
    const map = new Map<string, Signal[]>();
    for (const row of rows) {
      const list = map.get(row.section) ?? [];
      list.push(row);
      map.set(row.section, list);
    }
    return map;
  }, [rows]);

  const totals = useMemo(() => {
    const sum = (key: string) =>
      (bySection.get(key) ?? []).reduce((n, r) => n + Number(r.metric ?? 0), 0);
    return {
      signups: sum("signup"),
      throttled: sum("throttle"),
      graded: sum("grading"),
      adminActions: sum("audit"),
      warnings: rows.filter((r) => r.severity === "warn").length,
    };
  }, [bySection, rows]);

  const kpis = [
    { label: "Accounts created", value: totals.signups, hint: "last 24 h" },
    { label: "Throttled actions", value: totals.throttled, hint: "last 24 h" },
    { label: "Quiz submissions", value: totals.graded, hint: "last 24 h" },
    { label: "Privileged actions", value: totals.adminActions, hint: "last 7 d" },
  ];

  return (
    <div className="space-y-6">
      <SEOHead
        title="Security signals — Admin Console"
        description="Signups per hour, throttled budgets, grading volume, email suppressions and privileged actions — recomputed live from the database."
        path="/admin/security"
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-primary" /> Security signals
          </h1>
          <p className="text-muted-foreground">
            Read live from the tables the app already writes, so an attempt to extract
            content in bulk shows up here instead of being inferred later.{" "}
            {checkedAt && `Last checked ${format(checkedAt, "MMM d, HH:mm")}.`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={totals.warnings > 0 ? "destructive" : "secondary"} className="gap-1">
            {totals.warnings > 0
              ? <AlertTriangle className="h-3 w-3" />
              : <CheckCircle2 className="h-3 w-3" />}
            {totals.warnings > 0
              ? `${totals.warnings} to look at`
              : "Nothing flagged"}
          </Badge>
          <Button variant="outline" size="sm" className="gap-2" onClick={load} disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Re-check
          </Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label}>
            <CardContent className="p-4">
              <p className="text-2xl font-bold leading-none">{k.value}</p>
              <p className="mt-1 text-xs font-medium">{k.label}</p>
              <p className="text-xs text-muted-foreground">{k.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {loading ? (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => <Skeleton key={i} className="h-12 rounded-xl" />)}
        </div>
      ) : failure ? (
        <QueryError message={failure} onRetry={load} />
      ) : (
        SECTIONS.map((section) => {
          const items = bySection.get(section.key) ?? [];
          const Icon = section.icon;
          return (
            <Card key={section.key}>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Icon className="h-4 w-4 text-primary" /> {section.title}
                </CardTitle>
                <p className="text-xs text-muted-foreground">{section.blurb}</p>
              </CardHeader>
              <CardContent className="p-0">
                {items.length === 0 ? (
                  <p className="px-4 pb-4 text-sm text-muted-foreground">
                    Nothing recorded in this window.
                  </p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{section.label}</TableHead>
                        <TableHead className="hidden sm:table-cell">Detail</TableHead>
                        <TableHead className="text-right">Count</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {items.map((row, i) => (
                        <TableRow key={`${section.key}-${row.label}-${i}`}>
                          <TableCell className="font-medium">
                            <span className="flex items-center gap-2">
                              {row.severity === "warn" && (
                                <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                              )}
                              {row.label}
                            </span>
                          </TableCell>
                          <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                            {row.detail ?? "—"}
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm">{row.metric}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          );
        })
      )}

      <Card className="border-dashed">
        <CardContent className="py-4 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">What this cannot see: </span>
          reads that were allowed but never hit a budget, anything done with a
          service-role credential, and requests the platform rejected before the
          database (gateway 401s, Vercel's bot challenge). It also cannot tell a
          determined student from a curious one — it tells you where to look.
        </CardContent>
      </Card>
    </div>
  );
}
