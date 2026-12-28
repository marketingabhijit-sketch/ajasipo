import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Globe,
  MessageSquareText,
  Mic,
  Minus,
  Plus,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from './i18n/LanguageContext';
import { SITE_COPY } from './i18n/site';
import { Navbar } from './components/Navbar';
import { ProductShowcase } from './components/ProductShowcase';
import { AjasipoWordmark } from './components/AjasipoMark';
import { HeroOperationsTree } from './components/HeroOperationsTree';
import { DiscoveryAssistantPopup } from './components/DiscoveryAssistantPopup';
import { AJASIPO_MOTION } from './design/tokens';

interface AjasipoSiteProps {
  onOpenKaryo: (openIntro?: boolean) => void;
  onOpenKaryoPage?: () => void;
  onOpenSurvey: (mode?: 'form' | 'audio') => void;
  onOpenBrand?: () => void;
}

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

export const AjasipoSite: React.FC<AjasipoSiteProps> = ({
  onOpenKaryo,
  onOpenKaryoPage,
  onOpenSurvey,
  onOpenBrand,
}) => {
  const { lang } = useLanguage();
  const t = SITE_COPY[lang];
  const prefersReduced = useReducedMotion();
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    document.title = t.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.metaDescription);
  }, [t.metaTitle, t.metaDescription]);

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

  const primaryLabel = lang === 'as' ? 'আপোনাৰ সমস্যা কওক' : 'Tell Us Your Problem';

  const copy =
    lang === 'as'
      ? {
          eyebrow: 'ব্যৱসায়িক প্ৰযুক্তি পৰামৰ্শ',
          headline: 'ভঙা প্ৰক্ৰিয়াত সময় আৰু ধন নষ্ট নকৰিব।',
          subhead:
            'নতুন চফটৱেৰ কিনাতকৈ আগতে আমি আপোনাৰ কামৰ পদ্ধতি সহজ কৰোঁ। প্ৰয়োজন হ’লেহে সৰল সঁজুলি সাজোঁ।',
          secondary: 'আমাৰ পদ্ধতি',
          trust: 'প্ৰথম আলোচনা বিনামূলীয়া · ১ মিনিট · গোপনীয়',

          whyTitle: 'নতুন এপ কিনিলেই কাম সহজ নহয়।',
          whySub:
            'কাগজ, WhatsApp আৰু Excel-ৰ জঞ্জাল নতুন এপতো থাকি যায়। আমি প্ৰথমে মূল ধাপবোৰ পোন কৰোঁ।',
          benefits: [
            'হাতৰ কামৰ সময় কমে',
            'বিল আৰু অৰ্ডাৰৰ ভুল কমে',
            'প্ৰয়োজনীয় সঁজুলিতহে খৰচ',
            'দলৰ বাবে স্পষ্ট নিয়ম',
          ],
          deskCaption: 'খাতা, চালান আৰু দৈনিক হিচাপ',

          howTitle: 'আমি কেনেকৈ কাম কৰোঁ',
          steps: [
            { num: '01', title: 'কামটো বুজোঁ', desc: 'অৰ্ডাৰ, বিল আৰু ডেলিভাৰী কেনেকৈ চলে চাওঁ।' },
            { num: '02', title: 'পদ্ধতি সহজ কৰোঁ', desc: 'শূন্য খৰচৰ শুধৰণিৰে দুবাৰ কাম আৰু ফোন কল কমাওঁ।' },
            { num: '03', title: 'উপযুক্ত সঁজুলি সাজোঁ', desc: 'প্ৰয়োজন হ’লে ইংৰাজী ও অসমীয়াত চলা সহজ এপ গঢ়োঁ।' },
          ],

          sectorsTitle: 'বাস্তৱ খণ্ডৰ বাবে',
          sectors: [
            { src: '/assets/ajasipo/sector-logistics.jpg', label: 'লজিষ্টিক্স ও গুদাম', alt: 'পৰিষ্কাৰ ভাৰতীয় গুদাম আৰু ডেলিভাৰী ট্ৰাক' },
            { src: '/assets/ajasipo/sector-construction.jpg', label: 'নিৰ্মাণ ও ঠিকা', alt: 'ভাৰতীয় নিৰ্মাণস্থলী, কংক্ৰিট খুটি আৰু ইটা' },
          ],

          workTitle: 'এটা বাস্তৱ উদাহৰণ: KARYO',
          workSub: 'কাম বুজি লোৱাৰ পাছত আমি কেনেকৈ সৰল চফটৱেৰ সাজোঁ তাৰ এটা নমুনা।',

          actionTitle: 'আপোনাৰ সমস্যাটো কওক।',
          actionSub: 'এটা চুটি ভইচ নোট পঠাওক বা দুটা শাৰী লিখক। কোনো চফটৱেৰ কিনিব নালাগে।',
          actionDemo: 'KARYO উদাহৰণ চাওক',

          faqTitle: 'সঘনাই সোধা প্ৰশ্ন',
          faqs: [
            { q: 'নতুন চফটৱেৰ কিনিব লাগিবনে?', a: 'নালাগে। প্ৰথমে আপোনাৰ হাতত থকা সঁজুলিৰেই পদ্ধতি উন্নত কৰোঁ।' },
            { q: 'কোন ধৰণৰ ব্যৱসায়ত সহায় কৰে?', a: 'নিৰ্মাণ, লজিষ্টিক্স, কৃষি, ট্ৰেডিং আৰু দৈনিক বিলিং-কাম থকা যিকোনো ব্যৱসায়।' },
            { q: 'কিমান সময় লাগে?', a: 'প্ৰথম আলোচনাৰ পাছতে আপোনাক স্পষ্ট সময়সূচী দিম।' },
            { q: 'দলে সহজে চলাব পাৰিবনে?', a: 'পাৰিব। ইংৰাজী ও অসমীয়াত, আপোনাৰ দলৰ অভ্যাস মতে সজোৱা হয়।' },
            { q: 'আৰম্ভ কৰিবলৈ খৰচ কিমান?', a: 'প্ৰথম কথা-বতৰা বিনামূলীয়া। তাৰ পাছত লিখিত প্ৰস্তাৱ দিম।' },
          ],
        }
      : {
          eyebrow: 'Business technology consultancy',
          headline: 'Stop losing time to broken processes.',
          subhead:
            'We fix how work flows before recommending any software. Simple tools only where they help.',
          secondary: 'How we work',
          trust: 'First call is free · 1 minute · Kept private',

          whyTitle: 'New software rarely fixes messy work.',
          whySub:
            'Duplicate entries and scattered WhatsApp threads carry straight into expensive apps. Fix the steps first.',
          benefits: [
            'Less repetitive manual work',
            'Fewer billing & order errors',
            'Spend only where it pays off',
            'Clear steps your team follows',
          ],
          deskCaption: 'Khata ledgers, challans & daily paperwork',

          howTitle: 'How we work',
          steps: [
            { num: '01', title: 'Map the work', desc: 'Trace how orders, bills, and deliveries move today.' },
            { num: '02', title: 'Cut wasted steps', desc: 'Start with free fixes that remove double entry and calls.' },
            { num: '03', title: 'Build only what fits', desc: 'Ship simple phone-first tools in English & অসমীয়া.' },
          ],

          sectorsTitle: 'Built for real operations',
          sectors: [
            { src: '/assets/ajasipo/sector-logistics.jpg', label: 'Logistics & godowns', alt: 'Orderly Indian logistics warehouse with stacked cartons and delivery truck' },
            { src: '/assets/ajasipo/sector-construction.jpg', label: 'Construction sites', alt: 'Tidy Indian civil construction site with concrete columns and stacked bricks' },
          ],

          workTitle: 'One example: KARYO',
          workSub: 'Custom software we built after studying real project buying and site deliveries.',

          actionTitle: 'Start with a short conversation.',
          actionSub: 'Send a quick voice note or two lines about what slows you down.',
          actionDemo: 'Open KARYO example',

          faqTitle: 'Quick answers',
          faqs: [
            { q: 'Do I need to buy new software?', a: 'No. We start by fixing your process using tools you already have.' },
            { q: 'Which businesses do you help?', a: 'Contractors, logistics, farms, traders, and teams slowed down by daily paperwork.' },
            { q: 'How long does it take?', a: 'We share a clear timeline after our first conversation.' },
            { q: 'Will my team actually use it?', a: 'Yes. We design every change around how your staff already works.' },
            { q: 'What does it cost to start?', a: 'The first conversation is free, followed by a clear written proposal.' },
          ],
        };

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
        onOpenSurvey={() => onOpenSurvey('form')}
        onNavigate={(path) => {
          if (path === '/brand') navigateBrand();
        }}
      />

      <main id="main">
        {/* ═══ HERO — Short, Sharp, People-Free Construction Photo ═══ */}
        <section className="pt-24 sm:pt-30 pb-14 sm:pb-20">
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: AJASIPO_MOTION.ease }}
                className="lg:col-span-6 space-y-5 text-center lg:text-left"
              >
                <p className="inline-flex items-center gap-2 text-[13px] font-medium text-[#2B4C7E]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2A6F5B]" aria-hidden="true" />
                  {copy.eyebrow}
                </p>

                <h1
                  className={
                    lang === 'as'
                      ? 'text-[30px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.28] tracking-[-0.01em] text-[#161F2E] text-balance'
                      : 'text-[34px] sm:text-[48px] lg:text-[54px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#161F2E] text-balance'
                  }
                >
                  {copy.headline}
                </h1>

                <p className="text-[16px] sm:text-[18px] leading-[1.58] text-[#4A5568] max-w-[42ch] mx-auto lg:mx-0">
                  {copy.subhead}
                </p>

                <div className="pt-1 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3">
                  <DualPillButton
                    label={primaryLabel}
                    onClick={() => onOpenSurvey('form')}
                    fullWidthMobile
                  />
                  <a
                    href="#capabilities"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 h-12 px-6 rounded-full bg-white hover:bg-[#EBF0F5] border border-[#DCE3EC] text-[#161F2E] text-[14.5px] font-medium transition-colors whitespace-nowrap"
                  >
                    <span>{copy.secondary}</span>
                    <ArrowDown className="w-4 h-4 text-[#2B4C7E]" aria-hidden="true" />
                  </a>
                </div>

                <p className="text-[13.5px] font-medium text-[#4A5568]">
                  {copy.trust}
                </p>
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05, ease: AJASIPO_MOTION.ease }}
                className="lg:col-span-6"
              >
                <HeroOperationsTree />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══ WHY — Concise Statement + 4 Short Benefits + Ledger Photo ═══ */}
        <section
          id="friction"
          className="py-14 sm:py-20 bg-white border-y border-[#DCE3EC] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <motion.div
                initial={revealInitial}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={{ duration: 0.36, ease: AJASIPO_MOTION.ease }}
                className="lg:col-span-7 space-y-6"
              >
                <div className="space-y-2.5">
                  <h2
                    className={
                      lang === 'as'
                        ? 'text-[26px] sm:text-[36px] font-semibold leading-[1.28] text-[#161F2E]'
                        : 'text-[28px] sm:text-[38px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#161F2E]'
                    }
                  >
                    {copy.whyTitle}
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#4A5568] max-w-[46ch]">
                    {copy.whySub}
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {copy.benefits.map((b) => (
                    <li
                      key={b}
                      className="rounded-xl bg-[#F4F6F9] border border-[#DCE3EC] px-4 py-3.5 flex items-center gap-3 text-[15px] font-medium text-[#161F2E]"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#2A6F5B] shrink-0" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <div className="lg:col-span-5">
                <figure className="space-y-2">
                  <div className="rounded-2xl overflow-hidden border border-[#DCE3EC] bg-[#F4F6F9]">
                    <img
                      src="/assets/ajasipo/ops-desk.jpg"
                      alt={
                        lang === 'as'
                          ? 'খাতা বহী, চালানৰ বান্ডিল, কেলকুলেটৰ, ফোন আৰু চাহৰ কাপ'
                          : 'Indian contractor desk with open ledger, twine-tied challan books, calculator, and chai cup'
                      }
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover object-center block"
                    />
                  </div>
                  <figcaption className="text-[13.5px] text-[#4A5568] px-1">
                    {copy.deskCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ HOW WE WORK + PEOPLE-FREE SECTOR PHOTOS (Logistics · Farm · Construction) ═══ */}
        <section
          id="capabilities"
          className="py-14 sm:py-20 bg-[#F4F6F9] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-12">
            <div className="space-y-6">
              <h2
                className={
                  lang === 'as'
                    ? 'text-[26px] sm:text-[36px] font-semibold leading-[1.28] text-[#161F2E]'
                    : 'text-[28px] sm:text-[38px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#161F2E]'
                }
              >
                {copy.howTitle}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {copy.steps.map((s) => (
                  <div
                    key={s.num}
                    className="rounded-2xl bg-white border border-[#DCE3EC] p-6 space-y-2"
                  >
                    <span className="font-mono text-[13px] font-semibold text-[#2B4C7E]">
                      {s.num}
                    </span>
                    <h3 className="text-[19px] font-semibold text-[#161F2E]">
                      {s.title}
                    </h3>
                    <p className="text-[15px] leading-[1.55] text-[#4A5568]">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-[14px] font-semibold uppercase tracking-[0.06em] text-[#2A6F5B]">
                {copy.sectorsTitle}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <figure className="rounded-2xl bg-white border border-[#DCE3EC] overflow-hidden">
                  <img
                    src="/assets/ajasipo/sector-construction.jpg"
                    alt={
                      lang === 'as'
                        ? 'পৰিষ্কাৰ ভাৰতীয় নিৰ্মাণস্থলী, কংক্ৰিট খুটি আৰু ইটা'
                        : 'Orderly Indian civil construction site with concrete columns and stacked bricks'
                    }
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-center block"
                  />
                  <figcaption className="px-5 py-3.5 text-[14.5px] font-medium text-[#161F2E]">
                    {lang === 'as' ? 'নিৰ্মাণ ও ঠিকা' : 'Construction sites'}
                  </figcaption>
                </figure>

                <figure className="rounded-2xl bg-white border border-[#DCE3EC] overflow-hidden">
                  <img
                    src="/assets/ajasipo/sector-logistics.jpg"
                    alt={
                      lang === 'as'
                        ? 'পৰিষ্কাৰ ভাৰতীয় গুদাম আৰু ডেলিভাৰী ট্ৰাক'
                        : 'Orderly Indian logistics warehouse with stacked cartons and delivery truck'
                    }
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-center block"
                  />
                  <figcaption className="px-5 py-3.5 text-[14.5px] font-medium text-[#161F2E]">
                    {lang === 'as' ? 'লজিষ্টিক্স ও গুদাম' : 'Logistics & godowns'}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CASE EXAMPLE — KARYO ═══ */}
        <section
          id="work"
          className="py-14 sm:py-20 bg-[#141D2E] text-white scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-6">
            <div className="max-w-xl space-y-2">
              <h2 className="text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
                {copy.workTitle}
              </h2>
              <p className="text-[15.5px] text-slate-200">{copy.workSub}</p>
            </div>

            {t.products.items.map((product) => (
              <ProductShowcase
                key={product.id}
                product={product}
                onLaunchDemo={(openIntro) => onOpenKaryo(openIntro)}
                onOpenProductPage={onOpenKaryoPage}
              />
            ))}
          </div>
        </section>

        {/* ═══ ACTION — Short & Direct (No Email) ═══ */}
        <section
          id="contact"
          className="py-14 sm:py-20 bg-white border-b border-[#DCE3EC] scroll-mt-20"
        >
          <div className="w-full max-w-[760px] mx-auto px-5 sm:px-8">
            <div className="rounded-2xl bg-[#F4F6F9] border border-[#DCE3EC] p-7 sm:p-10 text-center space-y-5">
              <h2 className="text-[28px] sm:text-[36px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#161F2E]">
                {copy.actionTitle}
              </h2>
              <p className="text-[16px] text-[#4A5568] max-w-[44ch] mx-auto">
                {copy.actionSub}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[14px] font-medium text-[#161F2E]">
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

              <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
                <DualPillButton
                  label={primaryLabel}
                  onClick={() => onOpenSurvey('form')}
                  fullWidthMobile
                />
                <button
                  type="button"
                  onClick={() => (onOpenKaryoPage ? onOpenKaryoPage() : onOpenKaryo(false))}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 h-12 px-6 rounded-full bg-white hover:bg-[#EBF0F5] border border-[#DCE3EC] text-[#161F2E] text-[14.5px] font-medium transition-colors whitespace-nowrap"
                >
                  <span>{copy.actionDemo}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#2B4C7E]" aria-hidden="true" />
                </button>
              </div>

              <p className="text-[13.5px] font-medium text-[#4A5568]">{copy.trust}</p>
            </div>
          </div>
        </section>

        {/* ═══ FAQ — Crisp One-Line Answers ═══ */}
        <section id="faq" className="py-14 sm:py-20 bg-[#F4F6F9] scroll-mt-20">
          <div className="w-full max-w-[760px] mx-auto px-5 sm:px-8 space-y-6">
            <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#161F2E]">
              {copy.faqTitle}
            </h2>

            <div className="rounded-2xl bg-white border border-[#DCE3EC] divide-y divide-[#DCE3EC] overflow-hidden">
              {copy.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E]"
                    >
                      <span className="text-[16px] font-semibold text-[#161F2E] leading-snug">
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#161F2E] border-[#161F2E] text-white'
                            : 'bg-[#F4F6F9] border-[#C5D0DF] text-[#4A5568]'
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
                          initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: AJASIPO_MOTION.ease }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 sm:px-6 pb-5 text-[15px] leading-[1.58] text-[#4A5568]">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer — No Email ID */}
      <footer className="bg-white border-t border-[#DCE3EC] py-7">
        <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13.5px] text-[#4A5568]">
          <div className="flex items-center gap-4">
            <AjasipoWordmark size="sm" />
            <span className="hidden sm:inline text-[#CBD5E1]">|</span>
            <span className="hidden sm:inline">{t.footer.rights}</span>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <a href="#capabilities" className="hover:text-[#161F2E] transition-colors">
              {copy.howTitle}
            </a>
            <a href="#faq" className="hover:text-[#161F2E] transition-colors">
              FAQ
            </a>
            <button type="button" onClick={() => onOpenSurvey('form')} className="hover:text-[#161F2E] transition-colors">
              {primaryLabel}
            </button>
            <button type="button" onClick={navigateBrand} className="hover:text-[#161F2E] transition-colors">
              {t.footer.brandSystemLink}
            </button>
          </nav>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      {showStickyCta && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pb-[calc(12px+env(safe-area-inset-bottom,0px))] pt-2 pointer-events-none">
          <div className="flex justify-center pointer-events-auto">
            <button
              type="button"
              onClick={() => onOpenSurvey('form')}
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

      {/* Calm Corner Discovery Assistant Popup + Live Mini Mind Map */}
      <DiscoveryAssistantPopup onOpenDiscovery={(m) => onOpenSurvey(m)} />
    </div>
  );
};
