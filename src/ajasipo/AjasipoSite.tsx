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
import { AJASIPO_MOTION } from './design/tokens';

interface AjasipoSiteProps {
  onOpenKaryo: (openIntro?: boolean) => void;
  onOpenSurvey: () => void;
  onOpenBrand?: () => void;
}

/** Dual-part button — single consistent CTA label site-wide */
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
          eyebrow: 'ভাৰতীয় ব্যৱসায় আৰু ঠিকাদাৰৰ বাবে প্ৰযুক্তি পৰামৰ্শ',
          headline: 'ভঙা-ছিঙা প্ৰক্ৰিয়াৰ বাবে সময় আৰু ধন নষ্ট নকৰিব।',
          subhead:
            'কোনো চফটৱেৰৰ পৰামৰ্শ দিয়াৰ আগতে আমি আপোনাৰ কাম কেনেকৈ চলে সেইটো ঠিক কৰোঁ। প্ৰথমে পদ্ধতি সহজ কৰোঁ; য’ত সঁচাকৈ সহায় হয়, তাতেই মাত্ৰ সৰল সঁজুলি সাজোঁ।',
          secondary: 'আমি কেনেকৈ কাম কৰোঁ',
          trust: 'প্ৰথম আলোচনা বিনামূলীয়া · ১ মিনিট সময় · গোপনীয় তথ্য',
          heroCaption: 'বাস্তৱ কথা-বতৰাৰে আৰম্ভণি।',

          interestTitle: 'নতুন চফটৱেৰ কিনিলেই অগোছালো কাম ঠিক নহয়।',
          interestParas: [
            'বহু ব্যৱসায়ে ভাবে নতুন এটা এপ কিনিলেই সকলো সমস্যা শেষ হ’ব। কিন্তু আগৰ মেনুৱেল ধাপ, দুবাৰ টাইপ কৰা আৰু ছটিয়াই থকা বাৰ্তাবোৰ আগৰ দৰেই ৰৈ যায়, মাথোঁ এতিয়া তাৰ বাবে মাহে মাহে খৰচ বাঢ়ে।',
            'মালিকসকলে সন্ধিয়া সময়ত এক্সেল মিলাই, অনুমোদনৰ বাবে ফোন কৰি আৰু একেটা প্ৰশ্নৰ উত্তৰ বাৰে বাৰে দি কটায়। ঠিকাদাৰে কাগজ-পত্ৰ আৰু পাহৰি যোৱা ফ’ল’-আপত নিজৰ কামৰ সময় হেৰুৱায়।',
            'আমি প্ৰথমে আপোনাৰ দৈনন্দিন কাম-কাজ অধ্যয়ন কৰোঁ, ক’ত পলম হয় দেখুৱাওঁ আৰু পদ্ধতি সহজ কৰোঁ। তাৰ পাছতহে সিদ্ধান্ত লওঁ কোনো নতুন সঁজুলি সঁচাকৈ প্ৰয়োজন আছেনে নাই।',
          ],
          deskCaption: 'খাতা বহী, চালান আৰু দৈনিক হিচাপৰ বাস্তৱ ছবি।',

          benefitsTitle: 'এই পদ্ধতিত আপুনি কি লাভ কৰে',
          benefits: [
            'বাৰে বাৰে কৰা মেনুৱেল কামৰ পৰা প্ৰতি সপ্তাহে সময় বচাওক',
            'দুবাৰ লিখা বা হেৰাই যোৱা তথ্যৰ ভুল কমাওক',
            'প্ৰমাণিত সমস্যা সমাধান কৰা সঁজুলিতহে ধন খৰচ কৰক',
            'দলৰ বাবে সহজ আৰু স্পষ্ট কামৰ ধাপ বনাওক',
            'অতিৰিক্ত জটিলতা নোহোৱাকৈ কামৰ পৰিসৰ বঢ়াওক',
          ],

          howTitle: 'আমি কেনেকৈ কাম কৰোঁ',
          howSub:
            'প্ৰথমে আপোনাৰ দৈনন্দিন কামৰ বিষয়ে কথা পাতোঁ। তাৰ পাছত প্ৰতিটো ধাপ নক্সা কৰি ক’ত পলম হয় দেখা পাওঁ। শূন্য খৰচৰ সহজ শুধৰণিৰে আৰম্ভ কৰি, য’ত প্ৰয়োজন তাতহে সৰল এপ যোগ দিওঁ।',
          howSteps: [
            {
              num: '01',
              title: 'কামৰ প্ৰকৃত ছবি বুজোঁ',
              desc: 'অৰ্ডাৰ, বিল, অনুমোদন আৰু ডেলিভাৰী আজি কেনেকৈ চলে — আপোনাৰ দলৰ লগত বহি লিখি উলিয়াওঁ।',
            },
            {
              num: '02',
              title: 'শূন্য খৰচৰ শুধৰণিৰে আৰম্ভ কৰোঁ',
              desc: 'অপ্ৰয়োজনীয় ধাপ, দুবাৰ এণ্ট্ৰি আৰু বাৰে বাৰে ফোন কৰা অভ্যাস আঁতৰাওঁ।',
            },
            {
              num: '03',
              title: 'য’ত প্ৰয়োজন তাতহে সৰল সঁজুলি সাজোঁ',
              desc: 'আপোনাৰ দলে ইংৰাজী বা অসমীয়াত ফোনতে সহজে চলাব পৰা সমাধান নিৰ্মাণ কৰোঁ।',
            },
            {
              num: '04',
              title: 'নিয়মীয়া সহায়তা',
              desc: 'পৰিৱৰ্তনবোৰ যাতে দীৰ্ঘদিন কাম কৰে তাৰ বাবে আমি আপোনাৰ লগত থাকোঁ।',
            },
          ],

          fieldCaption1: 'ঠিকাদাৰ আৰু ছাইটৰ বাস্তৱ দায়িত্ব বুজি সমাধান।',
          fieldCaption2: 'গুদাম আৰু ফিল্ডৰ কৰ্মীয়ে পোনপটীয়াকৈ ফোনত চলায়।',

          workTitle: 'এটা ব্যৱসায়িক সমস্যাৰ পৰা নিৰ্মিত উদাহৰণ',
          workSub:
            'AJASIPO এটা পৰামৰ্শ ষ্টুডিঅ’। যেতিয়া কোনো ব্যৱসায়ত কাষ্টম চফটৱেৰৰ সঁচা প্ৰয়োজন হয়, আমি কেনেকৈ গঢ়োঁ তাৰ এটা উদাহৰণ হৈছে KARYO।',

          actionTitle: 'প্ৰথম খোজটো লওক',
          actionSub:
            'আপোনাৰ আটাইতকৈ ডাঙৰ দৈনন্দিন সমস্যাটো কওক। সময় আৰু ধন ক’ত নষ্ট হৈছে বিচাৰি উলিয়াবলৈ আমি সহায় কৰিম। আৰম্ভ কৰিবলৈ কোনো চফটৱেৰ কিনিব নালাগে।',
          actionDemo: 'KARYO উদাহৰণ চাওক',

          faqTitle: 'সঘনাই সোধা প্ৰশ্ন',
          faqs: [
            {
              q: 'আপোনালোকৰ সৈতে কাম কৰিবলৈ নতুন চফটৱেৰ কিনিব লাগিবনে?',
              a: 'নালাগে। আমি আপোনাৰ বৰ্তমানৰ কামৰ পদ্ধতি উন্নত কৰি আৰম্ভ কৰোঁ, বহুসময়ত আপোনাৰ হাতত থকা সঁজুলিৰেই। য’ত প্ৰক্ৰিয়া সলনি কৰি সমাধান নহয়, তাতহে নতুন চফটৱেৰৰ পৰামৰ্শ দিওঁ।',
            },
            {
              q: 'আপোনালোকে কোন ধৰণৰ ব্যৱসায়ত সহায় কৰে?',
              a: 'আমি বহু ক্ষেত্ৰৰ ব্যৱসায়ৰ মালিক আৰু ঠিকাদাৰৰ সৈতে কাম কৰোঁ। বিশেষকৈ য’ত দৈনন্দিন কাম, সময়-সূচী, বিলিং বা যোগাযোগে ব্যৱসায় আগবঢ়াত বাধা দিছে।',
            },
            {
              q: 'এই প্ৰক্ৰিয়াত কিমান সময় লাগে?',
              a: 'প্ৰথম আলোচনাৰ পাছতেই আমি আপোনাক স্পষ্ট সময়সূচী দিম। মুঠ সময় আপোনাৰ ব্যৱসায়ৰ আকাৰ আৰু কামৰ জটিলতাৰ ওপৰত নিৰ্ভৰ কৰে।',
            },
            {
              q: 'মোৰ দলে এই পৰিৱৰ্তনবোৰ ব্যৱহাৰ কৰিব পাৰিবনে?',
              a: 'পাৰিব। আমি আপোনাৰ দলক প্ৰথমৰে পৰা জড়িত ৰাখোঁ যাতে প্ৰতিটো শুধৰণি তেওঁলোকৰ দৈনন্দিন অভ্যাসৰ লগত সহজে খাপ খায়।',
            },
            {
              q: 'আৰম্ভ কৰিবলৈ কিমান খৰচ হয়?',
              a: 'খৰচ আপোনাৰ প্ৰয়োজনীয়তাৰ পৰিসৰৰ ওপৰত নিৰ্ভৰ কৰে। আমি প্ৰথমে কথা পাতি অৱস্থাটো বুজি লওঁ, তাৰ পাছত কোনো কাম আৰম্ভ কৰাৰ আগতে স্পষ্ট প্ৰস্তাৱ দিওঁ।',
            },
          ],
        }
      : {
          eyebrow: 'Business technology consultancy for owners and contractors',
          headline: 'Stop losing time and money to broken processes.',
          subhead:
            'We fix how your business runs before recommending any software. Our consultants sit down with you, simplify the daily process first, and build simple tools only where they help.',
          secondary: 'How we work',
          trust: 'First conversation is free · Takes 1 minute · Kept private',
          heroCaption: 'Every job starts with listening to how your team runs today.',

          interestTitle: 'Buying new software rarely fixes a messy process.',
          interestParas: [
            'Many businesses expect a new app to clear up daily headaches. Instead, the same manual steps, duplicate typing, and scattered WhatsApp threads continue inside a costlier tool that staff avoid.',
            'Owners spend evenings matching Excel sheets, chasing approvals, and answering the same status calls. Contractors lose billable site hours to challan slips and missed follow-ups. Every new project adds more confusion.',
            'We study how work moves through your business first, mark the exact delays, and redesign the steps so your team does less repeat work. Only after that do we decide whether a custom tool is worth building.',
          ],
          deskCaption: 'Real khata ledgers, challan books, and daily site paperwork.',

          benefitsTitle: 'What changes when the process fits your team',
          benefits: [
            'Win back hours lost to repetitive manual work every week',
            'Cut billing and order mistakes caused by duplicate or missing entries',
            'Spend money only on tools that solve a verified problem',
            'Give staff clear, simple steps they can follow right away',
            'Take on more projects without adding daily confusion',
          ],

          howTitle: 'How we work',
          howSub:
            'We start by talking through your daily work. Then we map every step so delays and handoffs are plain to see. We begin with free process fixes and build custom tools only where they earn their place.',
          howSteps: [
            {
              num: '01',
              title: 'Process review tailored to your trade',
              desc: 'We trace how orders, bills, approvals, and site deliveries move across your actual team.',
            },
            {
              num: '02',
              title: 'Clear visual workflow maps',
              desc: 'Every delay and repeat step goes on one plain sheet your whole team can read.',
            },
            {
              num: '03',
              title: 'Fixes ranked by cost and impact',
              desc: 'Start with changes that cost nothing. Build custom tools only where a clear gap remains.',
            },
            {
              num: '04',
              title: 'Ongoing support after rollout',
              desc: 'We stay available as your workload grows so improvements keep sticking.',
            },
          ],

          fieldCaption1: 'Shaped around real Indian contractors and project owners.',
          fieldCaption2: 'Simple enough for godown and site staff to run from their phone.',

          workTitle: 'One example of what we built after studying the work',
          workSub:
            'AJASIPO is a consultancy first. KARYO is one example of custom software built when a real workflow needed its own tool.',

          actionTitle: 'Take the first step',
          actionSub:
            'Tell us what slows your business down, and we will help trace where the time and money go. Start with a plain conversation by voice note or text.',
          actionDemo: 'Explore KARYO example',

          faqTitle: 'Frequently asked questions',
          faqs: [
            {
              q: 'Do I need to buy new software to work with you?',
              a: 'No. We start by improving your process, often using the tools you already have. We suggest new software only when a process change alone cannot fix the problem.',
            },
            {
              q: 'What types of businesses do you help?',
              a: 'We work with business owners and contractors across trades where daily operations, scheduling, billing, or team communication slow down growth.',
            },
            {
              q: 'How long does the process take?',
              a: 'The schedule depends on how large and complex your operations are. After our first conversation, we share a clear timeline before any work starts.',
            },
            {
              q: 'Will my team be able to use the changes?',
              a: 'Yes. We involve your staff while mapping the work so every change is plain, practical, and built around how they already work.',
            },
            {
              q: 'How much does it cost to get started?',
              a: 'The first conversation is free. Full project costs depend on scope, and you get a clear written proposal before anything begins.',
            },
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
        onOpenSurvey={onOpenSurvey}
        onNavigate={(path) => {
          if (path === '/brand') navigateBrand();
        }}
      />

      <main id="main">
        {/* ═══ HERO — Attention ═══ */}
        <section className="pt-24 sm:pt-30 pb-14 sm:pb-22">
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: AJASIPO_MOTION.ease }}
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
                      : 'text-[34px] sm:text-[46px] lg:text-[52px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#161F2E] text-balance'
                  }
                >
                  {copy.headline}
                </h1>

                <p className="text-[16px] sm:text-[17.5px] leading-[1.64] text-[#4A5568] max-w-[48ch] mx-auto lg:mx-0 text-pretty">
                  {copy.subhead}
                </p>

                <div className="pt-1 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3">
                  <DualPillButton
                    label={primaryLabel}
                    onClick={onOpenSurvey}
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
                          : 'Indian business owner and site engineer calmly reviewing plans together at a table'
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

        {/* ═══ INTEREST — Honest Diagnosis + Benefits ═══ */}
        <section
          id="friction"
          className="py-16 sm:py-22 bg-white border-y border-[#DCE3EC] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-start">
              <motion.div
                initial={revealInitial}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={{ duration: 0.4, ease: AJASIPO_MOTION.ease }}
                className="lg:col-span-7 space-y-5"
              >
                <h2
                  className={
                    lang === 'as'
                      ? 'text-[26px] sm:text-[36px] font-semibold leading-[1.28] text-[#161F2E]'
                      : 'text-[28px] sm:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#161F2E]'
                  }
                >
                  {copy.interestTitle}
                </h2>
                <div className="space-y-4 text-[16px] leading-[1.68] text-[#4A5568] max-w-[58ch]">
                  {copy.interestParas.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </motion.div>

              <div className="lg:col-span-5 space-y-6">
                <figure className="space-y-2.5">
                  <div className="rounded-2xl overflow-hidden border border-[#DCE3EC] bg-[#F4F6F9]">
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
                  </div>
                  <figcaption className="text-[13.5px] text-[#4A5568] px-1">
                    {copy.deskCaption}
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Key Benefits — clean flat hairline list */}
            <div className="pt-8 border-t border-[#DCE3EC] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <h3 className="lg:col-span-4 text-[21px] sm:text-[24px] font-semibold text-[#161F2E] leading-snug">
                {copy.benefitsTitle}
              </h3>
              <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {copy.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-[15.5px] leading-[1.55] text-[#161F2E]"
                  >
                    <span
                      className="w-2 h-2 rounded-full bg-[#2A6F5B] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ═══ DESIRE — How We Work + What Our Consultancy Covers ═══ */}
        <section
          id="capabilities"
          className="py-16 sm:py-22 bg-[#F4F6F9] scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-12">
            <div className="max-w-[680px] space-y-3">
              <h2
                className={
                  lang === 'as'
                    ? 'text-[26px] sm:text-[36px] font-semibold leading-[1.28] text-[#161F2E]'
                    : 'text-[28px] sm:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#161F2E]'
                }
              >
                {copy.howTitle}
              </h2>
              <p className="text-[16px] leading-[1.64] text-[#4A5568]">
                {copy.howSub}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#DCE3EC] divide-y divide-[#DCE3EC] overflow-hidden">
              {copy.howSteps.map((step) => (
                <div
                  key={step.num}
                  className="px-5 sm:px-8 py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-5 flex items-baseline gap-3.5 min-w-0">
                    <span className="font-mono text-[13px] font-semibold text-[#2B4C7E] shrink-0">
                      {step.num}
                    </span>
                    <h3 className="text-[18.5px] font-semibold text-[#161F2E] leading-snug">
                      {step.title}
                    </h3>
                  </div>
                  <p className="md:col-span-7 text-[15px] leading-[1.6] text-[#4A5568] pl-8 md:pl-0">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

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
        </section>

        {/* ═══ PROOF — Case Example: KARYO (Replaces Unverified Testimonials) ═══ */}
        <section
          id="work"
          className="py-16 sm:py-22 bg-[#141D2E] text-white scroll-mt-20"
        >
          <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 space-y-8">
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

        {/* ═══ ACTION — Single Clear Path (No Email ID) ═══ */}
        <section
          id="contact"
          className="py-16 sm:py-22 bg-white border-b border-[#DCE3EC] scroll-mt-20"
        >
          <div className="w-full max-w-[820px] mx-auto px-5 sm:px-8">
            <div className="rounded-2xl bg-[#F4F6F9] border border-[#DCE3EC] p-7 sm:p-11 text-center space-y-5">
              <h2
                className={
                  lang === 'as'
                    ? 'text-[26px] sm:text-[36px] font-semibold leading-[1.28] text-[#161F2E] text-balance'
                    : 'text-[28px] sm:text-[40px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#161F2E] text-balance'
                }
              >
                {copy.actionTitle}
              </h2>
              <p className="text-[16px] leading-[1.64] text-[#4A5568] max-w-[52ch] mx-auto">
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

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <DualPillButton
                  label={primaryLabel}
                  onClick={onOpenSurvey}
                  fullWidthMobile
                />
                <button
                  type="button"
                  onClick={() => onOpenKaryo(false)}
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

        {/* ═══ FAQ — Objection Handling ═══ */}
        <section id="faq" className="py-16 sm:py-22 bg-[#F4F6F9] scroll-mt-20">
          <div className="w-full max-w-[820px] mx-auto px-5 sm:px-8 space-y-8">
            <h2
              className={
                lang === 'as'
                  ? 'text-[26px] sm:text-[34px] font-semibold leading-[1.28] text-[#161F2E]'
                  : 'text-[28px] sm:text-[36px] font-semibold leading-[1.16] tracking-[-0.02em] text-[#161F2E]'
              }
            >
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
                      className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E]"
                    >
                      <span className="text-[16.5px] sm:text-[17.5px] font-semibold text-[#161F2E] leading-snug">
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
                          <p className="px-5 sm:px-7 pb-6 text-[15px] leading-[1.64] text-[#4A5568] max-w-[64ch]">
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
              {copy.howTitle}
            </a>
            <a href="#faq" className="hover:text-[#161F2E] transition-colors">
              FAQ
            </a>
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

      {/* Sticky Mobile CTA */}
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
