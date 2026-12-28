import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  buildBusinessMindMap,
  type DiscoveryStageId,
  type MindMapBranch,
} from '../survey/discoveryEngine';
import type { SurveyAnswers } from '../survey/types';
import { AJASIPO_MOTION } from '../design/tokens';

const TONE_STYLE: Record<
  MindMapBranch['tone'],
  { dot: string; border: string; bg: string; label: string; stroke: string }
> = {
  navy: {
    dot: 'bg-[#2B4C7E]',
    border: 'border-[#C5D0DF]',
    bg: 'bg-[#EBF0F7]',
    label: 'text-[#2B4C7E]',
    stroke: '#2B4C7E',
  },
  brick: {
    dot: 'bg-[#B8533A]',
    border: 'border-[#E6C3BA]',
    bg: 'bg-[#FAEEEA]',
    label: 'text-[#B8533A]',
    stroke: '#B8533A',
  },
  slate: {
    dot: 'bg-[#4A5568]',
    border: 'border-[#DCE3EC]',
    bg: 'bg-[#F4F6F9]',
    label: 'text-[#4A5568]',
    stroke: '#64748B',
  },
  ink: {
    dot: 'bg-[#161F2E]',
    border: 'border-[#C5D0DF]',
    bg: 'bg-white',
    label: 'text-[#161F2E]',
    stroke: '#161F2E',
  },
  sage: {
    dot: 'bg-[#2A6F5B]',
    border: 'border-[#BBD8CF]',
    bg: 'bg-[#E8F3EF]',
    label: 'text-[#2A6F5B]',
    stroke: '#2A6F5B',
  },
};

interface BusinessMindMapProps {
  answers: Partial<SurveyAnswers>;
  onSelectStage?: (stageId: DiscoveryStageId) => void;
  compact?: boolean;
  title?: string;
  footer?: string;
}

/**
 * BusinessMindMap — Clean architectural live node map showing how a business's
 * operations, challenges, tools, people, and improvement opportunities connect.
 * Updates dynamically as the visitor responds in /start or the popup assistant.
 */
export const BusinessMindMap: React.FC<BusinessMindMapProps> = ({
  answers,
  onSelectStage,
  compact = false,
  title,
  footer,
}) => {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const map = buildBusinessMindMap(answers, lang);

  return (
    <div
      className={`rounded-2xl bg-white border border-[#DCE3EC] ${
        compact ? 'p-4 space-y-3' : 'p-5 space-y-4'
      }`}
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#EBF0F5]">
        <div className="inline-flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#2A6F5B] shrink-0" aria-hidden="true" />
          <span className="text-[13px] font-semibold text-[#161F2E] truncate">
            {title ?? (lang === 'as' ? 'আপোনাৰ ব্যৱসায়িক মেপ' : 'Your business map')}
          </span>
        </div>
        <span className="font-mono text-[11px] font-medium text-[#4A5568] shrink-0">
          {map.filledCount}/5 {lang === 'as' ? 'অংশ' : 'areas'}
        </span>
      </div>

      {/* Center Root Node */}
      <div className="relative flex flex-col items-center">
        <motion.div
          layout
          transition={{ duration: prefersReduced ? 0 : 0.25, ease: AJASIPO_MOTION.ease }}
          className="w-full rounded-xl bg-[#141D2E] text-white px-4 py-3 text-center"
        >
          <p className="text-[15px] font-semibold leading-tight truncate">{map.centerTitle}</p>
          <p className="text-[11.5px] text-slate-300 mt-0.5 truncate">{map.centerSubtitle}</p>
        </motion.div>

        {/* Vertical Connector Spine */}
        <svg
          viewBox="0 0 240 20"
          className="w-full max-w-[240px] h-5 block"
          fill="none"
          aria-hidden="true"
        >
          <line x1="120" y1="0" x2="120" y2="20" stroke="#C5D0DF" strokeWidth="1.5" />
          <circle cx="120" cy="18" r="2.5" fill="#2B4C7E" />
        </svg>
      </div>

      {/* Connected Branch Nodes */}
      <div className={compact ? 'grid grid-cols-1 gap-2' : 'space-y-2.5'}>
        {map.branches.map((branch, idx) => {
          const st = TONE_STYLE[branch.tone];
          const hasData = branch.items.length > 0;
          const interactive = Boolean(onSelectStage);

          return (
            <motion.div
              key={branch.id}
              initial={prefersReduced ? false : { opacity: 0.65, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: idx * 0.03, ease: AJASIPO_MOTION.ease }}
              className="relative pl-4"
            >
              {/* Left tree connector elbow */}
              <span
                aria-hidden="true"
                className="absolute left-1 top-0 bottom-0 w-[1.5px] bg-[#DCE3EC]"
              />
              <span
                aria-hidden="true"
                className="absolute left-1 top-4 w-3 h-[1.5px] bg-[#DCE3EC]"
              />

              <button
                type="button"
                disabled={!interactive}
                onClick={() => onSelectStage?.(branch.stageId)}
                className={`w-full text-left rounded-xl border px-3 py-2.5 transition-colors ${
                  hasData
                    ? `${st.bg} ${st.border}`
                    : 'bg-[#F4F6F9]/60 border-dashed border-[#C5D0DF]'
                } ${interactive ? 'hover:border-[#2B4C7E] cursor-pointer' : 'cursor-default'}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1.5 text-[12px] font-semibold ${hasData ? st.label : 'text-[#64748B]'}`}>
                    <span className={`w-2 h-2 rounded-full ${hasData ? st.dot : 'bg-[#CBD5E1]'}`} aria-hidden="true" />
                    {branch.label}
                  </span>
                  {hasData && (
                    <span className="font-mono text-[10.5px] text-[#4A5568]">
                      {branch.items.length}
                    </span>
                  )}
                </div>

                {hasData ? (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {branch.items.map((item, i) => (
                      <span
                        key={`${branch.id}-${i}`}
                        className="inline-block px-2 py-0.5 rounded-md bg-white/90 border border-[#DCE3EC] text-[12px] text-[#161F2E] leading-snug max-w-full truncate"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-1 text-[11.5px] text-[#64748B]">
                    {lang === 'as' ? 'উত্তৰ দিলে ইয়াত দেখা যাব…' : 'Fills in as you answer…'}
                  </p>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>

      {footer && (
        <p className="pt-2 border-t border-[#EBF0F5] text-[11.5px] text-[#64748B]">
          {footer}
        </p>
      )}
    </div>
  );
};
