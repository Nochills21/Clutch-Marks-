import { describe, expect, it } from "vitest";
import {
  geminiShouldRetry,
  isAiCapacityError,
} from "../../../supabase/functions/ai-correction/errors";

describe("AI marker provider failures", () => {
  it("treats Gemini 503 high demand as a retryable capacity failure", () => {
    const message =
      'Gemini API error: 503 {"error":{"code":503,"message":"This model is currently experiencing high demand.","status":"UNAVAILABLE"}}';

    expect(isAiCapacityError(message)).toBe(true);
  });

  it("keeps quota and overload failures in the same retryable group", () => {
    expect(isAiCapacityError("Gemini API error: 429 quota exceeded")).toBe(true);
    expect(isAiCapacityError("Cloudflare AI error: 502 bad gateway")).toBe(true);
    expect(isAiCapacityError("The model is overloaded")).toBe(true);
  });

  it("does not call a bad request or a missing key capacity", () => {
    expect(isAiCapacityError("GEMINI_API_KEY not set")).toBe(false);
    expect(isAiCapacityError("Gemini API error: 400 invalid argument")).toBe(false);
    expect(isAiCapacityError("the mark scheme could not be read")).toBe(false);
  });

  it("retries a transient Gemini status but not a quota refusal", () => {
    expect(geminiShouldRetry(503)).toBe(true);
    expect(geminiShouldRetry(500)).toBe(true);
    expect(geminiShouldRetry(429)).toBe(false);
    expect(geminiShouldRetry(400)).toBe(false);
  });
});
