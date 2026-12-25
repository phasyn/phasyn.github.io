import { ArrowRight, Play, Workflow } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { GitHubMark } from '../../components/brand/ExternalMarks.tsx';
import { RevealText } from '../../components/fx/index.ts';
import { CaptureStage } from '../../components/media/CaptureStage.tsx';
import { AiBadge, type AiBadgeVariant } from '../../components/ui/AiBadge.tsx';
import { buttonClass, ButtonLink } from '../../components/ui/Button.tsx';

import { useCopy, useLocale } from '../../i18n/locale.tsx';
import type { ArtImage } from '../../lib/assets.ts';
import { cn } from '../../lib/cn.ts';
import { useHydrated, useInView, usePageVisible, useReducedMotion } from '../../lib/hooks.ts';
import { mediaUrl } from '../../lib/media.ts';
import { useSaveData, useWorkSource } from '../../lib/works.ts';
import { artSources } from '../../site/art.ts';
import { LINKS, pagePath } from '../../site/config.ts';
import type { Work } from '../../site/works.ts';
import { HOME } from './copy.ts';
import { HERO, HERO_PORTRAIT } from './data.ts';

const at = (ms: number): CSSProperties => ({ '--home-at': `${String(ms)}ms` });

/**
 * The opening: one sentence, two ways in, and the strongest real picture there is (data.ts): a published work as a
 * full-bleed muted shot (its poster is the first paint), else a still, else the real Shot workspace under the type.
 */
export function Hero({ canWatch }: { canWatch: boolean }) {
  const fullBleed = HERO.kind === 'illustration' || HERO.kind === 'work' || HERO.kind === 'art';
  return (
    <section
      aria-labelledby="hero-title"
      className={cn(
        'home-hero relative isolate flex flex-col overflow-clip',
        fullBleed ? 'min-h-[100svh] justify-end' : 'pt-(--site-header-h)',
      )}
    >
      {HERO.kind === 'illustration' ? (
        <img
          className="absolute inset-0 -z-20 size-full object-cover"
          alt=""
          src="/images/night-signal.svg"
          fetchPriority="high"
        />
      ) : null}
      {HERO.kind === 'work' ? <HeroVideo work={HERO.work} /> : null}
      {HERO.kind === 'art' ? <HeroStill image={HERO.image} /> : null}
      {fullBleed ? <div aria-hidden className="home-hero-scrim absolute inset-0 -z-10" /> : null}
      <HeroCopy
        fullBleed={fullBleed}
        canWatch={canWatch}
        badge={HERO.kind === 'work' ? 'h3' : HERO.kind === 'art' ? HERO.image.badge : null}
      />
      {HERO.kind === 'capture' ? <HeroCapture /> : null}
    </section>
  );
}

function HeroCopy({
  fullBleed,
  badge,
  canWatch,
}: {
  fullBleed: boolean;
  badge: AiBadgeVariant | null;
  canWatch: boolean;
}) {
  const locale = useLocale();
  const t = useCopy(HOME).hero;
  return (
    <div
      className={cn(
        'site-container relative flex flex-wrap items-end justify-between gap-6',
        fullBleed
          ? 'pt-[calc(var(--site-header-h)+3rem)] pb-14 md:pb-20'
          : 'pt-[clamp(3.5rem,2rem+6vw,7rem)] text-center',
      )}
    >
      <div className={cn('hero-story grid gap-6', !fullBleed && 'justify-items-center')}>
        <div
          className={cn('home-in grid gap-6', fullBleed ? 'justify-items-start' : 'justify-items-center')}
          style={at(0)}
        >
          <p className="eyebrow flex gap-3 items-center text-brand-cyan">
            <span className="home-tag-line" />
            Phasyn Studio 1.2
          </p>
        </div>
        <RevealText
          as="h1"
          id="hero-title"
          text={t.title}
          on="load"
          delay={80}
          className={cn(
            'home-hero-title tracking-display text-balance-cjk text-fg',
            fullBleed ? 'max-w-[10em] text-on-fx' : 'max-w-[13em]',
          )}
        />
        <p
          className={cn('home-in text-on-fx max-w-[34em] text-lead text-balance-cjk text-fg-secondary')}
          style={at(160)}
        >
          {t.lead}
        </p>
        <div
          className={cn('home-in flex flex-wrap items-center gap-3', !fullBleed && 'justify-center')}
          style={at(260)}
        >
          <ButtonLink
            to={pagePath(locale, 'showcase') + '#attention'}
            variant="primary"
            size="lg"
            icon={<Workflow aria-hidden />}
            className="home-cta"
          >
            {t.study}
          </ButtonLink>
          <ButtonLink to={pagePath(locale, 'tour')} variant="secondary" size="lg" icon={null} className="home-cta">
            {t.works}
            <ArrowRight aria-hidden />
          </ButtonLink>
          <ButtonLink href={LINKS.studioRepo} variant="secondary" size="lg" icon={<GitHubMark className="size-4" />}>
            {t.github}
          </ButtonLink>
          <a href="#film" className={cn(buttonClass('secondary', 'lg'), !canWatch && 'invisible')}>
            <Play aria-hidden /> {t.watchFilm}
          </a>
        </div>
      </div>
      <a className="release-stat home-in" style={at(340)} href={pagePath(locale, 'showcase') + '#attention'}>
        <span className="eyebrow">{t.metric}</span>
        <strong>1.83×</strong>
        <span>{t.measure}</span>
        <span className="stat-pair">
          RTX 5080 · BF16 · n = 41 <ArrowRight size={16} aria-hidden />
        </span>
      </a>
      {fullBleed && badge ? (
        <p
          className="home-in flex flex-wrap items-center gap-2 text-caption text-fg-secondary md:absolute md:right-(--site-gutter) md:bottom-6 md:justify-end"
          style={at(400)}
        >
          <AiBadge variant={badge} />
        </p>
      ) : null}
    </div>
  );
}

