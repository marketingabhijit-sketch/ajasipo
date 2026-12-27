import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  FileText,
  GitBranch,
  Layers,
  Mic,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { AJASIPO_MOTION } from '../design/tokens';

interface CapabilityVisualMapProps {
  id: 'consulting' | 'workflow' | 'custom' | 'ai';
}

/**
 * CapabilityVisualMap — Clean, calm light-mode workflow diagrams
 * using muted navy (#2B4C7E), sage (#2A6F5B), and muted brick (#B8533A).
 * SVG pulse halos animate `r` directly to avoid transformOrigin drift on mobile Chrome.
 */
export const CapabilityVisualMap: React.FC<CapabilityVisualMapProps> = ({ id }) => {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();

  if (id === 'consulting') {
    const steps =
      lang === 'as'
        ? ['শুনো', 'মেপ', 'পলম', 'পৰিকল্পনা']
        : ['Listen', 'Map', 'Delay', 'Plan'];

    return (
      <div className="rounded-xl bg-[#F4F6F9] border border-[#DCE3EC] p-4 sm:p-5 overflow-hidden">
        <svg viewBox="0 0 360 112" className="w-full h-auto block" fill="none" aria-hidden="true">
          <path d="M0 56 H360" stroke="#CBD5E1" strokeDasharray="3 6" />
          <motion.path
            d="M42 58 C92 18, 122 18, 152 58 C182 98, 212 98, 240 58 C268 20, 294 20, 318 58"
            stroke="#2B4C7E"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0.25, opacity: 0.6 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: AJASIPO_MOTION.ease }}
          />
          {[
            { cx: 42, cy: 58, c: '#2B4C7E', d: 0 },
            { cx: 152, cy: 58, c: '#4A6FA5', d: 0.2 },
            { cx: 240, cy: 58, c: '#B8533A', d: 0.4 },
            { cx: 318, cy: 58, c: '#2A6F5B', d: 0.6 },
          ].map((pt, i) => (
            <g key={i}>
              {!prefersReduced && (
                <motion.circle
                  cx={pt.cx}
                  cy={pt.cy}
                  fill={pt.c}
                  initial={{ r: 8, opacity: 0.22 }}
                  animate={{ r: [8, 18, 8], opacity: [0.22, 0.04, 0.22] }}
                  transition={{ duration: 3, delay: pt.d, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
              <circle cx={pt.cx} cy={pt.cy} r="7" fill="#FFFFFF" stroke={pt.c} strokeWidth="2.2" />
              <circle cx={pt.cx} cy={pt.cy} r="2.6" fill={pt.c} />
            </g>
          ))}
        </svg>

        <div className="grid grid-cols-4 gap-1.5 pt-2">
          {steps.map((s) => (
            <span
              key={s}
              className="text-center text-[11px] font-semibold tracking-[0.01em] text-[#4A5568]"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'workflow') {
    return (
      <div className="rounded-xl bg-[#F4F6F9] border border-[#DCE3EC] p-4 sm:p-5 space-y-3.5 overflow-hidden">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span className="text-[#B8533A]">{lang === 'as' ? 'আগতে · মেনুৱেল' : 'Before · Manual'}</span>
            <span className="text-[#64748B] font-medium">{lang === 'as' ? 'বাৰে বাৰে ফোন' : 'Looping calls'}</span>
          </div>
          <svg viewBox="0 0 340 28" className="w-full h-7 block" fill="none" aria-hidden="true">
            <path
              d="M8 14 Q42 2, 74 14 T138 14 Q165 26, 198 14 T266 14 Q298 4, 332 14"
              stroke="#B8533A"
              strokeOpacity="0.65"
              strokeWidth="1.8"
              strokeDasharray="4 5"
            />
            {[8, 74, 138, 198, 266, 332].map((x, i) => (
              <circle key={i} cx={x} cy="14" r="3.5" fill="#FAEEEA" stroke="#B8533A" strokeWidth="1.8" />
            ))}
          </svg>
        </div>

        <div className="space-y-1.5 pt-2.5 border-t border-[#DCE3EC]">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span className="text-[#2A6F5B] inline-flex items-center gap-1">
              <GitBranch className="w-3.5 h-3.5" />
              {lang === 'as' ? 'পাছত · স্পষ্ট পথ' : 'After · Direct Flow'}
            </span>
            <span className="text-[#4A5568] font-medium">{lang === 'as' ? 'সহজ অনুমোদন' : 'Clear handoffs'}</span>
          </div>
          <div className="relative h-6 flex items-center">
            <div className="h-[3px] w-full rounded-full bg-[#DCE3EC] overflow-hidden">
              <motion.div
                initial={prefersReduced ? false : { scaleX: 0.25 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.75, ease: AJASIPO_MOTION.ease }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full w-full bg-gradient-to-r from-[#2B4C7E] to-[#2A6F5B]"
              />
            </div>
            {!prefersReduced && (
              <motion.span
                animate={{ left: ['4%', '96%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute w-2.5 h-2.5 -translate-x-1/2 rounded-full bg-[#2A6F5B] ring-4 ring-[#2A6F5B]/15"
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  if (id === 'custom') {
    const modules = [
      { icon: Smartphone, label: lang === 'as' ? 'ফিল্ড এপ' : 'Field App' },
      { icon: ShieldCheck, label: lang === 'as' ? 'অনুমোদন' : 'Approvals' },
      { icon: Layers, label: lang === 'as' ? 'ডেছব’ৰ্ড' : 'Reports' },
    ];
    return (
      <div className="rounded-xl bg-[#F4F6F9] border border-[#DCE3EC] p-4 sm:p-5 space-y-3 overflow-hidden">
        <div className="grid grid-cols-3 gap-2">
          {modules.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.38, delay: i * 0.06, ease: AJASIPO_MOTION.ease }}
                className="rounded-lg bg-white border border-[#DCE3EC] p-2.5 flex flex-col items-center gap-1.5 text-center"
              >
                <span className="w-8 h-8 rounded-lg bg-[#EBF0F7] border border-[#DCE3EC] flex items-center justify-center text-[#2B4C7E]">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-[11px] font-semibold text-[#161F2E] leading-tight">
                  {m.label}
                </span>
              </motion.div>
            );
          })}
        </div>
        <div className="rounded-lg bg-[#141D2E] px-3.5 py-2 flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-white">
            {lang === 'as' ? 'একক সহজ প্ৰণালী' : 'One Simple System'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#6FA0D8]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#5FB49C]" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-[#F4F6F9] border border-[#DCE3EC] p-4 sm:p-5 overflow-hidden">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col items-center gap-1.5 shrink-0">
          <div className="w-11 h-11 rounded-xl bg-white border border-[#DCE3EC] flex items-center justify-center gap-[2px] text-[#2B4C7E]">
            <Mic className="w-4 h-4" />
            {!prefersReduced && (
              <span className="flex items-end gap-[2px] h-3.5">
                {[6, 12, 8].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ height: [4, h, 4] }}
                    transition={{ duration: 1.3, delay: i * 0.16, repeat: Infinity }}
                    className="w-[2px] rounded-full bg-[#2B4C7E]"
                  />
                ))}
              </span>
            )}
          </div>
          <span className="text-[10.5px] font-semibold text-[#4A5568]">
            {lang === 'as' ? 'ভইচ/বিল' : 'Voice/Bill'}
          </span>
        </div>

        <div className="flex-1 h-[1.5px] bg-[#C5D0DF]" />

        <div className="flex flex-col items-center gap-1.5 shrink-0">
          <div className="w-11 h-11 rounded-xl bg-[#EBF0F7] border border-[#C5D0DF] flex items-center justify-center text-[#2B4C7E]">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-[10.5px] font-semibold text-[#4A5568]">
            {lang === 'as' ? 'পঢ়া' : 'Read'}
          </span>
        </div>

        <div className="flex-1 h-[1.5px] bg-[#C5D0DF]" />

        <div className="flex flex-col items-center gap-1.5 shrink-0">
          <div className="w-11 h-11 rounded-xl bg-white border border-[#DCE3EC] flex items-center justify-center text-[#2B4C7E]">
            <UserCheck className="w-4 h-4" />
          </div>
          <span className="text-[10.5px] font-semibold text-[#4A5568]">
            {lang === 'as' ? 'পৰীক্ষা' : 'Check'}
          </span>
        </div>

        <div className="flex-1 h-[1.5px] bg-[#C5D0DF] hidden sm:block" />

        <div className="hidden sm:flex flex-col items-center gap-1.5 shrink-0">
          <div className="w-11 h-11 rounded-xl bg-[#E8F3EF] border border-[#BBD8CF] flex items-center justify-center text-[#2A6F5B] relative">
            <FileText className="w-4 h-4" />
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2A6F5B] absolute -top-1 -right-1 bg-white rounded-full" />
          </div>
          <span className="text-[10.5px] font-semibold text-[#2A6F5B]">
            {lang === 'as' ? 'সাজু' : 'Ready'}
          </span>
        </div>
      </div>
    </div>
  );
};
