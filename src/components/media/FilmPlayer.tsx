import { Clock, LoaderCircle, Maximize, Minimize, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useEffectEvent,
  useImperativeHandle,
  useRef,
  useState,
  type KeyboardEvent,
  type Ref,
} from 'react';
import { cn } from '../../lib/cn.ts';
import { useInView, usePageVisible, useReducedMotion } from '../../lib/hooks.ts';
import { mediaUrl } from '../../lib/media.ts';
import { useSaveData } from '../../lib/works.ts';
import { useLocale, type Copy } from '../../i18n/locale.tsx';
import { HTML_LANG } from '../../site/config.ts';
import { AiBadge, type AiBadgeVariant } from '../ui/AiBadge.tsx';
import { activeCue, parseVtt, type Cue } from './captions.ts';

interface PlayerCopy {
  play: string;
  pause: string;
  mute: string;
  unmute: string;
  fullscreen: string;
  exitFullscreen: string;
  unavailable: string;
  unavailableHint: string;
  seek: string;
  /** Keyboard shortcuts, appended to the controls' tooltips. */
  keys: { play: string; mute: string; fullscreen: string; seek: string };
}

const UI: Copy<PlayerCopy> = {
  'zh-hant': {
    play: '播放',
    pause: '暫停',
    mute: '靜音',
    unmute: '取消靜音',
    fullscreen: '全螢幕',
    exitFullscreen: '離開全螢幕',
    unavailable: '影片準備中',
    unavailableHint: '渲染完成後就能在這裡播放。',
    seek: '播放進度',
    keys: { play: '（空白鍵或 K）', mute: '（M）', fullscreen: '（F）', seek: '（← → 倒退或快轉 5 秒）' },
  },
  ja: {
    play: '再生',
    pause: '一時停止',
    mute: 'ミュート',
    unmute: 'ミュート解除',
    fullscreen: '全画面表示',
    exitFullscreen: '全画面表示を終了',
    unavailable: '映像を準備中です',
    unavailableHint: 'レンダリングが終わり次第、ここで再生できます。',
    seek: '再生位置',
    keys: {
      play: '（スペースキーまたは K）',
      mute: '（M）',
      fullscreen: '（F）',
      seek: '（← → キーで 5 秒戻る・進む）',
    },
  },
  en: {
    play: 'Play',
    pause: 'Pause',
    mute: 'Mute',
    unmute: 'Unmute',
    fullscreen: 'Full Screen',
    exitFullscreen: 'Exit Full Screen',
    unavailable: 'Video in preparation',
    unavailableHint: 'It will play here as soon as rendering finishes.',
    seek: 'Playback position',
    keys: { play: ' (Space or K)', mute: ' (M)', fullscreen: ' (F)', seek: ' (← → back or ahead 5 s)' },
  },
};

/** Imperative control for pages that drive the player (e.g. chapter timestamps). */
export interface FilmPlayerHandle {
  /** Move playback to `seconds` without changing play or pause. */
  seek: (seconds: number) => void;
  /** Start playback with sound from `seconds`, activating the player like its play button. No-op when the media failed. */
  playFrom: (seconds: number) => void;
}

