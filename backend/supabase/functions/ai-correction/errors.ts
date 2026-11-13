// Errors from the marking providers, classified once.
//
// The worker catches a thrown provider error and has to decide whether the
// student should retry (the provider was busy) or report a genuine failure.
// Keeping the rule here makes that decision testable without booting the
// Deno worker or calling a model.

/**
 * A provider-side capacity failure: quota, overload, upstream 5xx.
 *
 * These are worth telling the student to retry. A malformed request, a missing
 * key, or an unreadable mark scheme is not.
 */
export function isAiCapacityError(message: string): boolean {
  return /\b(429|500|502|503|504)\b|daily free allocation|neurons|high demand|overloaded|temporarily unavailable|\bUNAVAILABLE\b|at capacity/i
    .test(message);
}

/**
 * Whether Gemini's status is a transient provider failure worth retrying.
 *
 * 429 is a quota refusal, not a momentary overload, so retrying it only burns
 * the worker's time. 500/502/503/504 can clear between attempts.
 */
export function geminiShouldRetry(status: number): boolean {
  return status === 500 || status === 502 || status === 503 || status === 504;
}
