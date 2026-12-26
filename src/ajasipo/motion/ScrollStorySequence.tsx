import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { AJASIPO_MOTION } from '../design/tokens';
import { ArchitecturalFrame } from './ArchitecturalFrame';
import { EcosystemBlueprint, type EcosystemStage } from './EcosystemBlueprint';
import { cn } from '../lib/cn';

interface StoryStageItem {
  index: string;
  stage: EcosystemStage;
  titleEn: string;
  titleAs: string;
  summaryEn: string;
  summaryAs: string;
  signalEn: string;
  signalAs: string;
}

const STORY_STAGES: StoryStageItem[] = [
  {
    index: '01',
    stage: 'disconnected',
    titleEn: 'Disconnected',
    titleAs: 'বিচ্ছিন্ন (Disconnected)',
    summaryEn:
      'Business information and processes are scattered across messages, spreadsheets, and separate manual logs.',
    summaryAs:
      'ব্যৱসায়ৰ তথ্য আৰু প্ৰক্ৰিয়াসমূহ মেছেজ, স্প্ৰেডশ্বিট আৰু বেলেগ বেলেগ মেনুৱেল বহীত বিচ্ছিন্ন হৈ থাকে।',
    signalEn: 'Scattered tools · Repeated follow-ups',
    signalAs: 'বিচ্ছিন্ন সঁজুলি · বাৰে বাৰে ফ’ল’-আপ',
  },
  {
    index: '02',
    stage: 'understanding',
    titleEn: 'Understanding',
    titleAs: 'বুজাবুজি (Understanding)',
    summaryEn:
      'Ajasipo studies how the business actually operates and identifies bottlenecks, duplicate entry, and visibility gaps.',
    summaryAs:
      'AJASIPO-এ ব্যৱসায় কেনেকৈ চলে অধ্যয়ন কৰে আৰু মূল বাধা, দুবাৰ কৰা কাম আৰু তথ্যৰ অভাৱ চিনাক্ত কৰে।',
    signalEn: 'Process mapping · Bottleneck audit',
    signalAs: 'প্ৰক্ৰিয়া মেপিং · বাধা নিৰীক্ষণ',
  },
  {
    index: '03',
    stage: 'connected',
    titleEn: 'Connected',
    titleAs: 'সংযুক্ত (Connected)',
    summaryEn:
      'Different workflows, approvals, and existing tools begin connecting into one reliable operational pathway.',
    summaryAs:
      'বিভিন্ন কৰ্মপ্ৰবাহ, অনুমোদন আৰু বৰ্তমানৰ সঁজুলিবোৰ এটা নিৰ্ভৰযোগ্য পথত সংযুক্ত হ’বলৈ আৰম্ভ কৰে।',
    signalEn: 'Unified handoffs · Shared records',
    signalAs: 'সংযুক্ত সমন্বয় · একক ৰেকৰ্ড',
  },
  {
    index: '04',
    stage: 'intelligent',
    titleEn: 'Intelligent',
    titleAs: 'বুদ্ধিমান (Intelligent)',
    summaryEn:
      'The business operates with better visibility, calmer coordination, and smarter systems tailored to its team.',
    summaryAs:
      'স্পষ্ট দৃশ্যমানতা, সহজ সমন্বয় আৰু দলৰ উপযোগী স্মাৰ্ট প্ৰণালীৰে ব্যৱসায় সুচাৰুৰূপে চলে।',
    signalEn: 'Live visibility · Practical systems',
    signalAs: 'স্পষ্ট দৃশ্যমানতা · ব্যৱহাৰিক প্ৰণালী',
  },
];

/**
 * ScrollStorySequence — Motive-One-inspired pinned 4-stage sequential storytelling.
 * Uses native CSS sticky inside a natural scroll track (NO scroll hijacking / NO trapping).
 * Automatically falls back to an interactive non-pinned tabbed layout on mobile (<1024px)
 * and when prefers-reduced-motion is enabled.
 */
