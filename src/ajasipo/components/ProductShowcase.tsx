import React, { useState } from 'react';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { ProductEntry } from '../i18n/site';
import { AJASIPO_MOTION } from '../design/tokens';

/**
 * ProductShowcase — Calm deep slate-navy contrast showcase frame for KARYO.
 * Keeps KARYO Cobalt (#2553EB) strictly scoped to the product CTA.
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-t border-white/15 pt-8">
        <div className="lg:col-span-7 space-y-3 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#8CB3E2] uppercase">
              {product.badge}
            </span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span className="text-[13px] font-medium text-slate-300">{product.category}</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3
              className="font-display text-[36px] sm:text-[48px] font-semibold tracking-[-0.03em] leading-none text-white"
              translate="no"
            >
              {product.name}
            </h3>
            <p className="text-[18px] sm:text-[20px] font-medium text-slate-300 leading-snug">
              {product.tagline}
            </p>
          </div>

          <p className="text-[15.5px] leading-[1.62] text-slate-300 max-w-[56ch]">
            {product.description}
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col lg:items-end gap-2.5 min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onLaunchDemo(false)}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#2553EB] hover:bg-[#1D4ED8] text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
            >
              {product.demoLabel}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            {product.secondaryLabel && (
              <button
                type="button"
                onClick={() => onLaunchDemo(true)}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white/10 border border-white/20 text-white text-[14px] font-medium hover:bg-white/18 transition-colors whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4 text-[#8CB3E2]" aria-hidden="true" />
                {product.secondaryLabel}
              </button>
            )}
          </div>
          <p className="font-mono text-[11px] text-slate-400">{product.status}</p>
        </div>
      </div>

      {/* Slate-Navy Screenshot Stage */}
      <div className="rounded-2xl bg-[#1E2B42] border border-white/12 overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.28)]">
        <div className="px-4 sm:px-6 py-3.5 border-b border-white/12 flex flex-col md:flex-row md:items-center justify-between gap-3">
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
                  className={`relative px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors border ${
                    active
                      ? 'text-[#141D2E] border-white'
                      : 'bg-transparent text-slate-300 border-white/15 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`product-tab-pill-${product.id}`}
                      transition={{
                        duration: prefersReduced ? 0 : 0.22,
                        ease: AJASIPO_MOTION.easeSnappy,
                      }}
                      className="absolute inset-0 rounded-full bg-white"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{m.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-[12.5px] text-slate-300 md:text-right max-w-md leading-snug">
            <span className="text-white font-semibold">{activeMedia.title} — </span>
            {activeMedia.caption}
          </p>
        </div>

        <div className="p-4 sm:p-8 min-h-[280px] sm:min-h-[420px] flex items-center justify-center bg-[#182338]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMedia.id}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: AJASIPO_MOTION.ease }}
              className={
                activeMedia.frame === 'desktop'
                  ? 'w-full max-w-[980px] rounded-xl overflow-hidden border border-white/15 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]'
                  : 'max-w-[260px] sm:max-w-[286px] w-full rounded-[26px] overflow-hidden border-[5px] border-[#0F172A] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.4)]'
              }
            >
              {activeMedia.frame === 'desktop' && (
                <div className="h-7 bg-[#F3F5F9] border-b border-[#E2E8F0] px-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
                  <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
                  <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
                  <span className="ml-2 font-mono text-[10px] text-[#64748B] truncate">
                    karyo · {activeMedia.label.toLowerCase()}
                  </span>
                </div>
              )}
              <img
                src={activeMedia.src}
                alt={activeMedia.alt}
                loading="lazy"
                className="w-full h-auto block"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
};
