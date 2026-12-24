// What each Home scene shows, decided once at build time from what exists: published works (src/site/works.gen.ts), real
// captures (public/images/ui) and stills (public/images/art). A scene whose material is missing is left out entirely; the
// rest renumber themselves. To change a scene's picture or its focus regions, edit src/site/captures.ts or src/site/art.ts.
import { artImage, artImages, hasCapture, hasNightSignal, type ArtImage } from '../../lib/assets.ts';
import { rankedWorks } from '../../lib/works.ts';
import { HERO_ART, HERO_PORTRAIT_ART, REFERENCE_ART, SCENE_ART, type SceneArtId } from '../../site/art.ts';
import type { Work } from '../../site/works.ts';
import { WORKS } from '../../site/works.gen.ts';

/**
 * Hide the Home film block when the film is unavailable.
 */
export const INTRO_FILM_READY = hasNightSignal;

// Keep story order in the gallery, independently of the backdrop.
const LANDSCAPE = rankedWorks(hasNightSignal ? WORKS : []).filter((work) => work.orientation === 'landscape');

export type HeroVisual =
  | { kind: 'illustration' }
  | { kind: 'work'; work: Work }
  | { kind: 'art'; image: ArtImage }
  | { kind: 'capture' }
  | { kind: 'none' };

/** Hero, in order: the best published work (muted shot) → a still → the Shot workspace capture → type only. */
export const HERO: HeroVisual = (() => {
  if (!hasNightSignal) return { kind: 'illustration' };
  const work = LANDSCAPE.find((entry) => entry.slug === 'night-aurora') ?? LANDSCAPE[0];
  if (work) return { kind: 'work', work };
  const image = artImages(HERO_ART)[0];
  if (image) return { kind: 'art', image };
  return hasCapture('shot-workspace') ? { kind: 'capture' } : { kind: 'none' };
})();

/** The hero still on portrait screens (only when the hero is a still and the portrait one exists). */
export const HERO_PORTRAIT: ArtImage | undefined = (() => {
  const image = HERO.kind === 'art' ? artImage(HERO_PORTRAIT_ART) : undefined;
  return image?.portrait ? image : undefined;
})();

/** The illustration that opens a scene, or undefined when its file is missing (the scene then opens without one). */
export function sceneArt(id: SceneArtId): ArtImage | undefined {
  const key = SCENE_ART[id];
  const image = key ? artImage(key) : undefined;
  return image && !image.portrait ? image : undefined;
}

/** Scene 1: the Shot workspace (prompt → take), else a published work. */
export const PROMPT_VISUAL: { kind: 'capture' } | { kind: 'work'; work: Work } | null = hasCapture('shot-workspace')
  ? { kind: 'capture' }
  : LANDSCAPE[0]
    ? { kind: 'work', work: LANDSCAPE[0] }
    : null;

/** Only these stills depict the same character across three settings. */
const references = artImages(REFERENCE_ART);
export const REFERENCE_VISUAL = references.length >= 3 ? references.slice(0, 3) : null;

/** Scene 3: the A/B compare capture, else the take strip of the Shot workspace. */
export const TAKES_CAPTURE = hasCapture('shot-takes-compare')
  ? ('shot-takes-compare' as const)
  : hasCapture('shot-workspace')
    ? ('shot-workspace' as const)
    : null;

export const EDIT_READY = hasCapture('edit-workspace');
export const RENDER_READY = hasCapture('render-queue');
export const PLUGINS_READY = hasCapture('plugin-manager');

/** Scene "upscale": the same frame before and after, both present. */
export const UPSCALE_PAIR = (() => {
  const [before, after] = artImages(['upscale-1x', 'upscale-2x']);
  return before && after && after.key === 'upscale-2x' ? { before, after } : null;
})();

/** The seven character shots in story order. */
export const PREVIEW_WORKS: readonly Work[] = LANDSCAPE.length >= 3 ? LANDSCAPE.slice(0, 7) : [];
