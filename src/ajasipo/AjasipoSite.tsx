import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Mail,
  MessageSquareText,
  Mic,
  Smartphone,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { STUDIO_CONTACT_EMAIL } from './data';
import { useLanguage } from './i18n/LanguageContext';
import { SITE_COPY } from './i18n/site';
import { Navbar } from './components/Navbar';
import { ProductShowcase } from './components/ProductShowcase';
import { AjasipoWordmark } from './components/AjasipoMark';
import { HeroMessyToNeat } from './components/HeroMessyToNeat';
import { OrderJourneyStory } from './components/OrderJourneyStory';
import { AJASIPO_MOTION } from './design/tokens';

interface AjasipoSiteProps {
  onOpenKaryo: (openIntro?: boolean) => void;
  onOpenSurvey: () => void;
  onOpenBrand?: () => void;
}

/** Dual-part architectural pill CTA — single consistent label across the whole site */
const DualPillButton: React.FC<{
  label: string;
  onClick: () => void;
  fullWidthMobile?: boolean;
}> = ({ label, onClick, fullWidthMobile = false }) => (
  <button
    type="button"
    onClick={onClick}
    className={`group inline-flex items-center h-12 rounded-full bg-[#2B4C7E] hover:bg-[#1F3A63] text-white text-[15px] font-semibold transition-colors whitespace-nowrap p-1 pr-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6F9] ${
      fullWidthMobile ? 'w-full sm:w-auto justify-center sm:justify-start' : ''
    }`}
  >
    <span className="w-10 h-10 rounded-full bg-[#161F2E] flex items-center justify-center mr-3 shrink-0 transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]">
      <ArrowUpRight className="w-4 h-4 text-white" aria-hidden="true" />
    </span>
    <span>{label}</span>
  </button>
);

