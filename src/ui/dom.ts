export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

/** Change text only when it differs, so the browser is not asked to lay out for nothing. */
export function setText(id: string, text: string) {
  const e = $(id);
  if (e.textContent !== text) e.textContent = text;
}

export const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
export const nextFrame = () => new Promise<number>((done) => requestAnimationFrame(done));

/** Local storage that never throws (private windows, full disks). */
export function remember(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Settings simply last for this visit.
  }
}
export function recall<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') as T | null;
  } catch {
    return null;
  }
}
