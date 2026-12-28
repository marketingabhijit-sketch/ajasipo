import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Minus,
  PlayCircle,
  Plus,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { AjasipoWordmark } from '../components/AjasipoMark';
import { LanguageToggle } from '../components/LanguageToggle';
import { DiscoveryAssistantPopup } from '../components/DiscoveryAssistantPopup';
import { AJASIPO_MOTION } from '../design/tokens';

interface KaryoProductPageProps {
  onGoHome: () => void;
  onOpenPrototype: (openIntro?: boolean) => void;
  onOpenDiscovery: (mode?: 'form' | 'audio') => void;
}

export const KaryoProductPage: React.FC<KaryoProductPageProps> = ({
  onGoHome,
  onOpenPrototype,
  onOpenDiscovery,
}) => {
  const { lang } = useLanguage();
  const isAs = lang === 'as';
  const prefersReduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState(0);
  const [activeShot, setActiveShot] = useState<'overview' | 'match' | 'mobile-home' | 'mobile-as'>('overview');

  const metaTitle = isAs
    ? 'KARYO — প্ৰকল্প ক্ৰয়, ডেলিভাৰী আৰু বিলিং ব্যৱস্থা | ajasipo'
    : 'KARYO — Project Procurement, Delivery & 3-Way Match | ajasipo';
  const metaDesc = isAs
    ? 'প্ৰকল্প-ভিত্তিক ব্যৱসায় আৰু ঠিকাদাৰৰ বাবে ক্ৰয় অনুমোদন, ছাইট ডেলিভাৰী প্ৰমাণ আৰু 3-way বিল মিলোৱা ব্যৱস্থা।'
    : 'An operations platform built by ajasipo for contractors and project-based teams to link budgets, purchase orders, site deliveries, and verified vendor payments.';

  useEffect(() => {
    document.title = metaTitle;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', metaDesc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', metaTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', metaDesc);
  }, [metaTitle, metaDesc]);

  const shots = [
    {
      id: 'overview' as const,
      label: isAs ? 'মালিকৰ ডেছব’ৰ্ড' : 'Owner Overview',
      src: '/assets/karyo/karyo-overview.png',
      alt: 'KARYO Owner Overview showing approved budget, PO commitments, verified expenses, and paid amounts',
      frame: 'desktop' as const,
      caption: isAs
        ? 'অনুমোদিত বাজেট, কমিটমেণ্ট, যাচাইকৃত খৰচ আৰু প্ৰকৃত পেমেণ্ট পৃথককৈ দেখা যায়।'
        : 'Approved budget, PO commitments, verified expenses, and actual payments stay strictly separated.',
    },
    {
      id: 'match' as const,
      label: '3-Way Match',
      src: '/assets/karyo/karyo-3way-match.png',
      alt: 'KARYO 3-Way Match queue flagging quantity mismatch between PO, delivery challan, and vendor invoice',
      frame: 'desktop' as const,
      caption: isAs
        ? 'পৰিশোধৰ আগতে PO, চালান আৰু ইনভইচৰ অমিল চিহ্নিত কৰে।'
        : 'Flags quantity mismatches between PO, signed challan, and vendor invoice before money leaves.',
    },
    {
      id: 'mobile-home' as const,
      label: isAs ? 'ফিল্ড এপ' : 'Field App',
      src: '/assets/karyo/karyo-mobile-home.png',
      alt: 'KARYO Site Supervisor mobile app home screen showing arriving delivery card',
      frame: 'mobile' as const,
      caption: isAs
        ? 'ছাইটৰ কৰ্মীৰ বাবে সহজ, ফোন-প্ৰথম ডেলিভাৰী নিশ্চিতকৰণ।'
        : 'Thumb-friendly arriving delivery screen built for non-technical site supervisors.',
    },
    {
      id: 'mobile-as' as const,
      label: 'অসমীয়া UX',
      src: '/assets/karyo/karyo-mobile-assamese.png',
      alt: 'KARYO mobile delivery confirmation screen localized in Assamese',
      frame: 'mobile' as const,
      caption: isAs
        ? 'ইংৰাজী আৰু অসমীয়াত ফটো প্ৰমাণসহ ডেলিভাৰী নিশ্চিতকৰণ।'
        : 'English and Assamese delivery confirmation with quantity check and photo slots.',
    },
  ];

  const copy = isAs
    ? {
        back: 'ajasipo-লৈ ঘূৰি যাওক',
        eyebrow: 'ajasipo-ৰ এটা প্ৰডাক্ট · ইন্টাৰেক্টিভ প্ৰ’ট’টাইপ V1.1',
        headline: 'ক্ৰয়, ছাইট ডেলিভাৰী আৰু বিল মিলোৱা — এতিয়া এটা স্পষ্ট ঠাইত।',
        subhead:
          'KARYO ঠিকাদাৰ আৰু প্ৰকল্প-ভিত্তিক দলৰ বাবে সাজা হৈছে, যাতে PO, চালান আৰু পেমেণ্ট ফোন কল বা হেৰোৱা কাগজত আবদ্ধ নাথাকে।',
        exploreCta: 'KARYO প্ৰ’ট’টাইপ খোলক',
        discussCta: 'আপোনাৰ প্ৰয়োজন আলোচনা কৰক',
        watchIntro: 'পৰিচয় ভিডিঅ’ (১:১৪)',
        sampleNote: 'বৰ্তমানৰ প্ৰ’ট’টাইপত নমুনা তথ্য (Brahmaputra InfraBuild Pvt Ltd) ব্যৱহাৰ কৰা হৈছে।',

        problemTitle: 'বাস্তৱ ছাইটত সমস্যাটো কেনেকৈ আৰম্ভ হয়',
        problems: [
          { title: 'অৰ্ডাৰ এটা ঠাইত, চালান আন ঠাইত', text: 'WhatsApp-ত অৰ্ডাৰ, গেটত কাগজৰ চালান আৰু অফিচত Excel শ্বিট — একেটা ডেলিভাৰী তিনিবাৰ বিচাৰিব লাগে।' },
          { title: 'পেমেণ্টৰ পাছত হে ঘাটি ধৰা পৰে', text: '৪০০ বস্তা অৰ্ডাৰ কৰি ৩৫৮ বস্তা পালে, চালান নমিলাই বিল দিলে অতিৰিক্ত খৰচ গুচি যায়।' },
          { title: 'মালিকে সদায় ফোন কৰিব লগা হয়', text: 'কোনটো প্ৰকল্পৰ কিমান বাকী আৰু কিমান পেমেণ্ট অনুমোদিত — জানিবলৈ তিনিজন মানুহক ফোন কৰিব লগা হয়।' },
        ],

        capTitle: 'প্ৰ’ট’টাইপত থকা বাস্তৱ সামৰ্থ্যসমূহ',
        caps: [
          {
            eyebrow: '০১ · মালিকৰ স্পষ্ট ছবি',
            title: 'বাজেট, কমিটমেণ্ট, খৰচ আৰু পেমেণ্ট পৃথককৈ চাওক।',
            body: 'প্ৰতিটো প্ৰকল্পৰ অনুমোদিত বাজেট, অনুমোদিত PO, যাচাইকৃত বিল আৰু মুকলি পেমেণ্ট একেলগে হিচাপ থাকে। প্ৰকল্প অনুসৰি ফিল্টাৰ কৰিলে লগে লগে সংখ্যা সলনি হয়।',
            img: '/assets/karyo/karyo-overview.png',
            alt: 'KARYO Owner Overview dashboard screenshot',
            mobile: false,
          },
          {
            eyebrow: '০২ · 3-Way Match আৰু পেমেণ্ট গেট',
            title: 'অমিল বিলৰ পেমেণ্ট আগতীয়াকৈ ৰখাওক।',
            body: 'PO, ছাইট চালান আৰু ভেন্ডৰ ইনভইচ মিলাই অমিল চিহ্নিত কৰে। প্ৰ’ট’টাইপত কেৱল “Verified” বিলতহে পেমেণ্ট ৰেকৰ্ড কৰিব পাৰি, আৰু ১৮% GST সহ ডেবিট নোটৰ খচৰা গণনা হয়।',
            img: '/assets/karyo/karyo-3way-match.png',
            alt: 'KARYO 3-Way Match queue screenshot',
            mobile: false,
          },
          {
            eyebrow: '০৩ · ইংৰাজী আৰু অসমীয়াত ফিল্ড এপ',
            title: 'ছাইটৰ মানুহে কোনো প্ৰশিক্ষণ অবিহনেই চলাব পাৰে।',
            body: 'অহা ট্ৰাকৰ কাৰ্ড, +/- সংখ্যা বাটণ, ফটো স্লট আৰু ইংৰাজী / অসমীয়া টগলৰ সৈতে ৩৯০px ফোনৰ উপযোগী ইন্টাৰফেচ।',
            img: '/assets/karyo/karyo-mobile-assamese.png',
            alt: 'KARYO Assamese mobile delivery confirmation screenshot',
            mobile: true,
          },
        ],

        flowTitle: 'KARYO কেনেকৈ কাম কৰে',
        flow: [
          { step: '01', label: 'প্ৰকল্প ও ভেন্ডৰ', desc: 'বাজেট, GSTIN আৰু অনুমোদিত দৰৰ তালিকা।' },
          { step: '02', label: 'PO অনুমোদন', desc: 'GST গণনাসহ বহু-শাৰীৰ PO আৰু অনুমোদন গেট।' },
          { step: '03', label: 'ডেলিভাৰী ট্ৰেকিং', desc: '৬-স্তৰৰ ডিচপেচ অৱস্থা আৰু ড্ৰাইভাৰ কল লিংক।' },
          { step: '04', label: 'ছাইটত নিশ্চিতকৰণ', desc: 'চুপাৰভাইজাৰে ইংৰাজী বা অসমীয়াত চালান নিশ্চিত কৰে।' },
          { step: '05', label: '3-Way Match', desc: 'PO, চালান আৰু ইনভইচ মিলাই অমিল ধৰা পেলায়।' },
          { step: '06', label: 'পেমেণ্ট ও লেজাৰ', desc: 'Tally-সদৃশ Dr/Cr লেজাৰ, TDS, UTR আৰু CSV।' },
        ],

        honestyTitle: 'প্ৰ’ট’টাইপত এতিয়া কি চলে vs. প্ৰডাকশ্যনত কি যোগ হ’ব',
        workingHeading: 'এতিয়াই পৰীক্ষা কৰিব পাৰে (ক্লায়েণ্ট-ছাইড প্ৰ’ট’টাইপ)',
        workingItems: [
          '৪-স্তম্ভৰ বিত্তীয় ডেছব’ৰ্ড আৰু প্ৰকল্প ফিল্টাৰ',
          'ভেন্ডৰ নিৰ্দেশিকা, দৰৰ তালিকা আৰু PO নিৰ্মাণ (১৮% চিমেণ্ট GST)',
          'Verified-only পেমেণ্ট গেট, ডেবিট নোট আৰু Dr/Cr লেজাৰ',
          '৩টা বাস্তৱ CSV ৰিপ’ৰ্ট ডাউনলোড (বাজেট, GST, পেমেণ্ট)',
          'ইংৰাজী / অসমীয়া ছাইট চুপাৰভাইজাৰ ফিল্ড এপ',
        ],
        plannedHeading: 'প্ৰকৃত লঞ্চৰ বাবে পৰিকল্পিত (এতিয়া নমুনা/সীমিত)',
        plannedItems: [
          'চাৰ্ভাৰ ডাটাবেচ, বাস্তৱ লগইন, OTP আৰু সুৰক্ষিত RBAC',
          'WhatsApp Business API (বৰ্তমান কেৱল ডাইজেষ্ট প্ৰিভিউ)',
          'Tally Prime লাইভ XML/API সংযোগ (বৰ্তমান CSV প্ৰিভিউ)',
          'ক্লাউড ফটো ষ্টৰেজ, PDF জেনেৰেটৰ আৰু লাইভ GPS',
          'ডেস্কটপ টেবুলসমূহৰ সম্পূৰ্ণ অসমীয়া অনুবাদ',
        ],

        whoTitle: 'কাৰ বাবে উপযোগী',
        who: [
          { title: 'নিৰ্মাণ আৰু ঠিকাদাৰী প্ৰতিষ্ঠান', text: 'একাধিক ছাইটত চিমেণ্ট, ৰড আৰু সামগ্ৰীৰ যোগান পৰিচালনা কৰা দল।' },
          { title: 'ক্ৰয় আৰু হিচাপ দল', text: 'পেমেণ্টৰ আগতে PO, চালান আৰু GST বিল মিলাবলগীয়া একাউণ্টেণ্ট।' },
          { title: 'ছাইট চুপাৰভাইজাৰ', text: 'ইংৰাজী বা অসমীয়াত ফোনতে দ্ৰুত ডেলিভাৰী নিশ্চিত কৰিব বিচৰা কৰ্মী।' },
        ],

        faqTitle: 'ব্যৱহাৰিক প্ৰশ্ন',
        faqs: [
          { q: 'এইটো এতিয়াই ব্যৱহাৰযোগ্য লাইভ চফটৱেৰ নেকি?', a: 'নহয় — বৰ্তমান KARYO এটা সম্পূৰ্ণ ইন্টাৰেক্টিভ প্ৰ’ট’টাইপ (V1.1), য’ত নমুনা তথ্যৰে সকলো মূল কৰ্মপ্ৰবাহ পৰীক্ষা কৰিব পাৰে।' },
          { q: 'ইয়াত অসমীয়া ভাষা চলে নেকি?', a: 'হয়। ফিল্ড এপ আৰু মূল নেভিগেশ্যনত অসমীয়া চলে। ডেস্কটপ টেবুলৰ সম্পূৰ্ণ অনুবাদ পৰৱৰ্তী স্তৰত আছে।' },
          { q: 'আমাৰ নিজৰ ব্যৱসায় অনুসৰি সলনি কৰিব পাৰিনে?', a: 'পাৰি। আমি প্ৰথমে আপোনাৰ বৰ্তমানৰ প্ৰক্ৰিয়া বুজি লওঁ আৰু প্ৰয়োজন অনুসৰিহে KARYO-ৰ দৰে সঁজুলি সাজোঁ।' },
          { q: 'Tally বা WhatsApp-ৰ লগত এতিয়াই সংযোগ আছেনে?', a: 'প্ৰ’ট’টাইপত Tally-সদৃশ লেজাৰ, CSV ডাউনলোড আৰু WhatsApp ডাইজেষ্টৰ প্ৰিভিউ আছে। লাইভ API সংযোগ প্ৰডাকশ্যনত যোগ হ’ব।' },
        ],
        finalTitle: 'প্ৰ’ট’টাইপটো নিজেই চলাওক বা আপোনাৰ কামৰ কথা কওক।',
        finalSub: 'কোনো চফটৱেৰ কিনিব নালাগে — প্ৰথমে আপোনাৰ প্ৰক্ৰিয়াত কি সহায় লাগে চাওক।',
      }
    : {
        back: 'Back to ajasipo',
        eyebrow: 'A product by ajasipo · Interactive Prototype V1.1',
        headline: 'Project buying, site deliveries, and bill matching in one calm workspace.',
        subhead:
          'KARYO is designed for contractors and project-based businesses tired of chasing POs, paper challans, and payment status across WhatsApp and spreadsheets.',
        exploreCta: 'Explore KARYO',
        discussCta: 'Discuss your requirements',
        watchIntro: 'Watch intro (1:14)',
        sampleNote: 'Current prototype uses illustrative sample data (Brahmaputra InfraBuild Pvt Ltd).',

        problemTitle: 'Where project operations actually break down',
        problems: [
          { title: 'Orders in chat, challans on paper', text: 'A purchase order sits in one message thread, the delivery slip stays at the site gate, and accounts rebuilds everything in Excel.' },
          { title: 'Shortages discovered after paying', text: 'If 400 bags are ordered and billed but 358 arrive on site, paying without matching the receipt leaks real cash.' },
          { title: 'Owners calling for basic status', text: 'Knowing committed spend, overdue bills, or which truck is delayed shouldn’t require three phone calls every evening.' },
        ],

        capTitle: 'Verified capabilities inside the prototype',
        caps: [
          {
            eyebrow: '01 · Separated Financial Control',
            title: 'Keep budget, commitments, verified expenses, and payments clearly apart.',
            body: 'Filter across all 6 sample projects and every KPI recalculates live. Approved PO commitments stay distinct from verified invoices and actual bank outflows.',
            img: '/assets/karyo/karyo-overview.png',
            alt: 'KARYO Owner Overview dashboard screenshot',
            mobile: false,
          },
          {
            eyebrow: '02 · 3-Way Match & Payment Gate',
            title: 'Block mismatched bills before money leaves.',
            body: 'Compare PO, signed delivery challan, and vendor invoice in one queue. In the prototype, Record Payment allows only Verified bills — and indicative Debit Notes compute live at 18% cement GST.',
            img: '/assets/karyo/karyo-3way-match.png',
            alt: 'KARYO 3-Way Match queue screenshot',
            mobile: false,
          },
          {
            eyebrow: '03 · Bilingual Site Field App',
            title: 'Built for supervisors on everyday Android phones.',
            body: 'One-screen delivery confirmation with arriving truck details, quantity stepper, variance flags, photo slots, and an English / অসমীয়া toggle.',
            img: '/assets/karyo/karyo-mobile-assamese.png',
            alt: 'KARYO Assamese mobile delivery confirmation screenshot',
            mobile: true,
          },
        ],

        flowTitle: 'How KARYO works end to end',
        flow: [
          { step: '01', label: 'Project & vendor', desc: 'Budgets, GSTIN records, and approved rate cards.' },
          { step: '02', label: 'PO approval', desc: 'Multi-line PO builder with GST math and headroom checks.' },
          { step: '03', label: 'Dispatch tracker', desc: '6-stage shipment status with driver call links.' },
          { step: '04', label: 'Field receipt', desc: 'Site staff verify quantity in English or অসমীয়া.' },
          { step: '05', label: '3-way match', desc: 'Checks PO vs. challan vs. invoice before release.' },
          { step: '06', label: 'Payment & ledger', desc: 'Tally-aligned Dr/Cr ledger, TDS, UTR, and CSV export.' },
        ],

        honestyTitle: 'What works today vs. what is planned for production',
        workingHeading: 'Working now (client-side prototype)',
        workingItems: [
          '4-pillar financial dashboard with live project filtering',
          'Vendor directory, rate cards, and multi-line PO builder (18% cement GST)',
          'Verified-only payment gate, indicative Debit Notes, and Dr/Cr ledger',
          '3 real browser CSV exports (Budget, GST Register, Payables)',
          'English & অসমীয়া Site Supervisor Field App (390px view)',
        ],
        plannedHeading: 'Planned for production launch (not live APIs yet)',
        plannedItems: [
          'Multi-tenant backend database, real auth/OTP, and server-side RBAC',
          'Live WhatsApp Business API (currently bilingual digest preview)',
          'Live Tally Prime XML/API sync (currently convention + CSV preview)',
          'Persistent S3/GCS file storage, server PDF engine, and live GPS',
          'Full Assamese translation of desktop tables and modals',
        ],

        whoTitle: 'Who KARYO is built for',
        who: [
          { title: 'Civil contractors & infra teams', text: 'Firms managing material procurement and deliveries across multiple active sites.' },
          { title: 'Procurement & accounts staff', text: 'Teams needing clean PO-to-invoice checks, GST tracking, and creditor ledgers.' },
          { title: 'Field supervisors', text: 'Non-technical staff who need a fast phone screen in English or অসমীয়া.' },
        ],

        faqTitle: 'Practical questions',
        faqs: [
          { q: 'Is KARYO a live multi-user SaaS right now?', a: 'Not yet. What you can open today is an interactive client-side prototype (V1.1) running illustrative sample data so you can inspect every real workflow honestly.' },
          { q: 'Does it support Assamese?', a: 'Yes on the Site Supervisor Field App and main navigation, persisted in the browser. Full desktop table translation is planned.' },
          { q: 'Can this be adapted to our business?', a: 'Yes. As a consultancy, ajasipo maps your daily workflow first and tailors tools only around what your team actually needs.' },
          { q: 'Are Tally and WhatsApp connected live today?', a: 'No live external APIs are connected in the prototype. You get a Tally-aligned Dr/Cr ledger, CSV exports, and dual bilingual WhatsApp digest previews.' },
        ],
        finalTitle: 'Try the prototype, or talk through your workflow.',
        finalSub: 'No obligation to buy software — start by mapping where time and money slip today.',
      };

  const currentShot = shots.find((s) => s.id === activeShot) ?? shots[0];

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F4F6F9] text-[#161F2E]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE3EC]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#4A5568] hover:text-[#161F2E] transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{copy.back}</span>
            </button>
            <span className="h-5 w-[1px] bg-[#DCE3EC] hidden sm:block" />
            <AjasipoWordmark size="sm" />
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => onOpenPrototype(false)}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#2B4C7E] hover:bg-[#1F3A63] text-white text-[13px] font-semibold transition-colors whitespace-nowrap"
            >
              {copy.exploreCta}
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Product Hero */}
        <section className="pt-12 sm:pt-20 pb-14 sm:pb-20">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10">
            <div className="max-w-3xl space-y-5">
              <p className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#2B4C7E]">
                <span className="w-2 h-2 rounded-full bg-[#2A6F5B]" aria-hidden="true" />
                {copy.eyebrow}
              </p>
              <h1 className="text-[32px] sm:text-[48px] font-semibold leading-[1.09] tracking-[-0.025em] text-[#161F2E] text-balance">
                {copy.headline}
              </h1>
              <p className="text-[16.5px] sm:text-[18px] leading-[1.58] text-[#4A5568] max-w-[58ch]">
                {copy.subhead}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenPrototype(false)}
                  className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#2B4C7E] hover:bg-[#1F3A63] text-white text-[15px] font-semibold transition-colors"
                >
                  <span>{copy.exploreCta}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDiscovery('form')}
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-white hover:bg-[#EBF0F5] border border-[#DCE3EC] text-[#161F2E] text-[15px] font-medium transition-colors"
                >
                  <span>{copy.discussCta}</span>
                  <ArrowRight className="w-4 h-4 text-[#2B4C7E]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPrototype(true)}
                  className="inline-flex items-center justify-center gap-1.5 h-12 px-4 text-[14px] font-medium text-[#2B4C7E] hover:underline"
                >
                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.watchIntro}</span>
                </button>
              </div>
              <p className="text-[13px] text-[#64748B]">{copy.sampleNote}</p>
            </div>

            <div className="rounded-2xl border border-[#DCE3EC] bg-white overflow-hidden shadow-[0_12px_40px_rgba(22,31,46,0.06)]">
              <div className="h-8 bg-[#EBF0F5] border-b border-[#DCE3EC] px-4 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                <span className="ml-3 font-mono text-[11px] text-[#4A5568]">karyo · owner overview (sample data)</span>
              </div>
              <img
                src="/assets/karyo/karyo-overview.png"
                alt="KARYO Owner Overview Dashboard displaying budget, PO commitments, verified expenses, and payments"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </section>

        {/* 2. The Problem */}
        <section className="py-14 sm:py-20 bg-white border-y border-[#DCE3EC]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-8">
            <h2 className="text-[26px] sm:text-[36px] font-semibold tracking-[-0.02em] text-[#161F2E] max-w-xl">
              {copy.problemTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {copy.problems.map((p, i) => (
                <div key={p.title} className="space-y-2 border-t-2 border-[#B8533A] pt-4">
                  <span className="font-mono text-[12px] font-semibold text-[#B8533A]">0{i + 1}</span>
                  <h3 className="text-[19px] font-semibold text-[#161F2E]">{p.title}</h3>
                  <p className="text-[15px] leading-[1.6] text-[#4A5568]">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Alternating Capabilities Bands (real screenshots) */}
        <section className="py-14 sm:py-20 bg-[#F4F6F9]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-16">
            <h2 className="text-[26px] sm:text-[36px] font-semibold tracking-[-0.02em] text-[#161F2E]">
              {copy.capTitle}
            </h2>

            {copy.caps.map((cap, idx) => (
              <div
                key={cap.eyebrow}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-5 space-y-3 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#2B4C7E]">
                    {cap.eyebrow}
                  </p>
                  <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.18] tracking-[-0.015em] text-[#161F2E]">
                    {cap.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.62] text-[#4A5568]">{cap.body}</p>
                </div>
                <div className={`lg:col-span-7 flex justify-center ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div
                    className={
                      cap.mobile
                        ? 'max-w-[280px] w-full rounded-[28px] overflow-hidden border-[6px] border-[#141D2E] bg-white shadow-lg'
                        : 'w-full rounded-2xl overflow-hidden border border-[#DCE3EC] bg-white shadow-sm'
                    }
                  >
                    <img src={cap.img} alt={cap.alt} loading="lazy" className="w-full h-auto block" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. How KARYO Works (Actual 6-step flow) */}
        <section className="py-14 sm:py-20 bg-white border-y border-[#DCE3EC]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-8">
            <h2 className="text-[26px] sm:text-[36px] font-semibold tracking-[-0.02em] text-[#161F2E]">
              {copy.flowTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {copy.flow.map((f) => (
                <div key={f.step} className="rounded-2xl bg-[#F4F6F9] border border-[#DCE3EC] p-5 space-y-1.5">
                  <span className="font-mono text-[12px] font-semibold text-[#2A6F5B]">{f.step}</span>
                  <h3 className="text-[17px] font-semibold text-[#161F2E]">{f.label}</h3>
                  <p className="text-[14.5px] leading-[1.55] text-[#4A5568]">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Interactive Screen Preview Band (#141D2E) */}
        <section className="py-14 sm:py-20 bg-[#141D2E] text-white">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#A8CAF0]">
                  {isAs ? 'প্ৰকৃত স্ক্ৰীণসমূহ' : 'Product Experience'}
                </p>
                <h2 className="text-[26px] sm:text-[34px] font-semibold">
                  {isAs ? 'ভিতৰৰ ইন্টাৰফেচ চাই লওক' : 'Preview the real prototype screens'}
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5" role="tablist">
                {shots.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={s.id === activeShot}
                    onClick={() => setActiveShot(s.id)}
                    className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold border transition-colors ${
                      s.id === activeShot
                        ? 'bg-white text-[#141D2E] border-white'
                        : 'bg-transparent text-slate-200 border-white/25 hover:border-white/60'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#1E2B42] border border-white/15 p-5 sm:p-8 flex flex-col items-center gap-4 min-h-[300px] sm:min-h-[420px] justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentShot.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: AJASIPO_MOTION.ease }}
                  className={
                    currentShot.frame === 'mobile'
                      ? 'max-w-[276px] w-full rounded-[28px] overflow-hidden border-[6px] border-[#0F172A] bg-white'
                      : 'max-w-[960px] w-full rounded-xl overflow-hidden border border-white/15 bg-white'
                  }
                >
                  <img src={currentShot.src} alt={currentShot.alt} className="w-full h-auto block" />
                </motion.div>
              </AnimatePresence>
              <p className="text-[13.5px] text-slate-200 text-center max-w-xl">{currentShot.caption}</p>
            </div>
          </div>
        </section>

        {/* 6. Honest Prototype vs Production Matrix + Who It Is For */}
        <section className="py-14 sm:py-20 bg-[#F4F6F9]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-14">
            <div className="space-y-6">
              <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-[-0.02em] text-[#161F2E]">
                {copy.honestyTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-white border border-[#BBD8CF] p-6 space-y-3">
                  <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#2A6F5B]">
                    <Check className="w-4 h-4" />
                    {copy.workingHeading}
                  </p>
                  <ul className="space-y-2 text-[14.5px] text-[#161F2E]">
                    {copy.workingItems.map((it) => (
                      <li key={it} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#2A6F5B] shrink-0 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-white border border-[#DCE3EC] p-6 space-y-3">
                  <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#4A5568]">
                    <Clock className="w-4 h-4" />
                    {copy.plannedHeading}
                  </p>
                  <ul className="space-y-2 text-[14.5px] text-[#4A5568]">
                    {copy.plannedItems.map((it) => (
                      <li key={it} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#64748B] shrink-0 mt-2" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-[26px] sm:text-[32px] font-semibold text-[#161F2E]">{copy.whoTitle}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {copy.who.map((w) => (
                  <div key={w.title} className="rounded-2xl bg-white border border-[#DCE3EC] p-6 space-y-1.5">
                    <h3 className="text-[18px] font-semibold text-[#161F2E]">{w.title}</h3>
                    <p className="text-[14.5px] leading-[1.58] text-[#4A5568]">{w.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ + Final CTA */}
        <section className="py-14 sm:py-20 bg-white border-t border-[#DCE3EC]">
          <div className="max-w-[780px] mx-auto px-5 sm:px-8 space-y-12">
            <div className="space-y-5">
              <h2 className="text-[26px] sm:text-[32px] font-semibold text-[#161F2E]">{copy.faqTitle}</h2>
              <div className="rounded-2xl bg-[#F4F6F9] border border-[#DCE3EC] divide-y divide-[#DCE3EC] overflow-hidden">
                {copy.faqs.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left"
                      >
                        <span className="text-[15.5px] font-semibold text-[#161F2E]">{item.q}</span>
                        <span className="w-8 h-8 rounded-full bg-white border border-[#C5D0DF] flex items-center justify-center shrink-0">
                          {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="px-5 sm:px-6 pb-5 text-[15px] leading-[1.58] text-[#4A5568]">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-[#141D2E] text-white p-8 sm:p-10 text-center space-y-4">
              <h2 className="text-[26px] sm:text-[34px] font-semibold leading-tight">{copy.finalTitle}</h2>
              <p className="text-[15.5px] text-slate-200 max-w-md mx-auto">{copy.finalSub}</p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenPrototype(false)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-white text-[#141D2E] text-[15px] font-semibold hover:bg-[#EBF0F5]"
                >
                  <span>{copy.exploreCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDiscovery('form')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full border border-white/30 text-white text-[15px] font-medium hover:bg-white/10"
                >
                  <span>{copy.discussCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#F4F6F9] border-t border-[#DCE3EC] py-7">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13.5px] text-[#4A5568]">
          <AjasipoWordmark size="sm" />
          <div className="flex items-center gap-5">
            <button type="button" onClick={onGoHome} className="hover:text-[#161F2E]">
              {copy.back}
            </button>
            <button type="button" onClick={() => onOpenDiscovery('form')} className="hover:text-[#161F2E]">
              {copy.discussCta}
            </button>
          </div>
        </div>
      </footer>

      <DiscoveryAssistantPopup onOpenDiscovery={(m) => onOpenDiscovery(m)} />
    </div>
  );
};
