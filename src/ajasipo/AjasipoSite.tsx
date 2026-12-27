import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Globe,
  Mail,
  MessageSquareText,
  Mic,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { STUDIO_CONTACT_EMAIL } from './data';
import { useLanguage } from './i18n/LanguageContext';
import { SITE_COPY } from './i18n/site';
import { Navbar } from './components/Navbar';
import { ProductShowcase } from './components/ProductShowcase';
import { AjasipoWordmark } from './components/AjasipoMark';
import { AJASIPO_MOTION } from './design/tokens';

interface AjasipoSiteProps {
  onOpenKaryo: (openIntro?: boolean) => void;
  onOpenSurvey: () => void;
  onOpenBrand?: () => void;
}

/** Quiet, dignified dual-part button — single consistent CTA label site-wide */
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

/** Crisp editorial rule bar with readable index markers */
const SectionRuleHeader: React.FC<{
  index: string;
  label: string;
  inverted?: boolean;
}> = ({ index, label, inverted = false }) => (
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
      <span>{label}</span>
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

  useEffect(() => {
    const onScroll = () => setShowStickyCta(window.scrollY > 440);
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
          headlineStart: 'আমি প্ৰথমে আপোনাৰ ',
          headlineAccent: 'কাম-কাজ',
          headlineEnd: ' বুজি লওঁ — তাৰ পাছতহে চফটৱেৰ।',
          sub: 'আমি ব্যৱসায়ৰ মালিক আৰু ঠিকাদাৰৰ সৈতে বহি ক’ত সময় আৰু ধন নষ্ট হয় বিচাৰি উলিয়াওঁ। প্ৰথমে পদ্ধতি সহজ কৰোঁ, আৰু য’ত প্ৰয়োজন তাতহে সহজ এপ সাজোঁ।',
          secondary: 'আমি কেনেকৈ কাম কৰোঁ',
          trust: 'প্ৰথম আলোচনা বিনামূলীয়া · ১ মিনিটত পঠাওক · গোপনীয় তথ্য',
          heroCaption: 'বাস্তৱ কথা-বতৰাৰে আৰম্ভণি — কোনো জটিল বিক্ৰী ভাষণ নাই।',
          howEyebrow: 'আমাৰ পদ্ধতি',
          howTitle: 'তিনিটা শান্ত, বাস্তৱ ধাপ।',
          howSub: 'কোনো ডাঙৰ খৰচৰ আগতে আমি প্ৰথমে আপোনাৰ দৈনন্দিন কাম বুজি লওঁ।',
          howSteps: [
            {
              num: '01',
              title: 'আপোনাৰ কাম অধ্যয়ন কৰোঁ',
              desc: 'অৰ্ডাৰ, বিল, অনুমোদন আৰু ডেলিভাৰী আজি কেনেকৈ চলে — আপোনাৰ দলৰ লগত কথা পাতি স্পষ্ট ছবি বনাওঁ।',
            },
            {
              num: '02',
              title: 'প্ৰথমে পদ্ধতি সহজ কৰোঁ',
              desc: 'বহু সময় নতুন চফটৱেৰৰ প্ৰয়োজনেই নাথাকে। দুবাৰ টাইপ কৰা, ফোন ফ’ল’-আপ আৰু কাগজৰ জঞ্জাল কমাওঁ।',
            },
            {
              num: '03',
              title: 'কেৱল উপযুক্ত সমাধান নিৰ্মাণ কৰোঁ',
              desc: 'য’ত প্ৰযুক্তিয়ে সঁচাকৈ সহায় কৰে, তাত ইংৰাজী আৰু অসমীয়াত ফোনত সহজে চলা সৰল ব্যৱস্থা সাজোঁ।',
            },
          ],
          deskCaption: 'খাতা বহী, চালান আৰু দৈনিক হিচাপ — বাস্তৱ ব্যৱসায়ৰ আধাৰত পৰামৰ্শ।',
          scopeEyebrow: 'আমি ক’ত সহায় কৰোঁ',
          scopeTitle: 'বেছিভাগ ব্যৱসায়ে আমাৰ ওচৰলৈ অহা ৪টা কাৰণ।',
          scopeRows: [
            {
              num: '01',
              problem: 'তথ্য সকলোতে ছটিয়াই থকা',
              fix: 'অৰ্ডাৰ, বিল আৰু ষ্টক এটা স্পষ্ট ব্যৱস্থালৈ অনাৰ পৰিকল্পনা।',
            },
            {
              num: '02',
              problem: 'একেটা কথা দুবাৰ টাইপ কৰা',
              fix: 'কাগজ, WhatsApp আৰু Excel-ৰ মাজত দুবাৰ এণ্ট্ৰি বন্ধ কৰা।',
            },
            {
              num: '03',
              problem: 'আপডেটৰ বাবে ফোন কৰি থকা',
              fix: 'মালিক আৰু ছাইটৰ বাবে ফোনতে লগে লগে স্পষ্ট হিচাপ।',
            },
            {
              num: '04',
              problem: 'কৰ্মীয়ে এপ ব্যৱহাৰ নকৰা',
              fix: 'জটিল চফটৱেৰৰ সলনি সহজ, স্থানীয় ভাষাত চলা সঁজুলি।',
            },
          ],
          fieldTitle: 'কেৱল অফিচৰ মেজত নহয় — ছাইট আৰু গুদামৰ বাস্তৱতাৰ আধাৰত।',
          fieldCaption1: 'ঠিকাদাৰ আৰু প্ৰকল্পৰ দৈনিক দায়িত্ব বুজি সমাধান।',
          fieldCaption2: 'গুদাম আৰু দোকানৰ কৰ্মীয়ে ফোনৰ পৰাই সহজে চলায়।',
          workEyebrow: 'আমাৰ কামৰ উদাহৰণ',
          workTitle: 'এটা ব্যৱসায়িক সমস্যাৰ পৰা আমি কেনেকৈ সমাধান সাজিলোঁ।',
          workSub: 'AJASIPO এটা পৰামৰ্শ আৰু নিৰ্মাণ ষ্টুডিঅ’ — আমি বিভিন্ন ব্যৱসায়ৰ বাবে ভিন্ন সমাধান গঢ়োঁ।',
          contactEyebrow: 'আলোচনা আৰম্ভ কৰক',
          contactTitle: 'আপোনাৰ ব্যৱসায়ত কিহে সময় নষ্ট কৰিছে আমাক জনাওক।',
          contactSub: 'কোনো কাৰিকৰী শব্দ বা সাজু পৰিকল্পনা নালাগে। এটা চুটি ভইচ নোট পঠাওক বা সহজ ভাষাত লিখক — আমি নিজে শুনি উত্তৰ দিম।',
          directLabel: 'পোনপটীয়া যোগাযোগ',
          directTitle: 'ইমেইল কৰিব বিচাৰে নেকি?',
          directSub: 'কোনো অট’মেটেড চেলছ মেইল নহয় — আমি পোনপটীয়াকৈ আপোনাৰ লগত কথা পাতোঁ।',
          demoLink: 'KARYO উদাহৰণ চাওক',
        }
      : {
          eyebrow: 'Business Technology Consultancy',
          headlineStart: 'We fix how your ',
          headlineAccent: 'business runs',
          headlineEnd: ' — before recommending any software.',
          sub: 'We sit with business owners and contractors to find where time and money leak each day. First we simplify the process; only where it truly helps do we build simple tools your team uses.',
          secondary: 'How we work',
          trust: 'First conversation is free · English & অসমীয়া · Kept private',
          heroCaption: 'Every engagement begins with listening — not a software pitch.',
          howEyebrow: 'How We Work',
          howTitle: 'Three calm, practical steps.',
          howSub: 'Before you spend on any app or software, we understand your day-to-day reality.',
          howSteps: [
            {
              num: '01',
              title: 'Study how work runs today',
              desc: 'We sit with you and your staff to trace how orders, bills, approvals, and deliveries actually move.',
            },
            {
              num: '02',
              title: 'Simplify the process first',
              desc: 'Often you do not need new software yet — just fewer follow-up calls, clearer ownership, and zero double entry.',
            },
            {
              num: '03',
              title: 'Build only what fits your team',
              desc: 'Where custom tools truly help, we build calm, phone-first systems in English and অসমীয়া.',
            },
          ],
          deskCaption: 'Grounded in real ledgers, challan books, and daily site realities.',
          scopeEyebrow: 'Where We Advise & Help',
          scopeTitle: 'Four common problems businesses bring to us.',
          scopeRows: [
            {
              num: '01',
              problem: 'Everything is scattered',
              fix: 'We bring orders, bills, and stock into one clear way of working.',
            },
            {
              num: '02',
              problem: 'Typing everything twice',
              fix: 'We cut repeat entries across notebooks, WhatsApp, and Excel.',
            },
            {
              num: '03',
              problem: 'Calling around for updates',
              fix: 'We give owners and supervisors a clear daily view on their phone.',
            },
            {
              num: '04',
              problem: 'Apps your staff avoid',
              fix: 'We replace confusing software with simple tools built around your team.',
            },
          ],
          fieldTitle: 'Built for real sites, stores, and teams — not boardroom slides.',
          fieldCaption1: 'Practical advice shaped around Indian contractors and MSE owners.',
          fieldCaption2: 'Simple enough for godown and field staff to use right from their phone.',
          workEyebrow: 'Selected Engagement',
          workTitle: 'One example of a system we built after studying the work.',
          workSub: 'We are a consultancy first — KARYO is just one example of custom software shaped around a real operational problem.',
          contactEyebrow: 'Start a Conversation',
          contactTitle: 'Tell us what takes too much time in your business.',
          contactSub: 'No technical language or finished plan needed. Record a quick voice note or write a few lines — we listen personally and reply with honest next steps.',
          directLabel: 'Direct Contact',
          directTitle: 'Prefer to write an email?',
          directSub: 'No aggressive sales pitches or forced software subscriptions. Just a straight conversation about your work.',
          demoLink: 'Open KARYO example',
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
        onOpenSurvey={onOpenSurvey}
        onNavigate={(path) => {
          if (path === '/brand') navigateBrand();
        }}
      />

      <main id="main">
        {/* ═══ HERO — Human Consultancy Partnership (NOT a SaaS widget) ═══ */}
        <section className="pt-24 sm:pt-30 pb-14 sm:pb-22">
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: AJASIPO_MOTION.ease }}
                className="lg:col-span-6 space-y-5 text-center lg:text-left"
              >
                <p className="inline-flex items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-[#2B4C7E]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2A6F5B]" aria-hidden="true" />
                  {copy.eyebrow}
                </p>

                <h1
                  className={
                    lang === 'as'
                      ? 'text-[29px] sm:text-[40px] lg:text-[46px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#161F2E] text-balance'
                      : 'text-[32px] sm:text-[44px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#161F2E] text-balance'
                  }
                >
                  {copy.headlineStart}
                  <span className="text-[#2B4C7E]">{copy.headlineAccent}</span>
                  {copy.headlineEnd}
                </h1>

                <p className="text-[16px] sm:text-[17.5px] leading-[1.64] text-[#4A5568] max-w-[48ch] mx-auto lg:mx-0 text-pretty">
                  {copy.sub}
                </p>

                <div className="pt-1 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3">
                  <DualPillButton
                    label={primaryLabel}
                    onClick={onOpenSurvey}
                    fullWidthMobile
                  />
                  <a
                    href="#friction"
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
                transition={{ duration: 0.48, delay: 0.06, ease: AJASIPO_MOTION.ease }}
                className="lg:col-span-6"
              >
                <figure className="space-y-2.5">
                  <div className="rounded-2xl overflow-hidden border border-[#DCE3EC] bg-white">
                    <img
                      src="/assets/ajasipo/workflow-calm.jpg"
                      alt={
                        lang === 'as'
                          ? 'ভাৰতীয় ব্যৱসায়ৰ মালিক আৰু ছাইট ইঞ্জিনিয়াৰে একেলগে ভৱনৰ নক্সা আৰু ফোন চাই আলোচনা কৰিছে'
                          : 'Indian business owner and site engineer calmly reviewing plans and phone updates together'
                      }
                      className="w-full aspect-[4/3] object-cover object-[center_22%] block"
                    />
                  </div>
                  <figcaption className="text-[13.5px] text-[#4A5568] px-1">
                    {copy.heroCaption}
                  </figcaption>
                </figure>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══ {01} HOW WE WORK — Advisory-Led Editorial Rows ═══ */}
        <section
          id="friction"
          className="py-14 sm:py-22 bg-white border-y border-[#DCE3EC] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10">
            <SectionRuleHeader index="01" label={copy.howEyebrow} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2.5">
                  <h2
                    className={
                      lang === 'as'
                        ? 'text-[26px] sm:text-[36px] font-semibold leading-[1.28] text-[#161F2E]'
                        : 'text-[28px] sm:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#161F2E]'
                    }
                  >
                    {copy.howTitle}
                  </h2>
                  <p className="text-[15.5px] leading-[1.6] text-[#4A5568] max-w-[50ch]">
                    {copy.howSub}
                  </p>
                </div>

                <div className="divide-y divide-[#DCE3EC] border-y border-[#DCE3EC]">
                  {copy.howSteps.map((s) => (
                    <motion.div
                      key={s.num}
                      initial={revealInitial}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={revealViewport}
                      transition={{ duration: 0.36, ease: AJASIPO_MOTION.ease }}
                      className="py-6 flex gap-4 sm:gap-6 items-start"
                    >
                      <span className="font-mono text-[13px] font-semibold text-[#2B4C7E] pt-1 shrink-0">
                        {s.num}
                      </span>
                      <div className="space-y-1.5 min-w-0">
                        <h3 className="text-[19px] sm:text-[21px] font-semibold text-[#161F2E] leading-snug">
                          {s.title}
                        </h3>
                        <p className="text-[15px] leading-[1.62] text-[#4A5568] max-w-[54ch]">
                          {s.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 lg:pt-2">
                <figure className="space-y-2.5">
                  <div className="rounded-2xl overflow-hidden border border-[#DCE3EC] bg-[#F4F6F9]">
                    <img
                      src="/assets/ajasipo/ops-desk.jpg"
                      alt={
                        lang === 'as'
                          ? 'খাতা বহী, চালানৰ বান্ডিল, কেলকুলেটৰ, ফোন আৰু চাহৰ কাপেৰে ভৰা ঠিকাদাৰৰ মেজ'
                          : 'Indian contractor desk with open account ledger, twine-tied challan books, calculator, and chai cup'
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

        {/* ═══ {02} WHERE WE ADVISE & HELP — Clean Scannable Ledger ═══ */}
        <section
          id="capabilities"
          className="py-14 sm:py-22 bg-[#F4F6F9] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10">
            <SectionRuleHeader index="02" label={copy.scopeEyebrow} />

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <h2
                className={
                  lang === 'as'
                    ? 'text-[26px] sm:text-[36px] font-semibold leading-[1.28] text-[#161F2E] max-w-[24ch]'
                    : 'text-[28px] sm:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#161F2E] max-w-[24ch]'
                }
              >
                {copy.scopeTitle}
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

            {/* Clean Editorial Problem → Advisory Help Table */}
            <div className="rounded-2xl bg-white border border-[#DCE3EC] divide-y divide-[#DCE3EC] overflow-hidden">
              {copy.scopeRows.map((row) => (
                <div
                  key={row.num}
                  className="px-5 sm:px-7 py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-5 flex items-baseline gap-3.5 min-w-0">
                    <span className="font-mono text-[12.5px] font-semibold text-[#2B4C7E] shrink-0">
                      {row.num}
                    </span>
                    <h3 className="text-[18px] sm:text-[19px] font-semibold text-[#161F2E] leading-snug">
                      {row.problem}
                    </h3>
                  </div>

                  <div className="md:col-span-7 flex items-baseline gap-2.5 pl-8 md:pl-0">
                    <ArrowRight className="w-4 h-4 text-[#2A6F5B] shrink-0 translate-y-[2px]" aria-hidden="true" />
                    <p className="text-[15px] leading-[1.58] text-[#4A5568]">
                      {row.fix}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Grounded Field Reality Pair */}
            <div className="space-y-4 pt-2">
              <p className="text-[16px] sm:text-[17px] font-semibold text-[#161F2E]">
                {copy.fieldTitle}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <figure className="rounded-2xl bg-white border border-[#DCE3EC] overflow-hidden">
                  <img
                    src="/assets/ajasipo/studio-hero.jpg"
                    alt={
                      lang === 'as'
                        ? 'এগৰাকী অভিজ্ঞ ভাৰতীয় চিভিল ঠিকাদাৰে নিৰ্মাণস্থলীত হেলমেট আৰু নক্সা লৈ কামৰ পৰিদৰ্শন কৰিছে'
                        : 'Indian civil contractor holding a safety helmet and rolled building plan on site'
                    }
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-[center_20%] block"
                  />
                  <figcaption className="px-5 py-3.5 text-[14px] text-[#4A5568]">
                    {copy.fieldCaption1}
                  </figcaption>
                </figure>

                <figure className="rounded-2xl bg-white border border-[#DCE3EC] overflow-hidden">
                  <img
                    src="/assets/ajasipo/mobile-field.jpg"
                    alt={
                      lang === 'as'
                        ? 'গুদাম চুপাৰভাইজাৰে চিমেণ্টৰ বস্তাৰ কাষত ফোনত দৈনিক তথ্য পৰীক্ষা কৰিছে'
                        : 'Indian godown supervisor checking updates on a smartphone beside cement sacks'
                    }
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-[center_20%] block"
                  />
                  <figcaption className="px-5 py-3.5 text-[14px] text-[#4A5568]">
                    {copy.fieldCaption2}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ {03} CASE EXAMPLE: KARYO (Consultancy Proof, Not Storefront) ═══ */}
        <section
          id="work"
          className="py-14 sm:py-22 bg-[#141D2E] text-white scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-8">
            <SectionRuleHeader index="03" label={copy.workEyebrow} inverted />

            <div className="max-w-2xl space-y-2.5">
              <h2
                className={
                  lang === 'as'
                    ? 'text-[26px] sm:text-[36px] font-semibold leading-[1.28] text-white'
                    : 'text-[28px] sm:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-white'
                }
              >
                {copy.workTitle}
              </h2>
              <p className="text-[15.5px] text-slate-200 leading-[1.6]">
                {copy.workSub}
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

        {/* ═══ {04} START A CONVERSATION — Warm Personal Consultancy Close ═══ */}
        <section
          id="contact"
          className="py-14 sm:py-22 bg-[#F4F6F9] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-8">
            <SectionRuleHeader index="04" label={copy.contactEyebrow} />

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
                    {copy.contactTitle}
                  </h2>
                  <p className="text-[15.5px] leading-[1.62] text-[#4A5568] max-w-[48ch]">
                    {copy.contactSub}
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
                    {copy.trust}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#EBF0F5] border border-[#DCE3EC] p-6 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-2.5">
                  <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#2B4C7E]">
                    {copy.directLabel}
                  </p>
                  <h3 className="text-[22px] sm:text-[24px] font-semibold leading-[1.24] text-[#161F2E]">
                    {copy.directTitle}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#4A5568]">
                    {copy.directSub}
                  </p>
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
                    <span>{copy.demoLink}</span>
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
              {copy.howEyebrow}
            </a>
            <a href="#capabilities" className="hover:text-[#161F2E] transition-colors">
              {copy.scopeEyebrow}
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

      {/* Small Sticky Mobile Contact Pill */}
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
