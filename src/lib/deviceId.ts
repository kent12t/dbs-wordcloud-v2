const STORAGE_KEY = "live-pulse:device-id";

let memoryId: string | null = null;

/**
 * A random, anonymous id for this browser, used to stop repeat votes. Falls
 * back to a per-tab id when storage is blocked (e.g. private browsing).
 */
export function getDeviceId(): string {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored;
    const created = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEY, created);
    return created;
  } catch {
    memoryId ??= crypto.randomUUID();
    return memoryId;
  }
}
