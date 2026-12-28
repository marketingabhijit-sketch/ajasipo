import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  GitBranch,
  Mic,
  RotateCcw,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SURVEY_COPY } from '../i18n/survey';
import { DISCOVERY_UI } from '../i18n/discovery';
import { isBackendConfigured, submitDiscoveryInquiry, SubmitResult } from '../lib/backend';
import { AjasipoMark, AjasipoWordmark } from '../components/AjasipoMark';
import { LanguageToggle } from '../components/LanguageToggle';
import { RecordedVoiceNote, SpeechLangCode, VoiceNoteRecorder } from '../components/VoiceNoteRecorder';
import { BusinessMindMap } from '../components/BusinessMindMap';
import {
  AUDIO_QA_PROMPTS,
  DISCOVERY_DRAFT_KEY,
  DISCOVERY_STAGES,
  computeDiscoveryProgress,
  generateDiscoveryBrief,
  getIndustryBranchQuestions,
  labelPainPoint,
  labelTool,
  shouldShowFinanceVisibilitySection,
  shouldShowManualWorkFollowUp,
  shouldShowProcurementFollowUp,
  type DiscoveryStageId,
} from './discoveryEngine';
import { EMPTY_SURVEY_ANSWERS, SurveyAnswers } from './types';
import { AJASIPO_MOTION } from '../design/tokens';

const readDraft = (): { answers: SurveyAnswers; restored: boolean } => {
  try {
    const raw = window.localStorage.getItem(DISCOVERY_DRAFT_KEY);
    if (!raw) return { answers: EMPTY_SURVEY_ANSWERS, restored: false };
    const parsed = JSON.parse(raw) as Partial<SurveyAnswers>;
    const hasMeaningful = Boolean(
      parsed.businessName ||
        parsed.industry ||
        parsed.biggestProblem ||
        (parsed.painPoints?.length ?? 0) > 0 ||
        (parsed.existingToolTypes?.length ?? 0) > 0
    );
    return {
      answers: {
        ...EMPTY_SURVEY_ANSWERS,
        ...parsed,
        industrySpecific: parsed.industrySpecific ?? {},
        audioQa: Array.isArray(parsed.audioQa) ? parsed.audioQa : [],
      },
      restored: hasMeaningful,
    };
  } catch {
    return { answers: EMPTY_SURVEY_ANSWERS, restored: false };
  }
};

const readInitialMode = (): 'form' | 'audio' => {
  try {
    return new URLSearchParams(window.location.search).get('mode') === 'audio' ? 'audio' : 'form';
  } catch {
    return 'form';
  }
};

const readProductParam = (): string => {
  try {
    return new URLSearchParams(window.location.search).get('product') ?? '';
  } catch {
    return '';
  }
};

const EXTENDED_PAIN_OPTIONS = {
  en: [
    { value: 'procurement_materials', label: 'Procurement & material tracking' },
    { value: 'manual_work', label: 'Repeated manual work' },
    { value: 'whatsapp', label: 'WhatsApp-based coordination' },
    { value: 'spreadsheets', label: 'Excel / spreadsheet dependency' },
    { value: 'duplication', label: 'Data duplication & errors' },
    { value: 'visibility', label: 'Lack of reporting & visibility' },
    { value: 'finance_tracking', label: 'Billing & payment tracking' },
    { value: 'disconnected', label: 'Disconnected software' },
    { value: 'coordination', label: 'Customer / vendor follow-ups' },
    { value: 'slow_decisions', label: 'Delayed decision-making' },
    { value: 'other', label: 'Something else' },
  ],
  as: [
    { value: 'procurement_materials', label: 'ক্ৰয় আৰু সামগ্ৰীৰ হিচাপ' },
    { value: 'manual_work', label: 'বাৰে বাৰে হাতেৰে কৰা কাম' },
    { value: 'whatsapp', label: 'WhatsApp-ভিত্তিক সমন্বয়' },
    { value: 'spreadsheets', label: 'Excel-ৰ ওপৰত নিৰ্ভৰশীলতা' },
    { value: 'duplication', label: 'দুবাৰ এণ্ট্ৰি আৰু ভুল' },
    { value: 'visibility', label: 'স্পষ্ট ৰিপ’ৰ্টৰ অভাৱ' },
    { value: 'finance_tracking', label: 'বিলিং আৰু পেমেণ্টৰ হিচাপ' },
    { value: 'disconnected', label: 'অসংযুক্ত চফটৱেৰ' },
    { value: 'coordination', label: 'গ্ৰাহক / ভেন্ডৰ ফ’ল’-আপ' },
    { value: 'slow_decisions', label: 'সিদ্ধান্তত পলম' },
    { value: 'other', label: 'অন্যান্য সমস্যা' },
  ],
} as const;

