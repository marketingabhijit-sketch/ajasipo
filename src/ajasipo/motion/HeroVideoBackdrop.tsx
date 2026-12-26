import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { cn } from '../lib/cn';

export interface HeroFilmBeat {
  id: string;
  code: string;
  labelEn: string;
  labelAs: string;
  timeSec: number;
}

/** Matches approved `hero_film_storyboard.md` 12.0s seamless loop beats */
export const DEFAULT_HERO_BEATS: HeroFilmBeat[] = [
  { id: 'real', code: '01', labelEn: 'Real', labelAs: 'বাস্তৱ', timeSec: 0 },
  { id: 'mapped', code: '02', labelEn: 'Mapped', labelAs: 'মেপ', timeSec: 2.5 },
  { id: 'connected', code: '03', labelEn: 'Connected', labelAs: 'সংযুক্ত', timeSec: 5.0 },
  { id: 'flow', code: '04', labelEn: 'Flow', labelAs: 'প্ৰবাহ', timeSec: 8.0 },
];

export interface HeroVideoBackdropProps {
  av1Src?: string;
  webmSrc?: string;
  mp4Src?: string;
  mobileMp4Src?: string;
  posterSrc?: string;
  /** Shows subtle left-side warm limestone scrim so dark headline stays AAA-legible */
  scrim?: 'left' | 'top' | 'none';
  /** Shows subtle clickable beat-seek pills synchronized to video.currentTime */
  showBeatControls?: boolean;
  beats?: HeroFilmBeat[];
  /** Custom fallback rendered when no video source is configured or playback fails */
  fallback?: React.ReactNode;
  className?: string;
}

const getConnectionSaveData = (): boolean => {
  try {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    return Boolean(nav.connection?.saveData);
  } catch {
    return false;
  }
};

/**
 * HeroVideoBackdrop — production-ready full-bleed HTML5 hero video wrapper
 * implementing AJASIPO's approved "Unified Plan" storyboard delivery spec:
 * - Source priority: AV1 WebM -> VP9 WebM -> H.264 MP4 (+ mobile vertical crop)
 * - Mandatory autoplay/muted/loop/playsInline + WebP poster for instant LCP
 * - Honors prefers-reduced-motion & Save-Data by serving the static poster only
 * - Graceful error & unconfigured fallback to high-res studio still (`hero-after.jpg`)
 */
export const HeroVideoBackdrop: React.FC<HeroVideoBackdropProps> = ({
  av1Src = import.meta.env.VITE_HERO_VIDEO_AV1,
  webmSrc = import.meta.env.VITE_HERO_VIDEO_WEBM,
  mp4Src = import.meta.env.VITE_HERO_VIDEO_MP4,
  mobileMp4Src = import.meta.env.VITE_HERO_VIDEO_MOBILE_MP4,
  posterSrc = import.meta.env.VITE_HERO_POSTER_URL ?? '/assets/ajasipo/hero-after.jpg',
  scrim = 'left',
  showBeatControls = true,
  beats = DEFAULT_HERO_BEATS,
  fallback,
  className,
}) => {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [saveData, setSaveData] = useState(false);
  const [activeBeatIdx, setActiveBeatIdx] = useState(0);

  useEffect(() => {
    setSaveData(getConnectionSaveData());
  }, []);

  const hasVideoSource = Boolean(av1Src || webmSrc || mp4Src || mobileMp4Src);
  const shouldUseVideo = hasVideoSource && !prefersReduced && !saveData && !hasError;

  const handleTimeUpdate = () => {
    const t = videoRef.current?.currentTime ?? 0;
    let matched = 0;
    for (let i = beats.length - 1; i >= 0; i--) {
      if (t >= beats[i].timeSec - 0.08) {
        matched = i;
        break;
      }
    }
    setActiveBeatIdx((prev) => (prev === matched ? prev : matched));
  };

  const handleSeekBeat = (beat: HeroFilmBeat, idx: number) => {
    setActiveBeatIdx(idx);
    const el = videoRef.current;
    if (!el) return;
    try {
      el.currentTime = beat.timeSec;
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // ignore autoplay policy interruption
        });
      }
    } catch {
      // ignore seeking before metadata ready
    }
  };

  return (
    <div
      className={cn(
        'relative w-full h-full overflow-hidden bg-ajasipo-cream select-none',
        className
      )}
    >
      {shouldUseVideo ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={posterSrc}
          onTimeUpdate={handleTimeUpdate}
          onError={() => setHasError(true)}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-[72%_50%] md:object-center"
        >
          {mobileMp4Src && (
            <source src={mobileMp4Src} media="(max-width: 768px)" type="video/mp4" />
          )}
          {av1Src && (
            <source src={av1Src} type='video/webm; codecs="av01.0.05M.08"' />
          )}
          {webmSrc && <source src={webmSrc} type="video/webm" />}
          {mp4Src && <source src={mp4Src} type="video/mp4" />}
        </video>
      ) : fallback ? (
        fallback
      ) : (
        <img
          src={posterSrc}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-[74%_50%] md:object-center"
        />
      )}

      {/* Subtle directional warm-limestone scrim preserving left 42% AAA headline contrast */}
      {scrim === 'left' && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(244,241,234,0.94) 0%, rgba(244,241,234,0.8) 38%, rgba(244,241,234,0.12) 68%, rgba(244,241,234,0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 md:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(244,241,234,0.86) 0%, rgba(244,241,234,0.45) 42%, rgba(244,241,234,0.12) 100%)',
            }}
          />
        </>
      )}

      {scrim === 'top' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(244,241,234,0.9) 0%, rgba(244,241,234,0.3) 44%, rgba(244,241,234,0) 100%)',
          }}
        />
      )}

      {/* Minimal beat-seek controls synced to approved 12s loop (only when video is active) */}
      {shouldUseVideo && showBeatControls && (
        <div
          className="hidden sm:flex items-center gap-1 absolute bottom-5 right-5 z-20 p-1 rounded-full bg-ajasipo-cream/86 backdrop-blur-md border border-ajasipo-line shadow-sm"
          role="group"
          aria-label={lang === 'as' ? 'ভিডিঅ’ দৃশ্য নিৰ্বাচন' : 'Hero film chapters'}
        >
          {beats.map((beat, idx) => {
            const active = idx === activeBeatIdx;
            return (
              <button
                key={beat.id}
                type="button"
                onClick={() => handleSeekBeat(beat, idx)}
                aria-pressed={active}
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-signal',
                  active
                    ? 'bg-ajasipo-ink text-ajasipo-cream'
                    : 'text-ajasipo-stone hover:text-ajasipo-ink'
                )}
              >
                <span className={active ? 'text-ajasipo-cream/80' : 'opacity-60'}>
                  {beat.code}
                </span>
                <span>{lang === 'as' ? beat.labelAs : beat.labelEn}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