function HeroCapture() {
  const t = useCopy(HOME).hero;
  return (
    <div className="site-container home-in relative mt-12 pb-[clamp(3rem,2rem+4vw,6rem)] md:mt-16" style={at(420)}>
      <div className="relative mx-auto max-w-[72rem]">
        <div aria-hidden className="glow-backdrop pointer-events-none absolute -inset-x-[8%] -inset-y-[12%] -z-10" />
        <CaptureStage
          capture="shot-workspace"
          alt={t.captureAlt}
          eager
          reveal={false}
          displayWidth="min(100vw, 72rem)"
        />
      </div>
    </div>
  );
}

/** Portrait screens (taller than 3:4) get the portrait still, so a phone never shows a narrow slice of a wide one. */
const PORTRAIT = '(max-aspect-ratio: 3/4)';

function HeroStill({ image }: { image: ArtImage }) {
  const { src, srcSet } = artSources(image.key, image.hidpi, image.width);
  const portrait = HERO_PORTRAIT ? artSources(HERO_PORTRAIT.key, HERO_PORTRAIT.hidpi, HERO_PORTRAIT.width) : null;
  return (
    <picture>
      {HERO_PORTRAIT && portrait ? (
        <source
          media={PORTRAIT}
          srcSet={portrait.srcSet ?? portrait.src}
          sizes="100vw"
          width={HERO_PORTRAIT.width}
          height={HERO_PORTRAIT.height}
        />
      ) : null}
      <img
        src={src}
        {...(srcSet ? { srcSet, sizes: '100vw' } : {})}
        width={image.width}
        height={image.height}
        alt=""
        decoding="async"
        fetchPriority="high"
        draggable={false}
        className="home-hero-media home-hero-still absolute inset-0 -z-20 size-full object-cover select-none"
        style={{
          '--home-focus': image.focus,
          ...(HERO_PORTRAIT ? { '--home-portrait-focus': HERO_PORTRAIT.focus } : {}),
        }}
      />
    </picture>
  );
}

/**
 * Keep the same full frame for the opening poster and its muted shot. The standalone player
 * on the Showcase page provides sound and controls.
 */
function HeroVideo({ work }: { work: Work }) {
  const src = useWorkSource(work);
  const saveData = useSaveData();
  const reduced = useReducedMotion();
  const hydrated = useHydrated();
  // The fixed header and anchor padding still cover the last sliver after jumping to the film.
  const [backdrop, inView] = useInView<HTMLDivElement>({ rootMargin: '-112px 0px 0px' });
  const visible = usePageVisible();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const live = hydrated && !reduced && !saveData;

  useEffect(() => {
    const video = videoRef.current;
    // Hold the final aurora instead of jumping from the close-up back to the wide shot.
    if (!live || !video || !inView || !visible || video.ended) return;
    void video.play().catch(() => undefined);
    return () => {
      video.pause();
    };
  }, [live, src, inView, visible]);

  return (
    <div ref={backdrop} aria-hidden className="home-opening-shot absolute inset-0 -z-20 mx-auto max-w-[175svh]">
      <img
        src={work.slug === 'night-aurora' ? '/images/home/night-aurora.webp' : work.media.poster.src}
        width={work.media.poster.width}
        height={work.media.poster.height}
        alt=""
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 size-full object-contain object-top"
      />
      {live ? (
        <video
          ref={videoRef}
          src={mediaUrl(src)}
          muted
          playsInline
          preload="none"
          disablePictureInPicture
          tabIndex={-1}
          onPlaying={() => {
            setPlaying(true);
          }}
          onError={() => {
            setPlaying(false);
          }}
          className={cn('absolute inset-0 size-full object-contain object-top', playing ? 'opacity-100' : 'opacity-0')}
        />
      ) : null}
    </div>
  );
}