export const DiscoverySurvey: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
  const { lang } = useLanguage();
  const c = SURVEY_COPY[lang];
  const u = DISCOVERY_UI[lang];
  const stages = DISCOVERY_STAGES[lang];
  const qaPrompts = AUDIO_QA_PROMPTS[lang];
  const prefersReduced = useReducedMotion();

  const initialDraft = useMemo(() => readDraft(), []);
  const [answers, setAnswers] = useState<SurveyAnswers>(() => {
    const product = readProductParam();
    if (product && !initialDraft.answers.productInterest) {
      return {
        ...initialDraft.answers,
        entrySource: 'karyo-page',
        productInterest: product,
      };
    }
    return initialDraft.answers;
  });

  const [mode, setMode] = useState<'form' | 'audio'>(readInitialMode);
  const [qaIndex, setQaIndex] = useState(0);
  const [activeStage, setActiveStage] = useState<DiscoveryStageId>('business');
  const [showRestoredBanner, setShowRestoredBanner] = useState(initialDraft.restored);
  const [mobileMapOpen, setMobileMapOpen] = useState(false);

  const [voiceNote, setVoiceNote] = useState<RecordedVoiceNote | null>(null);
  const [qaVoiceNote, setQaVoiceNote] = useState<RecordedVoiceNote | null>(null);

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitResult, setSubmitResult] = useState<SubmitResult | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);

  const sectionRefs = useRef<Record<DiscoveryStageId, HTMLElement | null>>({
    business: null,
    operations: null,
    challenges: null,
    systems: null,
    improvements: null,
    consultation: null,
  });

  useEffect(() => {
    document.title =
      lang === 'as'
        ? 'ব্যৱসায়িক অন্বেষণ — ajasipo'
        : 'Business Discovery — ajasipo';
  }, [lang]);

  // Continuous auto-save to localStorage
  useEffect(() => {
    if (submitResult?.mode === 'stored') return;
    try {
      window.localStorage.setItem(DISCOVERY_DRAFT_KEY, JSON.stringify(answers));
      setLastSavedAt(Date.now());
    } catch {
      // ignore storage quota
    }
  }, [answers, submitResult]);

  // Track active stage gently as user scrolls through continuous flow
  useEffect(() => {
    if (mode !== 'form') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const first = visible[0];
        if (first) {
          const id = first.target.getAttribute('data-stage') as DiscoveryStageId | null;
          if (id) setActiveStage(id);
        }
      },
      { rootMargin: '-120px 0px -55% 0px', threshold: 0.05 }
    );

    stages.forEach((s) => {
      const el = sectionRefs.current[s.id];
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [mode, stages]);

  const progress = useMemo(() => computeDiscoveryProgress(answers), [answers]);
  const industryBranch = useMemo(
    () => getIndustryBranchQuestions(answers.industry, lang),
    [answers.industry, lang]
  );
  const showProcurement = shouldShowProcurementFollowUp(answers);
  const showManual = shouldShowManualWorkFollowUp(answers);
  const showFinance = shouldShowFinanceVisibilitySection(answers);

  const setField = <K extends keyof SurveyAnswers>(key: K, value: SurveyAnswers[K]) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (errors[key as string]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as string];
        return next;
      });
    }
  };

  const setIndustryAnswer = (key: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      industrySpecific: { ...(prev.industrySpecific ?? {}), [key]: value },
    }));
  };

  const toggleInArray = (
    key: 'departments' | 'painPoints' | 'existingToolTypes' | 'solutions' | 'priorityAreas',
    value: string
  ) => {
    setAnswers((prev) => {
      const current = prev[key] ?? [];
      const next = current.includes(value)
        ? current.filter((x) => x !== value)
        : [...current, value];
      return { ...prev, [key]: next };
    });
    if (key === 'painPoints' && errors.problem) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.problem;
        return next;
      });
    }
  };

  const jumpToStage = (stageId: DiscoveryStageId) => {
    setMode('form');
    setActiveStage(stageId);
    setMobileMapOpen(false);
    window.setTimeout(() => {
      const el = sectionRefs.current[stageId];
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const handleQaTranscript = (promptId: string, promptLabel: string, targetField: (typeof qaPrompts)[number]['targetField'], text: string, langCode: SpeechLangCode) => {
    setAnswers((prev) => {
      const others = (prev.audioQa ?? []).filter((x) => x.questionId !== promptId);
      const nextAudioQa = text.trim()
        ? [
            ...others,
            {
              questionId: promptId,
              questionLabel: promptLabel,
              transcript: text,
              language: langCode,
              durationSec: qaVoiceNote?.durationSec ?? 0,
              recordedAt: new Date().toISOString(),
            },
          ]
        : others;
      return {
        ...prev,
        [targetField]: text,
        audioQa: nextAudioQa,
        entrySource: 'audio-qa',
      };
    });
  };

  const buildSummaryText = useMemo(() => {
    const brief = generateDiscoveryBrief(answers, lang);
    const lines: string[] = [
      'ajasipo — Business Discovery Brief',
      submitResult?.submissionCode ? `Ref: ${submitResult.submissionCode}` : '',
      `Language: ${lang === 'as' ? 'Assamese (অসমীয়া)' : 'English'}`,
      '',
      brief.businessProfile.label,
      ...brief.businessProfile.items.map((i) => `- ${i.k}: ${i.v}`),
      '',
      brief.identifiedChallenges.label,
      brief.identifiedChallenges.items.length
        ? `- Selected: ${brief.identifiedChallenges.items.join(', ')}`
        : '',
      brief.identifiedChallenges.customerStatement
        ? `- Statement: ${brief.identifiedChallenges.customerStatement}`
        : '',
      '',
      brief.existingTools.label,
      brief.existingTools.tools.length ? `- Tools: ${brief.existingTools.tools.join(', ')}` : '',
      '',
      brief.implementationReadiness.label,
      ...brief.implementationReadiness.items.map((i) => `- ${i.k}: ${i.v}`),
      '',
      brief.rootCauseHypotheses.label,
      `(${brief.rootCauseHypotheses.disclaimer})`,
      ...brief.rootCauseHypotheses.hypotheses.map((h) => `- ${h}`),
    ];
    return lines.filter((l, i, arr) => l !== '' || arr[i - 1] !== '').join('\n');
  }, [answers, lang, submitResult]);

  const validateForSubmit = (): boolean => {
    const next: Record<string, string> = {};
    if (!answers.businessName.trim()) next.businessName = c.errors.required;
    if (!answers.industry.trim()) next.industry = c.errors.selectOne;
    if (!answers.fullName.trim()) next.fullName = c.errors.required;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email.trim())) {
      next.email = c.errors.invalidEmail;
    }
    const hasProblem =
      answers.painPoints.length > 0 ||
      answers.biggestProblem.trim().length > 0 ||
      answers.voiceTranscript.trim().length > 0 ||
      answers.audioQa.length > 0 ||
      Boolean(voiceNote) ||
      Boolean(qaVoiceNote);
    if (!hasProblem) next.problem = u.needProblemError;
    if (!answers.consentAccepted) next.consent = u.needConsentError;

    setErrors(next);
    if (Object.keys(next).length > 0) {
      if (next.businessName || next.industry) jumpToStage('business');
      else if (next.problem) jumpToStage('challenges');
      else jumpToStage('consultation');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForSubmit()) return;
    setSubmitError('');
    setSubmitting(true);

    const activeClip = voiceNote ?? qaVoiceNote;
    const enrichedAnswers: SurveyAnswers = {
      ...answers,
      biggestProblem:
        answers.biggestProblem.trim() ||
        answers.voiceTranscript.trim() ||
        answers.painPoints.map((p) => labelPainPoint(p, lang)).join(', ') ||
        (activeClip ? `Voice note attached (${activeClip.durationSec}s)` : ''),
    };

    try {
      const res = await submitDiscoveryInquiry({
        language: lang,
        answers: enrichedAnswers,
        honeypot,
        sourcePath: `/start?lang=${lang}${mode === 'audio' ? '&mode=audio' : ''}`,
        voiceNote: activeClip
          ? {
              blob: activeClip.blob,
              mimeType: activeClip.mimeType,
              durationSec: activeClip.durationSec,
            }
          : null,
      });
      setSubmitResult(res);
      if (res.mode === 'stored') {
        if (voiceNote?.previewUrl) URL.revokeObjectURL(voiceNote.previewUrl);
        if (qaVoiceNote?.previewUrl) URL.revokeObjectURL(qaVoiceNote.previewUrl);
        setVoiceNote(null);
        setQaVoiceNote(null);
        try {
          window.localStorage.removeItem(DISCOVERY_DRAFT_KEY);
        } catch {
          // ignore
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : c.confirm.errorBanner);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    if (!window.confirm(c.resetConfirm)) return;
    if (voiceNote?.previewUrl) URL.revokeObjectURL(voiceNote.previewUrl);
    if (qaVoiceNote?.previewUrl) URL.revokeObjectURL(qaVoiceNote.previewUrl);
    setVoiceNote(null);
    setQaVoiceNote(null);
    setAnswers(EMPTY_SURVEY_ANSWERS);
    setErrors({});
    setSubmitResult(null);
    setShowRestoredBanner(false);
    setQaIndex(0);
    try {
      window.localStorage.removeItem(DISCOVERY_DRAFT_KEY);
    } catch {
      // ignore
    }
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/start?lang=${lang}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: u.pageTitle, text: u.pageSub, url: shareUrl });
        return;
      }
    } catch {
      // fallback
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      // ignore
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      // ignore
    }
  };

  const handleDownload = (ext: 'txt' | 'json') => {
    const content =
      ext === 'json'
        ? JSON.stringify(
            {
              language: lang,
              submittedAt: new Date().toISOString(),
              answers,
              brief: generateDiscoveryBrief(answers, lang),
            },
            null,
            2
          )
        : buildSummaryText;
    const blob = new Blob([content], {
      type: ext === 'json' ? 'application/json' : 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ajasipo-discovery-${(answers.businessName || 'brief')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const inputCls = (err?: string) =>
    `w-full bg-white border rounded-xl px-4 py-3 text-[15px] text-[#161F2E] placeholder:text-[#64748B] focus:outline-none focus:ring-2 transition-colors ${
      err
        ? 'border-[#B8533A] focus:ring-[#B8533A]/20'
        : 'border-[#C5D0DF] focus:border-[#2B4C7E] focus:ring-[#2B4C7E]/15'
    }`;

  const chipCls = (active: boolean) =>
    `px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium border transition-colors text-left leading-snug ${
      active
        ? 'bg-[#2B4C7E] text-white border-[#2B4C7E]'
        : 'bg-white text-[#161F2E] border-[#DCE3EC] hover:border-[#2B4C7E]'
    }`;

  const activePrompt = qaPrompts[qaIndex];

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F4F6F9] text-[#161F2E] flex flex-col">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE3EC]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#4A5568] hover:text-[#161F2E] transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="sm:hidden">
                <AjasipoMark size={24} />
              </span>
              <span className="hidden sm:inline">{c.backHome}</span>
            </button>
            <span className="hidden sm:block h-5 w-[1px] bg-[#DCE3EC]" />
            <div className="hidden md:block">
              <AjasipoWordmark size="sm" />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-[#DCE3EC] bg-white text-[12px] font-medium text-[#161F2E] hover:border-[#2B4C7E] transition-colors"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-[#2A6F5B]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copiedLink ? c.sharedBtn : c.shareBtn}</span>
            </button>
            <LanguageToggle />
          </div>
        </div>

        {/* Continuous Horizontal Stage Progress Bar (No 1/50 Question Numbers!) */}
        {!submitResult && (
          <div className="border-t border-[#EBF0F5] bg-[#F4F6F9]/90">
            <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-2.5 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0 overflow-x-auto no-scrollbar">
                  {stages.map((s) => {
                    const isCurrent = activeStage === s.id && mode === 'form';
                    const isDone = progress.completedStages[s.id];
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => jumpToStage(s.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors shrink-0 ${
                          isCurrent
                            ? 'bg-[#2B4C7E] text-white'
                            : isDone
                              ? 'bg-[#E8F3EF] text-[#2A6F5B]'
                              : 'text-[#4A5568] hover:text-[#161F2E] hover:bg-white'
                        }`}
                      >
                        {isDone && !isCurrent && <Check className="w-3 h-3" aria-hidden="true" />}
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>
                <span
                  className="font-mono text-[11.5px] font-semibold text-[#2B4C7E] shrink-0"
                  aria-label={u.progressLabel}
                >
                  {progress.percent}%
                </span>
              </div>

              <div className="h-1 w-full rounded-full bg-[#DCE3EC] overflow-hidden">
                <motion.div
                  className="h-full bg-[#2B4C7E] rounded-full"
                  initial={false}
                  animate={{ width: `${progress.percent}%` }}
                  transition={{ duration: prefersReduced ? 0 : 0.35, ease: AJASIPO_MOTION.ease }}
                />
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {submitResult ? (
          <div className="max-w-[760px] mx-auto space-y-6">
            <div
              className={`rounded-2xl p-6 sm:p-9 border bg-white ${
                submitResult.mode === 'stored' ? 'border-[#BBD8CF]' : 'border-amber-300'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                  submitResult.mode === 'stored'
                    ? 'bg-[#E8F3EF] text-[#2A6F5B]'
                    : 'bg-amber-50 text-amber-800'
                }`}
              >
                {submitResult.mode === 'stored' ? <Check className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
              </div>

              <h1 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] text-[#161F2E]">
                {submitResult.mode === 'stored' ? c.confirm.storedTitle : c.confirm.unconfiguredTitle}
              </h1>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#4A5568]">
                {submitResult.mode === 'stored' ? c.confirm.storedSubtitle : c.confirm.unconfiguredSubtitle}
              </p>

              {submitResult.mode === 'stored' && submitResult.submissionCode && (
                <div className="mt-5 p-4 rounded-xl bg-[#F4F6F9] border border-[#DCE3EC] flex flex-wrap gap-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                      {c.confirm.refLabel}
                    </p>
                    <p className="font-mono text-[17px] font-semibold text-[#2B4C7E] mt-0.5">
                      {submitResult.submissionCode}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                      {c.confirm.dateLabel}
                    </p>
                    <p className="text-[14px] font-medium text-[#161F2E] mt-1">
                      {new Date(submitResult.receivedAt ?? Date.now()).toLocaleString(
                        lang === 'as' ? 'as-IN' : 'en-IN'
                      )}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#2B4C7E] text-white text-[14px] font-semibold hover:bg-[#1F3A63]"
                >
                  {copiedBrief ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedBrief ? c.confirm.copiedBtn : c.confirm.copyBtn}
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload('txt')}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[#DCE3EC] bg-white text-[#161F2E] text-[14px] font-medium hover:border-[#2B4C7E]"
                >
                  <Download className="w-4 h-4" />
                  {c.confirm.downloadBtn}
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload('json')}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[#DCE3EC] bg-white text-[#161F2E] text-[14px] font-medium hover:border-[#2B4C7E]"
                >
                  <Download className="w-4 h-4" />
                  {c.confirm.downloadJsonBtn}
                </button>
              </div>
            </div>

            <BusinessMindMap
              answers={answers}
              title={lang === 'as' ? 'আপোনাৰ সংৰক্ষিত ব্যৱসায়িক মেপ' : 'Your saved business map'}
            />

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#4A5568] hover:text-[#161F2E]"
              >
                <ArrowLeft className="w-4 h-4" />
                {c.confirm.backHomeBtn}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="text-[14px] font-medium text-[#2B4C7E] hover:underline"
              >
                {c.confirm.startNewBtn}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Hero Intro + Mode Switcher */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="max-w-2xl space-y-2.5">
                <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#2A6F5B]">
                  <span className="w-2 h-2 rounded-full bg-[#2A6F5B]" aria-hidden="true" />
                  {u.headerBadge}
                </p>
                <h1 className="text-[28px] sm:text-[38px] font-semibold tracking-[-0.022em] leading-[1.14] text-[#161F2E]">
                  {u.pageTitle}
                </h1>
                <p className="text-[15.5px] leading-relaxed text-[#4A5568]">{u.pageSub}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="inline-flex p-1 rounded-full bg-white border border-[#DCE3EC]">
                  <button
                    type="button"
                    onClick={() => setMode('form')}
                    className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-colors ${
                      mode === 'form' ? 'bg-[#2B4C7E] text-white' : 'text-[#4A5568] hover:text-[#161F2E]'
                    }`}
                  >
                    {u.modeForm}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('audio')}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-semibold transition-colors ${
                      mode === 'audio' ? 'bg-[#2A6F5B] text-white' : 'text-[#4A5568] hover:text-[#161F2E]'
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                    {u.modeAudio}
                  </button>
                </div>
              </div>
            </div>

            {/* Restored Draft & Auto-Save Status */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#4A5568]">
              <div className="flex flex-wrap items-center gap-2.5">
                {showRestoredBanner && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F3EF] border border-[#BBD8CF] text-[#2A6F5B] font-medium">
                    <Check className="w-3.5 h-3.5" />
                    {u.resumedBanner}
                  </span>
                )}
                {lastSavedAt && (
                  <span className="text-[#64748B]">{u.savedLocal}</span>
                )}
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-[#64748B] hover:text-[#B8533A] transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                {u.clearDraft}
              </button>
            </div>

            {/* Main 2-Column Layout: Continuous Conversation + Sticky Live Mind Map */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              <div className="lg:col-span-8 space-y-6 min-w-0">
                {mode === 'audio' ? (
                  /* ── AUDIO-BASED Q&A MODE ───────────────────────────────── */
                  <div className="rounded-2xl bg-white border border-[#DCE3EC] p-5 sm:p-8 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EBF0F5] pb-4">
                      <div>
                        <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#2A6F5B]">
                          {u.modeAudio}
                        </p>
                        <p className="text-[14px] text-[#4A5568] mt-1">{u.audioQaIntro}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMode('form')}
                        className="text-[13px] font-semibold text-[#2B4C7E] hover:underline shrink-0"
                      >
                        {u.audioQaSwitchForm}
                      </button>
                    </div>

                    {/* Prompt dots */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {qaPrompts.map((p, idx) => {
                        const answered = Boolean(answers[p.targetField]?.trim());
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setQaIndex(idx)}
                            className={`h-2 rounded-full transition-all shrink-0 ${
                              idx === qaIndex
                                ? 'w-10 bg-[#2A6F5B]'
                                : answered
                                  ? 'w-5 bg-[#BBD8CF]'
                                  : 'w-5 bg-[#DCE3EC]'
                            }`}
                            aria-label={p.question}
                          />
                        );
                      })}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePrompt.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: AJASIPO_MOTION.ease }}
                        className="space-y-5"
                      >
                        <div className="space-y-1.5">
                          <h2 className="text-[22px] sm:text-[26px] font-semibold leading-snug text-[#161F2E]">
                            {activePrompt.question}
                          </h2>
                          <p className="text-[14px] text-[#4A5568]">{activePrompt.hint}</p>
                        </div>

                        <VoiceNoteRecorder
                          idPrefix={activePrompt.id}
                          value={qaVoiceNote}
                          onChange={setQaVoiceNote}
                          transcript={answers[activePrompt.targetField] ?? ''}
                          onTranscriptChange={(text, lc) =>
                            handleQaTranscript(
                              activePrompt.id,
                              activePrompt.question,
                              activePrompt.targetField,
                              text,
                              lc
                            )
                          }
                        />

                        <div>
                          <label htmlFor={`qa-text-${activePrompt.id}`} className="block text-[13px] font-semibold text-[#161F2E] mb-1.5">
                            {lang === 'as' ? 'বা ইয়াত পোনপটীয়াকৈ লিখক' : 'Or type your answer directly'}
                          </label>
                          <textarea
                            id={`qa-text-${activePrompt.id}`}
                            rows={3}
                            value={answers[activePrompt.targetField] ?? ''}
                            onChange={(e) =>
                              handleQaTranscript(
                                activePrompt.id,
                                activePrompt.question,
                                activePrompt.targetField,
                                e.target.value,
                                lang === 'as' ? 'as-IN' : 'en-IN'
                              )
                            }
                            placeholder={activePrompt.hint}
                            className={inputCls()}
                          />
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <div className="pt-4 border-t border-[#EBF0F5] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        disabled={qaIndex === 0}
                        onClick={() => setQaIndex((i) => Math.max(0, i - 1))}
                        className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-[#DCE3EC] bg-white text-[13.5px] font-medium text-[#161F2E] disabled:opacity-35"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        {u.audioQaPrev}
                      </button>

                      {qaIndex < qaPrompts.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => setQaIndex((i) => i + 1)}
                          className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#2A6F5B] text-white text-[13.5px] font-semibold hover:bg-[#1E5445]"
                        >
                          {u.audioQaSkip}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => jumpToStage('consultation')}
                          className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#2B4C7E] text-white text-[13.5px] font-semibold hover:bg-[#1F3A63]"
                        >
                          {lang === 'as' ? 'শেষ পৰ্যায়লৈ যাওক' : 'Review & send brief'}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  /* ── CONTINUOUS CONVERSATIONAL DISCOVERY FLOW ────────────── */
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Honeypot */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="aj-hp-web">Website</label>
                      <input
                        id="aj-hp-web"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    {/* STAGE 1 — BUSINESS */}
                    <section
                      ref={(el) => {
                        sectionRefs.current.business = el;
                      }}
                      data-stage="business"
                      className="rounded-2xl bg-white border border-[#DCE3EC] p-5 sm:p-8 space-y-5 scroll-mt-36"
                    >
                      <div className="space-y-1 border-b border-[#EBF0F5] pb-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2B4C7E]">
                          {stages[0].label}
                        </p>
                        <h2 className="text-[22px] sm:text-[25px] font-semibold text-[#161F2E]">
                          {stages[0].title}
                        </h2>
                        <p className="text-[14.5px] text-[#4A5568]">{stages[0].subtitle}</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="d-biz" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                            {c.fields.businessName} *
                          </label>
                          <input
                            id="d-biz"
                            type="text"
                            value={answers.businessName}
                            onChange={(e) => setField('businessName', e.target.value)}
                            placeholder={c.fields.businessNamePh}
                            className={inputCls(errors.businessName)}
                          />
                          {errors.businessName && <p className="mt-1 text-[12px] text-[#B8533A]">{errors.businessName}</p>}
                        </div>
                        <div>
                          <label htmlFor="d-loc" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                            {c.fields.location} <span className="font-normal text-[#64748B]">({u.optional})</span>
                          </label>
                          <input
                            id="d-loc"
                            type="text"
                            value={answers.location}
                            onChange={(e) => setField('location', e.target.value)}
                            placeholder={c.fields.locationPh}
                            className={inputCls()}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-[13.5px] font-semibold text-[#161F2E]">{c.fields.industry} *</p>
                        <div className="flex flex-wrap gap-2">
                          {c.options.industries.map((o) => (
                            <button
                              key={o.value}
                              type="button"
                              aria-pressed={answers.industry === o.value}
                              onClick={() => setField('industry', o.value)}
                              className={chipCls(answers.industry === o.value)}
                            >
                              {o.label}
                            </button>
                          ))}
                        </div>
                        {errors.industry && <p className="text-[12px] text-[#B8533A]">{errors.industry}</p>}
                      </div>

                      <div>
                        <label htmlFor="d-sum" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                          {c.fields.businessSummary}
                        </label>
                        <textarea
                          id="d-sum"
                          rows={2}
                          value={answers.businessSummary}
                          onChange={(e) => setField('businessSummary', e.target.value)}
                          placeholder={c.fields.businessSummaryPh}
                          className={inputCls()}
                        />
                      </div>
                    </section>

                    {/* STAGE 2 — OPERATIONS & PEOPLE + DYNAMIC INDUSTRY QUESTIONS */}
                    <section
                      ref={(el) => {
                        sectionRefs.current.operations = el;
                      }}
                      data-stage="operations"
                      className="rounded-2xl bg-white border border-[#DCE3EC] p-5 sm:p-8 space-y-5 scroll-mt-36"
                    >
                      <div className="space-y-1 border-b border-[#EBF0F5] pb-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2B4C7E]">
                          {stages[1].label}
                        </p>
                        <h2 className="text-[22px] sm:text-[25px] font-semibold text-[#161F2E]">
                          {stages[1].title}
                        </h2>
                        <p className="text-[14.5px] text-[#4A5568]">{stages[1].subtitle}</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <p className="text-[13.5px] font-semibold text-[#161F2E]">{c.fields.teamSize}</p>
                          <div className="flex flex-wrap gap-2">
                            {c.options.teamSizes.map((o) => (
                              <button
                                key={o.value}
                                type="button"
                                onClick={() => setField('teamSize', o.value)}
                                className={chipCls(answers.teamSize === o.value)}
                              >
                                {o.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label htmlFor="d-role" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                            {c.fields.role}
                          </label>
                          <input
                            id="d-role"
                            type="text"
                            value={answers.role}
                            onChange={(e) => setField('role', e.target.value)}
                            placeholder={c.fields.rolePh}
                            className={inputCls()}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-[13.5px] font-semibold text-[#161F2E]">
                          {c.fields.departments} <span className="font-normal text-[#64748B]">({c.multiHint})</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {c.options.departments.map((o) => (
                            <button
                              key={o.value}
                              type="button"
                              aria-pressed={answers.departments.includes(o.value)}
                              onClick={() => toggleInArray('departments', o.value)}
                              className={chipCls(answers.departments.includes(o.value))}
                            >
                              {o.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="d-flow" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                          {lang === 'as' ? 'অৰ্ডাৰৰ পৰা পেমেণ্টলৈ সাধাৰণ দিনটো কেনেকৈ চলে?' : 'Walk through one typical order or job from start to finish'}
                        </label>
                        <textarea
                          id="d-flow"
                          rows={2}
                          value={answers.dailyFlow}
                          onChange={(e) => setField('dailyFlow', e.target.value)}
                          placeholder={c.fields.currentManagementPh}
                          className={inputCls()}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="d-people" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                            {lang === 'as' ? 'মূল দায়িত্ব কাৰ ওপৰত থাকে?' : 'Who owns key decisions & handoffs?'}
                          </label>
                          <input
                            id="d-people"
                            type="text"
                            value={answers.peopleResponsibilities}
                            onChange={(e) => setField('peopleResponsibilities', e.target.value)}
                            placeholder={lang === 'as' ? 'যেনে: মালিকে অনুমোদন দিয়ে, ছাইটে চালান চায়' : 'e.g. Supervisor receives, owner approves bills'}
                            className={inputCls()}
                          />
                        </div>
                        <div>
                          <label htmlFor="d-appv" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                            {lang === 'as' ? 'অনুমোদনত ক’ত বেছি অপেক্ষা হয়?' : 'Where do approvals get stuck most often?'}
                          </label>
                          <input
                            id="d-appv"
                            type="text"
                            value={answers.approvalBottlenecks}
                            onChange={(e) => setField('approvalBottlenecks', e.target.value)}
                            placeholder={lang === 'as' ? 'ফোন কল, চহী বা বিল মিলোৱাত…' : 'Purchase approvals, rate checks, payment sign-off…'}
                            className={inputCls()}
                          />
                        </div>
                      </div>

                      {/* Industry-Specific Dynamic Branch */}
                      <AnimatePresence initial={false}>
                        {answers.industry && (
                          <motion.div
                            key={answers.industry}
                            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: AJASIPO_MOTION.ease }}
                            className="overflow-hidden"
                          >
                            <div className="rounded-xl bg-[#EBF0F7] border border-[#C5D0DF] p-4 sm:p-5 space-y-4">
                              <div>
                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2B4C7E]">
                                  {industryBranch.heading}
                                </p>
                                <p className="text-[13.5px] text-[#4A5568] mt-0.5">{industryBranch.intro}</p>
                              </div>
                              <div className="space-y-3.5">
                                {industryBranch.questions.map((iq) => (
                                  <div key={iq.key}>
                                    <label
                                      htmlFor={`ind-${iq.key}`}
                                      className="block text-[13px] font-semibold text-[#161F2E] mb-1.5"
                                    >
                                      {iq.label}
                                    </label>
                                    {iq.type === 'textarea' ? (
                                      <textarea
                                        id={`ind-${iq.key}`}
                                        rows={2}
                                        value={answers.industrySpecific?.[iq.key] ?? ''}
                                        onChange={(e) => setIndustryAnswer(iq.key, e.target.value)}
                                        placeholder={iq.placeholder}
                                        className={inputCls()}
                                      />
                                    ) : (
                                      <input
                                        id={`ind-${iq.key}`}
                                        type="text"
                                        value={answers.industrySpecific?.[iq.key] ?? ''}
                                        onChange={(e) => setIndustryAnswer(iq.key, e.target.value)}
                                        placeholder={iq.placeholder}
                                        className={inputCls()}
                                      />
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </section>

                    {/* STAGE 3 — CHALLENGES + SMART FOLLOW-UPS + VOICE */}
                    <section
                      ref={(el) => {
                        sectionRefs.current.challenges = el;
                      }}
                      data-stage="challenges"
                      className="rounded-2xl bg-white border border-[#DCE3EC] p-5 sm:p-8 space-y-5 scroll-mt-36"
                    >
                      <div className="space-y-1 border-b border-[#EBF0F5] pb-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B8533A]">
                          {stages[2].label}
                        </p>
                        <h2 className="text-[22px] sm:text-[25px] font-semibold text-[#161F2E]">
                          {stages[2].title}
                        </h2>
                        <p className="text-[14.5px] text-[#4A5568]">{stages[2].subtitle}</p>
                      </div>

                      {errors.problem && (
                        <div className="flex items-start gap-2 p-3.5 rounded-xl bg-[#FAEEEA] border border-[#E6C3BA] text-[13px] text-[#B8533A]">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{errors.problem}</span>
                        </div>
                      )}

                      <div className="space-y-2">
                        <p className="text-[13.5px] font-semibold text-[#161F2E]">
                          {c.fields.painPoints} <span className="font-normal text-[#64748B]">({c.multiHint})</span>
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {EXTENDED_PAIN_OPTIONS[lang].map((o) => (
                            <button
                              key={o.value}
                              type="button"
                              aria-pressed={answers.painPoints.includes(o.value)}
                              onClick={() => toggleInArray('painPoints', o.value)}
                              className={chipCls(answers.painPoints.includes(o.value))}
                            >
                              {o.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Optional Voice Note + Browser Speech Recognition */}
                      <VoiceNoteRecorder
                        idPrefix="main-problem"
                        value={voiceNote}
                        onChange={setVoiceNote}
                        transcript={answers.voiceTranscript}
                        onTranscriptChange={(text, lc) => {
                          setAnswers((prev) => ({
                            ...prev,
                            voiceTranscript: text,
                            voiceTranscriptLang: lc,
                          }));
                        }}
                        disabled={submitting}
                      />

                      <div>
                        <label htmlFor="d-bprob" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                          {c.fields.biggestProblem}
                        </label>
                        <textarea
                          id="d-bprob"
                          rows={3}
                          value={answers.biggestProblem}
                          onChange={(e) => setField('biggestProblem', e.target.value)}
                          placeholder={c.fields.biggestProblemPh}
                          className={inputCls()}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <p className="text-[13.5px] font-semibold text-[#161F2E]">{c.fields.frequency}</p>
                          <div className="flex flex-wrap gap-2">
                            {c.options.frequencies.map((o) => (
                              <button
                                key={o.value}
                                type="button"
                                onClick={() => setField('frequency', o.value)}
                                className={chipCls(answers.frequency === o.value)}
                              >
                                {o.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="d-impact" className="block text-[13.5px] font-semibold text-[#161F2E]">
                            {lang === 'as' ? 'ব্যৱসায়ত ইয়াৰ প্ৰভাৱ কিমান?' : 'How much does this hurt daily work?'} ({answers.impactScale}/5)
                          </label>
                          <input
                            id="d-impact"
                            type="range"
                            min={1}
                            max={5}
                            step={1}
                            value={answers.impactScale}
                            onChange={(e) => setField('impactScale', Number(e.target.value))}
                            className="w-full accent-[#B8533A] cursor-pointer"
                          />
                          <div className="flex justify-between text-[11.5px] text-[#64748B]">
                            <span>{lang === 'as' ? 'কম' : 'Minor'}</span>
                            <span>{lang === 'as' ? 'বহুত বেছি' : 'Critical'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Deep-Dive: Procurement & Material Tracking */}
                      <AnimatePresence initial={false}>
                        {showProcurement && (
                          <motion.div
                            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: AJASIPO_MOTION.ease }}
                            className="overflow-hidden"
                          >
                            <div className="rounded-xl bg-[#FAEEEA] border border-[#E6C3BA] p-4 sm:p-5 space-y-4">
                              <div>
                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#B8533A]">
                                  {u.procHeading}
                                </p>
                                <p className="text-[13px] text-[#4A5568] mt-0.5">{u.procIntro}</p>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                {[
                                  ['procRaiseMethod', 'How are purchase requests raised?'],
                                  ['procApprover', 'Who approves purchases?'],
                                  ['procDeliveryVerify', 'How are deliveries verified?'],
                                  ['procShortageDetect', 'How do you spot material shortages?'],
                                  ['procInvoiceMatch', 'How are POs matched with invoices?'],
                                  ['procProjectAlloc', 'How are materials allocated to projects?'],
                                ].map(([field, label]) => (
                                  <div key={field}>
                                    <label htmlFor={`proc-${field}`} className="block text-[12.5px] font-semibold text-[#161F2E] mb-1">
                                      {label}
                                    </label>
                                    <input
                                      id={`proc-${field}`}
                                      type="text"
                                      value={answers[field as keyof SurveyAnswers] as string}
                                      onChange={(e) => setField(field as keyof SurveyAnswers, e.target.value as never)}
                                      className={inputCls()}
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Deep-Dive: Repeated Manual Work */}
                      <AnimatePresence initial={false}>
                        {showManual && (
                          <motion.div
                            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: AJASIPO_MOTION.ease }}
                            className="overflow-hidden"
                          >
                            <div className="rounded-xl bg-[#F4F6F9] border border-[#C5D0DF] p-4 sm:p-5 space-y-4">
                              <div>
                                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2B4C7E]">
                                  {u.manualHeading}
                                </p>
                                <p className="text-[13px] text-[#4A5568] mt-0.5">{u.manualIntro}</p>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                {[
                                  ['manualActivities', 'Which activities are repeated?'],
                                  ['manualWhoPerforms', 'Who performs them?'],
                                  ['manualFrequency', 'How frequently?'],
                                  ['manualTimeSpent', 'How much time is spent?'],
                                ].map(([field, label]) => (
                                  <div key={field}>
                                    <label htmlFor={`man-${field}`} className="block text-[12.5px] font-semibold text-[#161F2E] mb-1">
                                      {label}
                                    </label>
                                    <input
                                      id={`man-${field}`}
                                      type="text"
                                      value={answers[field as keyof SurveyAnswers] as string}
                                      onChange={(e) => setField(field as keyof SurveyAnswers, e.target.value as never)}
                                      className={inputCls()}
                                    />
                                  </div>
                                ))}
                                <div className="sm:col-span-2">
                                  <label htmlFor="man-delay" className="block text-[12.5px] font-semibold text-[#161F2E] mb-1">
                                    What happens when the task is delayed or missed?
                                  </label>
                                  <input
                                    id="man-delay"
                                    type="text"
                                    value={answers.manualDelayImpact}
                                    onChange={(e) => setField('manualDelayImpact', e.target.value)}
                                    className={inputCls()}
                                  />
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Conditional Finance & Visibility Note */}
                      {showFinance && (
                        <div className="rounded-xl bg-[#EBF0F5] border border-[#DCE3EC] p-4 space-y-2.5">
                          <p className="text-[13px] font-semibold text-[#161F2E]">{u.financeHeading}</p>
                          <p className="text-[12.5px] text-[#4A5568]">{u.financeIntro}</p>
                          <input
                            type="text"
                            value={answers.unresolvedImpact}
                            onChange={(e) => setField('unresolvedImpact', e.target.value)}
                            placeholder={c.fields.unresolvedImpactPh}
                            aria-label={c.fields.unresolvedImpact}
                            className={inputCls()}
                          />
                        </div>
                      )}
                    </section>

                    {/* STAGE 4 — EXISTING TOOLS & SYSTEMS */}
                    <section
                      ref={(el) => {
                        sectionRefs.current.systems = el;
                      }}
                      data-stage="systems"
                      className="rounded-2xl bg-white border border-[#DCE3EC] p-5 sm:p-8 space-y-5 scroll-mt-36"
                    >
                      <div className="space-y-1 border-b border-[#EBF0F5] pb-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2B4C7E]">
                          {stages[3].label}
                        </p>
                        <h2 className="text-[22px] sm:text-[25px] font-semibold text-[#161F2E]">
                          {stages[3].title}
                        </h2>
                        <p className="text-[14.5px] text-[#4A5568]">{stages[3].subtitle}</p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {c.options.existingToolTypes.map((o) => (
                          <button
                            key={o.value}
                            type="button"
                            aria-pressed={answers.existingToolTypes.includes(o.value)}
                            onClick={() => toggleInArray('existingToolTypes', o.value)}
                            className={chipCls(answers.existingToolTypes.includes(o.value))}
                          >
                            {o.label}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="d-tools" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                            {c.fields.toolsUsed}
                          </label>
                          <input
                            id="d-tools"
                            type="text"
                            value={answers.toolsUsed}
                            onChange={(e) => setField('toolsUsed', e.target.value)}
                            placeholder={c.fields.toolsUsedPh}
                            className={inputCls()}
                          />
                        </div>
                        <div>
                          <label htmlFor="d-int" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                            {c.fields.integrationSystems}
                          </label>
                          <input
                            id="d-int"
                            type="text"
                            value={answers.integrationSystems}
                            onChange={(e) => setField('integrationSystems', e.target.value)}
                            placeholder={c.fields.integrationSystemsPh}
                            className={inputCls()}
                          />
                        </div>
                      </div>
                    </section>

                    {/* STAGE 5 — IMPROVEMENTS */}
                    <section
                      ref={(el) => {
                        sectionRefs.current.improvements = el;
                      }}
                      data-stage="improvements"
                      className="rounded-2xl bg-white border border-[#DCE3EC] p-5 sm:p-8 space-y-5 scroll-mt-36"
                    >
                      <div className="space-y-1 border-b border-[#EBF0F5] pb-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2A6F5B]">
                          {stages[4].label}
                        </p>
                        <h2 className="text-[22px] sm:text-[25px] font-semibold text-[#161F2E]">
                          {stages[4].title}
                        </h2>
                        <p className="text-[14.5px] text-[#4A5568]">{stages[4].subtitle}</p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {c.options.solutions.slice(0, 9).map((o) => (
                          <button
                            key={o.value}
                            type="button"
                            aria-pressed={answers.solutions.includes(o.value)}
                            onClick={() => toggleInArray('solutions', o.value)}
                            className={chipCls(answers.solutions.includes(o.value))}
                          >
                            {o.label}
                          </button>
                        ))}
                      </div>

                      <div>
                        <label htmlFor="d-succ" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                          {c.fields.successDefinition}
                        </label>
                        <textarea
                          id="d-succ"
                          rows={2}
                          value={answers.successDefinition}
                          onChange={(e) => setField('successDefinition', e.target.value)}
                          placeholder={c.fields.successDefinitionPh}
                          className={inputCls()}
                        />
                      </div>
                    </section>

                    {/* STAGE 6 — READINESS & CONSULTATION */}
                    <section
                      ref={(el) => {
                        sectionRefs.current.consultation = el;
                      }}
                      data-stage="consultation"
                      className="rounded-2xl bg-white border border-[#DCE3EC] p-5 sm:p-8 space-y-5 scroll-mt-36"
                    >
                      <div className="space-y-1 border-b border-[#EBF0F5] pb-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2B4C7E]">
                          {stages[5].label}
                        </p>
                        <h2 className="text-[22px] sm:text-[25px] font-semibold text-[#161F2E]">
                          {stages[5].title}
                        </h2>
                        <p className="text-[14.5px] text-[#4A5568]">{stages[5].subtitle}</p>
                      </div>

                      {submitError && (
                        <div className="p-3.5 rounded-xl bg-[#FAEEEA] border border-[#E6C3BA] text-[13.5px] text-[#B8533A] flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{submitError}</span>
                        </div>
                      )}

                      {!isBackendConfigured() && (
                        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[13px] text-amber-900 leading-relaxed">
                          <strong>{c.confirm.unconfiguredTitle}.</strong> {c.confirm.unconfiguredSubtitle}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="d-name" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                            {c.fields.fullName} *
                          </label>
                          <input
                            id="d-name"
                            type="text"
                            value={answers.fullName}
                            onChange={(e) => setField('fullName', e.target.value)}
                            placeholder={c.fields.fullNamePh}
                            className={inputCls(errors.fullName)}
                          />
                          {errors.fullName && <p className="mt-1 text-[12px] text-[#B8533A]">{errors.fullName}</p>}
                        </div>
                        <div>
                          <label htmlFor="d-email" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                            {c.fields.email} *
                          </label>
                          <input
                            id="d-email"
                            type="email"
                            value={answers.email}
                            onChange={(e) => setField('email', e.target.value)}
                            placeholder={c.fields.emailPh}
                            className={inputCls(errors.email)}
                          />
                          {errors.email && <p className="mt-1 text-[12px] text-[#B8533A]">{errors.email}</p>}
                        </div>
                        <div>
                          <label htmlFor="d-phone" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                            {c.fields.phone} <span className="font-normal text-[#64748B]">({u.optional})</span>
                          </label>
                          <input
                            id="d-phone"
                            type="tel"
                            value={answers.phone}
                            onChange={(e) => setField('phone', e.target.value)}
                            placeholder={c.fields.phonePh}
                            className={inputCls()}
                          />
                        </div>
                        <div>
                          <label htmlFor="d-ready" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                            {lang === 'as' ? 'পৰিৱৰ্তনৰ বাবে প্ৰস্তুতি' : 'Implementation readiness'} ({answers.readinessScore}/5)
                          </label>
                          <input
                            id="d-ready"
                            type="range"
                            min={1}
                            max={5}
                            step={1}
                            value={answers.readinessScore}
                            onChange={(e) => setField('readinessScore', Number(e.target.value))}
                            className="w-full accent-[#2B4C7E] mt-2 cursor-pointer"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <p className="text-[13.5px] font-semibold text-[#161F2E]">{c.fields.timeline}</p>
                          <div className="flex flex-wrap gap-2">
                            {c.options.timelines.map((o) => (
                              <button
                                key={o.value}
                                type="button"
                                onClick={() => setField('timeline', o.value)}
                                className={chipCls(answers.timeline === o.value)}
                              >
                                {o.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <p className="text-[13.5px] font-semibold text-[#161F2E]">{c.fields.preferredContact}</p>
                          <div className="flex flex-wrap gap-2">
                            {c.options.contactMethods.map((o) => (
                              <button
                                key={o.value}
                                type="button"
                                onClick={() => setField('preferredContact', o.value)}
                                className={chipCls(answers.preferredContact === o.value)}
                              >
                                {o.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Privacy & Consent */}
                      <label className="flex items-start gap-3 p-4 rounded-xl bg-[#EBF0F5] border border-[#DCE3EC] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={answers.consentAccepted}
                          onChange={(e) => setField('consentAccepted', e.target.checked)}
                          className="mt-1 w-4 h-4 accent-[#2B4C7E] shrink-0"
                        />
                        <span className="text-[13px] leading-relaxed text-[#4A5568]">
                          <strong className="text-[#161F2E] inline-flex items-center gap-1 mr-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#2B4C7E]" />
                            {c.privacyTitle}:
                          </strong>
                          {u.consentLabel}
                        </span>
                      </label>
                      {errors.consent && <p className="text-[12px] text-[#B8533A]">{errors.consent}</p>}

                      {/* Final Submit Row */}
                      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                        <div className="text-[12.5px] text-[#4A5568]">
                          {answers.painPoints.length > 0 && (
                            <span>
                              {answers.painPoints.map((p) => labelPainPoint(p, lang)).slice(0, 2).join(' · ')}
                              {answers.existingToolTypes.length > 0 &&
                                ` · ${answers.existingToolTypes.map((t) => labelTool(t, lang)).slice(0, 2).join(', ')}`}
                            </span>
                          )}
                        </div>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-[#2B4C7E] hover:bg-[#1F3A63] text-white text-[15px] font-semibold disabled:opacity-60 transition-colors"
                        >
                          {submitting ? u.submittingBtn : u.submitBtn}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </section>
                  </form>
                )}
              </div>

              {/* Desktop Sticky Live Business Mind Map Rail */}
              <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-36">
                <BusinessMindMap
                  answers={answers}
                  onSelectStage={jumpToStage}
                  title={u.mapTitle}
                  footer={u.mapFooter}
                />
              </aside>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Floating "View Business Map" Button & Sheet */}
      {!submitResult && (
        <>
          <div className="lg:hidden fixed bottom-4 right-4 z-40">
            <button
              type="button"
              onClick={() => setMobileMapOpen(true)}
              className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[#141D2E] text-white text-[13px] font-semibold shadow-[0_8px_24px_rgba(20,29,46,0.3)]"
            >
              <GitBranch className="w-4 h-4 text-[#A8CAF0]" aria-hidden="true" />
              <span>{u.viewMapMobile}</span>
            </button>
          </div>

          <AnimatePresence>
            {mobileMapOpen && (
              <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-[#141D2E]/50">
                <motion.div
                  initial={prefersReduced ? false : { y: '100%' }}
                  animate={{ y: 0 }}
                  exit={prefersReduced ? undefined : { y: '100%' }}
                  transition={{ duration: 0.24, ease: AJASIPO_MOTION.ease }}
                  className="bg-[#F4F6F9] rounded-t-2xl p-4 max-h-[82vh] overflow-y-auto space-y-3"
                >
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[14px] font-semibold text-[#161F2E]">{u.mapTitle}</span>
                    <button
                      type="button"
                      onClick={() => setMobileMapOpen(false)}
                      aria-label={u.hideMapMobile}
                      className="w-8 h-8 rounded-full bg-white border border-[#DCE3EC] flex items-center justify-center text-[#161F2E]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <BusinessMindMap
                    answers={answers}
                    onSelectStage={jumpToStage}
                    compact
                    title={u.mapTitle}
                    footer={u.mapFooter}
                  />
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
};
