import { describe, expect, it } from "vitest";
import { fetchAllTopicQuestions, TOPIC_QUESTION_PAGE_SIZE } from "./topicQuizQuestions";

function pagedSource(total: number, pageSize = TOPIC_QUESTION_PAGE_SIZE) {
  const calls: Array<{ limit: number; offset: number }> = [];
  const fetchPage = async (limit: number, offset: number) => {
    calls.push({ limit, offset });
    const count = Math.max(0, Math.min(limit, total - offset));
    return {
      data: Array.from({ length: count }, (_, i) => ({ id: offset + i })),
      error: null,
    };
  };
  return { calls, fetchPage };
}

describe("fetchAllTopicQuestions", () => {
  it("keeps the tail of a bank larger than one page", async () => {
    const { calls, fetchPage } = pagedSource(451);
    const rows = await fetchAllTopicQuestions<{ id: number }>(fetchPage);

    expect(rows).toHaveLength(451);
    expect(new Set(rows.map((r) => r.id)).size).toBe(451);
    expect(calls).toEqual([
      { limit: 200, offset: 0 },
      { limit: 200, offset: 200 },
      { limit: 200, offset: 400 },
    ]);
  });

  it("stops after one short page when the bank fits", async () => {
    const { calls, fetchPage } = pagedSource(37);
    const rows = await fetchAllTopicQuestions<{ id: number }>(fetchPage);

    expect(rows).toHaveLength(37);
    expect(calls).toEqual([{ limit: 200, offset: 0 }]);
  });

  it("asks once more when the last page is exactly full", async () => {
    const { calls, fetchPage } = pagedSource(200);
    const rows = await fetchAllTopicQuestions<{ id: number }>(fetchPage);

    expect(rows).toHaveLength(200);
    expect(calls).toEqual([
      { limit: 200, offset: 0 },
      { limit: 200, offset: 200 },
    ]);
  });

  it("throws the RPC's message instead of returning a partial bank", async () => {
    const calls: number[] = [];
    const fetchPage = async (_limit: number, offset: number) => {
      calls.push(offset);
      // A full first page is what forces the second request that fails.
      if (offset === 0) return { data: Array.from({ length: 200 }, (_, i) => ({ id: i })), error: null };
      return { data: null, error: { message: "permission denied for function browse_questions" } };
    };

    await expect(fetchAllTopicQuestions(fetchPage)).rejects.toThrow(
      "permission denied for function browse_questions",
    );
    expect(calls).toEqual([0, 200]);
  });

  it("refuses to loop forever on a server that ignores the offset", async () => {
    let calls = 0;
    const fetchPage = async (limit: number) => {
      calls += 1;
      return { data: Array.from({ length: limit }, (_, i) => ({ id: i })), error: null };
    };

    await expect(fetchAllTopicQuestions(fetchPage, 2)).rejects.toThrow("larger than 200 questions");
    expect(calls).toBe(100);
  });
});
