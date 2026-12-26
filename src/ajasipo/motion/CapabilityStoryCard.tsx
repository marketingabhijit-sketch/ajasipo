import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AJASIPO_MOTION } from '../design/tokens';
import { cn } from '../lib/cn';

interface CapabilityStoryCardProps {
  index: string;
  title: string;
  summary: string;
  examples: string[];
  visual: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * CapabilityStoryCard — scroll-responsive business story card for AJASIPO capabilities.
 * Features a top numbered progress bar, gentle hover scale on the inner visual,
 * and smooth editorial reveal without jarring bounces.
 */
export const CapabilityStoryCard: React.FC<CapabilityStoryCardProps> = ({
  index,
  title,
  summary,
  examples,
  visual,
  delay = 0,
  className,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={AJASIPO_MOTION.viewport}
      transition={{
        duration: AJASIPO_MOTION.duration.reveal,
        delay,
        ease: AJASIPO_MOTION.ease,
      }}
      className={cn(
        'group relative h-full rounded-2xl border border-ajasipo-line bg-white p-7 flex flex-col justify-between gap-7 overflow-hidden transition-all duration-300 hover:border-ajasipo-teal/55 hover:shadow-editorial',
        className
      )}
    >
      {/* Top hairline progress connector rule */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-ajasipo-paper overflow-hidden"
      >
        <motion.div
          initial={prefersReduced ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={AJASIPO_MOTION.viewport}
          transition={{
            duration: AJASIPO_MOTION.duration.path,
            delay: delay + 0.1,
            ease: AJASIPO_MOTION.ease,
          }}
          style={{ transformOrigin: '0% 50%' }}
          className="h-full w-full bg-ajasipo-teal/75"
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2">
            <span className="font-mono text-[11.5px] font-semibold text-ajasipo-teal tracking-[0.12em] tnum">
              {index}
            </span>
            <span className="h-[1px] w-6 bg-ajasipo-line-strong group-hover:w-10 group-hover:bg-ajasipo-teal transition-all duration-300" />
          </div>
          <div className="flex flex-wrap gap-1.5 justify-end">
            {examples.map((ex) => (
              <span
                key={ex}
                className="px-2.5 py-0.5 rounded-full bg-ajasipo-paper text-[11px] font-medium text-ajasipo-stone"
              >
                {ex}
              </span>
            ))}
          </div>
        </div>

        <h3 className="font-display text-[25px] sm:text-[28px] font-semibold tracking-[-0.025em] text-ajasipo-ink">
          {title}
        </h3>

        <p className="text-[15px] leading-[1.64] text-ajasipo-stone max-w-[56ch]">
          {summary}
        </p>
      </div>

      {/* Subtle inner diagram scale without bouncing the card */}
      <div className="transition-transform duration-500 ease-out group-hover:scale-[1.018]">
        {visual}
      </div>
    </motion.article>
  );
};
