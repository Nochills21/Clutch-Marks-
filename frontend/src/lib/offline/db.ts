// The app's own IndexedDB, used for offline reading and queued study writes.
//
// Why IndexedDB and not a service worker: the APK serves the app from
// `https://clutchmarks.study` out of `mobile/www`, and a service worker's
// registration and scope in an Android WebView are not something to rely on for
// the student's notes. An app-owned store also lets us drop a cached body the
// moment the entitlement behind it changes, which a cache-first SW cannot do
// without a version bump.
//
// Every function is a no-op when IndexedDB is unavailable (prerender, older
// WebView, private mode), so callers never branch on support: they just get no
// cache.

export type StoreName = "content" | "decks" | "outbox" | "meta";

const DB_NAME = "clutchmarks.offline";
const DB_VERSION = 1;
const STORES: { name: StoreName; keyPath: string; index?: { name: string; keyPath: string } }[] = [
  { name: "content", keyPath: "key", index: { name: "by_savedAt", keyPath: "savedAt" } },
  { name: "decks", keyPath: "key", index: { name: "by_savedAt", keyPath: "savedAt" } },
  { name: "outbox", keyPath: "key", index: { name: "by_userId", keyPath: "userId" } },
  { name: "meta", keyPath: "key" },
];

let dbPromise: Promise<IDBDatabase | null> | null = null;

export function indexedDbAvailable(): boolean {
  try {
    return typeof indexedDB !== "undefined" && indexedDB !== null;
  } catch {
    return false;
  }
}

function openDb(): Promise<IDBDatabase | null> {
  if (!indexedDbAvailable()) return Promise.resolve(null);
  if (dbPromise) return dbPromise;

  dbPromise = new Promise<IDBDatabase | null>((resolve) => {
    let settled = false;
    const done = (db: IDBDatabase | null) => {
      if (settled) return;
      settled = true;
      resolve(db);
    };
    // A blocked upgrade or a private-mode refusal must degrade to "no cache",
    // never to an unhandled rejection: offline is a bonus, not a prerequisite.
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      for (const store of STORES) {
        const created = db.objectStoreNames.contains(store.name)
          ? request.transaction?.objectStore(store.name)
          : db.createObjectStore(store.name, { keyPath: store.keyPath });
        if (created && store.index && !created.indexNames.contains(store.index.name)) {
          created.createIndex(store.index.name, store.index.keyPath);
        }
      }
    };
    request.onsuccess = () => done(request.result);
    request.onerror = () => done(null);
    request.onblocked = () => done(null);
    setTimeout(() => done(null), 3000);
  });

  return dbPromise;
}

function tx<T>(store: StoreName, mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T>): Promise<T | null> {
  return openDb().then(
    (db) =>
      new Promise<T | null>((resolve) => {
        if (!db) return resolve(null);
        try {
          const transaction = db.transaction(store, mode);
          const request = run(transaction.objectStore(store));
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => resolve(null);
          transaction.onabort = () => resolve(null);
        } catch {
          resolve(null);
        }
      }),
  );
}

export function idbGet<T>(store: StoreName, key: string): Promise<T | null> {
  return tx<T>(store, "readonly", (s) => s.get(key) as IDBRequest<T>);
}

export function idbPut(store: StoreName, value: unknown): Promise<unknown> {
  return tx(store, "readwrite", (s) => s.put(value));
}

export function idbDelete(store: StoreName, key: string): Promise<unknown> {
  return tx(store, "readwrite", (s) => s.delete(key));
}

export function idbAll<T>(store: StoreName): Promise<T[]> {
  return tx<T[]>(store, "readonly", (s) => s.getAll() as IDBRequest<T[]>).then((rows) => rows ?? []);
}

export function idbClear(store: StoreName): Promise<unknown> {
  return tx(store, "readwrite", (s) => s.clear());
}

/** Test hook: forget the memoised connection (a deleted database otherwise
 *  keeps answering from the old handle). */
export function resetDbForTests(): void {
  dbPromise = null;
}
