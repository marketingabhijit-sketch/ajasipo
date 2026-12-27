import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Globe,
  Mail,
  MessageSquareText,
  Mic,
  Minus,
  Plus,
  Smartphone,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { STUDIO_CONTACT_EMAIL } from './data';
import { useLanguage } from './i18n/LanguageContext';
import { SITE_COPY } from './i18n/site';
import { Navbar } from './components/Navbar';
import { ProductShowcase } from './components/ProductShowcase';
import { AjasipoWordmark } from './components/AjasipoMark';
import { CapabilityVisualMap } from './motion';
import { AJASIPO_MOTION } from './design/tokens';

interface AjasipoSiteProps {
  onOpenKaryo: (openIntro?: boolean) => void;
  onOpenSurvey: () => void;
  onOpenBrand?: () => void;
}

/** Dual-part architectural pill CTA inspired by calm minimal editorial studios */
const DualPillButton: React.FC<{
  label: string;
  onClick: () => void;
  fullWidthMobile?: boolean;
}> = ({ label, onClick, fullWidthMobile = false }) => (
  <button
    type="button"
    onClick={onClick}
    className={`group inline-flex items-center h-12 rounded-full bg-[#2B4C7E] hover:bg-[#1F3A63] text-white text-[14.5px] font-semibold transition-colors whitespace-nowrap p-1 pr-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6F9] ${
      fullWidthMobile ? 'w-full sm:w-auto justify-center sm:justify-start' : ''
    }`}
  >
    <span className="w-10 h-10 rounded-full bg-[#161F2E] flex items-center justify-center mr-3 shrink-0 transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]">
      <ArrowUpRight className="w-4 h-4 text-white" aria-hidden="true" />
    </span>
    <span>{label}</span>
  </button>
);

