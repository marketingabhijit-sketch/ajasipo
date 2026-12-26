import React, { useState } from 'react';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { ProductEntry } from '../i18n/site';
import { AJASIPO_MOTION } from '../design/tokens';

/**
 * ProductShowcase — calm matte-graphite showcase plate for AJASIPO products.
 * KARYO Cobalt (#2553EB) stays strictly scoped to KARYO's own CTA button
 * so the studio identity remains unmistakably distinct from any single product.
 */
export const ProductShowcase: React.FC<{
  product: ProductEntry;
  onLaunchDemo: (openIntro?: boolean) => void;
}> = ({ product, onLaunchDemo }) => {
  const prefersReduced = useReducedMotion();
  const [activeMediaId, setActiveMediaId] = useState(product.media[0]?.id ?? '');
  const activeMedia = product.media.find((m) => m.id === activeMediaId) ?? product.media[0];

  return (
    <article className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-white/12 pt-10">
        <div className="lg:col-span-7 space-y-4 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#93C5FD] uppercase">
              {product.badge}
            </span>
            <span className="text-white/25" aria-hidden="true">·</span>
            <span className="text-[12.5px] font-medium text-neutral-400">{product.category}</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="font-display text-[42px] sm:text-[54px] font-bold tracking-[-0.04em] leading-none text-ajasipo-cream" translate="no">
              {product.name}
            </h3>
            <p className="font-serif italic text-[22px] sm:text-[26px] text-neutral-400 leading-none">
              {product.tagline}
            </p>
          </div>

          <p className="text-[16px] leading-[1.64] text-neutral-300 max-w-[58ch]">
            {product.description}
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col lg:items-end gap-3 min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onLaunchDemo(false)}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#2553EB] text-white text-[14px] font-medium hover:bg-[#1D4ED8] transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-ajasipo-ink"
            >
              {product.demoLabel}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            {product.secondaryLabel && (
              <button
                type="button"
                onClick={() => onLaunchDemo(true)}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-white/18 text-ajasipo-cream text-[14px] font-medium hover:bg-white/8 hover:border-white/35 transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ajasipo-ink"
              >
                <PlayCircle className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
                {product.secondaryLabel}
              </button>
            )}
          </div>
          <p className="font-mono text-[11px] text-neutral-400">{product.status}</p>
        </div>
      </div>

      {/* Interactive Product Screen Plate */}
      <div className="rounded-2xl bg-[#1B1B19] border border-white/10 overflow-hidden">
        <div className="px-5 sm:px-7 py-4 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            className="flex items-center gap-1.5 flex-wrap"
            role="tablist"
            aria-label={`${product.name} views`}
          >
            {product.media.map((m) => {
              const active = m.id === activeMedia.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveMediaId(m.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C5FD] ${
                    active
                      ? 'text-ajasipo-ink border-ajasipo-cream'
                      : 'bg-transparent text-neutral-300 border-white/12 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`product-tab-pill-${product.id}`}
                      transition={{
                        duration: prefersReduced ? 0 : 0.28,
                        ease: AJASIPO_MOTION.easeSnappy,
                      }}
                      className="absolute inset-0 rounded-full bg-ajasipo-cream"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{m.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-[13px] text-neutral-400 md:text-right max-w-md leading-snug">
            <span className="text-ajasipo-cream font-medium">{activeMedia.title} — </span>
            {activeMedia.caption}
          </p>
        </div>

        <div className="p-5 sm:p-8 lg:p-10 min-h-[300px] sm:min-h-[420px] lg:min-h-[500px] flex items-center justify-center bg-[#181816]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMedia.id}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: AJASIPO_MOTION.ease }}
              className={
                activeMedia.frame === 'desktop'
                  ? 'w-full max-w-[1000px] rounded-xl overflow-hidden border border-white/12 bg-white shadow-[0_28px_80px_rgba(0,0,0,0.5)]'
                  : 'max-w-[260px] sm:max-w-[288px] w-full rounded-[26px] overflow-hidden border-[5px] border-[#0C0C0B] bg-white shadow-[0_28px_72px_rgba(0,0,0,0.55)]'
              }
            >
              {activeMedia.frame === 'desktop' && (
                <div className="h-7 bg-neutral-100 border-b border-neutral-200 px-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-neutral-300" aria-hidden="true" />
                  <span className="w-2 h-2 rounded-full bg-neutral-300" aria-hidden="true" />
                  <span className="w-2 h-2 rounded-full bg-neutral-300" aria-hidden="true" />
                  <span className="ml-2 font-mono text-[10px] text-neutral-500 truncate">
                    karyo · {activeMedia.label.toLowerCase()}
                  </span>
                </div>
              )}
              <img
                src={activeMedia.src}
                alt={activeMedia.alt}
                width={activeMedia.frame === 'desktop' ? 1280 : 400}
                height={activeMedia.frame === 'desktop' ? 800 : 840}
                loading="lazy"
                className="w-full h-auto block"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Quiet capability strip */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-neutral-400">
        {product.capabilities.map((cap, idx) => (
          <span key={cap} className="inline-flex items-center gap-2">
            <span className="font-mono text-[10px] text-neutral-600 tnum">0{idx + 1}</span>
            <span>{cap}</span>
          </span>
        ))}
      </div>
    </article>
  );
};
