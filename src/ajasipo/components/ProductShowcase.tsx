import React, { useEffect, useState } from 'react';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { ProductEntry } from '../i18n/site';
import { useLanguage } from '../i18n/LanguageContext';
import { AJASIPO_MOTION } from '../design/tokens';

/**
 * ProductShowcase — Phone-readable KARYO showcase inside the calm #141D2E band.
 * - Defaults to the crisp mobile phone screen on small viewports (< 768px)
 *   so phone visitors never squint at a shrunk desktop dashboard.
 * - Includes a zoomed-in Budget vs. Paid card right above the preview.
 */
export const ProductShowcase: React.FC<{
  product: ProductEntry;
  onLaunchDemo: (openIntro?: boolean) => void;
}> = ({ product, onLaunchDemo }) => {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();

  const pickDefaultId = () => {
    const isPhone = typeof window !== 'undefined' && window.innerWidth < 768;
    if (isPhone) {
      const mobilePref = product.media.find((m) =>
        lang === 'as' ? m.id === 'mobile-as' : m.id === 'mobile-home'
      );
      if (mobilePref) return mobilePref.id;
    }
    return product.media[0]?.id ?? '';
  };

  const [activeMediaId, setActiveMediaId] = useState<string>(pickDefaultId);

  // If viewport starts narrow or user switches language while viewing mobile tab, stay readable
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      const target = lang === 'as' ? 'mobile-as' : 'mobile-home';
      if (
        (activeMediaId === 'mobile-home' || activeMediaId === 'mobile-as') &&
        product.media.some((m) => m.id === target)
      ) {
        setActiveMediaId(target);
      }
    }
  }, [lang, activeMediaId, product.media]);

  const activeMedia = product.media.find((m) => m.id === activeMediaId) ?? product.media[0];

  const budgetCard =
    lang === 'as'
      ? {
          eyebrow: 'নমুনা ছবি · বাজেট বনাম পেমেণ্ট',
          budgetLabel: 'মঞ্জুৰ বাজেট',
          paidLabel: 'পৰিশোধ হ’ল',
          dueLabel: 'বাকী থকা',
          note: 'এটা দৃষ্টিতেই গম পাব — কিমান খৰচ হ’ল আৰু কিমান বাকী।',
        }
      : {
          eyebrow: 'Zoomed preview · Budget vs. Paid',
          budgetLabel: 'Approved Budget',
          paidLabel: 'Paid So Far',
          dueLabel: 'Balance Left',
          note: 'See exactly what is approved, paid, and still remaining at a glance.',
        };

  return (
    <article className="space-y-7">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-2">
        <div className="lg:col-span-7 space-y-3 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[12px] font-medium tracking-[0.1em] text-[#9DC1EC] uppercase">
              {product.badge}
            </span>
            <span className="text-white/40" aria-hidden="true">·</span>
            <span className="text-[13.5px] font-medium text-slate-200">{product.category}</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3
              className="font-display text-[36px] sm:text-[46px] font-semibold tracking-[-0.03em] leading-none text-white"
              translate="no"
            >
              {product.name}
            </h3>
            <p className="text-[18px] sm:text-[20px] font-medium text-slate-200 leading-snug">
              {product.tagline}
            </p>
          </div>

          <p className="text-[15.5px] leading-[1.62] text-slate-200 max-w-[56ch]">
            {product.description}
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col lg:items-end gap-2.5 min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onLaunchDemo(false)}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#2553EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-semibold transition-colors whitespace-nowrap"
            >
              {product.demoLabel}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            {product.secondaryLabel && (
              <button
                type="button"
                onClick={() => onLaunchDemo(true)}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white/10 border border-white/25 text-white text-[14px] font-medium hover:bg-white/18 transition-colors whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4 text-[#9DC1EC]" aria-hidden="true" />
                {product.secondaryLabel}
              </button>
            )}
          </div>
          <p className="text-[12.5px] text-slate-300">{product.status}</p>
        </div>
      </div>

      {/* Zoomed-In Budget vs. Paid Card (crystal-clear on small phones!) */}
      <div className="rounded-2xl bg-white text-[#161F2E] border border-white/15 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#2B4C7E]">
            {budgetCard.eyebrow}
          </span>
          <span className="text-[13.5px] text-[#4A5568]">{budgetCard.note}</span>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          <div>
            <p className="text-[12px] sm:text-[13px] text-[#4A5568]">{budgetCard.budgetLabel}</p>
            <p className="text-[20px] sm:text-[28px] font-semibold text-[#161F2E] tnum mt-0.5">
              ₹18.0L
            </p>
          </div>
          <div>
            <p className="text-[12px] sm:text-[13px] text-[#4A5568]">{budgetCard.paidLabel}</p>
            <p className="text-[20px] sm:text-[28px] font-semibold text-[#2A6F5B] tnum mt-0.5">
              ₹11.4L
            </p>
          </div>
          <div>
            <p className="text-[12px] sm:text-[13px] text-[#4A5568]">{budgetCard.dueLabel}</p>
            <p className="text-[20px] sm:text-[28px] font-semibold text-[#2B4C7E] tnum mt-0.5">
              ₹6.6L
            </p>
          </div>
        </div>

        <div className="h-3 w-full rounded-full bg-[#EBF0F5] overflow-hidden flex" aria-hidden="true">
          <div className="h-full bg-[#2A6F5B]" style={{ width: '63%' }} />
          <div className="h-full bg-[#2B4C7E]/25" style={{ width: '37%' }} />
        </div>
      </div>

      {/* Screenshot Stage — defaults to crisp phone screen on mobile */}
      <div className="rounded-2xl bg-[#1E2B42] border border-white/12 overflow-hidden">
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
                  className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors border ${
                    active
                      ? 'text-[#141D2E] border-white'
                      : 'bg-transparent text-slate-200 border-white/20 hover:border-white/50 hover:text-white'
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

          <p className="text-[13px] text-slate-200 md:text-right max-w-md leading-snug">
            <span className="text-white font-semibold">{activeMedia.title} — </span>
            {activeMedia.caption}
          </p>
        </div>

        <div className="p-5 sm:p-8 min-h-[280px] sm:min-h-[420px] flex items-center justify-center bg-[#182338]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMedia.id}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: AJASIPO_MOTION.ease }}
              className={
                activeMedia.frame === 'desktop'
                  ? 'w-full max-w-[960px] rounded-xl overflow-hidden border border-white/15 bg-white'
                  : 'max-w-[268px] sm:max-w-[292px] w-full rounded-[28px] overflow-hidden border-[6px] border-[#0F172A] bg-white'
              }
            >
              {activeMedia.frame === 'desktop' && (
                <div className="h-7 bg-[#F3F5F9] border-b border-[#E2E8F0] px-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
                  <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
                  <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
                  <span className="ml-2 font-mono text-[11px] text-[#4A5568] truncate">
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
