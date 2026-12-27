import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  FileText,
  MessageCircle,
  Table2,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { AJASIPO_MOTION } from '../design/tokens';

/**
 * HeroMessyToNeat — Instant visual story for AJASIPO's hero:
 * Shows three messy real-world inputs (WhatsApp order, paper bill, Excel row)
 * turning into one neat, searchable record. Interactive toggle + gentle one-time settle.
 */
export const HeroMessyToNeat: React.FC = () => {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [neat, setNeat] = useState<boolean>(Boolean(prefersReduced));
  const [userToggled, setUserToggled] = useState(false);

  // Subtle one-time transform after paint so visitors see the story without distracting loops
  useEffect(() => {
    if (prefersReduced || userToggled) return;
    const id = window.setTimeout(() => setNeat(true), 1650);
    return () => window.clearTimeout(id);
  }, [prefersReduced, userToggled]);

  const handleToggle = (val: boolean) => {
    setUserToggled(true);
    setNeat(val);
  };

  const t =
    lang === 'as'
      ? {
          beforeTab: 'আগতে: ছটিয়াই থকা',
          afterTab: 'পাছত: এটা স্পষ্ট ৰেকৰ্ড',
          waTag: 'WhatsApp অৰ্ডাৰ',
          waMsg: '“দাদা, কালিলৈ ৫০ বস্তা চিমেণ্ট পঠাই দিব…”',
          billTag: 'কাগজৰ বিল',
          billMsg: 'হাতে লিখা চালান #412 · ফটো অস্পষ্ট',
          xlTag: 'Excel শ্বিট',
          xlMsg: 'Book1_final_v3.xlsx · অমিল হিচাপ',
          neatTag: 'এটা স্পষ্ট ৰেকৰ্ড',
          neatBadge: 'অনুমোদিত',
          orderTitle: 'অৰ্ডাৰ #412 · চিমেণ্ট (৫০ বস্তা)',
          rows: [
            ['ছাইট', 'ডিব্ৰুগড় ৱেৰহাউছ'],
            ['বিলৰ ধন', '₹১৯,৫০০ · চালান সংযুক্ত'],
            ['অৱস্থা', 'পেমেণ্টৰ বাবে সাজু'],
          ],
          sample: 'নমুনা উদাহৰণ',
        }
      : {
          beforeTab: 'Today: Messy',
          afterTab: 'With us: 1 record',
          waTag: 'WhatsApp order',
          waMsg: '“Send 50 bags cement tomorrow morning…”',
          billTag: 'Paper bill',
          billMsg: 'Handwritten slip #412 · photo blurry',
          xlTag: 'Excel row',
          xlMsg: 'Site_final_v3.xlsx · amount mismatch',
          neatTag: 'One neat record',
          neatBadge: 'Checked',
          orderTitle: 'Order #412 · Cement (50 bags)',
          rows: [
            ['Site', 'Guwahati North Godown'],
            ['Bill', '₹19,500 · Slip attached'],
            ['Status', 'Ready to pay'],
          ],
          sample: 'Example order',
        };

  return (
    <div className="rounded-2xl bg-white border border-[#DCE3EC] p-4 sm:p-6 space-y-4">
      {/* Simple Manual Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center p-1 rounded-full bg-[#EBF0F5] border border-[#DCE3EC]"
          role="tablist"
          aria-label="Compare messy inputs and neat record"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!neat}
            onClick={() => handleToggle(false)}
            className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors whitespace-nowrap ${
              !neat ? 'bg-[#B8533A] text-white' : 'text-[#4A5568] hover:text-[#161F2E]'
            }`}
          >
            {t.beforeTab}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={neat}
            onClick={() => handleToggle(true)}
            className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors whitespace-nowrap ${
              neat ? 'bg-[#2A6F5B] text-white' : 'text-[#4A5568] hover:text-[#161F2E]'
            }`}
          >
            {t.afterTab}
          </button>
        </div>
        <span className="text-[12.5px] font-medium text-[#4A5568]">{t.sample}</span>
      </div>

      {/* Stage Area */}
      <div className="relative rounded-xl bg-[#F4F6F9] border border-[#DCE3EC] p-4 sm:p-5 min-h-[272px] flex flex-col justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {!neat ? (
            <motion.div
              key="messy"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: -6 }}
              transition={{ duration: 0.32, ease: AJASIPO_MOTION.ease }}
              className="space-y-3"
            >
              {/* WhatsApp note */}
              <div className="rounded-xl bg-white border border-[#E7C9C0] p-3.5 flex items-start gap-3 -rotate-[1.2deg] max-w-[96%]">
                <span className="w-8 h-8 rounded-lg bg-[#E8F3EF] text-[#2A6F5B] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold text-[#B8533A]">{t.waTag}</p>
                  <p className="text-[13.5px] text-[#161F2E] leading-snug">{t.waMsg}</p>
                </div>
              </div>

              {/* Paper bill */}
              <div className="rounded-xl bg-[#FFFDF8] border border-dashed border-[#C5D0DF] p-3.5 flex items-start gap-3 rotate-[1deg] ml-auto max-w-[95%]">
                <span className="w-8 h-8 rounded-lg bg-[#FAEEEA] text-[#B8533A] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold text-[#B8533A]">{t.billTag}</p>
                  <p className="text-[13.5px] text-[#161F2E] leading-snug">{t.billMsg}</p>
                </div>
              </div>

              {/* Excel row */}
              <div className="rounded-xl bg-white border border-[#C5D0DF] p-3.5 flex items-start gap-3 -rotate-[0.6deg] max-w-[96%]">
                <span className="w-8 h-8 rounded-lg bg-[#EBF0F7] text-[#2B4C7E] flex items-center justify-center shrink-0">
                  <Table2 className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold text-[#B8533A]">{t.xlTag}</p>
                  <p className="text-[13.5px] font-mono text-[#161F2E] leading-snug break-all">
                    {t.xlMsg}
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="neat"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.36, ease: AJASIPO_MOTION.ease }}
              className="space-y-3"
            >
              {/* Source chips showing all 3 merged */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 text-[12px] font-medium text-[#4A5568]">
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#DCE3EC]">
                  {t.waTag}
                </span>
                <span className="text-[#94A3B8]">+</span>
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#DCE3EC]">
                  {t.billTag}
                </span>
                <span className="text-[#94A3B8]">+</span>
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#DCE3EC]">
                  {t.xlTag}
                </span>
              </div>

              <div className="flex justify-center text-[#2A6F5B]">
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </div>

              {/* Single Neat Unified Record */}
              <div className="rounded-xl bg-white border-2 border-[#2A6F5B] p-4 sm:p-5 space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#2A6F5B] uppercase tracking-[0.06em]">
                      {t.neatTag}
                    </p>
                    <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#161F2E] mt-0.5 leading-snug">
                      {t.orderTitle}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8F3EF] text-[#2A6F5B] text-[12px] font-semibold shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {t.neatBadge}
                  </span>
                </div>

                <dl className="divide-y divide-[#EBF0F5] border-t border-[#EBF0F5]">
                  {t.rows.map(([label, val]) => (
                    <div
                      key={label}
                      className="py-2 flex items-center justify-between gap-3 text-[13.5px]"
                    >
                      <dt className="text-[#4A5568]">{label}</dt>
                      <dd className="font-semibold text-[#161F2E] text-right">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Micro helper line */}
      <button
        type="button"
        onClick={() => handleToggle(!neat)}
        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#2B4C7E] hover:underline"
      >
        <span>{neat ? (lang === 'as' ? 'আগৰ অবস্থা চাওক' : 'See the messy version') : (lang === 'as' ? 'পৰিষ্কাৰ ৰেকৰ্ড চাওক' : 'Turn into one neat record')}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
};
