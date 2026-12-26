import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  Mail,
  Share2,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  RotateCcw,
  Lightbulb,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SURVEY_COPY } from '../i18n/survey';
import { STUDIO_CONTACT_EMAIL } from '../data';
import { isBackendConfigured, submitDiscoveryInquiry, SubmitResult } from '../lib/backend';
import { AjasipoMark, AjasipoWordmark } from '../components/AjasipoMark';
import { LanguageToggle } from '../components/LanguageToggle';
import { RecordedVoiceNote, VoiceNoteRecorder } from '../components/VoiceNoteRecorder';
import { EMPTY_SURVEY_ANSWERS, SurveyAnswers } from './types';

const DRAFT_KEY = 'ajasipo:discovery_draft_v1';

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

export const DiscoverySurvey: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
  const { lang } = useLanguage();
  const c = SURVEY_COPY[lang];
  const totalStages = c.stages.length; // 7 stages + Review = 8

  const [answers, setAnswers] = useState<SurveyAnswers>(readDraft);
  const [step, setStep] = useState<number>(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitResult, setSubmitResult] = useState<SubmitResult | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedLangLink, setCopiedLangLink] = useState<'en' | 'as' | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [voiceNote, setVoiceNote] = useState<RecordedVoiceNote | null>(null);

  // Dynamic document metadata for bilingual /start route
  useEffect(() => {
    document.title = c.metaTitle;
  }, [c.metaTitle]);

  // Persist answers immediately across reloads & language switches
  useEffect(() => {
    if (submitResult?.mode === 'stored') return;
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(answers));
    } catch {
      // ignore storage quota errors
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

  const toggleMulti = (key: 'departments' | 'painPoints' | 'existingToolTypes' | 'solutions', val: string) => {
    setAnswers((prev) => {
      const list = prev[key];
      const next = list.includes(val) ? list.filter((x) => x !== val) : [...list, val];
      return { ...prev, [key]: next };
    });
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const labelFor = (opts: { value: string; label: string }[], value: string) =>
    opts.find((o) => o.value === value)?.label ?? value;

  const labelsFor = (opts: { value: string; label: string }[], values: string[]) =>
    values.map((v) => labelFor(opts, v)).join(', ');

  // Conditional follow-up triggers based on Stage 5 selections
  const showAI = answers.solutions.includes('ai_assistant');
  const showApp =
    answers.solutions.includes('custom_internal') ||
    answers.solutions.includes('operations_platform') ||
    answers.solutions.includes('inventory_procurement') ||
    answers.solutions.includes('finance_workflow');
  const showAuto = answers.solutions.includes('automation');
  const showMobile = answers.solutions.includes('mobile_app');
  const showSaaS = answers.solutions.includes('new_saas');
  const hasConditional = showAI || showApp || showAuto || showMobile || showSaaS;

  const validateStage = (idx: number): boolean => {
    const next: Record<string, string> = {};
    if (idx === 0) {
      if (!answers.fullName.trim()) next.fullName = c.errors.required;
      if (!answers.businessName.trim()) next.businessName = c.errors.required;
      if (!answers.industry.trim()) next.industry = c.errors.selectOne;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email.trim())) next.email = c.errors.invalidEmail;
    }
    if (idx === 2) {
      if (answers.painPoints.length === 0 && !answers.biggestProblem.trim()) {
        next.biggestProblem = c.errors.required;
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (!validateStage(step)) return;
    setStep((s) => Math.min(s + 1, totalStages - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToStage = (idx: number) => {
    setErrors({});
    setStep(idx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buildSummaryText = useMemo(() => {
    const lines: string[] = [
      `AJASIPO — ${c.pageTitle}`,
      submitResult?.submissionCode ? `${c.confirm.refLabel}: ${submitResult.submissionCode}` : '',
      `Language: ${lang === 'as' ? 'Assamese (অসমীয়া)' : 'English'}`,
      '',
      `--- ${c.stages[0].title} ---`,
      `${c.fields.fullName}: ${answers.fullName || '—'}`,
      `${c.fields.businessName}: ${answers.businessName || '—'}`,
      `${c.fields.industry}: ${answers.industry ? labelFor(c.options.industries, answers.industry) : '—'}`,
      answers.location ? `${c.fields.location}: ${answers.location}` : '',
      answers.role ? `${c.fields.role}: ${answers.role}` : '',
      `${c.fields.email}: ${answers.email || '—'}`,
      answers.phone ? `${c.fields.phone}: ${answers.phone}` : '',
      '',
      `--- ${c.stages[1].title} ---`,
      answers.businessSummary ? `${c.fields.businessSummary}: ${answers.businessSummary}` : '',
      answers.teamSize ? `${c.fields.teamSize}: ${labelFor(c.options.teamSizes, answers.teamSize)}` : '',
      answers.currentManagement ? `${c.fields.currentManagement}: ${answers.currentManagement}` : '',
      answers.departments.length ? `${c.fields.departments}: ${labelsFor(c.options.departments, answers.departments)}` : '',
      '',
      `--- ${c.stages[2].title} ---`,
      answers.painPoints.length ? `${c.fields.painPoints}: ${labelsFor(c.options.painPoints, answers.painPoints)}` : '',
      answers.biggestProblem ? `${c.fields.biggestProblem}: ${answers.biggestProblem}` : '',
      answers.frequency ? `${c.fields.frequency}: ${labelFor(c.options.frequencies, answers.frequency)}` : '',
      answers.whoAffected ? `${c.fields.whoAffected}: ${answers.whoAffected}` : '',
      answers.unresolvedImpact ? `${c.fields.unresolvedImpact}: ${answers.unresolvedImpact}` : '',
      '',
      `--- ${c.stages[3].title} ---`,
      answers.existingToolTypes.length ? `${c.fields.existingToolTypes}: ${labelsFor(c.options.existingToolTypes, answers.existingToolTypes)}` : '',
      answers.toolsUsed ? `${c.fields.toolsUsed}: ${answers.toolsUsed}` : '',
      answers.toolFeedback ? `${c.fields.toolFeedback}: ${answers.toolFeedback}` : '',
      answers.needsIntegration ? `${c.fields.needsIntegration}: ${labelFor(c.options.yesNoUnsure, answers.needsIntegration)}` : '',
      answers.integrationSystems ? `${c.fields.integrationSystems}: ${answers.integrationSystems}` : '',
      '',
      `--- ${c.stages[4].title} ---`,
      answers.solutions.length ? `${c.fields.solutions}: ${labelsFor(c.options.solutions, answers.solutions)}` : '',
      answers.solutionGoal ? `${c.fields.solutionGoal}: ${answers.solutionGoal}` : '',
      answers.targetUsers ? `${c.fields.targetUsers}: ${answers.targetUsers}` : '',
      answers.platformPreference ? `${c.fields.platformPreference}: ${labelFor(c.options.platforms, answers.platformPreference)}` : '',
      answers.references ? `${c.fields.references}: ${answers.references}` : '',
      answers.aiDecisions ? `${c.fields.aiDecisions}: ${answers.aiDecisions}` : '',
      answers.aiKnowledgeSources ? `${c.fields.aiKnowledgeSources}: ${answers.aiKnowledgeSources}` : '',
      answers.aiDesiredAutomation ? `${c.fields.aiDesiredAutomation}: ${answers.aiDesiredAutomation}` : '',
      answers.appWorkflows ? `${c.fields.appWorkflows}: ${answers.appWorkflows}` : '',
      answers.appRolesApprovals ? `${c.fields.appRolesApprovals}: ${answers.appRolesApprovals}` : '',
      answers.appReporting ? `${c.fields.appReporting}: ${answers.appReporting}` : '',
      answers.autoSystems ? `${c.fields.autoSystems}: ${answers.autoSystems}` : '',
      answers.autoTriggers ? `${c.fields.autoTriggers}: ${answers.autoTriggers}` : '',
      answers.mobileFieldUsers ? `${c.fields.mobileFieldUsers}: ${answers.mobileFieldUsers}` : '',
      answers.mobileConnectivity ? `${c.fields.mobileConnectivity}: ${answers.mobileConnectivity}` : '',
      answers.mobileDevices ? `${c.fields.mobileDevices}: ${answers.mobileDevices}` : '',
      answers.saasCustomers ? `${c.fields.saasCustomers}: ${answers.saasCustomers}` : '',
      answers.saasVision ? `${c.fields.saasVision}: ${answers.saasVision}` : '',
      answers.saasMonetisation ? `${c.fields.saasMonetisation}: ${answers.saasMonetisation}` : '',
      '',
      `--- ${c.stages[5].title} ---`,
      answers.successDefinition ? `${c.fields.successDefinition}: ${answers.successDefinition}` : '',
      answers.fasterSimpler ? `${c.fields.fasterSimpler}: ${answers.fasterSimpler}` : '',
      answers.tasksToAutomate ? `${c.fields.tasksToAutomate}: ${answers.tasksToAutomate}` : '',
      answers.expectedUsers ? `${c.fields.expectedUsers}: ${answers.expectedUsers}` : '',
      answers.importantIntegrations ? `${c.fields.importantIntegrations}: ${answers.importantIntegrations}` : '',
      answers.deploymentModel ? `${c.fields.deploymentModel}: ${labelFor(c.options.deploymentModels, answers.deploymentModel)}` : '',
      '',
      `--- ${c.stages[6].title} ---`,
      answers.timeline ? `${c.fields.timeline}: ${labelFor(c.options.timelines, answers.timeline)}` : '',
      answers.budgetStatus ? `${c.fields.budgetStatus}: ${labelFor(c.options.budgetStatuses, answers.budgetStatus)}` : '',
      answers.budgetRange ? `${c.fields.budgetRange}: ${labelFor(c.options.budgetRanges, answers.budgetRange)}` : '',
      answers.hasTechTeam ? `${c.fields.hasTechTeam}: ${labelFor(c.options.yesNoUnsure, answers.hasTechTeam)}` : '',
      answers.wantsConsultation ? `${c.fields.wantsConsultation}: ${labelFor(c.options.yesNoUnsure, answers.wantsConsultation)}` : '',
      answers.preferredContact ? `${c.fields.preferredContact}: ${labelFor(c.options.contactMethods, answers.preferredContact)}` : '',
      answers.anythingElse ? `${c.fields.anythingElse}: ${answers.anythingElse}` : '',
    ];
    return lines.filter((l, i, arr) => l !== '' || arr[i - 1] !== '').join('\n');
  }, [answers, c, lang, submitResult]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStage(0)) {
      setStep(0);
      return;
    }
    setSubmitError('');
    setSubmitting(true);
    try {
      const res = await submitDiscoveryInquiry({
        language: lang,
        answers,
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

  const handleCopySpecificLink = async (targetLang: 'en' | 'as') => {
    const url = `${window.location.origin}/start?lang=${targetLang}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLangLink(targetLang);
      setTimeout(() => setCopiedLangLink(null), 2200);
    } catch {
      try {
        if (navigator.share) {
          await navigator.share({ title: c.pageTitle, url });
        }
      } catch {
        // ignore
      }
    }
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/start?lang=${lang}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: c.pageTitle, text: c.intro, url: shareUrl });
        return;
      }
    } catch {
      // fall through to clipboard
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
    a.download = `ajasipo-discovery-${(answers.businessName || 'brief').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    if (!window.confirm(c.resetConfirm)) return;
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
    `w-full bg-white border rounded-xl px-4 py-3 text-[15px] text-ajasipo-ink placeholder:text-ajasipo-muted focus:outline-none focus:ring-2 transition-colors ${
      err
        ? 'border-red-500 focus:ring-red-200'
        : 'border-ajasipo-line-strong focus:border-ajasipo-cobalt focus:ring-ajasipo-cobalt/15'
    }`;

  const chipCls = (active: boolean) =>
    `px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium border transition-colors text-left leading-snug ${
      active
        ? 'bg-ajasipo-cobalt text-white border-ajasipo-cobalt shadow-sm'
        : 'bg-white text-ajasipo-ink/90 border-ajasipo-line hover:border-ajasipo-ink/40'
    }`;

  const activeStage = c.stages[step];
  const progressPct = ((step + 1) / totalStages) * 100;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-ajasipo-cream text-ajasipo-ink flex flex-col">
      {/* Compact Sticky Survey Header */}
      <header className="sticky top-0 z-40 bg-ajasipo-cream/95 backdrop-blur-md border-b border-ajasipo-line">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-ajasipo-stone hover:text-ajasipo-ink transition-colors shrink-0"
              aria-label={c.backHome}
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="sm:hidden">
                <AjasipoMark size={24} />
              </span>
              <span className="hidden sm:inline">{c.backHome}</span>
            </button>
            <span className="hidden sm:block h-5 w-[1px] bg-ajasipo-line-strong" />
            <div className="hidden md:block">
              <AjasipoWordmark />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              aria-label={c.shareBtn}
              className="inline-flex items-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-full border border-ajasipo-line bg-white text-[12px] font-medium text-ajasipo-ink hover:border-ajasipo-ink/40 transition-colors shrink-0"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? (lang === 'as' ? 'কপি হ’ল' : 'Copied') : lang === 'as' ? 'শ্বেয়াৰ' : 'Share'}</span>
            </button>
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[820px] w-full mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Confirmation / Honest Fallback State */}
        {submitResult ? (
          <div className="space-y-8 animate-fade-in">
            <div
              className={`rounded-3xl p-6 sm:p-10 border ${
                submitResult.mode === 'stored'
                  ? 'bg-white border-emerald-200'
                  : 'bg-white border-amber-200'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${
                  submitResult.mode === 'stored'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-amber-50 text-amber-700'
                }`}
              >
                {submitResult.mode === 'stored' ? (
                  <Check className="w-6 h-6" />
                ) : (
                  <AlertCircle className="w-6 h-6" />
                )}
              </div>

              <h1 className="font-display text-[30px] sm:text-[38px] font-semibold tracking-[-0.03em] leading-tight text-ajasipo-ink">
                {submitResult.mode === 'stored' ? c.confirm.storedTitle : c.confirm.unconfiguredTitle}
              </h1>
              <p className="mt-3 text-[16px] leading-relaxed text-ajasipo-stone max-w-[60ch]">
                {submitResult.mode === 'stored' ? c.confirm.storedSubtitle : c.confirm.unconfiguredSubtitle}
              </p>

              {submitResult.mode === 'stored' && submitResult.submissionCode && (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-ajasipo-paper border border-ajasipo-line">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ajasipo-muted">
                      {c.confirm.refLabel}
                    </p>
                    <p className="font-mono text-[18px] font-semibold text-ajasipo-cobalt mt-0.5">
                      {submitResult.submissionCode}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ajasipo-muted">
                      {c.confirm.dateLabel}
                    </p>
                    <p className="text-[14px] font-medium text-ajasipo-ink mt-1">
                      {new Date(submitResult.receivedAt ?? Date.now()).toLocaleString(lang === 'as' ? 'as-IN' : 'en-IN')}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                {submitResult.mode === 'unconfigured' && (
                  <a
                    href={`mailto:${STUDIO_CONTACT_EMAIL}?subject=${encodeURIComponent(
                      `AJASIPO Discovery — ${answers.businessName || answers.fullName}`
                    )}&body=${encodeURIComponent(buildSummaryText)}`}
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-ajasipo-cobalt text-white text-[14px] font-medium hover:bg-ajasipo-cobalt-dark transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {c.confirm.emailFallbackBtn}
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[14px] font-medium hover:bg-ajasipo-cobalt transition-colors"
                >
                  {copiedBrief ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedBrief ? c.confirm.copiedBtn : c.confirm.copyBtn}
                </button>

                <button
                  type="button"
                  onClick={() => handleDownload('txt')}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-ajasipo-line-strong bg-white text-ajasipo-ink text-[14px] font-medium hover:border-ajasipo-ink transition-colors"
                >
                  <Download className="w-4 h-4" />
                  {c.confirm.downloadBtn}
                </button>

                {submitResult.mode === 'unconfigured' && (
                  <button
                    type="button"
                    onClick={() => handleDownload('json')}
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-ajasipo-line-strong bg-white text-ajasipo-stone text-[13.5px] font-medium hover:text-ajasipo-ink transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    {c.confirm.downloadJsonBtn}
                  </button>
                )}
              </div>

              {submitResult.mode === 'unconfigured' && (
                <p className="mt-5 text-[12.5px] text-ajasipo-muted border-t border-ajasipo-line pt-4">
                  {c.confirm.setupNote}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ajasipo-stone hover:text-ajasipo-ink"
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
                className="text-[14px] font-medium text-ajasipo-cobalt hover:underline"
              >
                {c.confirm.startNewBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            {/* Survey Title Intro */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-ajasipo-cobalt font-medium">
                <span className="w-2 h-2 rounded-full bg-ajasipo-cobalt" />
                {c.badge}
              </div>
              <h1
                className={`font-display font-semibold tracking-[-0.035em] text-ajasipo-ink ${
                  lang === 'as'
                    ? 'text-[28px] sm:text-[40px] leading-[1.36]'
                    : 'text-[32px] sm:text-[44px] leading-[1.08]'
                }`}
              >
                {c.pageTitle}
              </h1>
              <p className="text-[15px] sm:text-[16.5px] leading-relaxed text-ajasipo-stone max-w-[60ch]">
                {c.intro}
              </p>

              {/* Direct Mobile-Friendly Language Survey Links */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleCopySpecificLink('en')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-ajasipo-line text-[12px] font-medium text-ajasipo-stone hover:border-ajasipo-cobalt hover:text-ajasipo-cobalt transition-colors"
                >
                  {copiedLangLink === 'en' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  {copiedLangLink === 'en' ? 'EN link copied' : 'Copy EN link'}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopySpecificLink('as')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-ajasipo-line text-[12px] font-medium text-ajasipo-stone hover:border-ajasipo-cobalt hover:text-ajasipo-cobalt transition-colors"
                >
                  {copiedLangLink === 'as' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  {copiedLangLink === 'as' ? 'অসমীয়া লিংক কপি হ’ল' : 'Copy অসমীয়া link'}
                </button>
              </div>
            </div>

            {/* Progress Bar & Step Pills */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[12px] font-mono text-ajasipo-muted">
                <span className="text-ajasipo-ink font-medium">{c.stepOf(step + 1, totalStages)}</span>
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline">{c.draftSaved}</span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 hover:text-red-700 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    {c.resetDraft}
                  </button>
                </div>
              </div>
              <div className="h-1.5 w-full rounded-full bg-ajasipo-line overflow-hidden">
                <div
                  className="h-full bg-ajasipo-cobalt transition-all duration-300 ease-out rounded-full"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {c.stages.map((s, idx) => {
                  const active = idx === step;
                  const past = idx < step;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        if (idx <= step || validateStage(step)) jumpToStage(idx);
                      }}
                      className={`px-3 py-1 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors border ${
                        active
                          ? 'bg-ajasipo-ink text-ajasipo-cream border-ajasipo-ink'
                          : past
                            ? 'bg-ajasipo-cobalt-soft text-ajasipo-cobalt border-ajasipo-cobalt/20'
                            : 'bg-white text-ajasipo-muted border-ajasipo-line hover:text-ajasipo-ink'
                      }`}
                    >
                      {idx + 1}. {s.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Stage Card */}
            <div className="rounded-3xl bg-ajasipo-paper border border-ajasipo-line p-5 sm:p-8 lg:p-10 space-y-7 animate-fade-in">
              <div className="space-y-1.5 border-b border-ajasipo-line pb-5">
                <h2
                  className={`font-display font-semibold tracking-[-0.025em] text-ajasipo-ink ${
                    lang === 'as' ? 'text-[22px] sm:text-[27px] leading-[1.35]' : 'text-[24px] sm:text-[28px]'
                  }`}
                >
                  {activeStage.title}
                </h2>
                <p className="text-[14.5px] text-ajasipo-stone">{activeStage.subtitle}</p>
              </div>

              {Object.keys(errors).length > 0 && (
                <div className="flex items-center gap-2 p-3.5 rounded-xl bg-red-50 border border-red-200 text-[13.5px] text-red-800">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {c.errors.fixAbove}
                </div>
              )}

              {/* Hidden Honeypot Anti-Spam Field */}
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

              {/* ── STAGE 1: ABOUT YOU ────────────────────────────────────── */}
              {step === 0 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="s-name" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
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
                      <label htmlFor="s-biz" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="s-industry" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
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
                      <label htmlFor="s-loc" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                        {c.fields.location}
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

                  <div>
                    <label htmlFor="s-role" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                      {c.fields.role}
                    </label>
                    <input
                      id="s-role"
                      type="text"
                      value={answers.role}
                      onChange={(e) => setField('role', e.target.value)}
                      placeholder={c.fields.rolePh}
                      className={inputCls()}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="s-email" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                        {c.fields.email} *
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
                      <label htmlFor="s-phone" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                        {c.fields.phone}{' '}
                        <span className="font-normal text-ajasipo-muted">({c.optionalTag})</span>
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

              {/* ── STAGE 2: UNDERSTANDING YOUR BUSINESS ──────────────────── */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <label htmlFor="s-bsum" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                      {c.fields.businessSummary}
                    </label>
                    <textarea
                      id="s-bsum"
                      rows={3}
                      value={answers.businessSummary}
                      onChange={(e) => setField('businessSummary', e.target.value)}
                      placeholder={c.fields.businessSummaryPh}
                      className={inputCls()}
                    />
                  </div>

                  <div>
                    <p className="text-[13.5px] font-semibold text-ajasipo-ink mb-2.5">{c.fields.teamSize}</p>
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
                    <label htmlFor="s-cmgmt" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                      {c.fields.currentManagement}
                    </label>
                    <textarea
                      id="s-cmgmt"
                      rows={3}
                      value={answers.currentManagement}
                      onChange={(e) => setField('currentManagement', e.target.value)}
                      placeholder={c.fields.currentManagementPh}
                      className={inputCls()}
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-2.5">
                      <p className="text-[13.5px] font-semibold text-ajasipo-ink">{c.fields.departments}</p>
                      <span className="text-[12px] text-ajasipo-muted">{c.multiHint}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {c.options.departments.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          aria-pressed={answers.departments.includes(o.value)}
                          onClick={() => toggleMulti('departments', o.value)}
                          className={chipCls(answers.departments.includes(o.value))}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ── STAGE 3: IDENTIFYING THE PROBLEM ──────────────────────── */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-2.5">
                      <p className="text-[13.5px] font-semibold text-ajasipo-ink">{c.fields.painPoints}</p>
                      <span className="text-[12px] text-ajasipo-muted">{c.multiHint}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {c.options.painPoints.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          aria-pressed={answers.painPoints.includes(o.value)}
                          onClick={() => toggleMulti('painPoints', o.value)}
                          className={chipCls(answers.painPoints.includes(o.value))}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="s-bprob" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                      {c.fields.biggestProblem}
                    </label>
                    <textarea
                      id="s-bprob"
                      rows={3}
                      value={answers.biggestProblem}
                      onChange={(e) => setField('biggestProblem', e.target.value)}
                      placeholder={c.fields.biggestProblemPh}
                      className={inputCls(errors.biggestProblem)}
                    />
                    {errors.biggestProblem && (
                      <p className="mt-1 text-[12px] text-red-700">{errors.biggestProblem}</p>
                    )}
                  </div>

                  <div>
                    <p className="text-[13.5px] font-semibold text-ajasipo-ink mb-2.5">{c.fields.frequency}</p>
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="s-aff" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                        {c.fields.whoAffected}
                      </label>
                      <input
                        id="s-aff"
                        type="text"
                        value={answers.whoAffected}
                        onChange={(e) => setField('whoAffected', e.target.value)}
                        placeholder={c.fields.whoAffectedPh}
                        className={inputCls()}
                      />
                    </div>
                    <div>
                      <label htmlFor="s-imp" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                        {c.fields.unresolvedImpact}
                      </label>
                      <input
                        id="s-imp"
                        type="text"
                        value={answers.unresolvedImpact}
                        onChange={(e) => setField('unresolvedImpact', e.target.value)}
                        placeholder={c.fields.unresolvedImpactPh}
                        className={inputCls()}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ── STAGE 4: EXISTING TOOLS & WORKFLOWS ───────────────────── */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-2.5">
                      <p className="text-[13.5px] font-semibold text-ajasipo-ink">{c.fields.existingToolTypes}</p>
                      <span className="text-[12px] text-ajasipo-muted">{c.multiHint}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {c.options.existingToolTypes.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          aria-pressed={answers.existingToolTypes.includes(o.value)}
                          onClick={() => toggleMulti('existingToolTypes', o.value)}
                          className={chipCls(answers.existingToolTypes.includes(o.value))}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="s-tools" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                      {c.fields.toolsUsed}
                    </label>
                    <input
                      id="s-tools"
                      type="text"
                      value={answers.toolsUsed}
                      onChange={(e) => setField('toolsUsed', e.target.value)}
                      placeholder={c.fields.toolsUsedPh}
                      className={inputCls()}
                    />
                  </div>

                  <div>
                    <label htmlFor="s-tfb" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                      {c.fields.toolFeedback}
                    </label>
                    <textarea
                      id="s-tfb"
                      rows={3}
                      value={answers.toolFeedback}
                      onChange={(e) => setField('toolFeedback', e.target.value)}
                      placeholder={c.fields.toolFeedbackPh}
                      className={inputCls()}
                    />
                  </div>

                  <div>
                    <p className="text-[13.5px] font-semibold text-ajasipo-ink mb-2.5">{c.fields.needsIntegration}</p>
                    <div className="flex flex-wrap gap-2">
                      {c.options.yesNoUnsure.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          onClick={() => setField('needsIntegration', o.value)}
                          className={chipCls(answers.needsIntegration === o.value)}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {answers.needsIntegration === 'yes' && (
                    <div className="animate-fade-in">
                      <label htmlFor="s-isys" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                        {c.fields.integrationSystems}
                      </label>
                      <input
                        id="s-isys"
                        type="text"
                        value={answers.integrationSystems}
                        onChange={(e) => setField('integrationSystems', e.target.value)}
                        placeholder={c.fields.integrationSystemsPh}
                        className={inputCls()}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* ── STAGE 5: WHAT WOULD YOU LIKE TO BUILD? + CONDITIONAL ──── */}
              {step === 4 && (
                <div className="space-y-6">
                  {/* Signature AJASIPO Entry Card: "I'm not sure what I need" */}
                  <button
                    type="button"
                    aria-pressed={answers.solutions.includes('not_sure')}
                    onClick={() => toggleMulti('solutions', 'not_sure')}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-start gap-3.5 ${
                      answers.solutions.includes('not_sure')
                        ? 'bg-ajasipo-cobalt text-white border-ajasipo-cobalt shadow-md'
                        : 'bg-white text-ajasipo-ink border-ajasipo-cobalt/35 hover:border-ajasipo-cobalt'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        answers.solutions.includes('not_sure')
                          ? 'bg-white/20 text-white'
                          : 'bg-ajasipo-cobalt-soft text-ajasipo-cobalt'
                      }`}
                    >
                      <Lightbulb className="w-4.5 h-4.5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[15px] font-semibold leading-snug">{c.fields.notSureHighlightTitle}</p>
                      <p
                        className={`text-[13px] leading-relaxed ${
                          answers.solutions.includes('not_sure') ? 'text-white/90' : 'text-ajasipo-stone'
                        }`}
                      >
                        {c.fields.notSureHighlightDesc}
                      </p>
                    </div>
                  </button>

                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-2.5">
                      <p className="text-[13.5px] font-semibold text-ajasipo-ink">{c.fields.solutions}</p>
                      <span className="text-[12px] text-ajasipo-muted">{c.multiHint}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {c.options.solutions
                        .filter((o) => o.value !== 'not_sure')
                        .map((o) => (
                          <button
                            key={o.value}
                            type="button"
                            aria-pressed={answers.solutions.includes(o.value)}
                            onClick={() => toggleMulti('solutions', o.value)}
                            className={chipCls(answers.solutions.includes(o.value))}
                          >
                            {o.label}
                          </button>
                        ))}
                    </div>
                  </div>

                  {/* Smart Conditional Follow-Up Blocks */}
                  {hasConditional && (
                    <div className="rounded-2xl bg-white border border-ajasipo-cobalt/25 p-5 space-y-5 animate-fade-in">
                      <div className="flex items-center gap-2 text-ajasipo-cobalt font-mono text-[11px] uppercase tracking-wider font-semibold">
                        <Sparkles className="w-3.5 h-3.5" />
                        {c.fields.conditionalBadge}
                      </div>
                      <p className="text-[14px] font-semibold text-ajasipo-ink -mt-3">
                        {c.fields.conditionalTitle}
                      </p>

                      {showAI && (
                        <div className="space-y-3 pt-3 border-t border-ajasipo-line">
                          <p className="text-[13px] font-semibold text-ajasipo-cobalt">{c.fields.aiGroup}</p>
                          <input
                            type="text"
                            value={answers.aiDecisions}
                            onChange={(e) => setField('aiDecisions', e.target.value)}
                            placeholder={`${c.fields.aiDecisions} — ${c.fields.aiDecisionsPh}`}
                            className={inputCls()}
                          />
                          <input
                            type="text"
                            value={answers.aiKnowledgeSources}
                            onChange={(e) => setField('aiKnowledgeSources', e.target.value)}
                            placeholder={`${c.fields.aiKnowledgeSources} — ${c.fields.aiKnowledgeSourcesPh}`}
                            className={inputCls()}
                          />
                          <input
                            type="text"
                            value={answers.aiDesiredAutomation}
                            onChange={(e) => setField('aiDesiredAutomation', e.target.value)}
                            placeholder={`${c.fields.aiDesiredAutomation} — ${c.fields.aiDesiredAutomationPh}`}
                            className={inputCls()}
                          />
                        </div>
                      )}

                      {showApp && (
                        <div className="space-y-3 pt-3 border-t border-ajasipo-line">
                          <p className="text-[13px] font-semibold text-ajasipo-cobalt">{c.fields.appGroup}</p>
                          <input
                            type="text"
                            value={answers.appWorkflows}
                            onChange={(e) => setField('appWorkflows', e.target.value)}
                            placeholder={`${c.fields.appWorkflows} — ${c.fields.appWorkflowsPh}`}
                            className={inputCls()}
                          />
                          <input
                            type="text"
                            value={answers.appRolesApprovals}
                            onChange={(e) => setField('appRolesApprovals', e.target.value)}
                            placeholder={`${c.fields.appRolesApprovals} — ${c.fields.appRolesApprovalsPh}`}
                            className={inputCls()}
                          />
                          <input
                            type="text"
                            value={answers.appReporting}
                            onChange={(e) => setField('appReporting', e.target.value)}
                            placeholder={`${c.fields.appReporting} — ${c.fields.appReportingPh}`}
                            className={inputCls()}
                          />
                        </div>
                      )}

                      {showAuto && (
                        <div className="space-y-3 pt-3 border-t border-ajasipo-line">
                          <p className="text-[13px] font-semibold text-ajasipo-cobalt">{c.fields.autoGroup}</p>
                          <input
                            type="text"
                            value={answers.autoSystems}
                            onChange={(e) => setField('autoSystems', e.target.value)}
                            placeholder={`${c.fields.autoSystems} — ${c.fields.autoSystemsPh}`}
                            className={inputCls()}
                          />
                          <input
                            type="text"
                            value={answers.autoTriggers}
                            onChange={(e) => setField('autoTriggers', e.target.value)}
                            placeholder={`${c.fields.autoTriggers} — ${c.fields.autoTriggersPh}`}
                            className={inputCls()}
                          />
                        </div>
                      )}

                      {showMobile && (
                        <div className="space-y-3 pt-3 border-t border-ajasipo-line">
                          <p className="text-[13px] font-semibold text-ajasipo-cobalt">{c.fields.mobileGroup}</p>
                          <input
                            type="text"
                            value={answers.mobileFieldUsers}
                            onChange={(e) => setField('mobileFieldUsers', e.target.value)}
                            placeholder={`${c.fields.mobileFieldUsers} — ${c.fields.mobileFieldUsersPh}`}
                            className={inputCls()}
                          />
                          <input
                            type="text"
                            value={answers.mobileConnectivity}
                            onChange={(e) => setField('mobileConnectivity', e.target.value)}
                            placeholder={`${c.fields.mobileConnectivity} — ${c.fields.mobileConnectivityPh}`}
                            className={inputCls()}
                          />
                          <input
                            type="text"
                            value={answers.mobileDevices}
                            onChange={(e) => setField('mobileDevices', e.target.value)}
                            placeholder={`${c.fields.mobileDevices} — ${c.fields.mobileDevicesPh}`}
                            className={inputCls()}
                          />
                        </div>
                      )}

                      {showSaaS && (
                        <div className="space-y-3 pt-3 border-t border-ajasipo-line">
                          <p className="text-[13px] font-semibold text-ajasipo-cobalt">{c.fields.saasGroup}</p>
                          <input
                            type="text"
                            value={answers.saasCustomers}
                            onChange={(e) => setField('saasCustomers', e.target.value)}
                            placeholder={`${c.fields.saasCustomers} — ${c.fields.saasCustomersPh}`}
                            className={inputCls()}
                          />
                          <input
                            type="text"
                            value={answers.saasVision}
                            onChange={(e) => setField('saasVision', e.target.value)}
                            placeholder={`${c.fields.saasVision} — ${c.fields.saasVisionPh}`}
                            className={inputCls()}
                          />
                          <input
                            type="text"
                            value={answers.saasMonetisation}
                            onChange={(e) => setField('saasMonetisation', e.target.value)}
                            placeholder={`${c.fields.saasMonetisation} — ${c.fields.saasMonetisationPh}`}
                            className={inputCls()}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  <div>
                    <label htmlFor="s-sgoal" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                      {c.fields.solutionGoal}
                    </label>
                    <textarea
                      id="s-sgoal"
                      rows={3}
                      value={answers.solutionGoal}
                      onChange={(e) => setField('solutionGoal', e.target.value)}
                      placeholder={c.fields.solutionGoalPh}
                      className={inputCls()}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="s-tusers" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                        {c.fields.targetUsers}
                      </label>
                      <input
                        id="s-tusers"
                        type="text"
                        value={answers.targetUsers}
                        onChange={(e) => setField('targetUsers', e.target.value)}
                        placeholder={c.fields.targetUsersPh}
                        className={inputCls()}
                      />
                    </div>
                    <div>
                      <label htmlFor="s-refs" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                        {c.fields.references}{' '}
                        <span className="font-normal text-ajasipo-muted">({c.optionalTag})</span>
                      </label>
                      <input
                        id="s-refs"
                        type="text"
                        value={answers.references}
                        onChange={(e) => setField('references', e.target.value)}
                        placeholder={c.fields.referencesPh}
                        className={inputCls()}
                      />
                    </div>
                  </div>

                  <div>
                    <p className="text-[13.5px] font-semibold text-ajasipo-ink mb-2.5">{c.fields.platformPreference}</p>
                    <div className="flex flex-wrap gap-2">
                      {c.options.platforms.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          onClick={() => setField('platformPreference', o.value)}
                          className={chipCls(answers.platformPreference === o.value)}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ── STAGE 6: EXPECTED OUTCOMES ────────────────────────────── */}
              {step === 5 && (
                <div className="space-y-5">
                  <div>
                    <label htmlFor="s-succ" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                      {c.fields.successDefinition}
                    </label>
                    <textarea
                      id="s-succ"
                      rows={3}
                      value={answers.successDefinition}
                      onChange={(e) => setField('successDefinition', e.target.value)}
                      placeholder={c.fields.successDefinitionPh}
                      className={inputCls()}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="s-fast" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                        {c.fields.fasterSimpler}
                      </label>
                      <input
                        id="s-fast"
                        type="text"
                        value={answers.fasterSimpler}
                        onChange={(e) => setField('fasterSimpler', e.target.value)}
                        placeholder={c.fields.fasterSimplerPh}
                        className={inputCls()}
                      />
                    </div>
                    <div>
                      <label htmlFor="s-eusr" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                        {c.fields.expectedUsers}
                      </label>
                      <input
                        id="s-eusr"
                        type="text"
                        value={answers.expectedUsers}
                        onChange={(e) => setField('expectedUsers', e.target.value)}
                        placeholder={c.fields.expectedUsersPh}
                        className={inputCls()}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="s-auto" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                      {c.fields.tasksToAutomate}
                    </label>
                    <textarea
                      id="s-auto"
                      rows={2}
                      value={answers.tasksToAutomate}
                      onChange={(e) => setField('tasksToAutomate', e.target.value)}
                      placeholder={c.fields.tasksToAutomatePh}
                      className={inputCls()}
                    />
                  </div>
                  <div>
                    <label htmlFor="s-int" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                      {c.fields.importantIntegrations}{' '}
                      <span className="font-normal text-ajasipo-muted">({c.optionalTag})</span>
                    </label>
                    <input
                      id="s-int"
                      type="text"
                      value={answers.importantIntegrations}
                      onChange={(e) => setField('importantIntegrations', e.target.value)}
                      placeholder={c.fields.importantIntegrationsPh}
                      className={inputCls()}
                    />
                  </div>
                  <div>
                    <p className="text-[13.5px] font-semibold text-ajasipo-ink mb-2.5">{c.fields.deploymentModel}</p>
                    <div className="flex flex-wrap gap-2">
                      {c.options.deploymentModels.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          onClick={() => setField('deploymentModel', o.value)}
                          className={chipCls(answers.deploymentModel === o.value)}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ── STAGE 7: PROJECT READINESS ────────────────────────────── */}
              {step === 6 && (
                <div className="space-y-6">
                  <div>
                    <p className="text-[13.5px] font-semibold text-ajasipo-ink mb-2.5">{c.fields.timeline}</p>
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
                    <p className="text-[13.5px] font-semibold text-ajasipo-ink mb-2.5">{c.fields.budgetStatus}</p>
                    <div className="flex flex-wrap gap-2">
                      {c.options.budgetStatuses.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          onClick={() => setField('budgetStatus', o.value)}
                          className={chipCls(answers.budgetStatus === o.value)}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {answers.budgetStatus === 'yes' && (
                    <div className="animate-fade-in">
                      <p className="text-[13.5px] font-semibold text-ajasipo-ink mb-2.5">
                        {c.fields.budgetRange}{' '}
                        <span className="font-normal text-ajasipo-muted">({c.optionalTag})</span>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {c.options.budgetRanges.map((o) => (
                          <button
                            key={o.value}
                            type="button"
                            onClick={() => setField('budgetRange', o.value)}
                            className={chipCls(answers.budgetRange === o.value)}
                          >
                            {o.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <p className="text-[13.5px] font-semibold text-ajasipo-ink mb-2.5">{c.fields.hasTechTeam}</p>
                      <div className="flex flex-wrap gap-2">
                        {c.options.yesNoUnsure.map((o) => (
                          <button
                            key={o.value}
                            type="button"
                            onClick={() => setField('hasTechTeam', o.value)}
                            className={chipCls(answers.hasTechTeam === o.value)}
                          >
                            {o.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[13.5px] font-semibold text-ajasipo-ink mb-2.5">{c.fields.wantsConsultation}</p>
                      <div className="flex flex-wrap gap-2">
                        {c.options.yesNoUnsure.map((o) => (
                          <button
                            key={o.value}
                            type="button"
                            onClick={() => setField('wantsConsultation', o.value)}
                            className={chipCls(answers.wantsConsultation === o.value)}
                          >
                            {o.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-[13.5px] font-semibold text-ajasipo-ink mb-2.5">{c.fields.preferredContact}</p>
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

                  <div>
                    <label htmlFor="s-else" className="block text-[13.5px] font-semibold text-ajasipo-ink mb-1.5">
                      {c.fields.anythingElse}{' '}
                      <span className="font-normal text-ajasipo-muted">({c.optionalTag})</span>
                    </label>
                    <textarea
                      id="s-else"
                      rows={3}
                      value={answers.anythingElse}
                      onChange={(e) => setField('anythingElse', e.target.value)}
                      placeholder={c.fields.anythingElsePh}
                      className={inputCls()}
                    />
                  </div>
                </div>
              )}

              {/* ── STAGE 8: REVIEW & SUBMIT ──────────────────────────────── */}
              {step === 7 && (
                <div className="space-y-5">
                  {submitError && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-[13.5px] text-red-800 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {submitError}
                    </div>
                  )}

                  {!isBackendConfigured() && (
                    <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-[13px] text-amber-900 leading-relaxed">
                      <strong>{c.confirm.unconfiguredTitle}.</strong> {c.confirm.unconfiguredSubtitle}
                    </div>
                  )}

                  {[
                    {
                      idx: 0,
                      title: c.stages[0].title,
                      rows: [
                        [c.fields.fullName, answers.fullName],
                        [c.fields.businessName, answers.businessName],
                        [c.fields.industry, answers.industry ? labelFor(c.options.industries, answers.industry) : ''],
                        [c.fields.location, answers.location],
                        [c.fields.role, answers.role],
                        [c.fields.email, answers.email],
                        [c.fields.phone, answers.phone],
                      ],
                    },
                    {
                      idx: 1,
                      title: c.stages[1].title,
                      rows: [
                        [c.fields.businessSummary, answers.businessSummary],
                        [c.fields.teamSize, answers.teamSize ? labelFor(c.options.teamSizes, answers.teamSize) : ''],
                        [c.fields.departments, labelsFor(c.options.departments, answers.departments)],
                      ],
                    },
                    {
                      idx: 2,
                      title: c.stages[2].title,
                      rows: [
                        [c.fields.painPoints, labelsFor(c.options.painPoints, answers.painPoints)],
                        [c.fields.biggestProblem, answers.biggestProblem],
                        [c.fields.frequency, answers.frequency ? labelFor(c.options.frequencies, answers.frequency) : ''],
                      ],
                    },
                    {
                      idx: 3,
                      title: c.stages[3].title,
                      rows: [
                        [c.fields.existingToolTypes, labelsFor(c.options.existingToolTypes, answers.existingToolTypes)],
                        [c.fields.toolsUsed, answers.toolsUsed],
                        [c.fields.integrationSystems, answers.integrationSystems],
                      ],
                    },
                    {
                      idx: 4,
                      title: c.stages[4].title,
                      rows: [
                        [c.fields.solutions, labelsFor(c.options.solutions, answers.solutions)],
                        [c.fields.solutionGoal, answers.solutionGoal],
                        [c.fields.platformPreference, answers.platformPreference ? labelFor(c.options.platforms, answers.platformPreference) : ''],
                      ],
                    },
                    {
                      idx: 5,
                      title: c.stages[5].title,
                      rows: [
                        [c.fields.successDefinition, answers.successDefinition],
                        [c.fields.expectedUsers, answers.expectedUsers],
                        [c.fields.deploymentModel, answers.deploymentModel ? labelFor(c.options.deploymentModels, answers.deploymentModel) : ''],
                      ],
                    },
                    {
                      idx: 6,
                      title: c.stages[6].title,
                      rows: [
                        [c.fields.timeline, answers.timeline ? labelFor(c.options.timelines, answers.timeline) : ''],
                        [c.fields.budgetStatus, answers.budgetStatus ? labelFor(c.options.budgetStatuses, answers.budgetStatus) : ''],
                        [c.fields.budgetRange, answers.budgetRange ? labelFor(c.options.budgetRanges, answers.budgetRange) : ''],
                        [c.fields.preferredContact, answers.preferredContact ? labelFor(c.options.contactMethods, answers.preferredContact) : ''],
                      ],
                    },
                  ].map((section) => (
                    <div key={section.idx} className="rounded-2xl bg-white border border-ajasipo-line p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-ajasipo-line">
                        <h3 className="text-[14px] font-semibold text-ajasipo-ink">
                          {section.idx + 1}. {section.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => jumpToStage(section.idx)}
                          className="text-[12.5px] font-medium text-ajasipo-cobalt hover:underline"
                        >
                          {c.editBtn}
                        </button>
                      </div>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[13.5px]">
                        {section.rows.map(([label, val]) => (
                          <div key={label}>
                            <dt className="text-[11.5px] text-ajasipo-muted">{label}</dt>
                            <dd className="text-ajasipo-ink mt-0.5 break-words">{val || c.review.emptyVal}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}

                  {/* Optional Record-Only Voice Note */}
                  <VoiceNoteRecorder
                    value={voiceNote}
                    onChange={setVoiceNote}
                    disabled={submitting}
                  />

                  {/* Privacy Notice */}
                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-ajasipo-cream border border-ajasipo-line text-[13px] text-ajasipo-stone">
                    <ShieldCheck className="w-4 h-4 text-ajasipo-cobalt shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-ajasipo-ink">{c.privacyTitle}</p>
                      <p className="mt-0.5 leading-relaxed">{c.privacyText}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="pt-5 border-t border-ajasipo-line flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={step === 0}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-ajasipo-line-strong bg-white text-[14px] font-medium text-ajasipo-ink hover:border-ajasipo-ink disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {c.backBtn}
                </button>

                {step < totalStages - 1 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[14px] font-medium hover:bg-ajasipo-cobalt transition-colors"
                  >
                    {step === totalStages - 2 ? c.reviewBtn : c.continueBtn}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 h-11 px-7 rounded-full bg-ajasipo-cobalt text-white text-[14.5px] font-medium hover:bg-ajasipo-cobalt-dark disabled:opacity-60 transition-colors"
                  >
                    {submitting ? c.submittingBtn : c.submitBtn}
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