export interface FilmPlayerProps {
  /** Media path (relative to the media base) or one path per locale for burned-in subtitles. */
  src: string | Copy<string>;
  /** Site-relative poster image. */
  poster: string;
  /**
   * Responsive poster: drawn as a lazy `<img>` under the video (srcSet + sizes) instead of the video's own `poster`
   * attribute, which always downloads one full-size image.
   */
  posterSet?: { srcSet: string; sizes: string };
  /** Accessible name of the video. */
  title: string;
  /** Loop silently while on screen (never with reduced motion); click unmutes and restarts. */
  ambient?: boolean;
  /**
   * Visible text under the big play button (e.g. "Play with sound"), for films whose muted preview should say plainly
   * that pressing it starts over with sound. Also the button's accessible name.
   */
  startLabel?: string;
  /**
   * Site-relative WebVTT file per locale (e.g. `/captions/tour/01-text-image-video.en.vtt`). Rendered as brand-styled
   * subtitles over the video while it plays with sound; the files ship with the site, so no cross-origin request.
   */
  captions?: Copy<string>;
  className?: string;
  aspect?: string;
  /**
   * Machine-generated content disclosure pinned top-left over the video, always visible (poster, playback, full screen):
   * see AiBadge for the disclosures used by each production and screen recording.
   */
  badge?: AiBadgeVariant;
  /**
   * `false` while the film is not published yet (e.g. a chapter not recorded): the in-preparation state shows straight away,
   * also in the prerendered HTML, and neither the video nor its captions are requested, so a missing file never costs a
   * 404 (FE-15). Default `true`.
   */
  available?: boolean;
  /** Cards keep the poster until play, without competing for bandwidth with the featured video. */
  preload?: 'none' | 'metadata';
  /** Imperative handle (`seek`, `playFrom`); React 19 passes `ref` as a prop. */
  ref?: Ref<FilmPlayerHandle>;
  /** Playback position, on every media `timeupdate`. */
  onTimeUpdate?: (seconds: number) => void;
  /** The current locale's parsed subtitle cues once loaded (an empty list when the file is missing). */
  onCues?: (cues: Cue[]) => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m)}:${String(s).padStart(2, '0')}`;
}

/** iPhone Safari has no element full screen, only the video's native one. */
type WebKitVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

/** One film with sound at a time: a player that starts playback (not an ambient loop) pauses the one before it. */
let playingWithSound: HTMLVideoElement | null = null;

function claimPlayback(video: HTMLVideoElement) {
  if (playingWithSound && playingWithSound !== video) playingWithSound.pause();
  playingWithSound = video;
}

// 32 px controls for mouse and trackpad, 44 px on touch screens (FE-16).
const CONTROL =
  'pressable grid size-8 shrink-0 place-items-center rounded-md hover:bg-raised/60 [@media(pointer:coarse)]:size-11';

/**
 * Branded video player: poster first, media attached only near the viewport, linear progress (no springs on playheads,
 * DESIGN_GUIDE §11.5), HUD controls with shortcut tooltips, keyboard shortcuts (Space/K, ←/→, M, F), full-screen toggle.
 */
export function FilmPlayer({
  src,
  poster,
  posterSet,
  title,
  ambient = false,
  startLabel,
  captions,
  className,
  aspect = '16 / 9',
  badge,
  available = true,
  preload = 'metadata',
  ref,
  onTimeUpdate,
  onCues,
}: FilmPlayerProps) {
  const locale = useLocale();
  const ui = UI[locale];
  const reducedMotion = useReducedMotion();
  const visible = usePageVisible();
  const saveData = useSaveData();
  const [frameRef, inView] = useInView<HTMLDivElement>({ rootMargin: '0px', threshold: 0.35 });
  const videoRef = useRef<HTMLVideoElement>(null);
  // FE-15: no media request until the player is within ~600 px of the viewport (`preload="none"` and no `src` before).
  const [near, setNear] = useState(false);
  const [activated, setActivated] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [presentedUrl, setPresentedUrl] = useState<string | null>(null);
  const [muted, setMuted] = useState(ambient);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);
  // Not published yet, or the file turned out to be missing or unplayable.
  const preparing = failed || !available;
  const [fullscreen, setFullscreen] = useState(false);
  const path = typeof src === 'string' ? src : src[locale];
  const url = mediaUrl(path);
  const ambientActive = ambient && !activated && !reducedMotion && !saveData;
  const [cues, setCues] = useState<Cue[]>([]);
  const captionPath = captions?.[locale];
  // A seek or play asked for before the source was attached; applied as soon as it is.
  const pendingRef = useRef<{ from: number; play: boolean } | null>(null);
  // Hands the parsed cues to the parent with its latest callback, without re-running the caption effect when the parent
  // passes a new function.
  const reportCues = useEffectEvent((parsed: Cue[]) => {
    onCues?.(parsed);
  });

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || near || !available) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setNear(true);
      },
      { rootMargin: '600px 0px' },
    );
    observer.observe(frame);
    return () => {
      observer.disconnect();
    };
  }, [frameRef, near, available]);

  // Subtitles load with the media, not with the page.
  useEffect(() => {
    if (!captionPath || !near) return;
    let alive = true;
    const request = new AbortController();
    const done = (parsed: Cue[]) => {
      if (!alive) return;
      setCues(parsed);
      reportCues(parsed);
    };
    fetch(captionPath, { signal: request.signal })
      .then((response) => (response.ok ? response.text() : ''))
      .then((text) => {
        done(parseVtt(text));
      })
      .catch(() => {
        done([]);
      });
    return () => {
      alive = false;
      request.abort();
    };
  }, [captionPath, near]);

  const cue = activated ? activeCue(cues, time) : undefined;

  // The media may already have failed (missing file) or loaded its metadata when this runs: read the state directly
  // instead of relying only on events.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !near) return;
    if (video.error) setFailed(true);
    else if (video.readyState >= HTMLMediaElement.HAVE_METADATA && Number.isFinite(video.duration))
      setDuration(video.duration);
  }, [url, near]);

  // React hydrates the prerendered <video> without setting its `muted` property (the attribute is not rendered), so the
  // element would start unmuted: keep the property in step with the state ourselves.
  useEffect(() => {
    const video = videoRef.current;
    if (video) video.muted = muted;
  }, [muted, near]);

  // Ambient preview plays only while visible, always muted; it never runs under reduced motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || activated || !near) return;
    if (ambientActive && inView && visible) {
      video.muted = true;
      void video.play().catch(() => {});
    } else video.pause();
  }, [activated, ambientActive, inView, near, visible, url]);

  // Leaving the viewport pauses a full playback too.
  useEffect(() => {
    if (!inView && activated) videoRef.current?.pause();
  }, [inView, activated]);

  // The full-screen button shows the state it would change (FE-16).
  useEffect(() => {
    const onChange = () => {
      setFullscreen(document.fullscreenElement !== null && document.fullscreenElement === frameRef.current);
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
    };
  }, [frameRef]);

  // Apply a request made before the source was attached.
  useEffect(() => {
    const video = videoRef.current;
    const job = pendingRef.current;
    if (!near || !video || !job) return;
    pendingRef.current = null;
    video.currentTime = job.from;
    if (job.play) void video.play().catch(() => {});
  }, [near]);

  /** Activate with sound and play from `from` (the play button, `playFrom`). */
  const start = useCallback(
    (from: number) => {
      const video = videoRef.current;
      if (!video || preparing) return;
      if (!activated) {
        // Unmuting a running preview does not fire another play event.
        if (!video.paused) claimPlayback(video);
        setActivated(true);
        video.muted = false;
        setMuted(false);
      }
      if (!near) {
        pendingRef.current = { from, play: true };
        setNear(true);
        return;
      }
      video.currentTime = from;
      void video.play().catch(() => {});
    },
    [activated, preparing, near],
  );

  const toggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!activated) {
      // The play overlay that had focus unmounts now: keep focus inside the player so Space/K/←/→/M/F keep working.
      frameRef.current?.focus({ preventScroll: true });
      start(0);
      return;
    }
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  }, [activated, frameRef, start]);

  useImperativeHandle(
    ref,
    () => ({
      seek: (seconds: number) => {
        const video = videoRef.current;
        if (!video || preparing) return;
        if (!near) {
          pendingRef.current = { from: Math.max(0, seconds), play: pendingRef.current?.play ?? false };
          setNear(true);
          return;
        }
        const end = Number.isFinite(video.duration) ? video.duration : seconds;
        video.currentTime = Math.max(0, Math.min(end, seconds));
      },
      playFrom: (seconds: number) => {
        if (preparing) return;
        start(Math.max(0, seconds));
      },
    }),
    [preparing, near, start],
  );

  const seekBy = (delta: number) => {
    const video = videoRef.current;
    if (video) video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + delta));
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!activated) {
      if (!video.paused) toggle();
      return;
    }
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const toggleFullscreen = () => {
    const frame = frameRef.current;
    if (!frame) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
      return;
    }
    if (typeof frame.requestFullscreen === 'function') void frame.requestFullscreen().catch(() => {});
    else {
      const video: WebKitVideo | null = videoRef.current;
      video?.webkitEnterFullscreen?.();
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const key = event.key.toLowerCase();
    if (key === ' ' || key === 'k') toggle();
    else if (key === 'arrowright') seekBy(5);
    else if (key === 'arrowleft') seekBy(-5);
    else if (key === 'm') toggleMute();
    else if (key === 'f') toggleFullscreen();
    else return;
    event.preventDefault();
  };

  const showControls = activated;
  const starting = activated && playing && presentedUrl !== url && !preparing;
  const progress = duration > 0 ? time / duration : 0;
  const playLabel = playing ? ui.pause : ui.play;
  const muteLabel = muted ? ui.unmute : ui.mute;
  const fullscreenLabel = fullscreen ? ui.exitFullscreen : ui.fullscreen;

  return (
    // The keyboard shortcuts catch keys bubbling up from the player's own buttons; jsx-a11y documents disabling the rule
    // for such a container, since no role fits it.
    // eslint-disable-next-line jsx-a11y-x/no-static-element-interactions -- delegated keydown from the focusable controls inside
    <div
      ref={frameRef}
      aria-busy={starting}
      className={cn(
        'group relative isolate overflow-hidden rounded-3xl bg-stage shadow-window [&:fullscreen]:rounded-none',
        className,
      )}
      style={{ aspectRatio: aspect }}
      onKeyDown={onKeyDown}
      tabIndex={-1}
    >
      {posterSet ? (
        <img
          src={poster}
          srcSet={posterSet.srcSet}
          sizes={posterSet.sizes}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
      ) : null}
      {/* eslint-disable-next-line jsx-a11y-x/media-has-caption -- captions come from the WebVTT file and render as the brand-styled overlay below; a <track> would show them twice */}
      <video
        ref={videoRef}
        className={cn(
          'absolute inset-0 size-full object-cover [:fullscreen>&]:object-contain',
          posterSet && (presentedUrl !== url || failed) && 'opacity-0',
        )}
        poster={posterSet ? undefined : poster}
        // Keep src ready for a synchronous play() in the click handler even when preloading is disabled.
        preload={near && !saveData ? preload : 'none'}
        playsInline
        muted={muted}
        loop={ambientActive}
        aria-label={title}
        onPlay={(event) => {
          setPlaying(true);
          if (!ambientActive) claimPlayback(event.currentTarget);
        }}
        onPlaying={() => {
          setPresentedUrl(url);
        }}
        onPause={() => {
          setPlaying(false);
        }}
        onEnded={() => {
          setPlaying(false);
        }}
        onTimeUpdate={(event) => {
          const current = event.currentTarget.currentTime;
          setTime(current);
          onTimeUpdate?.(current);
        }}
        onLoadedMetadata={(event) => {
          setDuration(event.currentTarget.duration);
        }}
        onDurationChange={(event) => {
          if (Number.isFinite(event.currentTarget.duration)) setDuration(event.currentTarget.duration);
        }}
        // `src` on the element itself: a failed <source> child fires its error on the child, which the video never sees.
        src={near ? url : undefined}
        onError={() => {
          setFailed(true);
        }}
      />

      {starting ? (
        <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="material-hud rounded-full p-3 text-fg">
            <LoaderCircle className="size-6 motion-safe:animate-spin" />
          </span>
        </div>
      ) : null}

      {badge ? (
        // Above the play overlay and status (z-10), outside the controls' hover fade; clicks pass through to the player.
        <div className="pointer-events-none absolute top-3 left-3 z-10 max-w-[calc(100%-1.5rem)] md:top-4 md:left-4 md:max-w-[calc(100%-2rem)]">
          <AiBadge variant={badge} />
        </div>
      ) : null}

      {cue ? (
        <div
          className="pointer-events-none absolute inset-x-4 bottom-16 flex justify-center md:bottom-20"
          aria-live="off"
        >
          <p
            lang={HTML_LANG[locale]}
            className="material-hud max-w-[min(92%,52rem)] rounded-xl px-4 py-2 text-center text-[clamp(0.875rem,0.7rem+0.7vw,1.375rem)] leading-snug font-medium whitespace-pre-line text-fg shadow-popover"
          >
            {cue.text}
          </p>
        </div>
      ) : null}

      {preparing ? (
        <div
          role="status"
          // With a badge, the card stays clear of it even in small players.
          className={cn(
            'absolute inset-0 grid place-items-center bg-[radial-gradient(closest-side,rgb(2_4_9_/_0.15),rgb(2_4_9_/_0.6))] p-6',
            badge && 'pt-12',
          )}
        >
          <div className="material-hud grid max-w-sm justify-items-center gap-2 rounded-2xl px-6 py-5 text-center">
            <Clock className="size-6 text-warning" aria-hidden />
            <p className="text-section font-semibold text-fg">{ui.unavailable}</p>
            <p className="text-data text-fg">{ui.unavailableHint}</p>
          </div>
        </div>
      ) : null}

      {!showControls && !preparing ? (
        <button
          type="button"
          onClick={toggle}
          className="absolute inset-0 grid place-items-center bg-[radial-gradient(closest-side,rgb(2_4_9_/_0.0),rgb(2_4_9_/_0.35))] focus-visible:outline-offset-[-6px]"
          aria-label={`${startLabel ?? ui.play}: ${title}`}
          title={`${startLabel ?? ui.play}${ui.keys.play}`}
        >
          <span className={cn('grid justify-items-center gap-3', startLabel && 'max-md:translate-y-3 max-md:gap-2')}>
            <span
              className={cn(
                'pressable grid size-20 place-items-center rounded-full bg-brand-gradient text-on-accent shadow-glow transition-transform group-hover:scale-105 md:size-24',
                // With the label under it, a smaller button keeps both clear of the badge in narrow players.
                startLabel && 'max-md:size-14',
              )}
            >
              <Play className={cn('ml-1 size-8 fill-current md:size-9', startLabel && 'max-md:size-6')} aria-hidden />
            </span>
            {startLabel ? (
              <span className="material-hud inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-caption font-semibold text-fg shadow-popover max-md:px-3 max-md:py-1">
                <Volume2 className="size-4 text-brand-cyan" aria-hidden />
                {startLabel}
              </span>
            ) : null}
          </span>
        </button>
      ) : null}

      {showControls ? (
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-xl material-hud px-3 py-2 text-fg opacity-100 transition-opacity md:inset-x-5 md:bottom-5 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:opacity-100 [@media(pointer:coarse)]:gap-2 [@media(pointer:coarse)]:px-2 [@media(pointer:coarse)]:py-1">
          <button
            type="button"
            onClick={toggle}
            className={CONTROL}
            aria-label={playLabel}
            title={`${playLabel}${ui.keys.play}`}
          >
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          </button>
          <span className="machine shrink-0 text-caption text-fg tabular-nums">
            {formatTime(time)} / {formatTime(duration)}
          </span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={time}
            aria-label={ui.seek}
            aria-valuetext={`${formatTime(time)} / ${formatTime(duration)}`}
            title={`${ui.seek}${ui.keys.seek}`}
            onChange={(event) => {
              const video = videoRef.current;
              if (video) video.currentTime = Number(event.currentTarget.value);
            }}
            className="film-range min-w-0 flex-1"
            style={{ '--film-progress': `${String(progress * 100)}%` }}
          />
          <button
            type="button"
            onClick={toggleMute}
            className={CONTROL}
            aria-label={muteLabel}
            title={`${muteLabel}${ui.keys.mute}`}
          >
            {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className={CONTROL}
            aria-label={fullscreenLabel}
            title={`${fullscreenLabel}${ui.keys.fullscreen}`}
          >
            {fullscreen ? <Minimize className="size-4" aria-hidden /> : <Maximize className="size-4" aria-hidden />}
          </button>
        </div>
      ) : null}
    </div>
  );
}
