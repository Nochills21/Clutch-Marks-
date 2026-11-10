import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { STALE_FOCUS_HOURS, activeMinutes, pausedLabel } from "./focusSession";

const at = (iso: string) => Date.parse(iso);

describe("focus session pause/resume elapsed time", () => {
  it("sets a forgotten session aside after a generous 12-hour window", () => {
    expect(STALE_FOCUS_HOURS).toBe(12);
  });

  it("keeps the card copy in sync with the database cutoff", () => {
    const migration = readFileSync(
      "supabase/migrations/20261109200000_stale_focus_sessions.sql",
      "utf8",
    );
    expect(migration).toContain(`interval '${STALE_FOCUS_HOURS} hours'`);
  });

  it("keeps the paused total and adds only active time after resuming", () => {
    const resumed = {
      // The server banks the first 20 active minutes and resets started_at
      // when the student resumes, so the 40-minute pause is not counted.
      started_at: "2026-11-09T11:00:00.000Z",
      elapsed_seconds: 20 * 60,
    };

    expect(pausedLabel(resumed.elapsed_seconds)).toBe("20 minutes done");
    expect(activeMinutes(resumed, at("2026-11-09T11:00:00.000Z"))).toBe(20);
    expect(activeMinutes(resumed, at("2026-11-09T11:05:00.000Z"))).toBe(25);
  });

  it("keeps the migration's pause and resume arithmetic intact", () => {
    const migration = readFileSync(
      "supabase/migrations/20261109180000_resumable_focus_sessions.sql",
      "utf8",
    );

    const start = migration.indexOf("create or replace function public.start_study_session");
    const finish = migration.indexOf("create or replace function public.finish_study_session");
    const resume = migration.indexOf("create or replace function public.resume_study_session");
    const resumeEnd = migration.indexOf(
      "revoke all on function public.resume_study_session",
      resume,
    );

    expect(start).toBeGreaterThanOrEqual(0);
    expect(finish).toBeGreaterThan(start);
    expect(resume).toBeGreaterThan(finish);
    expect(resumeEnd).toBeGreaterThan(resume);

    expect(migration.slice(start, finish)).toMatch(
      /elapsed_seconds = elapsed_seconds\s*\+\s*greatest/,
    );
    expect(migration.slice(finish, resume)).toMatch(
      /elapsed_seconds = elapsed_seconds\s*\+\s*case/,
    );

    const resumeBody = migration.slice(resume, resumeEnd);
    expect(resumeBody).toContain("started_at = now()");
    expect(resumeBody).toContain("ended_at = null");
    expect(resumeBody).not.toMatch(/elapsed_seconds\s*=/);
  });
});
