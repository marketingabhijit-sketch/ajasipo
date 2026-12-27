import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'motion/react';
import { AJASIPO_MOTION } from './tokens';
import { cn } from '../lib/cn';

/**
 * EditorialReveal — Restrained entrance: gentle vertical glide + opacity settle.
 */
export const EditorialReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}> = ({ children, delay = 0, y = 16, className }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={AJASIPO_MOTION.viewport}
    transition={{
      duration: AJASIPO_MOTION.duration.reveal,
      delay,
      ease: AJASIPO_MOTION.ease,
    }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * MaskedHeadline — line-by-line clipped kinetic headline reveal.
 */
export const MaskedHeadline: React.FC<{
  lines: string[];
  className?: string;
  lineClassName?: string;
  accentLineIndex?: number;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3';
}> = ({ lines, className, lineClassName, accentLineIndex, delay = 0, as = 'h2' }) => {
  const Tag = as;
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
          <motion.span
            className={cn(
              'block',
              accentLineIndex === i && 'text-[#2B4C7E]',
              lineClassName
            )}
            initial={{ y: '108%', opacity: 0.25 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.65,
              delay: delay + i * 0.08,
              ease: AJASIPO_MOTION.ease,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

/**
 * ScrollRule — subtle hairline reading progress bar.
 */
export const ScrollRule: React.FC<{
  targetRef?: React.RefObject<HTMLElement>;
  className?: string;
  tone?: 'teal' | 'light';
}> = ({ targetRef, className, tone = 'teal' }) => {
  const { scrollYProgress } = useScroll(
    targetRef ? { target: targetRef, offset: ['start end', 'end start'] } : undefined
  );
  const scaleX = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className={cn(
        'h-[2px] w-full overflow-hidden rounded-full',
        tone === 'light' ? 'bg-white/15' : 'bg-[#DCE3EC]',
        className
      )}
    >
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className={cn(
          'h-full w-full',
          tone === 'light' ? 'bg-[#8CB3E2]' : 'bg-[#2B4C7E]'
        )}
      />
    </div>
  );
};

/**
 * MagneticAction — restrained desktop pointer drift for primary CTAs.
 */
export const MagneticAction: React.FC<{
  children: React.ReactNode;
  strength?: number;
  className?: string;
}> = ({ children, strength = 0.14, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  );
};

/**
 * ConnectedSystemDiagram — clean light SVG diagram demonstrating
 * fragmented business operations resolving into a calm connected system.
 */
export const ConnectedSystemDiagram: React.FC<{
  connected: boolean;
  className?: string;
}> = ({ connected, className }) => {
  const nodes = [
    { id: 'chat', label: 'Messages', x: connected ? 110 : 62, y: connected ? 92 : 64 },
    { id: 'sheets', label: 'Sheets', x: connected ? 110 : 284, y: connected ? 176 : 82 },
    { id: 'approvals', label: 'Approvals', x: connected ? 110 : 88, y: connected ? 260 : 272 },
    { id: 'reports', label: 'Visibility', x: connected ? 330 : 292, y: connected ? 176 : 258 },
  ];

  const paths = connected
    ? [
        'M 110 92 C 175 92, 175 176, 220 176',
        'M 110 176 L 220 176',
        'M 110 260 C 175 260, 175 176, 220 176',
        'M 220 176 L 330 176',
      ]
    : [
        'M 62 64 Q 160 140 284 82',
        'M 284 82 Q 190 190 88 272',
        'M 88 272 Q 190 220 292 258',
        'M 62 64 Q 110 180 88 272',
      ];

  return (
    <svg
      viewBox="0 0 420 340"
      className={cn('w-full h-auto', className)}
      fill="none"
      role="img"
      aria-label={connected ? 'Unified connected workflow' : 'Disconnected scattered tools'}
    >
      <circle cx="220" cy="176" r="118" stroke="#161F2E" strokeOpacity="0.08" strokeDasharray="3 7" />
      <circle cx="220" cy="176" r="68" stroke="#2A6F5B" strokeOpacity={connected ? 0.28 : 0.1} />

      {paths.map((d, i) => (
        <motion.path
          key={i}
          animate={{ d, stroke: connected ? '#2A6F5B' : '#B8533A', strokeOpacity: connected ? 0.85 : 0.55 }}
          strokeWidth={connected ? 2 : 1.5}
          strokeDasharray={connected ? '0 0' : '5 6'}
          transition={{ duration: 0.65, ease: AJASIPO_MOTION.ease }}
        />
      ))}

      <motion.g
        animate={{ scale: connected ? 1 : 0.88, opacity: connected ? 1 : 0.55 }}
        transition={{ duration: 0.5, ease: AJASIPO_MOTION.ease }}
        style={{ transformOrigin: '220px 176px' }}
      >
        <rect x="190" y="146" width="60" height="60" rx="16" fill="#161F2E" />
        <path
          d="M206 190L216.8 162H223.2L234 190"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="220" cy="180.5" r="4.4" fill="#6FA0D8" />
        <circle cx="220" cy="180.5" r="1.8" fill="#FFFFFF" />
      </motion.g>

      {nodes.map((node) => (
        <motion.g
          key={node.id}
          animate={{ x: node.x, y: node.y }}
          transition={{ duration: 0.65, ease: AJASIPO_MOTION.ease }}
        >
          <rect
            x="-50"
            y="-18"
            width="100"
            height="36"
            rx="18"
            fill="#FFFFFF"
            stroke={connected ? '#2A6F5B' : '#C5D0DF'}
            strokeWidth="1.25"
          />
          <circle
            cx="-32"
            cy="0"
            r="3.5"
            fill={connected ? '#2A6F5B' : '#B8533A'}
          />
          <text
            x="6"
            y="4"
            textAnchor="middle"
            fill="#161F2E"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="Manrope, system-ui, sans-serif"
          >
            {node.label}
          </text>
        </motion.g>
      ))}
    </svg>
  );
};
