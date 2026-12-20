// The review console end to end in jsdom: it lists rows of the chosen status,
// offers only the moves the database accepts, asks before a student-visible
// move, and sends exactly one `set_content_status` call per row.
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type Row = Record<string, unknown>;

const mocks = vi.hoisted(() => ({
  rows: [] as Row[],
  rpc: vi.fn(),
  toast: vi.fn(),
  lastStatusFilter: null as string | null,
}));

vi.mock("@/hooks/useToast", () => ({ useToast: () => ({ toast: mocks.toast }) }));
vi.mock("@/components/SEOHead", () => ({ SEOHead: () => null }));

// A chainable stand-in for the PostgREST builder: every filter returns the
// builder, and awaiting it answers with the rows of the requested status.
vi.mock("@/integrations/supabase/client", () => {
  const builder = (opts: { head?: boolean }) => {
    let status: string | null = null;
    const b: Record<string, unknown> = {};
    const self = () => b;
    for (const m of ["order", "range", "or", "ilike", "select"]) b[m] = self;
    b.eq = (col: string, val: string) => {
      if (col === "status") { status = val; mocks.lastStatusFilter = val; }
      return b;
    };
    b.then = (resolve: (v: unknown) => void) => {
      const rows = mocks.rows.filter((r) => !status || r.status === status);
      resolve(opts.head ? { count: rows.length, error: null } : { data: rows, count: rows.length, error: null });
    };
    return b;
  };
  return {
    supabase: {
      from: () => ({
        select: (_cols: string, opts: { head?: boolean } = {}) => builder(opts),
      }),
      rpc: (fn: string, args: unknown) => {
        mocks.rpc(fn, args);
        return Promise.resolve({ data: null, error: null });
      },
    },
  };
});

import AdminReview from "../../../src/pages/admin/AdminReview";

const note = (id: string, title: string, status: string): Row => ({
  id, title, status, updated_at: "2026-12-19T10:00:00Z", submitted_at: null, review_notes: null,
  topics: { name: "Kinematics" },
});

const renderPage = () => render(<MemoryRouter><AdminReview /></MemoryRouter>);

describe("AdminReview", () => {
  beforeEach(() => {
    mocks.rpc.mockClear();
    mocks.toast.mockClear();
    mocks.rows = [
      note("n1", "Motion graphs", "approved"),
      note("n2", "Equations of motion", "approved"),
      note("n3", "Projectiles", "under_review"),
      note("n4", "Momentum", "draft"),
    ];
  });
  afterEach(cleanup);

  it("opens on the review queue and counts every status", async () => {
    renderPage();
    expect(await screen.findByText("Projectiles")).toBeTruthy();
    expect(screen.queryByText("Motion graphs")).toBeNull();
    const tabs = screen.getByRole("tablist", { name: "Status" });
    await waitFor(() => expect(within(tabs).getByRole("tab", { name: /2\s*Approved/ })).toBeTruthy());
  });

  it("never offers Publish on a row under review", async () => {
    renderPage();
    await screen.findByText("Projectiles");
    expect(screen.queryByRole("button", { name: "Publish to students" })).toBeNull();
    expect(screen.getByRole("button", { name: "Approve" })).toBeTruthy();
  });

  it("asks before publishing, then sends one call per selected row", async () => {
    renderPage();
    await screen.findByText("Projectiles");
    fireEvent.click(screen.getByRole("tab", { name: /Approved/ }));
    await screen.findByText("Motion graphs");

    fireEvent.click(screen.getByRole("checkbox", { name: "Select all on this page" }));
    const bulk = await screen.findAllByRole("button", { name: "Publish to students" });
    fireEvent.click(bulk[0]);

    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText(/Students will see this content/)).toBeTruthy();
    expect(mocks.rpc).not.toHaveBeenCalled();

    fireEvent.change(within(dialog).getByLabelText("Review note"), { target: { value: "Checked against 9702 2.1" } });
    fireEvent.click(within(dialog).getByRole("button", { name: "Publish to students" }));

    await waitFor(() => expect(mocks.rpc).toHaveBeenCalledTimes(2));
    expect(mocks.rpc).toHaveBeenCalledWith("set_content_status", {
      _entity: "study_materials", _id: "n1", _to: "published", _note: "Checked against 9702 2.1",
    });
    expect(mocks.rpc).toHaveBeenCalledWith("set_content_status", {
      _entity: "study_materials", _id: "n2", _to: "published", _note: "Checked against 9702 2.1",
    });
  });

  it("cancelling the dialog changes nothing", async () => {
    renderPage();
    await screen.findByText("Projectiles");
    fireEvent.click(screen.getByRole("tab", { name: /Approved/ }));
    await screen.findByText("Motion graphs");
    fireEvent.click(screen.getAllByRole("button", { name: "Publish to students" })[0]);
    const dialog = await screen.findByRole("dialog");
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
});