/** Crisp horizontal section header bar — enlarged & higher contrast for easy phone reading */
const SectionRuleHeader: React.FC<{
  index: string;
  eyebrow: string;
  inverted?: boolean;
}> = ({ index, eyebrow, inverted = false }) => (
  <div
    className={`flex items-center justify-between gap-4 pb-3.5 border-b font-mono text-[12px] sm:text-[12.5px] font-medium uppercase tracking-[0.09em] ${
      inverted
        ? 'border-white/20 text-[#A8CAF0]'
        : 'border-[#DCE3EC] text-[#4A5568]'
    }`}
  >
    <span className="inline-flex items-center gap-2 min-w-0">
      <span
        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
          inverted ? 'bg-[#A8CAF0]' : 'bg-[#2A6F5B]'
        }`}
        aria-hidden="true"
      />
      <span>{eyebrow}</span>
    </span>
    <span className={inverted ? 'text-slate-300 shrink-0' : 'text-[#4A5568] shrink-0'}>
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
  const [showStickyCta, setShowStickyCta] = useState(false);

  useEffect(() => {
    document.title = t.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.metaDescription);
  }, [t.metaTitle, t.metaDescription]);

  // Subtle sticky contact pill on mobile after scrolling past the hero
  useEffect(() => {
    const onScroll = () => setShowStickyCta(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  // Single unified button label used everywhere
  const primaryLabel = lang === 'as' ? 'আপোনাৰ সমস্যা কওক' : 'Tell Us Your Problem';

  // Merged 4 Problems → 4 Fixes (short, punchy, zero truncation / zero "…")
  const problemFixes =
    lang === 'as'
      ? [
          {
            num: '01',
            problem: 'তথ্য সকলোতে ছটিয়াই থকা',
            problemSub: 'অৰ্ডাৰ WhatsApp-ত, বিল বহীত, হিচাপ Excel-ত।',
            fix: 'সকলো এটা ঠাইত ৰাখক',
            fixSub: 'ছাইট, অৰ্ডাৰ, বিল আৰু ষ্টক এটাই সহজ ৰেকৰ্ডত।',
          },
          {
            num: '02',
            problem: 'একেটা কথা দুবাৰ টাইপ কৰা',
            problemSub: 'প্ৰথমে কাগজত, তাৰ পাছত আকৌ কম্পিউটাৰত।',
            fix: 'ভইচ বা ফটোৰ পৰা নিজে সাজু',
            fixSub: 'ভইচ নোট বা বিলৰ ফটো দিলেই তথ্য সাজু হয়।',
          },
          {
            num: '03',
            problem: 'আপডেটৰ বাবে ফোন কৰি থকা',
            problemSub: 'কোনটো বাকী, কিমান পেমেণ্ট হ’ল জানিবলৈ কল।',
            fix: 'ফোনত লগে লগে স্পষ্ট ছবি',
            fixSub: 'অনুমোদন, ডেলিভাৰী আৰু পেমেণ্ট একেলগে দেখা যায়।',
          },
          {
            num: '04',
            problem: 'কৰ্মীয়ে এপ ব্যৱহাৰ নকৰা',
            problemSub: 'জটিল চফটৱেৰ এৰি পুনৰ WhatsApp-লৈ উভতি যায়।',
            fix: 'আপোনাৰ দলৰ বাবে সহজ এপ',
            fixSub: 'ইংৰাজী আৰু অসমীয়াত — ফোনৰ পৰাই সহজে চলে।',
          },
        ]
      : [
          {
            num: '01',
            problem: 'Everything is scattered',
            problemSub: 'Orders on WhatsApp, bills on paper, stock in Excel.',
            fix: 'One place for every record',
            fixSub: 'Orders, slips, and stock linked neatly together.',
          },
          {
            num: '02',
            problem: 'Typing everything twice',
            problemSub: 'Written in a notebook first, then copied into Excel.',
            fix: 'Voice notes & bill scanning',
            fixSub: 'Speak or snap a bill — we turn it into clean data.',
          },
          {
            num: '03',
            problem: 'Calling around for updates',
            problemSub: 'Three calls just to check what is pending or paid.',
            fix: 'See pending & paid instantly',
            fixSub: 'Live status on your phone without chasing anyone.',
          },
          {
            num: '04',
            problem: 'Apps your staff avoid',
            problemSub: 'Confusing menus send everyone back to WhatsApp.',
            fix: 'Simple phone-first tools',
            fixSub: 'Built around your team in English and অসমীয়া.',
          },
        ];

  const revealInitial = prefersReduced ? false : { opacity: 0, y: 12 };
  const revealViewport = { once: true, amount: 0.14 };

  return (
    <div
      id="top"
      className="min-h-screen w-full overflow-x-clip bg-[#F4F6F9] text-[#161F2E] font-sans antialiased selection:bg-[#2B4C7E]/15 selection:text-[#161F2E] pb-20 md:pb-0"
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
        {/* ═══ HERO — Messy Inputs Turning Into One Neat Record ═══ */}
        <section className="pt-24 sm:pt-28 pb-14 sm:pb-20">
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: AJASIPO_MOTION.ease }}
                className="lg:col-span-6 space-y-5 text-center lg:text-left"
              >
                <p className="inline-flex items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-[#2B4C7E]">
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

                <p className="text-[16px] sm:text-[17.5px] leading-[1.6] text-[#4A5568] max-w-[46ch] mx-auto lg:mx-0 text-pretty">
                  {t.hero.subtitle}
                </p>

                <div className="pt-1 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3">
                  <DualPillButton
                    label={primaryLabel}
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

                <p className="text-[13.5px] font-medium text-[#4A5568]">
                  {t.discoveryCta.note}
                </p>
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.06, ease: AJASIPO_MOTION.ease }}
                className="lg:col-span-6"
              >
                <HeroMessyToNeat />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══ {01} MERGED PROBLEMS → FIXES (Short, Punchy, Zero Cut-Offs) ═══ */}
        <section
          id="friction"
          className="py-14 sm:py-20 bg-white border-y border-[#DCE3EC] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-9">
            <SectionRuleHeader
              index="01"
              eyebrow={lang === 'as' ? 'সমস্যা আৰু সমাধান' : 'Problems & Fixes'}
            />

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <h2
                className={
                  lang === 'as'
                    ? 'text-[26px] sm:text-[36px] font-semibold leading-[1.28] text-[#161F2E] max-w-[22ch]'
                    : 'text-[28px] sm:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#161F2E] max-w-[22ch]'
                }
              >
                {lang === 'as'
                  ? 'প্ৰতিটো সমস্যাৰ এটা সহজ সমাধান।'
                  : 'Every common mess, paired with its fix.'}
              </h2>
              <button
                type="button"
                onClick={onOpenSurvey}
                className="self-start lg:self-auto inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#2B4C7E] hover:underline whitespace-nowrap"
              >
                <span>{primaryLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* 4 Side-by-Side Problem → Fix Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {problemFixes.map((row) => (
                <motion.article
                  key={row.num}
                  initial={revealInitial}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={revealViewport}
                  transition={{ duration: 0.36, ease: AJASIPO_MOTION.ease }}
                  className="rounded-2xl bg-[#F4F6F9] border border-[#DCE3EC] overflow-hidden flex flex-col"
                >
                  {/* Problem half */}
                  <div className="p-5 sm:p-6 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#B8533A]">
                        {lang === 'as' ? 'সমস্যা' : 'Problem'}
                      </span>
                      <span className="font-mono text-[12px] font-semibold text-[#4A5568]">
                        {`{${row.num}}`}
                      </span>
                    </div>
                    <h3 className="text-[19px] font-semibold text-[#161F2E] leading-snug">
                      {row.problem}
                    </h3>
                    <p className="text-[14.5px] leading-[1.55] text-[#4A5568]">
                      {row.problemSub}
                    </p>
                  </div>

                  {/* Fix half */}
                  <div className="mt-auto p-5 sm:p-6 bg-white border-t border-[#DCE3EC] space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#2A6F5B]">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      {lang === 'as' ? 'আমাৰ সমাধান' : 'Our fix'}
                    </span>
                    <p className="text-[17.5px] font-semibold text-[#161F2E] leading-snug flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-[#2A6F5B] shrink-0" aria-hidden="true" />
                      <span>{row.fix}</span>
                    </p>
                    <p className="text-[14.5px] leading-[1.55] text-[#4A5568]">
                      {row.fixSub}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ {02} ONE ORDER: BEFORE VS AFTER + GROUNDED CONTRACTOR PHOTOS ═══ */}
        <section
          id="capabilities"
          className="py-14 sm:py-20 bg-[#F4F6F9] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10">
            <SectionRuleHeader
              index="02"
              eyebrow={lang === 'as' ? 'এটা অৰ্ডাৰৰ কাহিনী' : 'One Order · Call to Payment'}
            />

            <div className="max-w-[680px] space-y-2.5">
              <h2
                className={
                  lang === 'as'
                    ? 'text-[26px] sm:text-[36px] font-semibold leading-[1.28] text-[#161F2E]'
                    : 'text-[28px] sm:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#161F2E]'
                }
              >
                {lang === 'as'
                  ? 'এটা অৰ্ডাৰ ফোন কলৰ পৰা পেমেণ্টলৈ কেনেকৈ সহজ হয়।'
                  : 'One order, from phone call to payment.'}
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-[#4A5568]">
                {lang === 'as'
                  ? 'আগৰ জটিল পদ্ধতি আৰু পাছৰ সহজ পথটো ওচৰৰ পৰা তুলনা কৰক।'
                  : 'Switch between today’s messy process and one clean flow.'}
              </p>
            </div>

            <OrderJourneyStory />

            {/* Lower Grounded Indian MSE / Contractor Photo Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <figure className="rounded-2xl bg-white border border-[#DCE3EC] overflow-hidden flex flex-col">
                <img
                  src="/assets/ajasipo/studio-hero.jpg"
                  alt={
                    lang === 'as'
                      ? 'এগৰাকী অভিজ্ঞ ভাৰতীয় চিভিল ঠিকাদাৰে নিৰ্মাণস্থলীত হেলমেট আৰু নক্সা লৈ কামৰ পৰিদৰ্শন কৰিছে'
                      : 'Indian civil contractor holding a safety helmet and rolled plan at an active construction site'
                  }
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover object-[center_20%] block"
                />
                <figcaption className="p-4 text-[14px] font-medium text-[#161F2E] leading-snug">
                  {lang === 'as'
                    ? 'ছাইট আৰু ফিল্ডৰ কামৰ বাবে গঢ়া — কেৱল অফিচৰ বাবে নহয়।'
                    : 'Built for real Indian sites and contractors, not just office desks.'}
                </figcaption>
              </figure>

              <figure className="rounded-2xl bg-white border border-[#DCE3EC] overflow-hidden flex flex-col">
                <img
                  src="/assets/ajasipo/ops-desk.jpg"
                  alt={
                    lang === 'as'
                      ? 'খাতা বহী, চালানৰ বান্ডিল, কেলকুলেটৰ, ফোন আৰু চাহৰ কাপেৰে ভৰা ঠিকাদাৰৰ মেজ'
                      : 'Indian contractor desk with open ledger, twine-tied challan books, calculator, and chai cup'
                  }
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover object-center block"
                />
                <figcaption className="p-4 text-[14px] font-medium text-[#161F2E] leading-snug">
                  {lang === 'as'
                    ? 'খাতা, চালান আৰু কেলকুলেটৰৰ জঞ্জাল এতিয়া সহজ ৰেকৰ্ডত।'
                    : 'Replaces messy khata ledgers, challan slips, and repeat math.'}
                </figcaption>
              </figure>

              <figure className="rounded-2xl bg-white border border-[#DCE3EC] overflow-hidden flex flex-col">
                <img
                  src="/assets/ajasipo/mobile-field.jpg"
                  alt={
                    lang === 'as'
                      ? 'গুদাম চুপাৰভাইজাৰে চিমেণ্টৰ বস্তাৰ কাষত ফোনত দৈনিক তথ্য পৰীক্ষা কৰিছে'
                      : 'Indian godown supervisor checking updates on a smartphone beside cement sacks'
                  }
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover object-[center_20%] block"
                />
                <figcaption className="p-4 text-[14px] font-medium text-[#161F2E] leading-snug flex items-start gap-2">
                  <Smartphone className="w-4 h-4 text-[#2A6F5B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {lang === 'as'
                      ? 'গুদাম বা দোকানৰ পৰাই পোনপটীয়াকৈ ফোনত চলে।'
                      : 'Staff run updates right from their phone in English & অসমীয়া.'}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ═══ {03} REAL EXAMPLE: KARYO (Phone-Readable Budget Card + Mobile App Default) ═══ */}
        <section
          id="work"
          className="py-14 sm:py-20 bg-[#141D2E] text-white scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-8">
            <SectionRuleHeader index="03" eyebrow={t.products.eyebrow} inverted />

            <div className="max-w-2xl space-y-2.5">
              <h2
                className={
                  lang === 'as'
                    ? 'text-[28px] sm:text-[38px] font-semibold leading-[1.26] text-white'
                    : 'text-[28px] sm:text-[40px] font-semibold leading-[1.14] tracking-[-0.02em] text-white'
                }
              >
                {t.products.heading}
              </h2>
              <p className="text-[15.5px] text-slate-200 leading-[1.6]">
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

        {/* ═══ {04} CONTACT — Single Consistent CTA + Readable Note ═══ */}
        <section
          id="contact"
          className="py-14 sm:py-20 bg-[#F4F6F9] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-8">
            <SectionRuleHeader index="04" eyebrow={primaryLabel} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 rounded-2xl bg-white border border-[#DCE3EC] p-6 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-3.5">
                  <h2
                    className={
                      lang === 'as'
                        ? 'text-[26px] sm:text-[34px] font-semibold leading-[1.28] text-[#161F2E]'
                        : 'text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#161F2E]'
                    }
                  >
                    {t.discoveryCta.heading}
                  </h2>
                  <p className="text-[15.5px] leading-[1.6] text-[#4A5568] max-w-[48ch]">
                    {t.discoveryCta.subtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13.5px] font-medium text-[#161F2E]">
                    <span className="inline-flex items-center gap-1.5">
                      <Mic className="w-4 h-4 text-[#2A6F5B]" /> {t.discoveryCta.voiceChip}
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
                    label={primaryLabel}
                    onClick={onOpenSurvey}
                    fullWidthMobile
                  />
                  <span className="text-[13.5px] font-medium text-[#4A5568]">
                    {t.discoveryCta.note}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#EBF0F5] border border-[#DCE3EC] p-6 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-2.5">
                  <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#2B4C7E]">
                    {lang === 'as' ? 'পোনপটীয়াকৈ কথা পাতক' : 'Direct contact'}
                  </p>
                  <h3 className="text-[22px] sm:text-[24px] font-semibold leading-[1.24] text-[#161F2E]">
                    {lang === 'as'
                      ? 'ইমেইল পঠাওক বা KARYO চাই লওক।'
                      : 'Send a quick email or try our work first.'}
                  </h3>
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                    className="inline-flex items-center justify-between h-12 px-5 rounded-full bg-white border border-[#DCE3EC] hover:border-[#2B4C7E] text-[#161F2E] text-[14.5px] font-medium transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0 truncate">
                      <Mail className="w-4 h-4 text-[#2B4C7E] shrink-0" />
                      <span className="truncate">{STUDIO_CONTACT_EMAIL}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#4A5568] shrink-0" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenKaryo(false)}
                    className="inline-flex items-center justify-between h-12 px-5 rounded-full bg-transparent border border-[#C5D0DF] hover:bg-white text-[#161F2E] text-[14.5px] font-medium transition-colors"
                  >
                    <span>{lang === 'as' ? 'KARYO ডেম’ খোলক' : 'Open live KARYO demo'}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#2B4C7E] shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="bg-white border-t border-[#DCE3EC] py-7 sm:py-9">
        <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13.5px] text-[#4A5568]">
          <div className="flex items-center gap-4">
            <AjasipoWordmark size="sm" />
            <span className="hidden sm:inline text-[#CBD5E1]">|</span>
            <span className="hidden sm:inline">{t.footer.rights}</span>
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
              {primaryLabel}
            </button>
            <button
              type="button"
              onClick={navigateBrand}
              className="hover:text-[#161F2E] transition-colors"
            >
              {t.footer.brandSystemLink}
            </button>
          </nav>
        </div>
      </footer>

      {/* Small Sticky Mobile Contact Pill (appears after scrolling past hero) */}
      {showStickyCta && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pb-[calc(12px+env(safe-area-inset-bottom,0px))] pt-2 pointer-events-none">
          <div className="flex justify-center pointer-events-auto">
            <button
              type="button"
              onClick={onOpenSurvey}
              className="group inline-flex items-center h-11 rounded-full bg-[#2B4C7E] text-white text-[14px] font-semibold shadow-[0_8px_24px_rgba(22,31,46,0.28)] p-1 pr-5"
            >
              <span className="w-9 h-9 rounded-full bg-[#161F2E] flex items-center justify-center mr-2.5 shrink-0">
                <ArrowUpRight className="w-4 h-4 text-white" aria-hidden="true" />
              </span>
              <span>{primaryLabel}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
