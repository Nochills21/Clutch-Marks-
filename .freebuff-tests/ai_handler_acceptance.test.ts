// Deno acceptance test for the real ai-correction handler.
//
// The external model and Supabase are stubbed at the network edge, so the code
// under test is the actual handler: auth, plan gate, request validation, rate
// limiting, model-call parsing, checklist normalisation and the response.
// Run with:
//   npx --yes deno test --allow-all .freebuff-tests/ai_handler_acceptance.test.ts
//
// The two claims this test locks down:
//   1. a malformed request does not consume an hourly marking slot;
//   2. a PASS with no quotation from the script is not awarded.
const encoder = new TextEncoder();

function jsonResponse(value: unknown, status = 200): Response {
  return new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function requestInfo(input: RequestInfo | URL, init?: RequestInit): { url: string; method: string; body: string } {
  const request = input instanceof Request ? input : new Request(input, init);
  return {
    url: request.url,
    method: request.method,
    body: request.method === "GET" ? "" : request.body ? "<stream>" : "",
  };
}

Deno.test("ai-correction handler: invalid request does not spend a marking slot", async () => {
  Deno.env.set("SUPABASE_URL", "https://mock.supabase.co");
  Deno.env.set("SUPABASE_ANON_KEY", "test-anon");
  Deno.env.set("SUPABASE_SERVICE_ROLE_KEY", "test-service");
  Deno.env.set("AI_PROVIDER", "gemini");
  Deno.env.set("GEMINI_API_KEY", "test-gemini");
  Deno.env.set("AI_CORRECTION_IMPORT_ONLY", "1");

  let rateLimitCalls = 0;
  let modelCalls = 0;
  let rateAllowed = true;
  let modelMode: "ok" | "quota" = "ok";

  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const { url, method } = requestInfo(input, init);
    if (url.includes("/auth/v1/user")) {
      return jsonResponse({ id: "user-1", email: "student@example.test" });
    }
    if (url.includes("/rest/v1/user_roles")) {
      return jsonResponse([{ role: "student", is_approved: true }]);
    }
    if (url.includes("/rest/v1/rpc/has_active_plan")) {
      return jsonResponse(true);
    }
    if (url.includes("/rest/v1/rpc/consume_rate_limit")) {
      rateLimitCalls += 1;
      return jsonResponse([{ allowed: rateAllowed, retry_after: rateAllowed ? 3600 : 900 }]);
    }
    if (url.includes("/rest/v1/ai_audit_log") || url.includes("/rest/v1/ai_correction")) {
      return new Response(null, { status: method === "POST" ? 201 : 200 });
    }
    if (url.includes("/rest/v1/past_papers")) {
      return jsonResponse([]);
    }
    if (url.includes("generativelanguage.googleapis.com")) {
      modelCalls += 1;
      const rawBody = input instanceof Request ? await input.clone().text() : String(init?.body ?? "");
      const payload = JSON.parse(rawBody);
      if (payload?.generationConfig?.temperature !== 0) {
        throw new Error(`marking temperature must be 0, got ${payload?.generationConfig?.temperature}`);
      }
      if (modelMode === "quota") return jsonResponse({ error: { message: "quota" } }, 429);
      const question = {
        question: "Solve 2x = 8.",
        original_answer: "2x = 8, so x = 4",
        correct_answer: "x = 4",
        marks_earned: 2,
        total_marks: 2,
        feedback: "Correct division; state the final value.",
        grade: 100,
        comment: "Full marks from the model; one point has no quotation.",
        mark_points: [
          { point: "M1 — divides by 2", verdict: "PASS", evidence: "2x = 8" },
          // No quotation: the prompt says this cannot be a PASS.
          { point: "A1 — x = 4", verdict: "PASS", evidence: "   " },
        ],
      };
      return jsonResponse({
        candidates: [{ content: { parts: [{ text: JSON.stringify([question]) }] } }],
      });
    }
    throw new Error(`unexpected fetch in handler test: ${method} ${url}`);
  }) as typeof fetch;

  try {
    const { handler } = await import("../supabase/functions/ai-correction/index.ts");

    const validRequest = () =>
      new Request("http://localhost/functions/v1/ai-correction", {
        method: "POST",
        headers: { Authorization: "Bearer test-token", "Content-Type": "application/json" },
        body: JSON.stringify({
          paper: "Q1 (2 marks): Solve 2x = 8. Show your working.\nAnswer: 2x = 8, so x = 4.",
          paperRef: { title: "Handler acceptance paper" },
        }),
      });
    const validResponse = await handler(validRequest());
    const validBody = await validResponse.json();

    if (validResponse.status !== 200) {
      throw new Error(`expected 200, got ${validResponse.status}: ${JSON.stringify(validBody)}`);
    }
    if (rateLimitCalls !== 1 || modelCalls !== 1) {
      throw new Error(`expected one rate-limit and one model call, got ${rateLimitCalls}/${modelCalls}`);
    }
    const points = validBody.corrected_papers?.[0]?.mark_points ?? [];
    if (points.length !== 2) throw new Error(`expected 2 mark points, got ${points.length}`);
    if (points[0].verdict !== "PASS") throw new Error("quoted PASS was not preserved");
    if (points[1].verdict !== "MISS") {
      throw new Error(`unquoted PASS was awarded: ${JSON.stringify(points[1])}`);
    }
    if (validBody.total_earned !== 1 || validBody.total_possible !== 2) {
      throw new Error(`unexpected totals ${validBody.total_earned}/${validBody.total_possible}`);
    }

    const empty = new Request("http://localhost/functions/v1/ai-correction", {
      method: "POST",
      headers: { Authorization: "Bearer test-token", "Content-Type": "application/json" },
      body: "{}",
    });
    const emptyResponse = await handler(empty);
    if (emptyResponse.status !== 400) {
      throw new Error(`expected 400 for empty request, got ${emptyResponse.status}`);
    }
    if (rateLimitCalls !== 1) {
      throw new Error(`empty request consumed a marking slot (${rateLimitCalls} rate-limit calls)`);
    }

    rateAllowed = false;
    const limited = await handler(validRequest());
    const limitedBody = await limited.json();
    if (limited.status !== 429 || limitedBody.code !== "rate_limited") {
      throw new Error(`limit did not degrade to 429: ${limited.status} ${JSON.stringify(limitedBody)}`);
    }
    if (modelCalls !== 1) throw new Error("rate-limited request reached the model");

    rateAllowed = true;
    modelMode = "quota";
    const quota = await handler(validRequest());
    const quotaBody = await quota.json();
    if (quota.status !== 503 || quotaBody.code !== "ai_busy") {
      throw new Error(`provider quota did not degrade to 503 ai_busy: ${quota.status} ${JSON.stringify(quotaBody)}`);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});
