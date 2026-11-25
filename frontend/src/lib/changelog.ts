// Release notes, in code and shipped with the bundle.
//
// One entry per release, newest first. `APP_VERSION` is package.json's version,
// so the sidebar footer, the dialog and the package cannot disagree. Add a
// release by bumping package.json and putting its entry at the top; the test in
// changelog.test.ts fails on a version with no entry and on duplicate versions.
//
// The dialog shows the top entry once per version on this device. A reader can
// turn it off from Settings; the choice is device-local, like the appearance
// preferences, and the dialog never blocks an anonymous visitor.
import { version as PACKAGE_VERSION } from "../../../package.json";

export const APP_VERSION = PACKAGE_VERSION;

export interface ChangelogEntry {
  version: string;
  title: string;
  changes: readonly string[];
}

export const CHANGELOG: readonly ChangelogEntry[] = [
  {
    version: "2.0.2",
    title: "A busy marker no longer costs you a marking",
    changes: [
      "When the AI marker is briefly at capacity, the app now waits a moment and retries once, so a single refusal in a burst becomes a mark instead of an error.",
      "The Android app is rebuilt as 2.0.2 with that retry built in; it bundles its own copy of the app, so the previous APK could not pick it up from the site.",
    ],
  },
  {
    version: "2.0.1",
    title: "The right papers, the honest counts",
    changes: [
      "The past-paper filter offers only the sittings your qualification actually has, so a Cambridge subject no longer shows an empty January option, and OxfordAQA's January papers sort with the other sittings instead of after the specimen papers.",
      "Physics practice links follow your level: fourteen AS papers were filed against the A2 Quantum Physics topic, so a missed AS question queued A2 revision. Those sittings now point at a paper from their own level, and Quantum Physics keeps the A2 papers that belong to it.",
      "Progress counts real students only. Leftover history from deleted test accounts was cleared — 574 rows of card reviews, practice attempts, bookmarks and study plans — so your figures reflect work done by accounts that exist.",
    ],
  },
  {
    version: "2.0.0",
    title: "Every topic, fully taught",
    changes: [
      "All 356 topics across the 16 subjects now open a full revision note and a summary, written out rather than left as placeholders.",
      "Past papers sit beside every topic, and the marker grades a written answer against the paper's mark scheme and names the command words it missed.",
      "The command-word reference covers all 36 words the boards use, and every question that tests one is covered by it.",
      "A five-minute cram session now finishes cleanly and credits the cards you actually reviewed.",
      "Progress reflects the work you do: notes read, papers marked, flashcards reviewed and pseudocode runs all count.",
    ],
  },
  {
    version: "1.5.0",
    title: "Progress and mastery, together",
    changes: [
      "Progress and Mastery now share one page: Overview for subject trends, Mastery for objective-level checks and what is due to resurface.",
      "The note reader shows how far through a note you are, links to the next note when you finish, and can save a note to review later.",
      "A five-minute cram view sits inside the note reader for a last look before a test.",
      "Question cards now carry their board, specification point, difficulty and syllabus, with a specification-only filter and a layered solution reveal.",
    ],
  },
];

/** The entry that belongs to the version this build actually is, if any. */
export function currentChangelog(): ChangelogEntry | null {
  const latest = CHANGELOG[0];
  return latest && latest.version === APP_VERSION ? latest : null;
}

export const CHANGELOG_SEEN_KEY = "clutchmarks.changelog.seen";
export const CHANGELOG_DISABLED_KEY = "clutchmarks.changelog.disabled";

/** The slice of Storage this module needs; tests pass an in-memory implementation. */
type ChangelogStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function browserStorage(): ChangelogStorage | null {
  if (typeof window === "undefined") return null;
  try {
    const storage = window.localStorage;
    // Safari in private mode can throw when the object itself is touched.
    void storage.length;
    return storage;
  } catch {
    return null;
  }
}

/** True when the reader has switched the notes off for this device. */
export function isChangelogDisabled(
  storage: ChangelogStorage | null = browserStorage(),
): boolean {
  if (!storage) return false;
  try {
    return storage.getItem(CHANGELOG_DISABLED_KEY) === "1";
  } catch {
    return false;
  }
}

/** Persist the Settings switch. Enabling removes the key, so the default is on. */
export function setChangelogEnabled(
  enabled: boolean,
  storage: ChangelogStorage | null = browserStorage(),
): void {
  if (!storage) return;
  try {
    if (enabled) storage.removeItem(CHANGELOG_DISABLED_KEY);
    else storage.setItem(CHANGELOG_DISABLED_KEY, "1");
  } catch {
    // Not fatal: the choice simply will not survive the reload.
  }
}

/**
 * Should this entry open? A missing storage means the device cannot remember
 * having shown it, so the answer is no rather than a popup on every reload.
 */
export function shouldShowChangelog(
  entry: ChangelogEntry | null = currentChangelog(),
  storage: ChangelogStorage | null = browserStorage(),
): boolean {
  if (!entry || !storage) return false;
  try {
    if (storage.getItem(CHANGELOG_DISABLED_KEY) === "1") return false;
    return storage.getItem(CHANGELOG_SEEN_KEY) !== entry.version;
  } catch {
    return false;
  }
}

/** Remember that this version was shown, whether it was read or dismissed. */
export function markChangelogSeen(
  version: string,
  storage: ChangelogStorage | null = browserStorage(),
): void {
  if (!storage) return;
  try {
    storage.setItem(CHANGELOG_SEEN_KEY, version);
  } catch {
    // A popup that cannot be remembered is better suppressed than repeated.
  }
}
