import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  CONTENT_STATUSES,
  LIFECYCLE_ENTITIES,
  allowedTransitions,
  isStudentVisible,
  type ContentStatus,
} from "./contentLifecycle";

const targets = (from: ContentStatus, role: "admin" | "reviewer" | "editor", own = false) =>
  allowedTransitions(from, role, own).map((t) => t.to);

describe("allowedTransitions mirrors set_content_status", () => {
  it("never lets a draft jump straight to published", () => {
    for (const role of ["admin", "reviewer", "editor"] as const) {
      expect(targets("draft", role)).not.toContain("published");
      expect(targets("under_review", role)).not.toContain("published");
    }
  });

  it("only an admin publishes, unpublishes or archives", () => {
    expect(targets("approved", "admin")).toContain("published");
    expect(targets("approved", "reviewer")).not.toContain("published");
    expect(targets("published", "admin")).toEqual(["unpublished", "archived"]);
    expect(targets("published", "reviewer")).toEqual([]);
    expect(targets("draft", "editor")).not.toContain("archived");
  });

  it("a reviewer cannot approve their own submission; an admin can", () => {
    expect(targets("under_review", "reviewer", true)).not.toContain("approved");
    expect(targets("under_review", "reviewer", false)).toContain("approved");
    expect(targets("under_review", "admin", true)).toContain("approved");
  });

  it("asks before every move that changes what students see", () => {
    for (const from of CONTENT_STATUSES) {
      for (const t of allowedTransitions(from, "admin")) {
        const studentFacing = isStudentVisible(t.to) || isStudentVisible(from) || t.to === "archived";
        if (studentFacing) expect(t.confirm, `${from} -> ${t.to}`).toBe(true);
      }
    }
  });

  it("offers nothing the database transition table refuses", () => {
    // Every pair the console offers must appear as a `when cur = … and _to = …`
    // branch (or the archive branch) in the migration that defines the rules.
    const sql = readFileSync(
      resolve(__dirname, "../../../supabase/migrations/20261219100200_content_review_workflow.sql"),
      "utf8",
    );
    for (const from of CONTENT_STATUSES) {
      for (const { to } of allowedTransitions(from, "admin")) {
        if (to === "archived") continue;
        const branch = new RegExp(`cur = '${from}'\\s+and _to = '${to}'`);
        expect(sql, `${from} -> ${to}`).toMatch(branch);
      }
    }
  });

  it("lists the same tables as lifecycle_tables()", () => {
    const sql = readFileSync(
      resolve(__dirname, "../../../supabase/migrations/20261219100300_official_specifications.sql"),
      "utf8",
    );
    const body = sql.slice(sql.indexOf("function public.lifecycle_tables()"));
    const listed = [...body.slice(0, body.indexOf("$$;")).matchAll(/'([a-z_]+)'/g)].map((m) => m[1]);
    expect([...listed].sort()).toEqual([...LIFECYCLE_ENTITIES].sort());
  });
});
