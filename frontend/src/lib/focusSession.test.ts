import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  HEARTBEAT_MINUTES,
  HEARTBEAT_MS,
  STALE_FOCUS_HOURS,
  activeMinutes,
  pausedLabel,
  pausedSessionIsCurrent,
} from "./focusSession";

const HEARTBEAT_MIGRATION = "supabase/migrations/20261110190000_focus_session_heartbeat.sql";
const read = (file: string) => readFileSync(file, "utf8");

const at = (iso: string) => Date.parse(iso);

describe("paused sessions offered by the summary", () => {
  const now = at("2026-11-11T12:00:00.000Z");

  it("keeps a recently paused session resumable", () => {
    expect(
      pausedSessionIsCurrent(
        { started_at: "2026-11-11T10:00:00.000Z", elapsed_seconds: 10 * 60 },
        now,
      ),
    ).toBe(true);
  });

  it("drops a session set aside before the sweep window", () => {
    // The row the dock was offering: paused on 9 November, surfaced again two
    // days later because the summary picks the newest set-aside row by age.
    expect(
      pausedSessionIsCurrent(
        { started_at: "2026-11-09T15:36:41.000Z", elapsed_seconds: 198 },
        now,
      ),
    ).toBe(false);
    expect(
      pausedSessionIsCurrent(
        { started_at: "2026-11-10T23:59:00.000Z", elapsed_seconds: 0 },
        now,
      ),
    ).toBe(false);
  });

  it("treats a missing timestamp as not current", () => {
    expect(pausedSessionIsCurrent({ started_at: "not-a-date", elapsed_seconds: 0 }, now)).toBe(false);
  });
});

describe("focus session pause/resume elapsed time", () => {
  it("sets a forgotten session aside after a generous 12-hour window", () => {
    expect(STALE_FOCUS_HOURS).toBe(12);
  });

  it("keeps the card copy in sync with the database cutoff", () => {
    expect(read(HEARTBEAT_MIGRATION)).toContain(`interval '${STALE_FOCUS_HOURS} hours'`);
  });

  it("measures staleness from the last sign of life, not from started_at", () => {
    // The whole point of the heartbeat: a session being worked in must not be
    // retired because it began long ago. If this regex ever stops matching, the
    // sweep went back to measuring age.
    const migration = read(HEARTBEAT_MIGRATION);
    const sweep = migration.slice(
      migration.indexOf("create or replace function public.set_aside_stale_study_sessions"),
      migration.indexOf("create or replace function public.start_study_session"),
    );
    expect(sweep).toMatch(
      new RegExp(`coalesce\\(last_activity_at, started_at\\)\\s*<=\\s*now\\(\\) - interval '${STALE_FOCUS_HOURS} hours'`),
    );
    expect(sweep).not.toMatch(/and started_at <= now\(\) - interval/);
  });

  it("moves the activity clock when a session starts and when it resumes", () => {
    const migration = read(HEARTBEAT_MIGRATION);
    const start = migration.slice(
      migration.indexOf("function public.start_study_session"),
      migration.indexOf("function public.resume_study_session"),
    );
    const resume = migration.slice(migration.indexOf("function public.resume_study_session"));
    expect(start).toContain("last_activity_at");
    expect(resume).toMatch(/set status = 'active',\s*started_at = now\(\),\s*last_activity_at = now\(\)/);
  });

  it("keeps the heartbeat signed-in only and limited to one's own active row", () => {
    const migration = read(HEARTBEAT_MIGRATION);
    const heartbeat = migration.slice(
      migration.indexOf("function public.heartbeat_study_session"),
      migration.indexOf("function public.set_aside_stale_study_sessions"),
    );
    expect(heartbeat).toContain("auth.uid()");
    expect(heartbeat).toMatch(/where user_id = _uid\s*and status = 'active'/);
    expect(migration).toContain(
      "revoke all on function public.heartbeat_study_session() from public, anon",
    );
    expect(migration).toContain(
      "grant execute on function public.heartbeat_study_session() to authenticated",
    );
  });

  it("pings far more often than the window it protects", () => {
    const windowMinutes = STALE_FOCUS_HOURS * 60;
    expect(HEARTBEAT_MINUTES).toBeGreaterThan(0);
    expect(HEARTBEAT_MS).toBe(HEARTBEAT_MINUTES * 60_000);
    // At least 24 heartbeats fit in the window, so missing one is never enough
    // to make a session look abandoned.
    expect(windowMinutes / HEARTBEAT_MINUTES).toBeGreaterThanOrEqual(24);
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