export const ScrollStorySequence: React.FC<{ className?: string }> = ({ className }) => {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const usePinned = isDesktop && !prefersReduced;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, AJASIPO_MOTION.springScroll);
  const railScaleY = useTransform(smoothProgress, [0, 1], [0.25, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (!usePinned) return;
    const next = v < 0.25 ? 0 : v < 0.5 ? 1 : v < 0.75 ? 2 : 3;
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const handleJump = (idx: number) => {
    setActiveIndex(idx);
    if (!usePinned || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(trackRef.current.offsetHeight - window.innerHeight, 1);
    const targetY = docTop + scrollable * ((idx + 0.15) / STORY_STAGES.length);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const current = STORY_STAGES[activeIndex] ?? STORY_STAGES[0];

  return (
    <div ref={trackRef} className={cn('relative', usePinned ? 'min-h-[260vh]' : '', className)}>
      <div className={cn(usePinned ? 'sticky top-20 py-4' : 'py-2')}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Sequential Stage Narrative & Progress Rail */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between border-b border-ajasipo-line pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ajasipo-teal font-semibold">
                {lang === 'as' ? 'প্ৰক্ৰিয়া ৰূপান্তৰ' : 'Transformation Sequence'}
              </span>
              <span className="font-mono text-[11px] text-ajasipo-muted tnum">
                {current.index} / 0{STORY_STAGES.length}
              </span>
            </div>

            <div className="relative pl-5 space-y-2">
              {/* Hairline vertical progress rail */}
              <div
                aria-hidden="true"
                className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-ajasipo-line overflow-hidden"
              >
                {usePinned ? (
                  <motion.div
                    style={{ scaleY: railScaleY, transformOrigin: '50% 0%' }}
                    className="h-full w-full bg-ajasipo-teal"
                  />
                ) : (
                  <motion.div
                    animate={{ scaleY: (activeIndex + 1) / STORY_STAGES.length }}
                    transition={{ duration: 0.4, ease: AJASIPO_MOTION.ease }}
                    style={{ transformOrigin: '50% 0%' }}
                    className="h-full w-full bg-ajasipo-teal"
                  />
                )}
              </div>

              {STORY_STAGES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => handleJump(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={cn(
                      'w-full text-left rounded-2xl border px-4 py-3.5 transition-all duration-300',
                      isActive
                        ? 'bg-white border-ajasipo-teal/50 shadow-sm'
                        : 'bg-transparent border-transparent hover:bg-white/55 hover:border-ajasipo-line'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          'font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full transition-colors',
                          isActive
                            ? item.stage === 'disconnected'
                              ? 'bg-ajasipo-terracotta-soft text-ajasipo-terracotta'
                              : item.stage === 'intelligent'
                              ? 'bg-ajasipo-emerald-soft text-ajasipo-emerald'
                              : 'bg-ajasipo-teal-soft text-ajasipo-teal'
                            : 'bg-ajasipo-paper text-ajasipo-muted'
                        )}
                      >
                        {item.index}
                      </span>
                      <span
                        className={cn(
                          'font-display text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] transition-colors',
                          isActive ? 'text-ajasipo-ink' : 'text-ajasipo-muted'
                        )}
                      >
                        {lang === 'as' ? item.titleAs : item.titleEn}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: AJASIPO_MOTION.ease }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2.5 text-[14.5px] leading-[1.6] text-ajasipo-stone">
                            {lang === 'as' ? item.summaryAs : item.summaryEn}
                          </p>
                          <p className="pt-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ajasipo-teal">
                            → {lang === 'as' ? item.signalAs : item.signalEn}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Transforming Architectural Ecosystem */}
          <div className="lg:col-span-7">
            <ArchitecturalFrame tone="teal" size={14} offset={-6}>
              <div className="rounded-3xl bg-white border border-ajasipo-line p-4 sm:p-7 shadow-editorial">
                <div className="flex items-center justify-between gap-2 pb-3 mb-2 border-b border-ajasipo-line/80">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ajasipo-muted">
                    {lang === 'as' ? 'প্ৰণালী দৃশ্য' : 'System State'} · {current.index}
                  </span>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium border',
                      current.stage === 'disconnected'
                        ? 'bg-ajasipo-terracotta-soft text-ajasipo-terracotta border-[#ECC5B7]'
                        : current.stage === 'intelligent'
                        ? 'bg-ajasipo-emerald-soft text-ajasipo-emerald border-[#B8E1D0]'
                        : 'bg-ajasipo-teal-soft text-ajasipo-teal border-ajasipo-teal-border'
                    )}
                  >
                    <span
                      className={cn(
                        'w-1.5 h-1.5 rounded-full',
                        current.stage === 'disconnected'
                          ? 'bg-ajasipo-terracotta'
                          : current.stage === 'intelligent'
                          ? 'bg-ajasipo-emerald'
                          : 'bg-ajasipo-teal'
                      )}
                    />
                    {lang === 'as' ? current.titleAs : current.titleEn}
                  </span>
                </div>

                <EcosystemBlueprint stage={current.stage} showTelemetry={true} />
              </div>
            </ArchitecturalFrame>
          </div>
        </div>
      </div>
    </div>
  );
};
