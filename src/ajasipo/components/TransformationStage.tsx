import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../lib/cn';

interface TransformationStageProps {
  beforeLabel: string;
  afterLabel: string;
  beforeCaption: string;
  afterCaption: string;
  sliderAriaLabel: string;
  hintLabel: string;
  className?: string;
}

/**
 * TransformationStage — Interactive Before/After architectural plate.
 * Uses the matching real limestone studio photographs (`hero-before.jpg` and
 * `hero-after.jpg`) so visitors immediately grasp what Ajasipo does:
 * turning fragmented manual effort into calm, working systems.
 */
export const TransformationStage: React.FC<TransformationStageProps> = ({
  beforeLabel,
  afterLabel,
  beforeCaption,
  afterCaption,
  sliderAriaLabel,
  hintLabel,
  className,
}) => {
  const prefersReduced = useReducedMotion();
  const [split, setSplit] = useState<number>(52);
  const [dragging, setDragging] = useState(false);

  const isAfterDominant = split < 50;

  return (
    <figure className={cn('space-y-3', className)}>
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/10] rounded-2xl overflow-hidden border border-ajasipo-line-strong/80 bg-[#DDD6C7] select-none touch-pan-y">
        {/* Base Layer: BEFORE (Scattered manual files & notebooks) */}
        <img
          src="/assets/ajasipo/hero-before.jpg"
          alt="Desk covered in stacked paper notebooks, loose notes, paper clips, and tangled cables representing manual business friction"
          width={1600}
          height={900}
          fetchPriority="high"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover object-[74%_50%] sm:object-[68%_50%] pointer-events-none"
        />

        {/* Top Clipped Layer: AFTER (Calm unified digital workspace) */}
        <div
          className={cn(
            'absolute inset-0 overflow-hidden pointer-events-none',
            !dragging && !prefersReduced && 'transition-[clip-path] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
          )}
          style={{ clipPath: `inset(0 0 0 ${split}%)` }}
        >
          <img
            src="/assets/ajasipo/hero-after.jpg"
            alt="The same desk transformed into a calm, connected workspace with one clear monitor and minimal notebook"
            width={1600}
            height={900}
            fetchPriority="high"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover object-[74%_50%] sm:object-[68%_50%] pointer-events-none"
          />
        </div>

        {/* Left Top Label (Before) */}
        <div
          className={cn(
            'absolute top-4 left-4 z-10 pointer-events-none transition-opacity duration-300',
            split < 16 ? 'opacity-0' : 'opacity-100'
          )}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ajasipo-ink/82 backdrop-blur-sm text-ajasipo-cream font-mono text-[10.5px] uppercase tracking-[0.12em]">
            <span className="w-1.5 h-1.5 rounded-full bg-ajasipo-signal" aria-hidden="true" />
            {beforeLabel}
          </span>
        </div>

        {/* Right Top Label (After) */}
        <div
          className={cn(
            'absolute top-4 right-4 z-10 pointer-events-none transition-opacity duration-300',
            split > 84 ? 'opacity-0' : 'opacity-100'
          )}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ajasipo-surface/92 backdrop-blur-sm text-ajasipo-ink border border-ajasipo-line font-mono text-[10.5px] uppercase tracking-[0.12em]">
            <span className="w-1.5 h-1.5 rounded-full bg-ajasipo-forest" aria-hidden="true" />
            {afterLabel}
          </span>
        </div>

        {/* Architectural Divider Rule & Tactile Grip */}
        <div
          aria-hidden="true"
          className={cn(
            'absolute inset-y-0 z-20 pointer-events-none -translate-x-1/2 flex items-center justify-center',
            !dragging && !prefersReduced && 'transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
          )}
          style={{ left: `${split}%` }}
        >
          <div className="absolute inset-y-0 w-[1.5px] bg-ajasipo-signal shadow-[0_0_0_1px_rgba(244,241,234,0.65)]" />
          <motion.div
            animate={dragging ? { scale: 1.08 } : { scale: 1 }}
            transition={{ duration: 0.16 }}
            className="relative w-10 h-10 rounded-full bg-ajasipo-ink text-ajasipo-cream border-2 border-ajasipo-cream shadow-editorial flex items-center justify-center"
          >
            <MoveHorizontal className="w-4 h-4" />
          </motion.div>
        </div>

        {/* Native Keyboard-Accessible Range Overlay (visually minimal, active on focus-visible) */}
        <label className="sr-only" htmlFor="ajasipo-transform-range">
          {sliderAriaLabel}
        </label>
        <input
          id="ajasipo-transform-range"
          type="range"
          min={4}
          max={96}
          step={1}
          value={Math.round(split)}
          onChange={(e) => setSplit(Number(e.target.value))}
          onPointerDown={() => setDragging(true)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onBlur={() => setDragging(false)}
          className={cn(
            'absolute inset-0 z-10 w-full h-full opacity-0 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ajasipo-signal',
            dragging ? 'cursor-grabbing' : 'cursor-ew-resize'
          )}
          style={{ accentColor: '#C8431F' }}
        />

        {/* Quick-toggle corner pill inside lower right (never hijacks page scroll) */}
        <div className="absolute bottom-3.5 right-3.5 z-30 flex items-center gap-1 p-1 rounded-full bg-ajasipo-cream/92 backdrop-blur-sm border border-ajasipo-line shadow-sm">
          <button
            type="button"
            onClick={() => setSplit(92)}
            aria-pressed={split >= 75}
            className={cn(
              'px-3 py-1 rounded-full font-mono text-[10.5px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-signal',
              split >= 75
                ? 'bg-ajasipo-ink text-ajasipo-cream'
                : 'text-ajasipo-stone hover:text-ajasipo-ink'
            )}
          >
            {beforeLabel}
          </button>
          <button
            type="button"
            onClick={() => setSplit(8)}
            aria-pressed={split <= 25}
            className={cn(
              'px-3 py-1 rounded-full font-mono text-[10.5px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-signal',
              split <= 25
                ? 'bg-ajasipo-ink text-ajasipo-cream'
                : 'text-ajasipo-stone hover:text-ajasipo-ink'
            )}
          >
            {afterLabel}
          </button>
        </div>
      </div>

      {/* Editorial Caption Line beneath plate */}
      <figcaption className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-[13px] text-ajasipo-stone border-b border-ajasipo-line pb-3">
        <span className="max-w-[60ch]">
          {isAfterDominant ? afterCaption : beforeCaption}
        </span>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ajasipo-muted shrink-0">
          {hintLabel}
        </span>
      </figcaption>
    </figure>
  );
};
