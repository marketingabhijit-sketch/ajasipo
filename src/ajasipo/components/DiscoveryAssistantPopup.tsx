import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  GitBranch,
  MessageSquareText,
  Mic,
  RotateCcw,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { DISCOVERY_UI } from '../i18n/discovery';
import { SURVEY_COPY } from '../i18n/survey';
import { DISCOVERY_DRAFT_KEY } from '../survey/discoveryEngine';
import { EMPTY_SURVEY_ANSWERS, SurveyAnswers } from '../survey/types';
import { RecordedVoiceNote, VoiceNoteRecorder } from './VoiceNoteRecorder';
import { BusinessMindMap } from './BusinessMindMap';
import { AJASIPO_MOTION } from '../design/tokens';

const DISMISS_KEY = 'ajasipo:assistant_dismissed_v1';

interface DiscoveryAssistantPopupProps {
  onOpenDiscovery: (mode?: 'form' | 'audio') => void;
}

const POPUP_PAINS = {
  en: [
    { value: 'procurement_materials', label: 'Buying & materials' },
    { value: 'manual_work', label: 'Repeated manual work' },
    { value: 'whatsapp', label: 'WhatsApp chaos' },
    { value: 'finance_tracking', label: 'Bills & payments' },
    { value: 'visibility', label: 'No clear updates' },
  ],
  as: [
    { value: 'procurement_materials', label: 'ক্ৰয় ও সামগ্ৰী' },
    { value: 'manual_work', label: 'বাৰে বাৰে হাতেৰে কাম' },
    { value: 'whatsapp', label: 'WhatsApp-ৰ জঞ্জাল' },
    { value: 'finance_tracking', label: 'বিল ও পেমেণ্ট' },
    { value: 'visibility', label: 'স্পষ্ট আপডেট নাই' },
  ],
} as const;

/**
 * DiscoveryAssistantPopup — Calm, non-intrusive bottom-right discovery banner +
 * conversational consultant drawer with live Business Mind Map & optional voice Q&A.
 * Works 100% deterministically (zero AI API dependency) and hands answers straight into /start.
 */
