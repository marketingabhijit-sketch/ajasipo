import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  Mail,
  Mic,
  RotateCcw,
  Share2,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SURVEY_COPY } from '../i18n/survey';
import { STUDIO_CONTACT_EMAIL } from '../data';
import { isBackendConfigured, submitDiscoveryInquiry, SubmitResult } from '../lib/backend';
import { AjasipoMark, AjasipoWordmark } from '../components/AjasipoMark';
import { LanguageToggle } from '../components/LanguageToggle';
import { RecordedVoiceNote, VoiceNoteRecorder } from '../components/VoiceNoteRecorder';
import { EMPTY_SURVEY_ANSWERS, SurveyAnswers } from './types';

const DRAFT_KEY = 'ajasipo:discovery_draft_v2';

const readDraft = (): SurveyAnswers => {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return EMPTY_SURVEY_ANSWERS;
    const parsed = JSON.parse(raw) as Partial<SurveyAnswers>;
    return { ...EMPTY_SURVEY_ANSWERS, ...parsed };
  } catch {
    return EMPTY_SURVEY_ANSWERS;
  }
};

const QUICK_COPY = {
  en: {
    badge: 'Takes under 1 minute · Voice or text',
    pageTitle: 'Tell us what slows your business down.',
    intro: 'Share a few quick details and record a short voice note (or type a line). No long forms.',
    stepOf: (cur: number, total: number) => `Step ${cur} of ${total}`,
    steps: [
      { id: 'about', shortTitle: 'Your Business', title: 'Who should we reply to?', subtitle: 'Just the basics so we know who we are speaking with.' },
      { id: 'problem', shortTitle: 'Your Problem', title: 'What takes too much time?', subtitle: 'Speak a quick voice note, tap what applies, or write a line below.' },
      { id: 'send', shortTitle: 'Review & Send', title: 'Almost done — send your note', subtitle: 'Optional context helps us prepare before calling you back.' },
    ],
    needOneProblem: 'Please record a voice note, select at least one problem above, or write a short line.',
    orTap: 'Or tap what sounds familiar',
    orWrite: 'Or write a quick line',
    writePh: 'Example: Bills get lost on WhatsApp, hard to track site expenses and payments…',
    voiceAttached: 'Voice note attached',
    noVoiceNote: 'No voice note recorded',
    optionalLabel: 'Optional',
    backBtn: 'Back',
    continueBtn: 'Continue',
    submitBtn: 'Send Brief',
    submittingBtn: 'Sending…',
    editBtn: 'Edit',
    reviewHeading: 'Summary before sending',
    voiceSavedBadge: 'Voice note uploaded securely',
    voiceNotSavedNote: 'Your text brief was saved, though the audio clip could not upload. We will ask about it when we connect.',
    phoneHint: 'WhatsApp or calling number',
    emailLabel: 'Email',
    emailPhoneLabel: 'Email / Phone',
    voiceNoteLabel: 'Voice Note',
  },
  as: {
    badge: '১ মিনিটতকৈ কম সময় · ভইচ বা লিখিত',
    pageTitle: 'আপোনাৰ ব্যৱসায়ত কিহে সময় নষ্ট কৰে আমাক কওক।',
    intro: 'কেইটামান সহজ তথ্য দিয়ক আৰু এটা চুটি ভইচ নোট ৰেকৰ্ড কৰক (বা দুটা শাৰী লিখক)। দীঘলীয়া প্ৰ-পত্ৰ নহয়।',
    stepOf: (cur: number, total: number) => `ধাপ ${cur} / ${total}`,
    steps: [
      { id: 'about', shortTitle: 'আপোনাৰ ব্যৱসায়', title: 'আমি কাৰ সৈতে যোগাযোগ কৰিম?', subtitle: 'কেৱল মূল তথ্যকেইটা যাতে আমি আপোনাৰ ব্যৱসায় বুজিব পাৰোঁ।' },
      { id: 'problem', shortTitle: 'আপোনাৰ সমস্যা', title: 'কোনটো কামত বেছি সময় লাগে?', subtitle: 'এটা চুটি ভইচ নোট ৰেকৰ্ড কৰক, বিকল্প নিৰ্বাচন কৰক বা তলত লিখক।' },
      { id: 'send', shortTitle: 'পৰীক্ষা আৰু পঠাওক', title: 'প্ৰায় সম্পূৰ্ণ — এতিয়া পঠাওক', subtitle: 'তলৰ ঐচ্ছিক তথ্যই আমাক কল কৰাৰ আগতে ভালকৈ সাজু হ’বলৈ সহায় কৰিব।' },
    ],
    needOneProblem: 'অনুগ্ৰহ কৰি এটা ভইচ নোট ৰেকৰ্ড কৰক, ওপৰৰ কোনো এটা সমস্যা নিৰ্বাচন কৰক বা দুটা শাৰী লিখক।',
    orTap: 'বা তলৰ পৰা নিৰ্বাচন কৰক',
    orWrite: 'বা চমুকৈ লিখক',
    writePh: 'উদাহৰণ: WhatsApp-ত বিল হেৰাই যায়, ছাইটৰ খৰচ আৰু পেমেণ্টৰ হিচাপ ৰখা কঠিন…',
    voiceAttached: 'ভইচ নোট সংযুক্ত আছে',
    noVoiceNote: 'কোনো ভইচ নোট দিয়া হোৱা নাই',
    optionalLabel: 'ঐচ্ছিক',
    backBtn: 'পাছলৈ',
    continueBtn: 'আগবাঢ়ক',
    submitBtn: 'প্ৰ-পত্ৰ পঠাওক',
    submittingBtn: 'পঠাই থকা হৈছে…',
    editBtn: 'সলনি কৰক',
    reviewHeading: 'পঠোৱাৰ আগতে চমু সাৰাংশ',
    voiceSavedBadge: 'ভইচ নোট সুৰক্ষিতভাৱে সংৰক্ষিত হ’ল',
    voiceNotSavedNote: 'আপোনাৰ লিখিত তথ্য সংৰক্ষিত হৈছে, কিন্তু অডিঅ’ ক্লিপটো আপলোড নহ’ল। কথা পাতোঁতে আমি সেই বিষয়ে সুধিম।',
    phoneHint: 'হোৱাটছএপ বা কলিং নম্বৰ',
    emailLabel: 'ইমেইল',
    emailPhoneLabel: 'ইমেইল / ফোন',
    voiceNoteLabel: 'ভইচ নোট',
  },
} as const;

