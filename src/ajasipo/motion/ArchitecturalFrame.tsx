import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AJASIPO_MOTION } from '../design/tokens';
import { cn } from '../lib/cn';

interface ArchitecturalFrameProps {
  children: React.ReactNode;
  tone?: 'light' | 'dark' | 'teal';
  size?: number;
  offset?: number;
  animate?: boolean;
  className?: string;
}

/**
 * ArchitecturalFrame — restrained corner-bracket reticle framing (⌜ ⌝ ⌞ ⌟)
 * inspired by precision drafting blueprints rather than neon outlines.
 */
export const ArchitecturalFrame: React.FC<ArchitecturalFrameProps> = ({
  children,
  tone = 'teal',
  size = 12,
  offset = 0,
  animate = true,
  className,
}) => {
  const prefersReduced = useReducedMotion();
  const colorClass =
    tone === 'dark'
      ? 'border-white/25'
      : tone === 'light'
      ? 'border-ajasipo-line-strong'
      : 'border-ajasipo-teal/45';

  const cornerBase = cn('absolute pointer-events-none', colorClass);
  const styleSize = { width: size, height: size };

  const corners = [
    { key: 'tl', cls: 'border-t border-l', pos: { top: offset, left: offset }, dx: -4, dy: -4 },
    { key: 'tr', cls: 'border-t border-r', pos: { top: offset, right: offset }, dx: 4, dy: -4 },
    { key: 'bl', cls: 'border-b border-l', pos: { bottom: offset, left: offset }, dx: -4, dy: 4 },
    { key: 'br', cls: 'border-b border-r', pos: { bottom: offset, right: offset }, dx: 4, dy: 4 },
  ];

  return (
    <div className={cn('relative', className)}>
      {corners.map((c, idx) =>
        animate && !prefersReduced ? (
          <motion.span
            key={c.key}
            aria-hidden="true"
            initial={{ opacity: 0, x: c.dx, y: c.dy }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={AJASIPO_MOTION.viewport}
            transition={{
              duration: AJASIPO_MOTION.duration.base,
              delay: idx * 0.04,
              ease: AJASIPO_MOTION.ease,
            }}
            style={{ ...styleSize, ...c.pos }}
            className={cn(cornerBase, c.cls)}
          />
        ) : (
          <span
            key={c.key}
            aria-hidden="true"
            style={{ ...styleSize, ...c.pos }}
            className={cn(cornerBase, c.cls)}
          />
        )
      )}
      {children}
    </div>
  );
};
