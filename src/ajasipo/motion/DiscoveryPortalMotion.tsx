import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { AJASIPO_MOTION } from '../design/tokens';
import { ArchitecturalFrame } from './ArchitecturalFrame';
import { cn } from '../lib/cn';

/**
 * DiscoveryPortalMotion — restrained architectural SVG path trace around
 * the Business Discovery CTA section (inspired by Motive One's SVG emblem CTA,
 * reimagined in hairline Deep Mineral Teal instead of neon glow).
 */
export const DiscoveryPortalMotion: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const cardY = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <div ref={ref} className={cn('relative', className)}>
      {/* Background architectural drafting paths */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45 overflow-visible"
        fill="none"
        preserveAspectRatio="none"
      >
        {prefersReduced ? (
          <>
            <path d="M -20 340 Q 220 20 600 20" stroke="#0E5A58" strokeOpacity="0.22" strokeWidth="1.25" />
            <path d="M 1220 340 Q 980 20 600 20" stroke="#0E5A58" strokeOpacity="0.22" strokeWidth="1.25" />
          </>
        ) : (
          <>
            <motion.path
              d="M -20 340 Q 220 20 600 20"
              stroke="#0E5A58"
              strokeOpacity="0.3"
              strokeWidth="1.25"
              style={{ pathLength }}
            />
            <motion.path
              d="M 1220 340 Q 980 20 600 20"
              stroke="#0E5A58"
              strokeOpacity="0.3"
              strokeWidth="1.25"
              style={{ pathLength }}
            />
          </>
        )}
      </svg>

      <motion.div
        style={prefersReduced ? undefined : { y: cardY }}
        transition={{ ease: AJASIPO_MOTION.ease }}
        className="relative z-10"
      >
        <ArchitecturalFrame tone="teal" size={18} offset={-8}>
          {children}
        </ArchitecturalFrame>
      </motion.div>
    </div>
  );
};
