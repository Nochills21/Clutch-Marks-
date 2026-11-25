// Loads a topic's whole question bank, one page at a time.
//
// `browse_questions` clamps `_limit` to 200, and the quiz page used to send
// exactly 200 with no `_offset`. A bank larger than that silently lost its tail:
// the page said "200 questions", showed 200, and the rest never existed as far
// as the student or the marking was concerned. Paging is the only way to know
// the real count, because the RPC returns rows, not a total.

/** The RPC's own hard ceiling: `LIMIT GREATEST(1, LEAST(_limit, 200))`. */
export const TOPIC_QUESTION_PAGE_SIZE = 200;

/**
 * A guard against a broken response that keeps claiming a full page. At 100
 * pages this is 20,000 questions — far beyond any topic bank — and hitting it
 * throws rather than returning a partial list, because a silently truncated
 * bank is the bug this module exists to remove.
 */
const MAX_PAGES = 100;

interface PageResult<T> {
  data: unknown;
  error: { message: string } | null;
}

/**
 * Fetch every page until one comes back short.
 *
 * `fetchPage` takes the RPC's limit and offset, not a page number, so the page
 * size can never drift between the two call sites.
 */
export async function fetchAllTopicQuestions<T>(
  fetchPage: (limit: number, offset: number) => PromiseLike<PageResult<T>>,
  pageSize = TOPIC_QUESTION_PAGE_SIZE,
): Promise<T[]> {
  const rows: T[] = [];
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const { data, error } = await fetchPage(pageSize, page * pageSize);
    if (error) throw new Error(error.message);
    const batch = (data ?? []) as T[];
    rows.push(...batch);
    if (batch.length < pageSize) return rows;
  }
  throw new Error(
    `This question bank is larger than ${MAX_PAGES * pageSize} questions and could not be loaded in full.`,
  );
}