export const DiscoveryAssistantPopup: React.FC<DiscoveryAssistantPopupProps> = ({
  onOpenDiscovery,
}) => {
  const { lang } = useLanguage();
  const u = DISCOVERY_UI[lang].popup;
  const c = SURVEY_COPY[lang];
  const prefersReduced = useReducedMotion();

  const [showBanner, setShowBanner] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [voiceNote, setVoiceNote] = useState<RecordedVoiceNote | null>(null);
  const [draft, setDraft] = useState<SurveyAnswers>(() => {
    try {
      const raw = window.localStorage.getItem(DISCOVERY_DRAFT_KEY);
      if (raw) {
        return { ...EMPTY_SURVEY_ANSWERS, ...(JSON.parse(raw) as Partial<SurveyAnswers>) };
      }
    } catch {
      // ignore
    }
    return EMPTY_SURVEY_ANSWERS;
  });

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = window.sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      // ignore
    }
    if (dismissed) return;
    const timer = window.setTimeout(() => setShowBanner(true), 2200);
    return () => window.clearTimeout(timer);
  }, []);

  const dismissBanner = () => {
    setShowBanner(false);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore
    }
  };

  const persistDraft = (next: SurveyAnswers) => {
    setDraft(next);
    try {
      window.localStorage.setItem(
        DISCOVERY_DRAFT_KEY,
        JSON.stringify({ ...next, entrySource: 'assistant' })
      );
    } catch {
      // ignore
    }
  };

  const togglePain = (val: string) => {
    const list = draft.painPoints;
    const next = list.includes(val) ? list.filter((x) => x !== val) : [...list, val];
    persistDraft({ ...draft, painPoints: next });
  };

  const toggleTool = (val: string) => {
    const list = draft.existingToolTypes;
    const next = list.includes(val) ? list.filter((x) => x !== val) : [...list, val];
    persistDraft({ ...draft, existingToolTypes: next });
  };

  const handleCarry = (mode: 'form' | 'audio') => {
    persistDraft(draft);
    setDrawerOpen(false);
    onOpenDiscovery(mode);
  };

  const handleReset = () => {
    if (voiceNote?.previewUrl) URL.revokeObjectURL(voiceNote.previewUrl);
    setVoiceNote(null);
    persistDraft(EMPTY_SURVEY_ANSWERS);
  };

  const chipCls = (active: boolean) =>
    `px-3 py-1.5 rounded-full text-[12.5px] font-medium border transition-colors ${
      active
        ? 'bg-[#2B4C7E] text-white border-[#2B4C7E]'
        : 'bg-white text-[#161F2E] border-[#DCE3EC] hover:border-[#2B4C7E]'
    }`;

  return (
    <>
      {/* Subtle Corner Banner (hidden on mobile bottom overlap zone when scrolled, compact pill) */}
      <AnimatePresence>
        {showBanner && !drawerOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: AJASIPO_MOTION.ease }}
            className="hidden md:block fixed bottom-5 right-5 z-40 w-[332px] rounded-2xl bg-white border border-[#DCE3EC] shadow-[0_14px_38px_rgba(22,31,46,0.12)] p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#2A6F5B]">
                  <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                  {u.eyebrow}
                </p>
                <p className="text-[15.5px] font-semibold text-[#161F2E] leading-snug">
                  {u.title}
                </p>
                <p className="text-[13px] text-[#4A5568] leading-snug">
                  {u.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={dismissBanner}
                aria-label={u.dismiss}
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#64748B] hover:text-[#161F2E] hover:bg-[#F4F6F9] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-full bg-[#2B4C7E] hover:bg-[#1F3A63] text-white text-[13px] font-semibold transition-colors"
              >
                <MessageSquareText className="w-3.5 h-3.5" aria-hidden="true" />
                {u.startChat}
              </button>
              <button
                type="button"
                onClick={() => onOpenDiscovery('form')}
                className="inline-flex items-center justify-center h-9 px-3.5 rounded-full border border-[#DCE3EC] bg-[#F4F6F9] hover:border-[#2B4C7E] text-[#161F2E] text-[12.5px] font-medium transition-colors"
              >
                {u.openFull}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Re-open Launcher Pill (shown if user dismissed banner on desktop OR always accessible on mobile top-right) */}
      {!showBanner && !drawerOpen && (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label={u.startChat}
          className="hidden md:inline-flex items-center gap-2 fixed bottom-5 right-5 z-40 h-11 px-4 rounded-full bg-[#141D2E] hover:bg-[#2B4C7E] text-white text-[13px] font-semibold shadow-[0_8px_24px_rgba(20,29,46,0.22)] transition-colors"
        >
          <GitBranch className="w-4 h-4 text-[#A8CAF0]" aria-hidden="true" />
          <span>{u.startChat}</span>
        </button>
      )}

      {/* Conversational Consultant Drawer + Live Mini Mind Map */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-[#141D2E]/45 backdrop-blur-[1px]">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={u.drawerTitle}
              initial={prefersReduced ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReduced ? undefined : { x: '100%' }}
              transition={{ duration: 0.24, ease: AJASIPO_MOTION.ease }}
              className="w-full max-w-[440px] bg-[#F4F6F9] h-full flex flex-col shadow-2xl"
            >
              <div className="bg-white border-b border-[#DCE3EC] px-5 py-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2A6F5B]">
                    {u.eyebrow}
                  </p>
                  <h2 className="text-[18px] font-semibold text-[#161F2E]">{u.drawerTitle}</h2>
                  <p className="text-[12.5px] text-[#4A5568]">{u.drawerSub}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleReset}
                    title={u.resetChat}
                    aria-label={u.resetChat}
                    className="w-8 h-8 rounded-full border border-[#DCE3EC] flex items-center justify-center text-[#4A5568] hover:text-[#161F2E]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label={u.dismiss}
                    className="w-8 h-8 rounded-full border border-[#DCE3EC] flex items-center justify-center text-[#4A5568] hover:text-[#161F2E]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {/* Turn 1: Industry */}
                <div className="rounded-2xl bg-white border border-[#DCE3EC] p-4 space-y-2.5">
                  <p className="text-[13.5px] font-semibold text-[#161F2E]">{u.q1}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {c.options.industries.slice(0, 6).map((o) => (
                      <button
                        key={o.value}
                        type="button"
                        onClick={() => persistDraft({ ...draft, industry: o.value })}
                        className={chipCls(draft.industry === o.value)}
                      >
                        {o.label.split(' (')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Turn 2: Challenges */}
                <div className="rounded-2xl bg-white border border-[#DCE3EC] p-4 space-y-2.5">
                  <p className="text-[13.5px] font-semibold text-[#161F2E]">{u.q2}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {POPUP_PAINS[lang].map((o) => (
                      <button
                        key={o.value}
                        type="button"
                        onClick={() => togglePain(o.value)}
                        className={chipCls(draft.painPoints.includes(o.value))}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Turn 3: Tools */}
                <div className="rounded-2xl bg-white border border-[#DCE3EC] p-4 space-y-2.5">
                  <p className="text-[13.5px] font-semibold text-[#161F2E]">{u.q3}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {c.options.existingToolTypes.slice(0, 5).map((o) => (
                      <button
                        key={o.value}
                        type="button"
                        onClick={() => toggleTool(o.value)}
                        className={chipCls(draft.existingToolTypes.includes(o.value))}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Turn 4: Optional Quick Voice / Text */}
                <div className="rounded-2xl bg-white border border-[#DCE3EC] p-4 space-y-2.5">
                  <p className="text-[13.5px] font-semibold text-[#161F2E]">{u.q4}</p>
                  <VoiceNoteRecorder
                    compact
                    idPrefix="popup-vn"
                    value={voiceNote}
                    onChange={setVoiceNote}
                    transcript={draft.voiceTranscript}
                    onTranscriptChange={(text, lc) =>
                      persistDraft({ ...draft, voiceTranscript: text, voiceTranscriptLang: lc })
                    }
                  />
                  <input
                    type="text"
                    value={draft.biggestProblem}
                    onChange={(e) => persistDraft({ ...draft, biggestProblem: e.target.value })}
                    placeholder={lang === 'as' ? 'বা চমুকৈ এটা শাৰী লিখক…' : 'Or type a quick line…'}
                    className="w-full rounded-xl bg-white border border-[#C5D0DF] px-3.5 py-2.5 text-[13.5px] text-[#161F2E] placeholder:text-[#64748B] focus:outline-none focus:border-[#2B4C7E]"
                  />
                </div>

                {/* Live Mini Mind Map Preview */}
                <BusinessMindMap
                  answers={draft}
                  compact
                  title={u.mapPreviewLabel}
                />
              </div>

              <div className="bg-white border-t border-[#DCE3EC] p-4 space-y-2">
                <button
                  type="button"
                  onClick={() => handleCarry('form')}
                  className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-full bg-[#2B4C7E] hover:bg-[#1F3A63] text-white text-[14px] font-semibold transition-colors"
                >
                  <span>{u.carryToFull}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleCarry('audio')}
                  className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-full border border-[#BBD8CF] bg-[#E8F3EF] hover:bg-[#D9EBE4] text-[#2A6F5B] text-[13.5px] font-semibold transition-colors"
                >
                  <Mic className="w-4 h-4" />
                  <span>{u.carryToAudio}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
