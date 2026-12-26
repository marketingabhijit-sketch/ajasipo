import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';

type ViewMode = 'auto' | 'before' | 'after';

const LABELS = {
  en: {
    before: 'Before',
    auto: 'Auto',
    after: 'After',
    ariaRegion: 'Animated transformation from cluttered manual desk to unified modern workspace',
  },
  as: {
    before: 'আগতে',
    auto: 'স্বয়ংক্ৰিয়',
    after: 'পাছত',
    ariaRegion: 'অসংগঠিত মেজৰ পৰা সুসংগঠিত আধুনিক কৰ্মক্ষেত্ৰলৈ ৰূপান্তৰ',
  },
} as const;

/**
 * HeroTransformationBg — Full-bleed pixel-aligned real-image transformation.
 * Sweeps seamlessly between cluttered manual operations (hero-before.jpg)
 * and a calm unified architectural workspace (hero-after.jpg) using a
 * GPU-composited clip-path wipe, subtle breathing zoom, and mineral-teal seam.
 */
export const HeroTransformationBg: React.FC = () => {
  const { lang } = useLanguage();
  const labels = LABELS[lang];

  // Progress: 0 = fully "Before" (manual desk), 100 = fully "After" (unified studio)
  const progress = useMotionValue(100);
  const clipPath = useTransform(progress, (v) => `inset(0 ${Math.max(0, Math.min(100, 100 - v))}% 0 0)`);
  const seamLeft = useTransform(progress, (v) => `${Math.max(0, Math.min(100, v))}%`);
  const seamOpacity = useTransform(progress, (v) => (v <= 1 || v >= 99 ? 0 : 1));

  const [mode, setMode] = useState<ViewMode>('auto');
  const [reducedMotion, setReducedMotion] = useState(false);
  const animRef = useRef<{ stop: () => void } | null>(null);
  const cycleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, []);

  const stopAll = () => {
    animRef.current?.stop();
    animRef.current = null;
    if (cycleTimerRef.current !== null) {
      window.clearTimeout(cycleTimerRef.current);
      cycleTimerRef.current = null;
    }
  };

  useEffect(() => {
    stopAll();

    if (reducedMotion) {
      progress.set(100);
      return;
    }

    if (mode === 'before') {
      animRef.current = animate(progress, 0, {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      });
      return () => stopAll();
    }

    if (mode === 'after') {
      animRef.current = animate(progress, 100, {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      });
      return () => stopAll();
    }

    // Calm cinematic loop: start at Before -> sweep right to After -> hold -> gently return
    let cancelled = false;
    const runLoop = (fromStart: boolean) => {
      if (cancelled) return;
      if (fromStart) progress.set(0);

      // Pause briefly on the cluttered manual desk so viewer registers it
      cycleTimerRef.current = window.setTimeout(() => {
        if (cancelled) return;
        animRef.current = animate(progress, 100, {
          duration: 2.6,
          ease: [0.22, 1, 0.36, 1],
          onComplete: () => {
            if (cancelled) return;
            // Hold peacefully on the transformed unified workspace
            cycleTimerRef.current = window.setTimeout(() => {
              if (cancelled) return;
              animRef.current = animate(progress, 0, {
                duration: 1.9,
                ease: [0.42, 0, 0.58, 1],
                onComplete: () => {
                  if (!cancelled) runLoop(false);
                },
              });
            }, 3800);
          },
        });
      }, 1600);
    };

    runLoop(true);

    return () => {
      cancelled = true;
      stopAll();
    };
  }, [mode, reducedMotion, progress]);

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-ajasipo-cream select-none"
      role="region"
      aria-label={labels.ariaRegion}
    >
      {/* Synchronized gentle Ken Burns scale keeps both layers pixel-locked */}
      <motion.div
        className="absolute inset-0 w-full h-full will-change-transform"
        animate={reducedMotion ? undefined : { scale: [1, 1.035, 1] }}
        transition={
          reducedMotion
            ? undefined
            : { duration: 22, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        {/* Base Layer: Before (fragmented manual operations desk) */}
        <img
          src="/assets/ajasipo/hero-before.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-[76%_50%] sm:object-[72%_50%] lg:object-center"
        />

        {/* Revealed Layer: After (calm unified modern studio workspace) */}
        <motion.div
          style={{ clipPath }}
          className="absolute inset-0 w-full h-full will-change-[clip-path]"
          aria-hidden="true"
        >
          <img
            src="/assets/ajasipo/hero-after.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-[76%_50%] sm:object-[72%_50%] lg:object-center"
          />
        </motion.div>

        {/* Subtle Mineral Teal architectural wipe seam */}
        {!reducedMotion && (
          <motion.div
            style={{ left: seamLeft, opacity: seamOpacity }}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] -translate-x-1/2 bg-ajasipo-teal/85 shadow-[0_0_24px_4px_rgba(14,90,88,0.32)]"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-ajasipo-teal ring-4 ring-white/80" />
          </motion.div>
        )}
      </motion.div>

      {/* Editorial Warm Limestone directional scrim — preserves headline legibility on left & lets right image shine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F6F4EF]/95 via-[#F6F4EF]/82 via-42% to-[#F6F4EF]/10 lg:via-[#F6F4EF]/68 lg:via-44% lg:to-transparent"
      />
      {/* Mobile top scrim for comfortable reading above the desk */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F6F4EF]/55 via-transparent via-45% to-[#F6F4EF]/65 lg:from-transparent lg:to-[#F6F4EF]/20"
      />

      {/* Minimal, non-intrusive transformation state control tucked at bottom-right */}
      {!reducedMotion && (
        <div className="hidden sm:flex items-center gap-1 absolute bottom-5 right-5 z-20 p-1 rounded-full bg-white/80 backdrop-blur-md border border-ajasipo-line/90 shadow-sm">
          {(['before', 'auto', 'after'] as const).map((item) => {
            const active = mode === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setMode(item)}
                aria-pressed={active}
                className={`px-3 py-1 rounded-full font-mono text-[10.5px] uppercase tracking-[0.08em] font-medium transition-colors ${
                  active
                    ? 'bg-ajasipo-ink text-ajasipo-cream'
                    : 'text-ajasipo-stone hover:text-ajasipo-ink'
                }`}
              >
                {labels[item]}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
