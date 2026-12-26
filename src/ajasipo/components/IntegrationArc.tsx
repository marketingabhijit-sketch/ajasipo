import React from 'react';
import { motion } from 'motion/react';
import {
  Check,
  FileSpreadsheet,
  FileText,
  Mail,
  MessageSquare,
  Receipt,
  Smartphone,
} from 'lucide-react';
import { AjasipoMark } from './AjasipoMark';
import { useLanguage } from '../i18n/LanguageContext';
import { AJASIPO_MOTION } from '../design/tokens';

/**
 * IntegrationArc — inspired by crisp arc constellation hub visuals:
 * shows everyday disconnected business tools converging calmly into one AJASIPO system.
 */
export const IntegrationArc: React.FC = () => {
  const { lang } = useLanguage();

  const tools = [
    { icon: MessageSquare, label: lang === 'as' ? 'হোৱাটছএপ' : 'WhatsApp', pos: 'mt-10 sm:mt-14' },
    { icon: FileSpreadsheet, label: lang === 'as' ? 'এক্সেল' : 'Sheets', pos: 'mt-5 sm:mt-7' },
    { icon: Receipt, label: lang === 'as' ? 'বিলিং' : 'Billing', pos: 'mt-1 sm:mt-2' },
    { icon: null, label: 'AJASIPO', pos: '-mt-2' },
    { icon: Mail, label: lang === 'as' ? 'ইমেইল' : 'Email', pos: 'mt-1 sm:mt-2' },
    { icon: FileText, label: lang === 'as' ? 'কাগজৰ লগ' : 'Paper Logs', pos: 'mt-5 sm:mt-7' },
    { icon: Smartphone, label: lang === 'as' ? 'ফিল্ড এপ' : 'Field Apps', pos: 'mt-10 sm:mt-14' },
  ];

  const outcomes =
    lang === 'as'
      ? [
          'একেলগে সংযুক্ত তথ্য প্ৰবাহ',
          'দ্রুত আৰু স্বচ্ছ অনুমোদন',
          'ৰিয়েল-টাইম ব্যৱসায়িক দৃশ্যমানতা',
          'আপোনাৰ দলৰ বাবে সহজ ব্যৱহাৰ',
        ]
      : [
          'Unified data flow across teams',
          'Faster, traceable approvals',
          'Live operational visibility',
          'Shaped around how you already work',
        ];

  return (
    <div className="rounded-3xl bg-white border border-ajasipo-line p-6 sm:p-10 shadow-editorial overflow-hidden">
      <div className="text-center max-w-xl mx-auto space-y-2 mb-8">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ajasipo-teal font-semibold">
          {lang === 'as' ? 'প্ৰণালী সংযোজন' : 'System Alignment'}
        </p>
        <h3 className="font-display text-[26px] sm:text-[34px] font-semibold tracking-[-0.025em] text-ajasipo-ink">
          {lang === 'as' ? (
            <>
              সহজ <span className="text-ajasipo-teal">প্ৰণালী সংযোজন</span>
            </>
          ) : (
            <>
              Effortless <span className="text-ajasipo-teal">System Alignment</span>
            </>
          )}
        </h3>
        <p className="text-[14.5px] text-ajasipo-stone leading-[1.6]">
          {lang === 'as'
            ? 'আপুনি ইতিমধ্যে ব্যৱহাৰ কৰা সঁজুলিবোৰ এটা স্পষ্ট, নিৰ্ভৰযোগ্য কৰ্মপ্ৰবাহত সংযুক্ত কৰোঁ।'
            : 'Bring the tools your team already uses into one connected, reliable workflow — without ripping everything out.'}
        </p>
      </div>

      {/* Curved Arc Constellation */}
      <div className="relative py-2">
        <svg
          viewBox="0 0 800 96"
          className="hidden sm:block w-full max-w-[760px] mx-auto h-auto -mb-14 pointer-events-none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 48 84 Q 400 -24 752 84"
            stroke="#DDD9D0"
            strokeWidth="1.5"
            strokeDasharray="4 7"
          />
        </svg>

        <div className="flex items-start justify-center gap-2.5 sm:gap-5 lg:gap-7 flex-wrap sm:flex-nowrap relative z-10">
          {tools.map((t, idx) => {
            if (t.icon === null) {
              return (
                <motion.div
                  key={t.label}
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={AJASIPO_MOTION.viewport}
                  transition={{ duration: 0.5, ease: AJASIPO_MOTION.ease }}
                  className={`flex flex-col items-center gap-2 ${t.pos} shrink-0`}
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-ajasipo-ink border-4 border-ajasipo-teal-soft shadow-editorial flex items-center justify-center">
                    <AjasipoMark size={40} variant="light" />
                  </div>
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-ajasipo-teal">
                    HUB
                  </span>
                </motion.div>
              );
            }
            const Icon = t.icon;
            return (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={AJASIPO_MOTION.viewport}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: AJASIPO_MOTION.ease }}
                className={`flex flex-col items-center gap-1.5 ${t.pos} shrink-0`}
              >
                <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-ajasipo-cream border border-ajasipo-line flex items-center justify-center text-ajasipo-stone hover:border-ajasipo-teal hover:text-ajasipo-teal transition-colors shadow-sm">
                  <Icon className="w-[18px] h-[18px]" />
                </div>
                <span className="text-[11px] font-medium text-ajasipo-stone whitespace-nowrap">
                  {t.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Clean Outcome Check Pills */}
      <div className="mt-10 pt-6 border-t border-ajasipo-line/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {outcomes.map((out) => (
          <div
            key={out}
            className="rounded-xl bg-ajasipo-cream/80 border border-ajasipo-line px-3.5 py-2.5 flex items-center gap-2 text-[12.5px] font-medium text-ajasipo-ink"
          >
            <span className="w-4 h-4 rounded-full bg-ajasipo-teal-soft text-ajasipo-teal flex items-center justify-center shrink-0">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </span>
            <span className="leading-snug">{out}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
