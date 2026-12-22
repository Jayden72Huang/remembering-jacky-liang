type CandleIdentity = { token: string; confirmed: boolean };
type CandleAccess = CandleIdentity & { firstAttempt: boolean };

export async function browserCandle(create = false, confirm = false) {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const open = indexedDB.open("memorial-candle", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("tributes");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => resolve(open.result);
  });

  try {
    return await new Promise<CandleAccess | undefined>((resolve, reject) => {
      // The read and initial write must share one readwrite transaction across tabs.
      const transaction = db.transaction("tributes", create || confirm ? "readwrite" : "readonly");
      const store = transaction.objectStore("tributes");
      const request = store.get("browser");
      let identity: CandleIdentity | undefined;
      let firstAttempt = false;
      transaction.onabort = () => reject(transaction.error);
      transaction.oncomplete = () => resolve(identity && { ...identity, firstAttempt });
      request.onsuccess = () => {
        identity = request.result as CandleIdentity | undefined;
        if (identity && confirm && !identity.confirmed) {
          identity = { ...identity, confirmed: true };
          store.put(identity, "browser");
        } else if (!identity && create) {
          const bytes = crypto.getRandomValues(new Uint8Array(32));
          const token = Array.from(bytes, (value) => value.toString(16).padStart(2, "0")).join("");
          identity = { token, confirmed: false };
          firstAttempt = true;
          store.put(identity, "browser");
        }
      };
    });
  } finally {
    db.close();
  }
}