export const DiscoverySurvey: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
  const { lang } = useLanguage();
  const c = SURVEY_COPY[lang];
  const q = QUICK_COPY[lang];
  const totalSteps = q.steps.length; // Fast 3-step survey!

  const [answers, setAnswers] = useState<SurveyAnswers>(readDraft);
  const [step, setStep] = useState<number>(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitResult, setSubmitResult] = useState<SubmitResult | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [voiceNote, setVoiceNote] = useState<RecordedVoiceNote | null>(null);

  useEffect(() => {
    document.title = c.metaTitle;
  }, [c.metaTitle]);

  useEffect(() => {
    if (submitResult?.mode === 'stored') return;
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(answers));
    } catch {
      // ignore storage quota
    }
  }, [answers, submitResult]);

  const setField = <K extends keyof SurveyAnswers>(key: K, value: SurveyAnswers[K]) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const togglePainPoint = (val: string) => {
    setAnswers((prev) => {
      const list = prev.painPoints;
      const next = list.includes(val) ? list.filter((x) => x !== val) : [...list, val];
      return { ...prev, painPoints: next };
    });
    if (errors.biggestProblem) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.biggestProblem;
        return next;
      });
    }
  };

  const labelFor = (opts: readonly { value: string; label: string }[], value: string) =>
    opts.find((o) => o.value === value)?.label ?? value;

  const labelsFor = (opts: readonly { value: string; label: string }[], values: string[]) =>
    values.map((v) => labelFor(opts, v)).join(', ');

  const validateStep = (idx: number): boolean => {
    const next: Record<string, string> = {};
    if (idx === 0) {
      if (!answers.fullName.trim()) next.fullName = c.errors.required;
      if (!answers.businessName.trim()) next.businessName = c.errors.required;
      if (!answers.industry.trim()) next.industry = c.errors.selectOne;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email.trim())) next.email = c.errors.invalidEmail;
    }
    if (idx === 1) {
      if (!voiceNote && answers.painPoints.length === 0 && !answers.biggestProblem.trim()) {
        next.biggestProblem = q.needOneProblem;
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, totalSteps - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buildSummaryText = useMemo(() => {
    const lines: string[] = [
      `AJASIPO — Quick Business Brief`,
      submitResult?.submissionCode ? `${c.confirm.refLabel}: ${submitResult.submissionCode}` : '',
      `Language: ${lang === 'as' ? 'Assamese (অসমীয়া)' : 'English'}`,
      '',
      `${c.fields.fullName}: ${answers.fullName || '—'}`,
      `${c.fields.businessName}: ${answers.businessName || '—'}`,
      `${c.fields.industry}: ${answers.industry ? labelFor(c.options.industries, answers.industry) : '—'}`,
      answers.location ? `${c.fields.location}: ${answers.location}` : '',
      `${c.fields.email}: ${answers.email || '—'}`,
      answers.phone ? `${c.fields.phone}: ${answers.phone}` : '',
      '',
      voiceNote ? `Voice Note: ${voiceNote.durationSec}s attached` : '',
      answers.painPoints.length ? `Problems: ${labelsFor(c.options.painPoints, answers.painPoints)}` : '',
      answers.biggestProblem ? `Details: ${answers.biggestProblem}` : '',
      '',
      answers.teamSize ? `${c.fields.teamSize}: ${labelFor(c.options.teamSizes, answers.teamSize)}` : '',
      answers.timeline ? `${c.fields.timeline}: ${labelFor(c.options.timelines, answers.timeline)}` : '',
      answers.preferredContact ? `${c.fields.preferredContact}: ${labelFor(c.options.contactMethods, answers.preferredContact)}` : '',
    ];
    return lines.filter((l, i, arr) => l !== '' || arr[i - 1] !== '').join('\n');
  }, [answers, c, lang, submitResult, voiceNote]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < totalSteps - 1) {
      goNext();
      return;
    }
    if (!validateStep(0)) {
      setStep(0);
      return;
    }
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    setSubmitError('');
    setSubmitting(true);

    // Ensure primary_problem stays populated in admin table even when user only tapped chips or recorded audio
    const enrichedAnswers: SurveyAnswers = {
      ...answers,
      biggestProblem:
        answers.biggestProblem.trim() ||
        (answers.painPoints.length > 0
          ? labelsFor(c.options.painPoints, answers.painPoints)
          : voiceNote
            ? `Voice note attached (${voiceNote.durationSec}s)`
            : ''),
    };

    try {
      const res = await submitDiscoveryInquiry({
        language: lang,
        answers: enrichedAnswers,
        honeypot,
        sourcePath: `/start?lang=${lang}`,
        voiceNote: voiceNote
          ? {
              blob: voiceNote.blob,
              mimeType: voiceNote.mimeType,
              durationSec: voiceNote.durationSec,
            }
          : null,
      });
      setSubmitResult(res);
      if (res.mode === 'stored') {
        if (voiceNote?.previewUrl) URL.revokeObjectURL(voiceNote.previewUrl);
        setVoiceNote(null);
        try {
          window.localStorage.removeItem(DRAFT_KEY);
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

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/start?lang=${lang}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: q.pageTitle, text: q.intro, url: shareUrl });
        return;
      }
    } catch {
      // fall through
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
        ? JSON.stringify({ language: lang, submittedAt: new Date().toISOString(), answers }, null, 2)
        : buildSummaryText;
    const blob = new Blob([content], { type: ext === 'json' ? 'application/json' : 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ajasipo-brief-${(answers.businessName || 'note').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    if (!window.confirm(c.resetConfirm)) return;
    if (voiceNote?.previewUrl) URL.revokeObjectURL(voiceNote.previewUrl);
    setVoiceNote(null);
    setAnswers(EMPTY_SURVEY_ANSWERS);
    setStep(0);
    setErrors({});
    setSubmitResult(null);
    try {
      window.localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
  };

  const inputCls = (err?: string) =>
    `w-full bg-white border rounded-xl px-4 py-3 text-[15px] text-[#161F2E] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 transition-colors ${
      err
        ? 'border-red-500 focus:ring-red-200'
        : 'border-[#C5D0DF] focus:border-[#2B4C7E] focus:ring-[#2B4C7E]/15'
    }`;

  const chipCls = (active: boolean) =>
    `px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium border transition-colors text-left leading-snug ${
      active
        ? 'bg-[#2B4C7E] text-white border-[#2B4C7E]'
        : 'bg-white text-[#161F2E] border-[#DCE3EC] hover:border-[#2B4C7E]'
    }`;

  const activeStage = q.steps[step];
  const progressPct = ((step + 1) / totalSteps) * 100;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F4F6F9] text-[#161F2E] flex flex-col">
      {/* Compact Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE3EC]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#4A5568] hover:text-[#161F2E] transition-colors shrink-0"
              aria-label={c.backHome}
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
              aria-label={c.shareBtn}
              className="inline-flex items-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-full border border-[#DCE3EC] bg-white text-[12px] font-medium text-[#161F2E] hover:border-[#2B4C7E] transition-colors shrink-0"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-[#2A6F5B]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? (lang === 'as' ? 'কপি হ’ল' : 'Copied') : lang === 'as' ? 'শ্বেয়াৰ' : 'Share'}</span>
            </button>
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[700px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {submitResult ? (
          <div className="space-y-7 animate-fade-in">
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

              <h1 className="font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em] leading-tight text-[#161F2E]">
                {submitResult.mode === 'stored' ? c.confirm.storedTitle : c.confirm.unconfiguredTitle}
              </h1>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#4A5568]">
                {submitResult.mode === 'stored' ? c.confirm.storedSubtitle : c.confirm.unconfiguredSubtitle}
              </p>

              {submitResult.mode === 'stored' && (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#F4F6F9] border border-[#DCE3EC]">
                  {submitResult.submissionCode && (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                        {c.confirm.refLabel}
                      </p>
                      <p className="font-mono text-[17px] font-semibold text-[#2B4C7E] mt-0.5">
                        {submitResult.submissionCode}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                      {c.confirm.dateLabel}
                    </p>
                    <p className="text-[14px] font-medium text-[#161F2E] mt-1">
                      {new Date(submitResult.receivedAt ?? Date.now()).toLocaleString(lang === 'as' ? 'as-IN' : 'en-IN')}
                    </p>
                  </div>
                </div>
              )}

              {submitResult.mode === 'stored' && submitResult.voiceNoteSaved && (
                <p className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E8F3EF] border border-[#BBD8CF] text-[12.5px] font-semibold text-[#2A6F5B]">
                  <Mic className="w-3.5 h-3.5" />
                  {q.voiceSavedBadge}
                </p>
              )}

              {submitResult.mode === 'stored' && !submitResult.voiceNoteSaved && voiceNote && (
                <p className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-[13px] text-amber-900">
                  {q.voiceNotSavedNote}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-2.5">
                {submitResult.mode === 'unconfigured' && (
                  <a
                    href={`mailto:${STUDIO_CONTACT_EMAIL}?subject=${encodeURIComponent(
                      `AJASIPO Brief — ${answers.businessName || answers.fullName}`
                    )}&body=${encodeURIComponent(buildSummaryText)}`}
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#2B4C7E] text-white text-[14px] font-semibold hover:bg-[#1F3A63] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {c.confirm.emailFallbackBtn}
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#2B4C7E] text-white text-[14px] font-semibold hover:bg-[#1F3A63] transition-colors"
                >
                  {copiedBrief ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedBrief ? c.confirm.copiedBtn : c.confirm.copyBtn}
                </button>

                <button
                  type="button"
                  onClick={() => handleDownload('txt')}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[#DCE3EC] bg-white text-[#161F2E] text-[14px] font-medium hover:border-[#2B4C7E] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  {c.confirm.downloadBtn}
                </button>
              </div>
            </div>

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
                onClick={() => {
                  if (voiceNote?.previewUrl) URL.revokeObjectURL(voiceNote.previewUrl);
                  setVoiceNote(null);
                  setSubmitResult(null);
                  setAnswers(EMPTY_SURVEY_ANSWERS);
                  setStep(0);
                }}
                className="text-[14px] font-medium text-[#2B4C7E] hover:underline"
              >
                {c.confirm.startNewBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Compact Header */}
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-[#2A6F5B] font-semibold">
                <Mic className="w-3.5 h-3.5" />
                {q.badge}
              </div>
              <h1
                className={`font-display font-semibold tracking-[-0.025em] text-[#161F2E] ${
                  lang === 'as' ? 'text-[26px] sm:text-[34px] leading-[1.32]' : 'text-[28px] sm:text-[38px] leading-[1.12]'
                }`}
              >
                {q.pageTitle}
              </h1>
              <p className="text-[15px] leading-relaxed text-[#4A5568]">{q.intro}</p>
            </div>

            {/* Clean 3-Step Progress Bar */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[12px] font-mono text-[#64748B]">
                <span className="text-[#161F2E] font-semibold">{q.stepOf(step + 1, totalSteps)}</span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 hover:text-red-700 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  {c.resetDraft}
                </button>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#DCE3EC] overflow-hidden">
                <div
                  className="h-full bg-[#2B4C7E] transition-all duration-300 ease-out rounded-full"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {q.steps.map((s, idx) => {
                  const active = idx === step;
                  const past = idx < step;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        if (idx <= step || validateStep(step)) setStep(idx);
                      }}
                      className={`py-2 px-2 rounded-xl text-[12px] font-semibold text-center border transition-colors truncate ${
                        active
                          ? 'bg-[#2B4C7E] text-white border-[#2B4C7E]'
                          : past
                            ? 'bg-[#EBF0F7] text-[#2B4C7E] border-[#C5D0DF]'
                            : 'bg-white text-[#64748B] border-[#DCE3EC] hover:text-[#161F2E]'
                      }`}
                    >
                      {idx + 1}. {s.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Step Card */}
            <div className="rounded-2xl bg-white border border-[#DCE3EC] p-5 sm:p-8 space-y-6 animate-fade-in">
              <div className="space-y-1 border-b border-[#EBF0F5] pb-4">
                <h2 className="font-display text-[21px] sm:text-[24px] font-semibold text-[#161F2E]">
                  {activeStage.title}
                </h2>
                <p className="text-[14px] text-[#4A5568]">{activeStage.subtitle}</p>
              </div>

              {Object.keys(errors).length > 0 && (
                <div className="flex items-start gap-2 p-3.5 rounded-xl bg-red-50 border border-red-200 text-[13px] text-red-800">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errors.biggestProblem || c.errors.fixAbove}</span>
                </div>
              )}

              {/* Hidden Honeypot Anti-Spam */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="aj-hp-website">Website</label>
                <input
                  id="aj-hp-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* ── STEP 1: YOUR BUSINESS ────────────────────────────── */}
              {step === 0 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="s-name" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                        {c.fields.fullName} *
                      </label>
                      <input
                        id="s-name"
                        type="text"
                        value={answers.fullName}
                        onChange={(e) => setField('fullName', e.target.value)}
                        placeholder={c.fields.fullNamePh}
                        className={inputCls(errors.fullName)}
                      />
                      {errors.fullName && <p className="mt-1 text-[12px] text-red-700">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="s-biz" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                        {c.fields.businessName} *
                      </label>
                      <input
                        id="s-biz"
                        type="text"
                        value={answers.businessName}
                        onChange={(e) => setField('businessName', e.target.value)}
                        placeholder={c.fields.businessNamePh}
                        className={inputCls(errors.businessName)}
                      />
                      {errors.businessName && <p className="mt-1 text-[12px] text-red-700">{errors.businessName}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="s-industry" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                        {c.fields.industry} *
                      </label>
                      <select
                        id="s-industry"
                        value={answers.industry}
                        onChange={(e) => setField('industry', e.target.value)}
                        className={inputCls(errors.industry)}
                      >
                        <option value="">{c.fields.industryPh}</option>
                        {c.options.industries.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                      {errors.industry && <p className="mt-1 text-[12px] text-red-700">{errors.industry}</p>}
                    </div>

                    <div>
                      <label htmlFor="s-loc" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                        {c.fields.location}{' '}
                        <span className="font-normal text-[#64748B]">({q.optionalLabel})</span>
                      </label>
                      <input
                        id="s-loc"
                        type="text"
                        value={answers.location}
                        onChange={(e) => setField('location', e.target.value)}
                        placeholder={c.fields.locationPh}
                        className={inputCls()}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="s-email" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                        {q.emailLabel} *
                      </label>
                      <input
                        id="s-email"
                        type="email"
                        value={answers.email}
                        onChange={(e) => setField('email', e.target.value)}
                        placeholder={c.fields.emailPh}
                        className={inputCls(errors.email)}
                      />
                      {errors.email && <p className="mt-1 text-[12px] text-red-700">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="s-phone" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                        {q.phoneHint}{' '}
                        <span className="font-normal text-[#64748B]">({q.optionalLabel})</span>
                      </label>
                      <input
                        id="s-phone"
                        type="tel"
                        value={answers.phone}
                        onChange={(e) => setField('phone', e.target.value)}
                        placeholder={c.fields.phonePh}
                        className={inputCls()}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ── STEP 2: VOICE NOTE FRONT & CENTER + QUICK CHIPS ──── */}
              {step === 1 && (
                <div className="space-y-6">
                  <VoiceNoteRecorder
                    value={voiceNote}
                    onChange={(note) => {
                      setVoiceNote(note);
                      if (note && errors.biggestProblem) {
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.biggestProblem;
                          return next;
                        });
                      }
                    }}
                    disabled={submitting}
                  />

                  <div className="space-y-2.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-[13.5px] font-semibold text-[#161F2E]">{q.orTap}</p>
                      <span className="text-[12px] text-[#64748B]">{c.multiHint}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {c.options.painPoints.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          aria-pressed={answers.painPoints.includes(o.value)}
                          onClick={() => togglePainPoint(o.value)}
                          className={chipCls(answers.painPoints.includes(o.value))}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="s-bprob" className="block text-[13.5px] font-semibold text-[#161F2E] mb-1.5">
                      {q.orWrite}{' '}
                      <span className="font-normal text-[#64748B]">({q.optionalLabel})</span>
                    </label>
                    <textarea
                      id="s-bprob"
                      rows={3}
                      value={answers.biggestProblem}
                      onChange={(e) => setField('biggestProblem', e.target.value)}
                      placeholder={q.writePh}
                      className={inputCls(errors.biggestProblem)}
                    />
                  </div>
                </div>
              )}

              {/* ── STEP 3: QUICK OPTIONAL CONTEXT & SEND ────────────── */}
              {step === 2 && (
                <div className="space-y-6">
                  {submitError && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-[13.5px] text-red-800 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {submitError}
                    </div>
                  )}

                  {!isBackendConfigured() && (
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[13px] text-amber-900 leading-relaxed">
                      <strong>{c.confirm.unconfiguredTitle}.</strong> {c.confirm.unconfiguredSubtitle}
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#161F2E] mb-2">
                        {c.fields.teamSize}{' '}
                        <span className="font-normal text-[#64748B]">({q.optionalLabel})</span>
                      </p>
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
                      <p className="text-[13.5px] font-semibold text-[#161F2E] mb-2">
                        {c.fields.timeline}{' '}
                        <span className="font-normal text-[#64748B]">({q.optionalLabel})</span>
                      </p>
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

                    <div>
                      <p className="text-[13.5px] font-semibold text-[#161F2E] mb-2">
                        {c.fields.preferredContact}{' '}
                        <span className="font-normal text-[#64748B]">({q.optionalLabel})</span>
                      </p>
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

                  {/* Compact Summary Card */}
                  <div className="rounded-xl bg-[#F4F6F9] border border-[#DCE3EC] p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-[#DCE3EC] pb-2">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] font-semibold">
                        {q.reviewHeading}
                      </p>
                      <div className="flex items-center gap-3 text-[12.5px] font-medium text-[#2B4C7E]">
                        <button type="button" onClick={() => setStep(0)} className="hover:underline">
                          1. {q.editBtn}
                        </button>
                        <button type="button" onClick={() => setStep(1)} className="hover:underline">
                          2. {q.editBtn}
                        </button>
                      </div>
                    </div>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-[13.5px]">
                      <div>
                        <dt className="text-[11.5px] text-[#64748B]">{c.fields.fullName}</dt>
                        <dd className="text-[#161F2E] font-medium">{answers.fullName || '—'}</dd>
                      </div>
                      <div>
                        <dt className="text-[11.5px] text-[#64748B]">{c.fields.businessName}</dt>
                        <dd className="text-[#161F2E] font-medium">{answers.businessName || '—'}</dd>
                      </div>
                      <div>
                        <dt className="text-[11.5px] text-[#64748B]">{q.emailPhoneLabel}</dt>
                        <dd className="text-[#161F2E] break-words">
                          {answers.email}
                          {answers.phone ? ` · ${answers.phone}` : ''}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11.5px] text-[#64748B]">{q.voiceNoteLabel}</dt>
                        <dd className={voiceNote ? 'text-[#2A6F5B] font-semibold inline-flex items-center gap-1' : 'text-[#64748B]'}>
                          {voiceNote ? (
                            <>
                              <Mic className="w-3.5 h-3.5" />
                              {q.voiceAttached} ({voiceNote.durationSec}s)
                            </>
                          ) : (
                            q.noVoiceNote
                          )}
                        </dd>
                      </div>
                    </dl>
                    {(answers.painPoints.length > 0 || answers.biggestProblem.trim()) && (
                      <div className="pt-2 border-t border-[#DCE3EC] text-[13.5px]">
                        <p className="text-[11.5px] text-[#64748B] mb-0.5">{q.steps[1].shortTitle}</p>
                        {answers.painPoints.length > 0 && (
                          <p className="text-[#161F2E]">{labelsFor(c.options.painPoints, answers.painPoints)}</p>
                        )}
                        {answers.biggestProblem.trim() && (
                          <p className="text-[#4A5568] mt-1">{answers.biggestProblem}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Privacy Note */}
                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#EBF0F5] border border-[#DCE3EC] text-[12.5px] text-[#4A5568]">
                    <ShieldCheck className="w-4 h-4 text-[#2B4C7E] shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong className="text-[#161F2E]">{c.privacyTitle}:</strong> {c.privacyText}
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="pt-4 border-t border-[#EBF0F5] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={step === 0}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[#DCE3EC] bg-white text-[14px] font-medium text-[#161F2E] hover:border-[#2B4C7E] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {q.backBtn}
                </button>

                {step < totalSteps - 1 ? (
                  <button
                    key="btn-next"
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#2B4C7E] text-white text-[14px] font-semibold hover:bg-[#1F3A63] transition-colors"
                  >
                    {q.continueBtn}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    key="btn-submit"
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[#2B4C7E] text-white text-[14.5px] font-semibold hover:bg-[#1F3A63] disabled:opacity-60 transition-colors"
                  >
                    {submitting ? q.submittingBtn : q.submitBtn}
                    <Check className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};
