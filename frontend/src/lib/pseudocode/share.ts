// Shareable lab programs.
//
// A teacher handing out an exercise and a student asking "why does mine loop
// forever?" need the same thing: a link that carries the program itself. The
// payload is URI-safe base64 of a small versioned envelope, so a field can be
// added later without breaking links already pasted into a class chat.
//
// Decoding never throws. A link truncated by a messaging app must load the
// editor as usual rather than take the page down, so every failure is `null` and
// the caller keeps its default sample.
import { LEVELS, type Level } from "./types";

export interface SharedProgram {
  version: 1;
  level: Level;
  source: string;
  inputs: string[];
}

/** URLs are pasted into chat apps and e-mail; past this the link stops being a link. */
export const MAX_SHARED_SOURCE = 4000;

function base64UrlEncode(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecode(value: string): string | null {
  try {
    const padded = value.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(padded + "=".repeat((4 - (padded.length % 4)) % 4));
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

/** The `?p=` value for a program, or null when it is too long to belong in a URL. */
export function encodeProgram(program: Omit<SharedProgram, "version">): string | null {
  if (!program.source.trim() || program.source.length > MAX_SHARED_SOURCE) return null;
  if (!LEVELS.includes(program.level)) return null;
  return base64UrlEncode(
    JSON.stringify({
      version: 1,
      level: program.level,
      source: program.source,
      inputs: program.inputs,
    }),
  );
}

/** Read a `?p=` value back. Anything unexpected is null, never an exception. */
export function decodeProgram(value: string | null | undefined): SharedProgram | null {
  if (!value) return null;
  const text = base64UrlDecode(value);
  if (!text) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object") return null;
  const candidate = parsed as Partial<SharedProgram>;
  if (candidate.version !== 1) return null;
  if (typeof candidate.source !== "string" || !candidate.source.trim()) return null;
  if (candidate.source.length > MAX_SHARED_SOURCE) return null;
  if (!candidate.level || !LEVELS.includes(candidate.level)) return null;
  const inputs = Array.isArray(candidate.inputs)
    ? candidate.inputs.filter((line): line is string => typeof line === "string")
    : [];
  return { version: 1, level: candidate.level, source: candidate.source, inputs };
}
