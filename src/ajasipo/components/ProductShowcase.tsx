import React, { useState } from 'react';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { ProductEntry } from '../i18n/site';
import { AJASIPO_MOTION } from '../design/tokens';

/**
 * ProductShowcase — designed for dark obsidian AJASIPO contrast band.
 * Keeps KARYO Cobalt (#2553EB) strictly scoped to product-level CTA/accents.
 */
export const ProductShowcase: React.FC<{
  product: ProductEntry;
  onLaunchDemo: (openIntro?: boolean) => void;
}> = ({ product, onLaunchDemo }) => {
  const [activeMediaId, setActiveMediaId] = useState(product.media[0]?.id ?? '');
  const activeMedia = product.media.find((m) => m.id === activeMediaId) ?? product.media[0];

  return (
    <article className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-white/15 pt-10">
        <div className="lg:col-span-7 space-y-3.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#60A5FA] uppercase">
              {product.badge}
            </span>
            <span className="text-white/25">·</span>
            <span className="text-[12.5px] font-medium text-neutral-300">{product.category}</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="font-display text-[44px] sm:text-[56px] font-bold tracking-[-0.04em] leading-none text-ajasipo-cream">
              {product.name}
            </h3>
            <p className="font-display text-[18px] sm:text-[20px] font-medium text-neutral-400">
              {product.tagline}
            </p>
          </div>

          <p className="text-[16px] leading-[1.62] text-neutral-300 max-w-[58ch]">
            {product.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {product.capabilities.map((cap) => (
              <span
                key={cap}
                className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/12 text-[12.5px] font-medium text-neutral-200"
              >
                {cap}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col lg:items-end gap-3 min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            {/* Product-level Cobalt accent reserved strictly for KARYO */}
            <button
              type="button"
              onClick={() => onLaunchDemo(false)}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#2553EB] text-white text-[14px] font-medium hover:bg-[#1D4ED8] transition-colors"
            >
              {product.demoLabel}
              <ArrowUpRight className="w-4 h-4" />
            </button>
            {product.secondaryLabel && (
              <button
                type="button"
                onClick={() => onLaunchDemo(true)}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-white/20 bg-white/[0.04] text-ajasipo-cream text-[14px] font-medium hover:bg-white/10 transition-colors"
              >
                <PlayCircle className="w-4 h-4 text-[#60A5FA]" />
                {product.secondaryLabel}
              </button>
            )}
          </div>
          <p className="font-mono text-[11px] text-neutral-400">{product.status}</p>
        </div>
      </div>

      {/* Product Screenshot Stage */}
      <div className="rounded-3xl bg-[#181A1E] border border-white/10 p-4 sm:p-6 lg:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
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
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors border ${
                    active
                      ? 'bg-ajasipo-cream text-ajasipo-ink border-ajasipo-cream'
                      : 'bg-white/[0.04] text-neutral-300 border-white/12 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <div className="md:text-right max-w-md">
            <p className="text-[13.5px] font-semibold text-ajasipo-cream">{activeMedia.title}</p>
            <p className="text-[13px] text-neutral-400 leading-snug mt-0.5">{activeMedia.caption}</p>
          </div>
        </div>

        <div className="min-h-[300px] sm:min-h-[430px] lg:min-h-[520px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMedia.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: AJASIPO_MOTION.ease }}
              className={
                activeMedia.frame === 'desktop'
                  ? 'w-full max-w-[1040px] rounded-2xl overflow-hidden border border-white/15 bg-white shadow-[0_32px_90px_rgba(0,0,0,0.45)]'
                  : 'max-w-[270px] sm:max-w-[296px] w-full rounded-[28px] overflow-hidden border-[6px] border-neutral-900 bg-white shadow-[0_32px_80px_rgba(0,0,0,0.5)]'
              }
            >
              {activeMedia.frame === 'desktop' && (
                <div className="h-8 bg-neutral-100 border-b border-neutral-200 px-3.5 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                  <span className="ml-3 font-mono text-[10.5px] text-neutral-500 truncate">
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
