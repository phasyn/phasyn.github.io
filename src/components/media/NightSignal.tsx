import { useEffect, useState } from 'react';
import { useCopy } from '../../i18n/locale.tsx';
import { hasNightSignal } from '../../lib/assets.ts';
import { FilmPlayer, type FilmPlayerProps } from './FilmPlayer.tsx';

const base = '/media/night-signal';
type Status = 'checking' | 'ready' | 'restricted' | 'offline';

async function availability(signal: AbortSignal): Promise<Status> {
  const response = await fetch(base + '/availability', { signal, cache: 'no-store', redirect: 'error' });
  if (response.status === 451) return 'restricted';
  if (response.status !== 200) return 'offline';
  const data: unknown = await response.json();
  return typeof data === 'object' && data !== null && 'available' in data && data.available === true
    ? 'ready'
    : 'offline';
}

/** Local reviews have the full media set. Public pages ask the media server before mounting any film assets. */
export function useNightSignal() {
  const [status, setStatus] = useState<Status>(hasNightSignal ? 'ready' : 'checking');
  useEffect(() => {
    if (status !== 'checking') return;
    const request = new AbortController();
    const timeout = window.setTimeout(() => {
      request.abort();
      setStatus('offline');
    }, 8000);
    void availability(request.signal)
      .catch(() => 'offline' as const)
      .then((result) => {
        window.clearTimeout(timeout);
        if (!request.signal.aborted) setStatus(result);
      });
    return () => {
      window.clearTimeout(timeout);
      request.abort();
    };
  }, [status]);
  return {
    status,
    retry: () => {
      setStatus('checking');
    },
  };
}

export type FilmAccess = ReturnType<typeof useNightSignal>;

type Props = Pick<FilmPlayerProps, 'ref' | 'onTimeUpdate' | 'title'> & { access: FilmAccess };

export function NightSignal({ access, ...props }: Props) {
  const t = useCopy({
    'zh-hant': {
      checking: '正在確認能否播放…',
      restricted: '你所在的地區目前無法播放這部短片。',
      offline: '影片暫時無法播放。',
      retry: '再試一次',
      play: '播放短片 · 23 秒',
    },
    ja: {
      checking: '再生できるか確認中…',
      restricted: 'この地域では短編を再生できません。',
      offline: '現在、短編を再生できません。',
      retry: '再試行',
      play: '短編を再生 · 23 秒',
    },
    en: {
      checking: 'Checking availability…',
      restricted: 'This film is unavailable in your region.',
      offline: 'The film is temporarily unavailable.',
      retry: 'Try again',
      play: 'Play short film · 23 s',
    },
  });

  if (access.status === 'ready') {
    return (
      <FilmPlayer
        {...props}
        src={hasNightSignal ? 'films/night-signal.mp4' : base + '/films/night-signal.mp4'}
        poster={(hasNightSignal ? '' : base) + '/images/home/film-poster.webp'}
        aspect="1344 / 768"
        preload="none"
        badge="h3"
        startLabel={t.play}
      />
    );
  }
  return (
    <div
      className="relative grid aspect-[1344/768] place-items-end overflow-hidden rounded-3xl bg-stage"
      aria-busy={access.status === 'checking'}
    >
      <img
        src="/images/night-signal.svg"
        width="1600"
        height="900"
        className="absolute inset-0 min-h-full w-full object-cover"
        alt=""
      />
      <div className="relative m-4 flex flex-wrap items-center gap-3 rounded-xl bg-surface px-4 py-3 text-data text-fg">
        <span role="status">{t[access.status]}</span>
        {access.status === 'offline' ? (
          <button className="cursor-pointer text-action-fg underline" type="button" onClick={access.retry}>
            {t.retry}
          </button>
        ) : null}
      </div>
    </div>
  );
}
