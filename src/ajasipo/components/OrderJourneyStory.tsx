import React, { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  IndianRupee,
  PhoneCall,
  Truck,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * OrderJourneyStory — Concrete before/after walkthrough following
 * one single order from phone call to payment.
 * Replaces abstract wave/dot diagrams with plain, relatable reality.
 */
export const OrderJourneyStory: React.FC = () => {
  const { lang } = useLanguage();
  const [view, setView] = useState<'before' | 'after'>('after');

  const steps =
    lang === 'as'
      ? [
          {
            icon: PhoneCall,
            stage: '১. অৰ্ডাৰ ফোন',
            beforeTitle: 'মৌখিক অৰ্ডাৰ',
            beforeText: 'ফোন বা WhatsApp-ত কোৱা হ’ল — লিখিবলৈ পাহৰি গ’ল।',
            afterTitle: 'ফোনত লগে লগে এণ্ট্ৰি',
            afterText: 'এবাৰেই লিখিলে — ছাইট, সামগ্ৰী আৰু পৰিমাণ স্পষ্ট।',
          },
          {
            icon: Truck,
            stage: '২. ডেলিভাৰী',
            beforeTitle: 'কাগজৰ চালান হেৰায়',
            beforeText: 'চালানৰ ফটো অস্পষ্ট — কিমান বস্তা আহিল নিশ্চিত নহয়।',
            afterTitle: 'ফটোসহ নিশ্চিতকৰণ',
            afterText: 'চুপাৰভাইজাৰে ফোনত ফটো তুলি লগে লগে নিশ্চিত কৰে।',
          },
          {
            icon: ClipboardCheck,
            stage: '৩. বিল পৰীক্ষা',
            beforeTitle: 'বাৰে বাৰে ফোন আৰু মিলোৱা',
            beforeText: 'দাম আৰু পৰিমাণ মিলাবলৈ ৩ জনক ফোন কৰিব লাগে।',
            afterTitle: 'নিজে নিজে মিলি যায়',
            afterText: 'অৰ্ডাৰ, চালান আৰু বিল একেলগে দেখা যায় — ভুল ধৰা পৰে।',
          },
          {
            icon: IndianRupee,
            stage: '৪. পেমেণ্ট',
            beforeTitle: 'পলম আৰু সন্দেহ',
            beforeText: 'কোনটো বিল দিয়া হ’ল, কোনটো বাকী — বিচাৰি পোৱা কঠিন।',
            afterTitle: 'স্পষ্ট হিচাপ',
            afterText: 'এটা ক্লিকত পেমেণ্ট আপডেট — মালিকৰ ওচৰত সম্পূৰ্ণ ছবি।',
          },
        ]
      : [
          {
            icon: PhoneCall,
            stage: '1. Order Call',
            beforeTitle: 'Verbal on WhatsApp',
            beforeText: 'Amount asked over call — details buried in chats later.',
            afterTitle: 'Entered once',
            afterText: 'Site, item, and quantity saved in one spot right away.',
          },
          {
            icon: Truck,
            stage: '2. Delivery',
            beforeTitle: 'Lost paper slip',
            beforeText: 'Challan stays at the gate — office has to keep calling.',
            afterTitle: 'Phone photo proof',
            afterText: 'Site staff snaps the slip and marks received on their phone.',
          },
          {
            icon: ClipboardCheck,
            stage: '3. Bill Check',
            beforeTitle: '3 calls to match totals',
            beforeText: 'Owner checks notebook, WhatsApp, and Excel before paying.',
            afterTitle: 'Matched automatically',
            afterText: 'Order, delivery slip, and bill line up — mismatches pop up.',
          },
          {
            icon: IndianRupee,
            stage: '4. Payment',
            beforeTitle: 'Delayed & unclear',
            beforeText: 'Hard to remember which bills are paid and which are due.',
            afterTitle: 'Clear status',
            afterText: 'Paid balance updates instantly so owner knows exact cash out.',
          },
        ];

  const labels =
    lang === 'as'
      ? {
          before: 'আগতে (জটিল)',
          after: 'পাছত (এটা সহজ পথ)',
          beforeTotal: 'প্ৰায় ৬–৮টা ফোন কল · কাগজৰ জঞ্জাল',
          afterTotal: '১টা স্পষ্ট ৰেকৰ্ড · কোনো দুবাৰ কাম নাই',
        }
      : {
          before: 'Before (Messy)',
          after: 'After (1 Clean Flow)',
          beforeTotal: '6–8 follow-up calls · Missing slips',
          afterTotal: '1 neat record · Zero repeat typing',
        };

  return (
    <div className="rounded-2xl bg-white border border-[#DCE3EC] p-5 sm:p-7 space-y-6">
      {/* Top Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EBF0F5] pb-4">
        <div
          className="inline-flex items-center p-1 rounded-full bg-[#EBF0F5] border border-[#DCE3EC] self-start"
          role="tablist"
          aria-label="Before and after order flow"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === 'before'}
            onClick={() => setView('before')}
            className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors whitespace-nowrap ${
              view === 'before' ? 'bg-[#B8533A] text-white' : 'text-[#4A5568] hover:text-[#161F2E]'
            }`}
          >
            {labels.before}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'after'}
            onClick={() => setView('after')}
            className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors whitespace-nowrap ${
              view === 'after' ? 'bg-[#2A6F5B] text-white' : 'text-[#4A5568] hover:text-[#161F2E]'
            }`}
          >
            {labels.after}
          </button>
        </div>

        <span
          className={`text-[13.5px] font-semibold inline-flex items-center gap-1.5 ${
            view === 'after' ? 'text-[#2A6F5B]' : 'text-[#B8533A]'
          }`}
        >
          {view === 'after' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
          {view === 'after' ? labels.afterTotal : labels.beforeTotal}
        </span>
      </div>

      {/* 4-Step Connected Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {steps.map((step) => {
          const Icon = step.icon;
          const isAfter = view === 'after';
          return (
            <div
              key={step.stage}
              className={`rounded-xl border p-4 space-y-2.5 transition-colors ${
                isAfter
                  ? 'bg-[#F4F8F6] border-[#BBD8CF]'
                  : 'bg-[#FCF6F4] border-[#E7C9C0]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    isAfter
                      ? 'bg-[#E8F3EF] text-[#2A6F5B]'
                      : 'bg-[#FAEEEA] text-[#B8533A]'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                </span>
                <span className="text-[12.5px] font-semibold text-[#4A5568]">{step.stage}</span>
              </div>

              <div className="space-y-1">
                <h3 className="text-[16px] font-semibold text-[#161F2E] leading-snug">
                  {isAfter ? step.afterTitle : step.beforeTitle}
                </h3>
                <p className="text-[13.5px] leading-[1.55] text-[#4A5568]">
                  {isAfter ? step.afterText : step.beforeText}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