/** Crisp horizontal section header bar with right-aligned index token */
const SectionRuleHeader: React.FC<{
  index: string;
  eyebrow: string;
  inverted?: boolean;
}> = ({ index, eyebrow, inverted = false }) => (
  <div
    className={`flex items-center justify-between gap-4 pb-4 border-b font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${
      inverted
        ? 'border-white/15 text-[#8CB3E2]'
        : 'border-[#DCE3EC] text-[#4A5568]'
    }`}
  >
    <span className="inline-flex items-center gap-2 min-w-0">
      <span
        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
          inverted ? 'bg-[#8CB3E2]' : 'bg-[#2A6F5B]'
        }`}
        aria-hidden="true"
      />
      <span className="truncate">{eyebrow}</span>
    </span>
    <span className={inverted ? 'text-slate-400 shrink-0' : 'text-[#64748B] shrink-0'}>
      {`{${index}}`}
    </span>
  </div>
);

export const AjasipoSite: React.FC<AjasipoSiteProps> = ({
  onOpenKaryo,
  onOpenSurvey,
  onOpenBrand,
}) => {
  const { lang } = useLanguage();
  const t = SITE_COPY[lang];
  const prefersReduced = useReducedMotion();

  const [openProblemIdx, setOpenProblemIdx] = useState<number>(0);
  const [activeMethod, setActiveMethod] = useState<number>(0);

  useEffect(() => {
    document.title = t.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.metaDescription);
  }, [t.metaTitle, t.metaDescription]);

  const navigateBrand = () => {
    if (onOpenBrand) {
      onOpenBrand();
      return;
    }
    const qs = new URLSearchParams(window.location.search).get('lang');
    const target = qs === 'en' || qs === 'as' ? `/brand?lang=${qs}` : '/brand';
    window.history.pushState({}, '', target);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const methodSteps = [
    {
      num: '01',
      short: lang === 'as' ? 'শুনো' : 'Listen',
      title: lang === 'as' ? 'আমি শুনো' : 'We Listen',
      flow: lang === 'as' ? 'কথা পাতো → বুজোঁ → স্পষ্টতা' : 'Talk → Understand → Clarify',
      summary:
        lang === 'as'
          ? 'আপোনাৰ দৈনন্দিন কাম-কাজ সহজকৈ বুজি লওঁ।'
          : 'We learn how orders, bills, and staff work today.',
      caption:
        lang === 'as'
          ? 'বাস্তৱ কাম বুজাৰ পাছতহে সমাধানৰ পৰিকল্পনা।'
          : 'Real workflows mapped before any software is chosen.',
    },
    {
      num: '02',
      short: lang === 'as' ? 'সহজ কৰোঁ' : 'Simplify',
      title: lang === 'as' ? 'সহজ কৰোঁ' : 'We Simplify',
      flow: lang === 'as' ? 'পলম → কমাওক → সংযোগ' : 'Spot delays → Cut steps → Connect',
      summary:
        lang === 'as'
          ? 'বাৰে বাৰে ফোন আৰু দুবাৰ টাইপ কৰা বন্ধ কৰোঁ।'
          : 'Cut repeat typing, lost messages, and approval chases.',
      caption:
        lang === 'as'
          ? 'কম কাগজ-পত্ৰ, কম ফোন, স্পষ্ট দায়িত্ব।'
          : 'Fewer manual steps and clearer team handoffs.',
    },
    {
      num: '03',
      short: lang === 'as' ? 'নিৰ্মাণ' : 'Build',
      title: lang === 'as' ? 'নিৰ্মাণ কৰোঁ' : 'We Build',
      flow: lang === 'as' ? 'ডিজাইন → নিৰ্মাণ → ব্যৱহাৰ' : 'Design → Build → Hand over',
      summary:
        lang === 'as'
          ? 'আপোনাৰ দলে সহজে ব্যৱহাৰ কৰিব পৰা এপ গঢ়োঁ।'
          : 'Practical tools your team can use comfortably from day one.',
      caption:
        lang === 'as'
          ? 'ফোন আৰু কম্পিউটাৰ দুয়োটাতে দ্ৰুত আৰু সহজ।'
          : 'Fast, straightforward apps built for phones and desks alike.',
    },
  ];

  const capabilityShortCopy: Record<
    'consulting' | 'workflow' | 'custom' | 'ai',
    { en: string; as: string }
  > = {
    consulting: {
      en: 'Find where time gets wasted before spending on software.',
      as: 'চফটৱেৰত খৰচৰ আগতে ক’ত সময় নষ্ট হয় বিচাৰি উলিয়াওক।',
    },
    workflow: {
      en: 'Stop chasing approvals across calls and WhatsApp messages.',
      as: 'ফোন আৰু হোৱাটছএপত অনুমোদন বিচাৰি থকা বন্ধ কৰক।',
    },
    custom: {
      en: 'Simple phone and web tools shaped around your team.',
      as: 'আপোনাৰ দলৰ বাবে সহজ ফোন আৰু ৱেব এপ।',
    },
    ai: {
      en: 'Turn voice notes and bills into neat records automatically.',
      as: 'ভইচ নোট আৰু বিলৰ পৰা নিজে নিজে সঠিক ৰেকৰ্ড।',
    },
  };

  const revealInitial = prefersReduced ? false : { opacity: 0, y: 12 };
  const revealViewport = { once: true, amount: 0.14 };

  return (
    <div
      id="top"
      className="min-h-screen w-full overflow-x-clip bg-[#F4F6F9] text-[#161F2E] font-sans antialiased selection:bg-[#2B4C7E]/15 selection:text-[#161F2E]"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#161F2E] focus:text-white focus:text-[13px] focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenKaryo={() => onOpenKaryo(false)}
        onOpenSurvey={onOpenSurvey}
        onNavigate={(path) => {
          if (path === '/brand') navigateBrand();
        }}
      />

      <main id="main">
        {/* ═══ HERO — Calm Executive Split with Architectural Photography ═══ */}
        <section className="pt-24 sm:pt-30 pb-14 sm:pb-22">
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: AJASIPO_MOTION.ease }}
                className="lg:col-span-6 space-y-5 text-center lg:text-left"
              >
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#2B4C7E]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2A6F5B]" aria-hidden="true" />
                  {t.hero.eyebrow}
                </p>

                <h1
                  className={
                    lang === 'as'
                      ? 'text-[30px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.28] tracking-[-0.01em] text-[#161F2E] text-balance'
                      : 'text-[34px] sm:text-[46px] lg:text-[52px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#161F2E] text-balance'
                  }
                >
                  {t.hero.headlineStart}
                  <span className="text-[#2B4C7E]">{t.hero.headlineAccent}</span>
                  {t.hero.headlineEnd}
                </h1>

                <p className="text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#4A5568] max-w-[46ch] mx-auto lg:mx-0 text-pretty">
                  {t.hero.subtitle}
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3">
                  <DualPillButton
                    label={t.hero.primaryCta}
                    onClick={onOpenSurvey}
                    fullWidthMobile
                  />
                  <a
                    href="#work"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 h-12 px-6 rounded-full bg-white hover:bg-[#EBF0F5] border border-[#DCE3EC] text-[#161F2E] text-[14.5px] font-medium transition-colors whitespace-nowrap"
                  >
                    <span>{t.hero.secondaryCta}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#2B4C7E]" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: AJASIPO_MOTION.ease }}
                className="lg:col-span-6"
              >
                <div className="rounded-2xl overflow-hidden border border-[#DCE3EC] bg-white">
                  <img
                    src="/assets/ajasipo/studio-hero.jpg"
                    alt={
                      lang === 'as'
                        ? 'এগৰাকী অভিজ্ঞ ভাৰতীয় চিভিল ঠিকাদাৰে নিৰ্মাণস্থলীত হেলমেট আৰু নক্সা লৈ কামৰ পৰিদৰ্শন কৰিছে'
                        : 'Indian civil contractor holding a safety helmet and rolled building plan at an active construction site'
                    }
                    className="w-full aspect-[16/10] object-cover object-[center_20%] block"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══ 01 — EVERYDAY PROBLEMS (Flat Rule Header + Real Photo + Accordion) ═══ */}
        <section
          id="friction"
          className="py-16 sm:py-24 bg-white border-y border-[#DCE3EC] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10 sm:space-y-12">
            <SectionRuleHeader index="01" eyebrow={t.problem.eyebrow} />

            <motion.div
              initial={revealInitial}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={revealViewport}
              transition={{ duration: 0.42, ease: AJASIPO_MOTION.ease }}
              className="max-w-[700px] space-y-3"
            >
              <h2
                className={
                  lang === 'as'
                    ? 'text-[26px] sm:text-[36px] font-semibold leading-[1.28] text-[#161F2E]'
                    : 'text-[28px] sm:text-[38px] font-semibold leading-[1.16] tracking-[-0.02em] text-[#161F2E]'
                }
              >
                {t.problem.headingLines.join(' ')}
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-[#4A5568]">
                {t.problem.subtitle}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-5">
                <figure className="space-y-3">
                  <div className="rounded-2xl overflow-hidden border border-[#DCE3EC] bg-[#F4F6F9]">
                    <img
                      src="/assets/ajasipo/ops-desk.jpg"
                      alt={
                        lang === 'as'
                          ? 'খাতা বহী, চালানৰ বান্ডিল, কেলকুলেটৰ, ক্লিপব’ৰ্ড, ফোন আৰু চাহৰ কাপেৰে ভৰা ঠিকাদাৰৰ মেজ'
                          : 'Indian contractor office desk with open account ledger, twine-tied challan books, calculator, clipboard, smartphone, and chai cup'
                      }
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover object-center block"
                    />
                  </div>
                  <figcaption className="text-[13px] text-[#64748B]">
                    {lang === 'as'
                      ? 'কাগজ, বহী, ফোন আৰু WhatsApp-ত ছটিয়াই থকা তথ্যই দৈনিক কাম লেহেমীয়া কৰে।'
                      : 'When orders sit across paper slips, ledgers, and phone calls, every day takes longer.'}
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-7 rounded-2xl bg-[#F4F6F9] border border-[#DCE3EC] overflow-hidden divide-y divide-[#DCE3EC]">
                {t.problem.items.map((item, idx) => {
                  const isOpen = openProblemIdx === idx;
                  return (
                    <div
                      key={item.id}
                      className={isOpen ? 'bg-white' : 'hover:bg-white/60 transition-colors'}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenProblemIdx(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        aria-controls={`friction-panel-${item.id}`}
                        className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E]"
                      >
                        <div className="flex items-baseline gap-3.5 min-w-0">
                          <span className="font-mono text-[12px] font-semibold text-[#2B4C7E] shrink-0">
                            0{idx + 1}
                          </span>
                          <div className="min-w-0">
                            <h3 className="text-[17px] sm:text-[19px] font-semibold text-[#161F2E] leading-snug">
                              {item.tab}
                            </h3>
                            {!isOpen && (
                              <p className="text-[13px] text-[#64748B] mt-0.5 truncate">
                                {item.eyebrow}
                              </p>
                            )}
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-[#161F2E] border-[#161F2E] text-white'
                              : 'bg-white border-[#C5D0DF] text-[#4A5568]'
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="w-3.5 h-3.5" />
                          ) : (
                            <Plus className="w-3.5 h-3.5" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`friction-panel-${item.id}`}
                            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: AJASIPO_MOTION.ease }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 sm:px-6 pb-6 pl-12 sm:pl-[52px] space-y-3.5">
                              <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#4A5568] max-w-[58ch]">
                                {item.summary}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {item.nodes.map((n) => (
                                  <span
                                    key={n.label}
                                    className="px-2.5 py-1 rounded-full bg-[#F4F6F9] border border-[#DCE3EC] text-[12px] font-medium text-[#161F2E]"
                                  >
                                    {n.label}
                                  </span>
                                ))}
                              </div>
                              <p className="text-[13.5px] font-semibold text-[#B8533A]">
                                {item.impact}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 02 — HOW WE HELP (Flat Rule Header + Photos + Visual Maps) ═══ */}
        <section
          id="capabilities"
          className="py-16 sm:py-24 bg-[#F4F6F9] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-14 sm:space-y-16">
            <SectionRuleHeader index="02" eyebrow={t.approach.eyebrow} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-4">
                <h2
                  className={
                    lang === 'as'
                      ? 'text-[26px] sm:text-[36px] font-semibold leading-[1.26] text-[#161F2E]'
                      : 'text-[28px] sm:text-[40px] font-semibold leading-[1.14] tracking-[-0.02em] text-[#161F2E] text-balance'
                  }
                >
                  {t.approach.heading}
                </h2>
                <p className="text-[15.5px] text-[#4A5568] max-w-[46ch]">
                  {lang === 'as'
                    ? 'চাৰিটা সহজ উপায় — আপোনাৰ ব্যৱসায়ৰ কাম কমাবলৈ।'
                    : 'Four practical ways to save time and reduce daily paperwork.'}
                </p>

                {/* Desktop 3-step selector */}
                <div className="hidden lg:grid gap-2.5 pt-2">
                  {methodSteps.map((step, i) => {
                    const active = activeMethod === i;
                    return (
                      <button
                        key={step.num}
                        type="button"
                        onClick={() => setActiveMethod(i)}
                        onMouseEnter={() => setActiveMethod(i)}
                        aria-pressed={active}
                        className={`text-left rounded-xl px-5 py-3.5 border flex items-center justify-between gap-4 transition-colors ${
                          active
                            ? 'bg-white border-[#161F2E]/30'
                            : 'bg-[#EBF0F5]/65 border-[#DCE3EC] hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span className="font-mono text-[12px] font-semibold text-[#2B4C7E]">
                            {step.num}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[15.5px] font-semibold text-[#161F2E]">{step.title}</p>
                            <p className="text-[13px] text-[#4A5568] truncate">{step.summary}</p>
                          </div>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#64748B] shrink-0">
                          {step.short}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-2xl overflow-hidden border border-[#DCE3EC] bg-white">
                  <img
                    src="/assets/ajasipo/workflow-calm.jpg"
                    alt={
                      lang === 'as'
                        ? 'ব্যৱসায়ৰ মালিক আৰু ছাইট ইঞ্জিনিয়াৰে একেলগে ভৱনৰ নক্সা আৰু ফোন চাই কামৰ পৰিকল্পনা কৰিছে'
                        : 'Indian business owner and site engineer reviewing a floor plan and smartphone together in a sunlit site office'
                    }
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover object-[center_25%] block"
                  />
                  <div className="px-5 py-3.5 bg-white border-t border-[#DCE3EC] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <p className="text-[13.5px] font-medium text-[#161F2E]">
                      {methodSteps[activeMethod].caption}
                    </p>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#2A6F5B] shrink-0">
                      {methodSteps[activeMethod].flow}
                    </span>
                  </div>
                </div>

                {/* Mobile compact single-row 3-tab switcher */}
                <div className="lg:hidden space-y-3">
                  <div
                    className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#EBF0F5] border border-[#DCE3EC]"
                    role="tablist"
                    aria-label="How we work steps"
                  >
                    {methodSteps.map((step, i) => {
                      const active = activeMethod === i;
                      return (
                        <button
                          key={step.num}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveMethod(i)}
                          className={`py-2.5 px-1 rounded-full text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-[#161F2E] text-white'
                              : 'text-[#4A5568] hover:text-[#161F2E]'
                          }`}
                        >
                          {step.num} {step.short}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-center text-[13.5px] text-[#4A5568] px-2">
                    {methodSteps[activeMethod].summary}
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Flat Hairline White Capability Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {t.capabilities.items.map((cap, idx) => (
                <motion.article
                  key={cap.id}
                  initial={revealInitial}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={revealViewport}
                  transition={{
                    duration: 0.38,
                    delay: prefersReduced ? 0 : idx * 0.04,
                    ease: AJASIPO_MOTION.ease,
                  }}
                  className="rounded-2xl bg-white border border-[#DCE3EC] p-4 sm:p-6 flex flex-col gap-4 hover:border-[#94A3B8] transition-colors"
                >
                  <CapabilityVisualMap id={cap.id} />

                  <div className="space-y-1.5 px-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[19px] sm:text-[21px] font-semibold text-[#161F2E] leading-snug">
                        {cap.title}
                      </h3>
                      <span className="font-mono text-[11px] font-semibold text-[#2B4C7E] shrink-0">
                        {`{${cap.index}}`}
                      </span>
                    </div>
                    <p className="text-[14px] sm:text-[14.5px] leading-[1.55] text-[#4A5568]">
                      {capabilityShortCopy[cap.id][lang]}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {cap.examples.map((ex) => (
                        <span
                          key={ex}
                          className="px-2.5 py-0.5 rounded-full bg-[#F4F6F9] border border-[#DCE3EC] text-[11.5px] font-medium text-[#4A5568]"
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Mobile-First Real-World Highlight Banner */}
            <motion.div
              initial={revealInitial}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={revealViewport}
              transition={{ duration: 0.42, ease: AJASIPO_MOTION.ease }}
              className="rounded-2xl bg-white border border-[#DCE3EC] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
            >
              <div className="lg:col-span-6">
                <img
                  src="/assets/ajasipo/mobile-field.jpg"
                  alt={
                    lang === 'as'
                      ? 'এগৰাকী গুদাম চুপাৰভাইজাৰে চিমেণ্টৰ বস্তা আৰু সামগ্ৰীৰ কাষত ফোনত দৈনিক তথ্য পৰীক্ষা কৰিছে'
                      : 'Indian godown supervisor checking daily updates on a smartphone beside stacked cement sacks and supply cartons'
                  }
                  loading="lazy"
                  className="w-full aspect-[4/3] lg:aspect-[16/10] object-cover object-[center_20%] block"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-10 space-y-3.5">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#2A6F5B]">
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  {lang === 'as' ? 'ফোনৰ বাবে নিৰ্মিত' : 'Phone-first design'}
                </div>
                <h3 className="text-[22px] sm:text-[26px] font-semibold leading-[1.24] text-[#161F2E]">
                  {lang === 'as'
                    ? 'আপোনাৰ দলে পোনপটীয়াকৈ ফোনৰ পৰাই ব্যৱহাৰ কৰিব পাৰে।'
                    : 'Built for teams working on their phones every day.'}
                </h3>
                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4A5568]">
                  {lang === 'as'
                    ? 'কোনো জটিল মেনু বা ডাঙৰ কম্পিউটাৰৰ প্ৰয়োজন নাই। দোকান, গুদাম বা ফিল্ডৰ পৰাই সহজে তথ্য দিয়ক আৰু অনুমোদন লওক — ইংৰাজী আৰু অসমীয়াত।'
                    : 'No heavy laptops or confusing training needed. Staff can update orders, bills, and approvals straight from the counter, warehouse, or field in English or Assamese.'}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══ 03 — OUR WORK: KARYO (Calm Deep Slate-Navy Contrast Band) ═══ */}
        <section
          id="work"
          className="py-16 sm:py-24 bg-[#141D2E] text-white scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10">
            <SectionRuleHeader index="03" eyebrow={t.products.eyebrow} inverted />

            <div className="max-w-2xl space-y-3">
              <h2
                className={
                  lang === 'as'
                    ? 'text-[28px] sm:text-[40px] font-semibold leading-[1.26] text-white'
                    : 'text-[30px] sm:text-[42px] font-semibold leading-[1.14] tracking-[-0.02em] text-white'
                }
              >
                {t.products.heading}
              </h2>
              <p className="text-[15.5px] text-slate-300 leading-[1.6]">
                {t.products.relationship}
              </p>
            </div>

            {t.products.items.map((product) => (
              <ProductShowcase
                key={product.id}
                product={product}
                onLaunchDemo={(openIntro) => onOpenKaryo(openIntro)}
              />
            ))}
          </div>
        </section>

        {/* ═══ 04 — TWO-PATH CONTACT SECTION (Clean Editorial Split) ═══ */}
        <section
          id="contact"
          className="py-16 sm:py-24 bg-[#F4F6F9] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10">
            <SectionRuleHeader index="04" eyebrow={t.discoveryCta.eyebrow} />

            <motion.div
              initial={revealInitial}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={revealViewport}
              transition={{ duration: 0.42, ease: AJASIPO_MOTION.ease }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5"
            >
              {/* Primary Path — Structured Brief / Voice Note */}
              <div className="lg:col-span-7 rounded-2xl bg-white border border-[#DCE3EC] p-7 sm:p-10 flex flex-col justify-between gap-7">
                <div className="space-y-4">
                  <h2
                    className={
                      lang === 'as'
                        ? 'text-[26px] sm:text-[34px] font-semibold leading-[1.28] text-[#161F2E] text-balance'
                        : 'text-[28px] sm:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#161F2E] text-balance'
                    }
                  >
                    {t.discoveryCta.heading}
                  </h2>
                  <p className="text-[15.5px] leading-[1.6] text-[#4A5568] max-w-[48ch]">
                    {t.discoveryCta.subtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] font-medium text-[#4A5568]">
                    <span className="inline-flex items-center gap-1.5">
                      <Mic className="w-4 h-4 text-[#2B4C7E]" /> {t.discoveryCta.voiceChip}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MessageSquareText className="w-4 h-4 text-[#2B4C7E]" /> {t.discoveryCta.textChip}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-[#2A6F5B]" /> {t.discoveryCta.langChip}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#EBF0F5]">
                  <DualPillButton
                    label={t.discoveryCta.cta}
                    onClick={onOpenSurvey}
                    fullWidthMobile
                  />
                  <span className="font-mono text-[11px] text-[#64748B]">
                    {t.discoveryCta.note}
                  </span>
                </div>
              </div>

              {/* Secondary Path — Direct Email or Live Demo */}
              <div className="lg:col-span-5 rounded-2xl bg-[#EBF0F5] border border-[#DCE3EC] p-7 sm:p-10 flex flex-col justify-between gap-7">
                <div className="space-y-3">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#2B4C7E]">
                    {lang === 'as' ? 'পোনপটীয়াকৈ কথা পাতক' : 'Direct conversation'}
                  </p>
                  <h3 className="text-[22px] sm:text-[26px] font-semibold leading-[1.24] text-[#161F2E]">
                    {lang === 'as'
                      ? 'এটা ইমেইল পঠাওক বা KARYO চাই লওক।'
                      : 'Prefer a quick email or want to try our work first?'}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#4A5568]">
                    {lang === 'as'
                      ? 'কোনো দীঘলীয়া প্ৰ-পত্ৰৰ প্ৰয়োজন নাই — সহজ ভাষাত দুটা শাৰী লিখিলেই যথেষ্ট।'
                      : 'Write a short note in plain English or Assamese, or open the interactive KARYO demo anytime.'}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                    className="inline-flex items-center justify-between h-12 px-5 rounded-full bg-white border border-[#DCE3EC] hover:border-[#2B4C7E] text-[#161F2E] text-[14px] font-medium transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0 truncate">
                      <Mail className="w-4 h-4 text-[#2B4C7E] shrink-0" />
                      <span className="truncate">{STUDIO_CONTACT_EMAIL}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenKaryo(false)}
                    className="inline-flex items-center justify-between h-12 px-5 rounded-full bg-transparent border border-[#C5D0DF] hover:bg-white text-[#161F2E] text-[14px] font-medium transition-colors"
                  >
                    <span>{lang === 'as' ? 'KARYO ডেম’ খোলক' : 'Open live KARYO demo'}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#2B4C7E] shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="bg-white border-t border-[#DCE3EC] py-8 sm:py-10">
        <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#4A5568]">
          <div className="flex items-center gap-4">
            <AjasipoWordmark size="sm" />
            <span className="hidden sm:inline text-[#CBD5E1]">|</span>
            <span className="hidden sm:inline text-[#64748B]">{t.footer.rights}</span>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            <a href="#friction" className="hover:text-[#161F2E] transition-colors">
              {t.nav.solutions}
            </a>
            <a href="#capabilities" className="hover:text-[#161F2E] transition-colors">
              {t.nav.whatWeDo}
            </a>
            <button
              type="button"
              onClick={() => onOpenKaryo(false)}
              className="hover:text-[#161F2E] transition-colors"
            >
              KARYO
            </button>
            <button
              type="button"
              onClick={onOpenSurvey}
              className="hover:text-[#161F2E] transition-colors"
            >
              {t.footer.discoveryLink}
            </button>
            <button
              type="button"
              onClick={navigateBrand}
              className="hover:text-[#161F2E] transition-colors text-[#64748B]"
            >
              {t.footer.brandSystemLink}
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
};
