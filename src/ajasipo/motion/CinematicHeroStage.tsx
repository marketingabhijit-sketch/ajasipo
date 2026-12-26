import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { AJASIPO_MOTION } from '../design/tokens';
import { ArchitecturalFrame } from './ArchitecturalFrame';
import { EcosystemBlueprint, type EcosystemStage } from './EcosystemBlueprint';
import { cn } from '../lib/cn';

interface HeroScene {
  id: string;
  index: string;
  stage: EcosystemStage;
  labelEn: string;
  labelAs: string;
  captionEn: string;
  captionAs: string;
}

const HERO_SCENES: HeroScene[] = [
  {
    id: 'challenges',
    index: '01',
    stage: 'disconnected',
    labelEn: 'Challenges',
    labelAs: 'প্ৰত্যাহ্বান',
    captionEn: 'Scattered tools, manual loops & hidden handoff delays',
    captionAs: 'বিচ্ছিন্ন সঁজুলি, মেনুৱেল কাম আৰু লুকাই থকা পলম',
  },
  {
    id: 'workflows',
    index: '02',
    stage: 'connected',
    labelEn: 'Workflows',
    labelAs: 'কৰ্মপ্ৰবাহ',
    captionEn: 'People, approvals & records connected on one axis',
    captionAs: 'মানুহ, অনুমোদন আৰু ৰেকৰ্ড এটা স্পষ্ট পথত সংযুক্ত',
  },
  {
    id: 'systems',
    index: '03',
    stage: 'intelligent',
    labelEn: 'Solutions',
    labelAs: 'সমাধান',
    captionEn: 'Practical business systems built for daily clarity',
    captionAs: 'দৈনন্দিন স্পষ্টতাৰ বাবে নিৰ্মিত ব্যৱহাৰিক প্ৰণালী',
  },
];

interface CinematicHeroStageProps {
  className?: string;
}

/**
 * CinematicHeroStage — Motive-One-inspired multi-scene selector adapted to AJASIPO.
 * Communicates: Business Challenges -> Connected Workflows -> Practical Technology Solutions.
 * Auto-advances smoothly with linear progress indicator bars; pauses on hover/focus;
 * respects prefers-reduced-motion.
 */
export const CinematicHeroStage: React.FC<CinematicHeroStageProps> = ({ className }) => {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const cycleMs = AJASIPO_MOTION.duration.heroCycle * 1000;
  const active = HERO_SCENES[sceneIdx] ?? HERO_SCENES[0];

  useEffect(() => {
    if (prefersReduced || paused) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, cycleMs);
    return () => window.clearInterval(timer);
  }, [prefersReduced, paused, cycleMs]);

  return (
    <div
      className={cn('relative w-full max-w-[560px] mx-auto', className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Subtle Mineral Teal architectural ambient lift */}
      <div
        aria-hidden="true"
        className="absolute inset-x-10 bottom-8 top-14 rounded-full blur-3xl pointer-events-none opacity-60"
        style={{
          background:
            'radial-gradient(ellipse at 50% 56%, rgba(14, 90, 88, 0.17), rgba(14, 90, 88, 0.02) 58%, transparent 80%)',
        }}
      />

      <ArchitecturalFrame tone="teal" size={14} offset={-6}>
        <div className="relative rounded-3xl border border-ajasipo-line bg-gradient-to-b from-white via-[#FAF9F6] to-[#F1EEE7] p-4 sm:p-5 shadow-editorial overflow-hidden">
          {/* Header status line */}
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-ajasipo-line/80">
            <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ajasipo-muted">
              <span
                className={cn(
                  'w-1.5 h-1.5 rounded-full transition-colors duration-500',
                  active.stage === 'disconnected'
                    ? 'bg-ajasipo-terracotta'
                    : active.stage === 'intelligent'
                    ? 'bg-ajasipo-emerald'
                    : 'bg-ajasipo-teal'
                )}
              />
              {lang === 'as' ? active.labelAs : active.labelEn}
            </span>
            <span className="font-mono text-[10.5px] tracking-[0.1em] text-ajasipo-stone tnum">
              {active.index} / 0{HERO_SCENES.length}
            </span>
          </div>

          {/* Subtle camera-drift caption & live isometric ecosystem */}
          <div className="pt-2">
            <AnimatePresence mode="wait">
              <motion.p
                key={active.id + lang}
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.28, ease: AJASIPO_MOTION.ease }}
                className="text-[12.5px] font-medium text-ajasipo-stone px-1 min-h-[20px]"
              >
                {lang === 'as' ? active.captionAs : active.captionEn}
              </motion.p>
            </AnimatePresence>

            <motion.div
              animate={
                prefersReduced
                  ? undefined
                  : {
                      scale: sceneIdx === 1 ? 1.015 : 1,
                    }
              }
              transition={{ duration: 0.75, ease: AJASIPO_MOTION.ease }}
            >
              <EcosystemBlueprint stage={active.stage} showTelemetry={true} />
            </motion.div>
          </div>

          {/* Linear progress selector tabs (Motive One inspired, AJASIPO restrained style) */}
          <div
            className="mt-3 pt-3 border-t border-ajasipo-line/80 grid grid-cols-3 gap-2"
            role="tablist"
            aria-label={lang === 'as' ? 'দৃশ্য নিৰ্বাচন' : 'Hero process scenes'}
          >
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === sceneIdx;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSceneIdx(idx)}
                  className={cn(
                    'text-left rounded-xl px-2.5 py-2 transition-colors border',
                    isActive
                      ? 'bg-white border-ajasipo-teal/45 text-ajasipo-ink'
                      : 'bg-transparent border-transparent text-ajasipo-muted hover:text-ajasipo-ink hover:bg-white/60'
                  )}
                >
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="font-mono text-[9.5px] font-semibold text-ajasipo-teal">
                      {scene.index}
                    </span>
                    <span className="text-[11.5px] font-medium truncate">
                      {lang === 'as' ? scene.labelAs : scene.labelEn}
                    </span>
                  </div>
                  <div className="h-[2px] w-full bg-ajasipo-line rounded-full overflow-hidden">
                    {isActive && !prefersReduced && !paused ? (
                      <motion.div
                        key={`prog-${scene.id}-${sceneIdx}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AJASIPO_MOTION.duration.heroCycle, ease: 'linear' }}
                        style={{ transformOrigin: '0% 50%' }}
                        className="h-full w-full bg-ajasipo-teal"
                      />
                    ) : (
                      <div
                        className={cn(
                          'h-full w-full transition-colors',
                          isActive ? 'bg-ajasipo-teal' : 'bg-transparent'
                        )}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </ArchitecturalFrame>
    </div>
  );
};
