import { useState, useSyncExternalStore } from 'react';
import type { SlateEntry } from '../i18n/works.ts';
import type { Work } from '../site/works.ts';

/** With at least this many real works published, the "rendering" placeholders of the slate disappear. */
export const MIN_PUBLISHED = 6;

export type WallEntry = { kind: 'work'; work: Work } | { kind: 'slate'; entry: SlateEntry };

/** Preserve the framing of each delivered shot in the shared player. */
export function workAspect(work: Work): string {
  return `${String(work.width)} / ${String(work.height)}`;
}

/** Featured works first (by rank), then the rest in importer order. */
export function rankedWorks(works: readonly Work[]): Work[] {
  return works
    .map((work, index) => ({ work, index }))
    .sort((a, b) => (a.work.featured ?? Infinity) - (b.work.featured ?? Infinity) || a.index - b.index)
    .map(({ work }) => work);
}

function fills(work: Work, entry: SlateEntry): boolean {
  return work.slug === entry.slug || work.title['zh-hant'] === entry.title['zh-hant'];
}

/**
 * The wall: real works first; while fewer than MIN_PUBLISHED exist, the slate entries no real work has filled follow as
 * "rendering" cards (they request no media).
 */
export function wallEntries(works: readonly Work[], slate: readonly SlateEntry[]): WallEntry[] {
  const real: WallEntry[] = rankedWorks(works).map((work) => ({ kind: 'work', work }));
  if (works.length >= MIN_PUBLISHED) return real;
  const open = slate.filter((entry) => !works.some((work) => fills(work, entry)));
  return [...real, ...open.map((entry): WallEntry => ({ kind: 'slate', entry }))];
}

/** "0:10", "1:05". */
export function formatLength(seconds: number): string {
  if (!Number.isFinite(seconds)) return '0:00';
  const total = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(total / 60))}:${String(total % 60).padStart(2, '0')}`;
}

/** Network Information API (Chromium): `saveData` is the user's Data Saver / Lite mode. */
type SaveDataNavigator = Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };

const LARGE = '(min-width: 1440px)';

/** The visitor asked to save data. The server snapshot assumes yes, so nothing heavy is promised in prerendered HTML. */
export function useSaveData(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => (navigator as SaveDataNavigator).connection?.saveData === true,
    () => true,
  );
}

/**
 * Pick the rendition once per player. Crossing 1440 px during playback (e.g. entering full screen)
 * must not replace the source, discard buffered bytes and reset the playhead. No src is attached during SSR.
 */
export function useWorkSource(work: Work): string {
  const [hd] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia(LARGE).matches || window.devicePixelRatio < 1) return false;
    const network = (navigator as SaveDataNavigator).connection;
    return !network?.saveData && !['slow-2g', '2g', '3g'].includes(network?.effectiveType ?? '');
  });
  return hd ? work.media.hd : work.media.web;
}
