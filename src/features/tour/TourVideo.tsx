import { FilmPlayer } from '../../components/media/FilmPlayer.tsx';
import type { TourVideo as TourVideoAsset } from '../../lib/assets.ts';
import { useSaveData } from '../../lib/works.ts';
import type { TourCopy } from './copy.ts';

interface TourVideoProps {
  video: TourVideoAsset;
  /** What the recording shows (also the video's accessible name). */
  caption: string;
  ui: TourCopy['video'];
}

/** Silent Studio recording. Play restarts the preview and reveals the transport controls. */
export function TourVideo({ video, caption, ui }: TourVideoProps) {
  const saveData = useSaveData();
  const { poster } = video;
  return (
    <figure className="m-0 min-w-0">
      <FilmPlayer
        src={video.path}
        poster={poster.src}
        posterSet={{ srcSet: poster.srcSet, sizes: '(min-width: 1024px) 60rem, 100vw' }}
        title={caption}
        aspect={`${String(poster.width)} / ${String(poster.height)}`}
        ambient={!saveData}
        silent
        startLabel={ui.playFromStart}
        badge="screenH3"
        className="rounded-xl border border-line shadow-edge"
      />
      <figcaption className="mt-3 grid gap-1">
        <span className="text-caption font-semibold text-brand-cyan">{ui.note}</span>
        <span className="text-data text-fg-secondary">{caption}</span>
      </figcaption>
    </figure>
  );
}
