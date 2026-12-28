import React, { useEffect, useState } from 'react';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { ProductEntry } from '../i18n/site';
import { useLanguage } from '../i18n/LanguageContext';
import { AJASIPO_MOTION } from '../design/tokens';

/**
 * ProductShowcase — Framed as a consultancy CASE EXAMPLE inside #141D2E.
 * Defaults to the crisp mobile phone app screen on small screens (< 768px)
 * so phone visitors can read real screens clearly without squinting.
 */
export const ProductShowcase: React.FC<{
  product: ProductEntry;
  onLaunchDemo: (openIntro?: boolean) => void;
  onOpenProductPage?: () => void;
}> = ({ product, onLaunchDemo, onOpenProductPage }) => {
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

  const caseBrief =
    lang === 'as'
      ? [
          {
            label: 'সমস্যা',
            text: 'অৰ্ডাৰ, চালান আৰু পেমেণ্ট ফোন কল, কাগজ আৰু বেলেগ এক্সেলত ছটিয়াই আছিল।',
          },
          {
            label: 'আমাৰ পদ্ধতি',
            text: 'প্ৰথমে চাইটৰ মানুহৰ কাম বুজি লৈ, সৰল ফোন-প্ৰথম অনুমোদন আৰু বিল-মিলোৱা ব্যৱস্থা সাজিলোঁ।',
          },
          {
            label: 'ফলাফল',
            text: 'ছাইটৰ কৰ্মীয়ে ইংৰাজী বা অসমীয়াত ফোনতে চালান নিশ্চিত কৰে — মালিকৰ ওচৰত স্পষ্ট খৰচৰ ছবি।',
          },
        ]
      : [
          {
            label: 'Challenge',
            text: 'Orders, delivery slips, and vendor bills were split across calls, paper pads, and Excel sheets.',
          },
          {
            label: 'Our Approach',
            text: 'Mapped how site supervisors and owners actually worked first, then built a calm approval and matching flow.',
          },
          {
            label: 'Result',
            text: 'Field staff confirm deliveries in English or অসমীয়া on their phone; owners see verified spend clearly.',
          },
        ];

  return (
    <article className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-1">
        <div className="lg:col-span-7 space-y-2.5 min-w-0">
          <p className="font-mono text-[12px] font-medium tracking-[0.1em] text-[#A8CAF0] uppercase">
            {lang === 'as' ? 'কেছ উদাহৰণ · KARYO' : 'Case Example · KARYO'}
          </p>
          <h3 className="font-display text-[32px] sm:text-[42px] font-semibold tracking-[-0.025em] leading-[1.08] text-white" translate="no">
            {product.name}
          </h3>
          <p className="text-[15.5px] leading-[1.62] text-slate-200 max-w-[56ch]">
            {lang === 'as'
              ? 'ঠিকাদাৰ আৰু প্ৰকল্প-ভিত্তিক ব্যৱসায়ৰ বাবে আমি কেনেকৈ জটিল কাম সহজ চফটৱেৰলৈ সলনি কৰিলোঁ তাৰ এটা বাস্তৱ উদাহৰণ।'
              : 'One example of how we turned messy project buying, site deliveries, and bill checking into calm software for contractors and growing businesses.'}
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col lg:items-end gap-2.5 min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            {onOpenProductPage && (
              <button
                type="button"
                onClick={onOpenProductPage}
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white hover:bg-[#EBF0F5] text-[#141D2E] text-[14.5px] font-semibold transition-colors whitespace-nowrap"
              >
                {lang === 'as' ? 'KARYO-ৰ বিষয়ে চাওক' : 'Explore KARYO Page'}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onLaunchDemo(false)}
              className={`inline-flex items-center gap-2 h-11 px-5 rounded-full text-[14px] font-semibold transition-colors whitespace-nowrap ${
                onOpenProductPage
                  ? 'bg-white/10 border border-white/25 text-white hover:bg-white/18'
                  : 'bg-white hover:bg-[#EBF0F5] text-[#141D2E]'
              }`}
            >
              {lang === 'as' ? 'নমুনা এপ চাওক' : 'Open Prototype'}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            {product.secondaryLabel && (
              <button
                type="button"
                onClick={() => onLaunchDemo(true)}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white/10 border border-white/25 text-white text-[14px] font-medium hover:bg-white/18 transition-colors whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4 text-[#A8CAF0]" aria-hidden="true" />
                {product.secondaryLabel}
              </button>
            )}
          </div>
          <p className="text-[12.5px] text-slate-300">{product.status}</p>
        </div>
      </div>

      {/* Clean Consultancy Challenge / Approach / Result Brief */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 border-y border-white/15 py-6">
        {caseBrief.map((item) => (
          <div key={item.label} className="space-y-1.5">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#A8CAF0]">
              {item.label}
            </p>
            <p className="text-[15px] leading-[1.6] text-slate-100">{item.text}</p>
          </div>
        ))}
      </div>

      {/* Readable Screenshot Stage — defaults to crisp phone app screen on mobile */}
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
