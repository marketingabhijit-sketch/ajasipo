import type { AjasipoLang } from '../i18n/LanguageContext';
import type { StructuredDiscoveryBrief, SurveyAnswers } from './types';

export const DISCOVERY_DRAFT_KEY = 'ajasipo:discovery_draft_v3';

export type DiscoveryStageId =
  | 'business'
  | 'operations'
  | 'challenges'
  | 'systems'
  | 'improvements'
  | 'consultation';

export interface DiscoveryStageMeta {
  id: DiscoveryStageId;
  label: string;
  title: string;
  subtitle: string;
}

export interface IndustryBranchQuestion {
  key: string;
  label: string;
  placeholder: string;
  type: 'text' | 'textarea' | 'choice';
  options?: { value: string; label: string }[];
}

export interface MindMapBranch {
  id: 'operations' | 'challenges' | 'tools' | 'people' | 'opportunities';
  label: string;
  tone: 'navy' | 'brick' | 'slate' | 'ink' | 'sage';
  items: string[];
  stageId: DiscoveryStageId;
}

export interface BusinessMindMapData {
  centerTitle: string;
  centerSubtitle: string;
  branches: MindMapBranch[];
  filledCount: number;
}

export interface AudioQaPrompt {
  id: string;
  stageId: DiscoveryStageId;
  question: string;
  hint: string;
  targetField:
    | 'businessSummary'
    | 'dailyFlow'
    | 'biggestProblem'
    | 'toolsUsed'
    | 'successDefinition'
    | 'anythingElse';
}

export const DISCOVERY_STAGES: Record<AjasipoLang, DiscoveryStageMeta[]> = {
  en: [
    {
      id: 'business',
      label: 'Business',
      title: 'Start with your business',
      subtitle: 'Tell us what you run and who keeps it moving. No jargon needed.',
    },
    {
      id: 'operations',
      label: 'Operations',
      title: 'How a normal day works',
      subtitle: 'Walk through orders, approvals, people, and day-to-day handoffs.',
    },
    {
      id: 'challenges',
      label: 'Challenges',
      title: 'Where things slow down',
      subtitle: 'Select what feels messy today — we will ask deeper follow-ups only where relevant.',
    },
    {
      id: 'systems',
      label: 'Systems',
      title: 'Tools you already use',
      subtitle: 'Paper books, WhatsApp, Excel, Tally, or existing apps — every detail helps us avoid unnecessary software.',
    },
    {
      id: 'improvements',
      label: 'Improvements',
      title: 'What better looks like',
      subtitle: 'Share the outcomes and practical priorities that would help your team most.',
    },
    {
      id: 'consultation',
      label: 'Consultation',
      title: 'Readiness & next conversation',
      subtitle: 'A few quick details so we can prepare before reaching out.',
    },
  ],
  as: [
    {
      id: 'business',
      label: 'ব্যৱসায়',
      title: 'আপোনাৰ ব্যৱসায়ৰ পৰা আৰম্ভ কৰোঁ',
      subtitle: 'আপুনি কি ব্যৱসায় চলায় আৰু কোনে সহায় কৰে চমুকৈ কওক।',
    },
    {
      id: 'operations',
      label: 'কাম-কাজ',
      title: 'সাধাৰণ দিন এটা কেনেকৈ চলে',
      subtitle: 'অৰ্ডাৰ, অনুমোদন, দায়িত্ব আৰু দৈনন্দিন সমন্বয়ৰ ছবিখন বুজোঁ আহক।',
    },
    {
      id: 'challenges',
      label: 'সমস্যা',
      title: 'ক’ত কাম লেহেমীয়া হয়',
      subtitle: 'যিবোৰ অসুবিধা আছে বাছনি কৰক — প্ৰয়োজন অনুসৰিহে আমি গভীৰ প্ৰশ্ন সুধিম।',
    },
    {
      id: 'systems',
      label: 'সঁজুলি',
      title: 'বৰ্তমান আপুনি ব্যৱহাৰ কৰা সঁজুলি',
      subtitle: 'খাতা বহী, WhatsApp, Excel, Tally বা পুৰণি এপ — অপ্ৰয়োজনীয় চফটৱেৰ এৰাই চলিবলৈ ই সহায় কৰে।',
    },
    {
      id: 'improvements',
      label: 'উন্নতি',
      title: 'কেনে হ’লে ভাল হ’ব',
      subtitle: 'আপোনাৰ দলৰ বাবে কোনটো সলনি আটাইতকৈ উপযোগী হ’ব জনাওক।',
    },
    {
      id: 'consultation',
      label: 'আলোচনা',
      title: 'প্ৰস্তুতি আৰু পৰৱৰ্তী কথা-বতৰা',
      subtitle: 'যোগাযোগ কৰাৰ আগতে সাজু হ’বলৈ কেইটামান শেষ তথ্য দিয়ক।',
    },
  ],
};

export const AUDIO_QA_PROMPTS: Record<AjasipoLang, AudioQaPrompt[]> = {
  en: [
    {
      id: 'qa-business',
      stageId: 'business',
      question: 'In a few sentences, what does your business do?',
      hint: 'Example: We supply building materials and handle road repair contracts across Guwahati.',
      targetField: 'businessSummary',
    },
    {
      id: 'qa-flow',
      stageId: 'operations',
      question: 'Walk us through one normal order or job from start to finish.',
      hint: 'Who asks for it, who approves it, and how does billing happen?',
      targetField: 'dailyFlow',
    },
    {
      id: 'qa-problem',
      stageId: 'challenges',
      question: 'What takes the most time or causes the most stress each week?',
      hint: 'Speak freely about delays, missing slips, double entry, or follow-up calls.',
      targetField: 'biggestProblem',
    },
    {
      id: 'qa-tools',
      stageId: 'systems',
      question: 'What do you currently use to keep records and talk to your team?',
      hint: 'Mention WhatsApp groups, paper khata, Excel files, Tally, or any app.',
      targetField: 'toolsUsed',
    },
    {
      id: 'qa-success',
      stageId: 'improvements',
      question: 'If one headache disappeared next month, what would change for you?',
      hint: 'Fewer evening calls, clearer pending payments, cleaner site updates?',
      targetField: 'successDefinition',
    },
    {
      id: 'qa-extra',
      stageId: 'consultation',
      question: 'Anything else we should know before we speak?',
      hint: 'Upcoming project deadlines, team languages, or budget limits.',
      targetField: 'anythingElse',
    },
  ],
  as: [
    {
      id: 'qa-business',
      stageId: 'business',
      question: 'চমুকৈ কওক — আপোনাৰ ব্যৱসায়ত কি কাম হয়?',
      hint: 'উদাহৰণ: আমি গুৱাহাটীত নিৰ্মাণ সামগ্ৰী যোগান ধৰোঁ আৰু পথৰ ঠিকা কাম কৰোঁ।',
      targetField: 'businessSummary',
    },
    {
      id: 'qa-flow',
      stageId: 'operations',
      question: 'এটা সাধাৰণ অৰ্ডাৰ বা কাম আৰম্ভৰ পৰা বিলিংলৈ কেনেকৈ চলে?',
      hint: 'কোনে অনুমোদন দিয়ে আৰু শেষত হিচাপ কেনেকৈ মিলায়?',
      targetField: 'dailyFlow',
    },
    {
      id: 'qa-problem',
      stageId: 'challenges',
      question: 'প্ৰতি সপ্তাহে কোনটো কামে আটাইতকৈ বেছি সময় বা চাপ দিয়ে?',
      hint: 'পলম, হেৰোৱা চালান, দুবাৰ এণ্ট্ৰি বা বাৰে বাৰে ফোন কৰাৰ কথা কওক।',
      targetField: 'biggestProblem',
    },
    {
      id: 'qa-tools',
      stageId: 'systems',
      question: 'বৰ্তমান হিচাপ ৰাখিবলৈ আৰু দলৰ লগত যোগাযোগ কৰিবলৈ কি ব্যৱহাৰ কৰে?',
      hint: 'WhatsApp, কাগজৰ খাতা, Excel, Tally বা কোনো এপৰ নাম কওক।',
      targetField: 'toolsUsed',
    },
    {
      id: 'qa-success',
      stageId: 'improvements',
      question: 'অহা মাহত এটা ডাঙৰ অসুবিধা আঁতৰিলে আপোনাৰ বাবে কি সলনি হ’ব?',
      hint: 'কম ফোন কল, স্পষ্ট বাকী পেমেণ্ট বা পৰিষ্কাৰ ছাইট আপডেট?',
      targetField: 'successDefinition',
    },
    {
      id: 'qa-extra',
      stageId: 'consultation',
      question: 'কথা পতাৰ আগতে আমি আৰু কিবা জানিব লাগে নেকি?',
      hint: 'দলৰ ভাষা, সময়সীমা বা কোনো বিশেষ অসুবিধা।',
      targetField: 'anythingElse',
    },
  ],
};

export function getIndustryBranchQuestions(
  industry: string,
  lang: AjasipoLang
): { heading: string; intro: string; questions: IndustryBranchQuestion[] } {
  const isAs = lang === 'as';

  if (industry === 'construction') {
    return {
      heading: isAs ? 'নিৰ্মাণ আৰু প্ৰকল্পৰ কাম-কাজ' : 'Construction & project specifics',
      intro: isAs
        ? 'আপুনি নিৰ্মাণ খণ্ডত কাম কৰে বাবে এইকেইটা প্ৰশ্ন প্ৰাসংগিক।'
        : 'Since you work in construction, these questions help us understand sites, materials, and billing.',
      questions: [
        {
          key: 'activeSites',
          label: isAs ? 'একে সময়তে কিমানটা ছাইট বা প্ৰকল্প চলে?' : 'How many active sites or projects run at once?',
          placeholder: isAs ? 'যেনে: ৩–৫ টা ছাইট' : 'e.g. 3–5 active sites',
          type: 'text',
        },
        {
          key: 'materialControl',
          label: isAs ? 'ছাইটত সামগ্ৰী অহা আৰু ব্যৱহাৰ হোৱাৰ হিচাপ কেনেকৈ ৰাখে?' : 'How do you track materials arriving at and leaving each site?',
          placeholder: isAs ? 'চালান বহী, ফটো, WhatsApp বা Excel…' : 'Paper challan book, WhatsApp photos, register, Excel…',
          type: 'textarea',
        },
        {
          key: 'contractorBilling',
          label: isAs ? 'ঠিকাদাৰ বা ভেন্ডৰৰ বিল কেনেকৈ পৰীক্ষা কৰে?' : 'How are supplier and subcontractor bills checked before payment?',
          placeholder: isAs ? 'PO, চালান আৰু বিল মিলাই নে হাতে হাতে?' : 'Compared against PO & challan, supervisor sign-off, or manual memory…',
          type: 'textarea',
        },
      ],
    };
  }

  if (industry === 'retail' || industry === 'trading') {
    return {
      heading: isAs ? 'মজুত, অৰ্ডাৰ আৰু বিক্ৰী' : 'Inventory, orders & fulfilment',
      intro: isAs
        ? 'খুচুৰা বা বিতৰণ ব্যৱসায়ৰ বাবে প্ৰাসংগিক কেইটামান প্ৰশ্ন।'
        : 'Questions focused on stock accuracy, orders, suppliers, and dispatch.',
      questions: [
        {
          key: 'stockTracking',
          label: isAs ? 'দৈনিক ষ্টক আৰু কম হোৱা সামগ্ৰী কেনেকৈ গম পায়?' : 'How do you track stock levels and spot low inventory?',
          placeholder: isAs ? 'গুদাম গণনা, Tally, Excel বা অনুমান…' : 'Godown check, Tally, spreadsheet, or phone calls…',
          type: 'textarea',
        },
        {
          key: 'orderChannels',
          label: isAs ? 'গ্ৰাহকৰ অৰ্ডাৰ কোন মাধ্যমেৰে বেছি আহে?' : 'Where do most customer orders come from?',
          placeholder: isAs ? 'ফোন, WhatsApp, দোকান, বিক্ৰেতা…' : 'Phone calls, WhatsApp, walk-in counter, field sales…',
          type: 'text',
        },
        {
          key: 'supplierDelay',
          label: isAs ? 'যোগানকাৰী বা ডেলিভাৰীত ক’ত বেছি পলম হয়?' : 'Where do supplier orders or customer deliveries slip most often?',
          placeholder: isAs ? 'অৰ্ডাৰ মিলোৱা, বিলিং বা ট্ৰাক ডেলিভাৰী…' : 'Packing errors, late vendor dispatch, pending GST bills…',
          type: 'textarea',
        },
      ],
    };
  }

  if (industry === 'services' || industry === 'healthcare' || industry === 'education') {
    return {
      heading: isAs ? 'গ্ৰাহক, সময়সূচী আৰু সেৱা' : 'Clients, scheduling & service workflow',
      intro: isAs
        ? 'সেৱা-ভিত্তিক ব্যৱসায়ৰ বাবে প্ৰয়োজনীয় প্ৰশ্ন।'
        : 'Tailored to how client requests, staff schedules, and delivery happen.',
      questions: [
        {
          key: 'clientIntake',
          label: isAs ? 'নতুন গ্ৰাহক বা অনুৰোধবোৰ ক’ত নথিভুক্ত কৰে?' : 'Where are new client inquiries and bookings tracked?',
          placeholder: isAs ? 'ডায়েৰী, WhatsApp, Excel বা CRM…' : 'Diary, WhatsApp, spreadsheets, or CRM…',
          type: 'text',
        },
        {
          key: 'staffScheduling',
          label: isAs ? 'কৰ্মীৰ সময়সূচী বা কামৰ ভাগ-বতৰা কেনেকৈ কৰে?' : 'How do you assign work and manage staff schedules?',
          placeholder: isAs ? 'ৰাতিপুৱাৰ ফোন, গ্ৰুপ মেছেজ বা তালিকা…' : 'Morning calls, WhatsApp groups, shared calendar…',
          type: 'textarea',
        },
        {
          key: 'serviceHandoff',
          label: isAs ? 'কাম শেষ হোৱাৰ পাছত বিলিং বা ফ’ল’-আপত কি অসুবিধা হয়?' : 'What slows down service delivery, invoicing, or follow-ups?',
          placeholder: isAs ? 'অসমাপ্ত কাম, দেৰি হোৱা বিল বা আপডেট…' : 'Missed follow-ups, late invoices, unclear handover…',
          type: 'textarea',
        },
      ],
    };
  }

  if (industry === 'manufacturing') {
    return {
      heading: isAs ? 'উৎপাদন, সামগ্ৰী আৰু গুণগত মান' : 'Production, raw materials & quality',
      intro: isAs
        ? 'উৎপাদন খণ্ডৰ বাবে কেইটামান মূল প্ৰশ্ন।'
        : 'Questions focused on production batches, raw inputs, and quality tracking.',
      questions: [
        {
          key: 'productionPlan',
          label: isAs ? 'দৈনিক উৎপাদন পৰিকল্পনা কেনেকৈ কৰা হয়?' : 'How is daily or weekly production planned and tracked?',
          placeholder: isAs ? 'ব’ৰ্ড, বহী, Excel বা চফটৱেৰ…' : 'Whiteboard, register, Excel, or ERP…',
          type: 'textarea',
        },
        {
          key: 'rawMaterial',
          label: isAs ? 'কেঁচা সামগ্ৰীৰ খৰচ আৰু ষ্টক কেনেকৈ মিলায়?' : 'How do you link raw material stock to finished batches?',
          placeholder: isAs ? 'বেচ অনুসৰি হিচাপ নে মাহৰ শেষত?' : 'Per-batch tracking or month-end reconciliation…',
          type: 'textarea',
        },
        {
          key: 'qualityChecks',
          label: isAs ? 'গুণগত মানৰ পৰীক্ষা আৰু অপচয়ৰ হিচাপ ক’ত ৰাখে?' : 'Where are quality checks, rework, or scrap recorded?',
          placeholder: isAs ? 'কাগজৰ ফৰ্ম বা মৌখিক ৰিপ’ৰ্ট…' : 'Paper logs, supervisor notes, or unrecorded…',
          type: 'text',
        },
      ],
    };
  }

  return {
    heading: isAs ? 'আপোনাৰ দৈনন্দিন কাম-কাজৰ বিশেষত্ব' : 'A closer look at your operations',
    intro: isAs
      ? 'আপোনাৰ ক্ষেত্ৰখন বুজিবলৈ এই দুটা চমু প্ৰশ্ন।'
      : 'Two quick context questions tailored to your day-to-day operations.',
    questions: [
      {
        key: 'coreVolume',
        label: isAs ? 'প্ৰতি সপ্তাহে কিমানটা মূল অৰ্ডাৰ, বেচ বা কাম হয়?' : 'Roughly how many orders, jobs, or batches move each week?',
        placeholder: isAs ? 'যেনে: ২০ টা অৰ্ডাৰ / সপ্তাহ' : 'e.g. 20 jobs/orders per week',
        type: 'text',
      },
      {
        key: 'fieldCoordination',
        label: isAs ? 'অফিচ আৰু ফিল্ড / গুদামৰ মাজত তথ্য কেনেকৈ আদান-প্ৰদান হয়?' : 'How do updates move between office, field, or warehouse?',
        placeholder: isAs ? 'ফোন কল, WhatsApp, কাগজৰ নোট…' : 'Phone calls, WhatsApp photos, paper slips…',
        type: 'textarea',
      },
    ],
  };
}

export function shouldShowProcurementFollowUp(answers: Partial<SurveyAnswers>): boolean {
  const pains = answers.painPoints ?? [];
  const depts = answers.departments ?? [];
  const solutions = answers.solutions ?? [];
  return (
    pains.includes('procurement_materials') ||
    depts.includes('procurement') ||
    depts.includes('inventory') ||
    solutions.includes('inventory_procurement')
  );
}

export function shouldShowManualWorkFollowUp(answers: Partial<SurveyAnswers>): boolean {
  const pains = answers.painPoints ?? [];
  return pains.includes('manual_work') || pains.includes('duplication') || pains.includes('spreadsheets');
}

export function shouldShowFinanceVisibilitySection(answers: Partial<SurveyAnswers>): boolean {
  const pains = answers.painPoints ?? [];
  const depts = answers.departments ?? [];
  return (
    answers.industry === 'construction' ||
    pains.includes('finance_tracking') ||
    pains.includes('visibility') ||
    depts.includes('finance') ||
    depts.includes('projects')
  );
}

/**
 * Sensible dynamic progress calculator based on active sections & conditional branches.
 * Never falsely claims 90% complete when expanded follow-ups remain unanswered.
 */
export function computeDiscoveryProgress(answers: SurveyAnswers): {
  percent: number;
  completedStages: Record<DiscoveryStageId, boolean>;
  stageScores: Record<DiscoveryStageId, number>;
} {
  const ratio = (checks: boolean[]) => {
    if (!checks.length) return 0;
    const done = checks.filter(Boolean).length;
    return done / checks.length;
  };

  const hasText = (v?: string) => Boolean(v && v.trim().length > 0);

  const bizScore = ratio([
    hasText(answers.businessName),
    hasText(answers.industry),
    hasText(answers.businessSummary),
  ]);

  const industryQs = getIndustryBranchQuestions(answers.industry, 'en').questions;
  const opsChecks = [
    hasText(answers.teamSize),
    (answers.departments?.length ?? 0) > 0,
    hasText(answers.dailyFlow) || hasText(answers.currentManagement),
    ...(industryQs.length > 0
      ? [industryQs.some((q) => hasText(answers.industrySpecific?.[q.key]))]
      : []),
  ];
  const opsScore = ratio(opsChecks);

  const chalChecks = [
    (answers.painPoints?.length ?? 0) > 0,
    hasText(answers.biggestProblem) || hasText(answers.voiceTranscript) || (answers.audioQa?.length ?? 0) > 0,
    hasText(answers.frequency),
    ...(shouldShowProcurementFollowUp(answers)
      ? [hasText(answers.procRaiseMethod) || hasText(answers.procApprover) || hasText(answers.procDeliveryVerify)]
      : []),
    ...(shouldShowManualWorkFollowUp(answers)
      ? [hasText(answers.manualActivities) || hasText(answers.manualWhoPerforms)]
      : []),
  ];
  const chalScore = ratio(chalChecks);

  const sysScore = ratio([
    (answers.existingToolTypes?.length ?? 0) > 0,
    hasText(answers.toolsUsed) || hasText(answers.toolFeedback),
  ]);

  const impScore = ratio([
    (answers.solutions?.length ?? 0) > 0 || (answers.priorityAreas?.length ?? 0) > 0,
    hasText(answers.successDefinition) || hasText(answers.solutionGoal) || hasText(answers.fasterSimpler),
  ]);

  const consultScore = ratio([
    hasText(answers.fullName),
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((answers.email ?? '').trim()),
    hasText(answers.timeline) || hasText(answers.preferredContact),
    Boolean(answers.consentAccepted),
  ]);

  const stageScores: Record<DiscoveryStageId, number> = {
    business: bizScore,
    operations: opsScore,
    challenges: chalScore,
    systems: sysScore,
    improvements: impScore,
    consultation: consultScore,
  };

  const completedStages: Record<DiscoveryStageId, boolean> = {
    business: bizScore >= 0.66,
    operations: opsScore >= 0.5,
    challenges: chalScore >= 0.5,
    systems: sysScore >= 0.5,
    improvements: impScore >= 0.5,
    consultation: consultScore >= 0.75,
  };

  const weights: Record<DiscoveryStageId, number> = {
    business: 16,
    operations: 18,
    challenges: 24,
    systems: 12,
    improvements: 14,
    consultation: 16,
  };

  const weighted = (Object.keys(weights) as DiscoveryStageId[]).reduce(
    (sum, id) => sum + stageScores[id] * weights[id],
    0
  );

  return {
    percent: Math.min(100, Math.round(weighted)),
    completedStages,
    stageScores,
  };
}

const PAIN_LABELS: Record<AjasipoLang, Record<string, string>> = {
  en: {
    manual_work: 'Repeated manual work',
    procurement_materials: 'Procurement & material tracking',
    spreadsheets: 'Excel / spreadsheet dependency',
    whatsapp: 'WhatsApp-based coordination',
    visibility: 'Lack of reporting & visibility',
    disconnected: 'Disconnected software',
    duplication: 'Data duplication & errors',
    finance_tracking: 'Billing & payment tracking',
    coordination: 'Customer / vendor follow-ups',
    slow_decisions: 'Delayed decision-making',
    other: 'Other operational friction',
  },
  as: {
    manual_work: 'বাৰে বাৰে হাতেৰে কৰা কাম',
    procurement_materials: 'ক্ৰয় আৰু সামগ্ৰীৰ হিচাপ',
    spreadsheets: 'Excel-ৰ ওপৰত নিৰ্ভৰশীলতা',
    whatsapp: 'WhatsApp-ভিত্তিক সমন্বয়',
    visibility: 'স্পষ্ট ৰিপ’ৰ্টৰ অভাৱ',
    disconnected: 'অসংযুক্ত চফটৱেৰ',
    duplication: 'দুবাৰ এণ্ট্ৰি আৰু ভুল',
    finance_tracking: 'বিলিং আৰু পেমেণ্টৰ হিচাপ',
    coordination: 'গ্ৰাহক / ভেন্ডৰ ফ’ল’-আপ',
    slow_decisions: 'সিদ্ধান্তত পলম',
    other: 'অন্যান্য সমস্যা',
  },
};

const TOOL_LABELS: Record<AjasipoLang, Record<string, string>> = {
  en: {
    paper: 'Paper registers',
    excel: 'Excel / Google Sheets',
    whatsapp: 'WhatsApp',
    tally: 'Tally / accounting',
    erp_crm: 'ERP / CRM',
    custom: 'Custom app',
    manual: 'Manual calls & notes',
    multiple_disconnected: 'Multiple unlinked apps',
  },
  as: {
    paper: 'কাগজৰ খাতা / বহী',
    excel: 'Excel / Google Sheets',
    whatsapp: 'WhatsApp',
    tally: 'Tally / হিচাপ চফটৱেৰ',
    erp_crm: 'ERP / CRM',
    custom: 'কাষ্টম এপ',
    manual: 'ফোন কল আৰু হাতে লিখা নোট',
    multiple_disconnected: 'অসংযুক্ত একাধিক এপ',
  },
};

const INDUSTRY_LABELS: Record<AjasipoLang, Record<string, string>> = {
  en: {
    construction: 'Construction & Infrastructure',
    trading: 'Trading & Distribution',
    manufacturing: 'Manufacturing',
    retail: 'Retail & E-commerce',
    hospitality: 'Hospitality & Tourism',
    services: 'Professional Services',
    healthcare: 'Healthcare',
    education: 'Education',
    agriculture: 'Agriculture',
    other: 'Other business',
  },
  as: {
    construction: 'নিৰ্মাণ আৰু আন্তঃগাঁথনি',
    trading: 'ব্যৱসায় আৰু বিতৰণ',
    manufacturing: 'উৎপাদন',
    retail: 'খুচুৰা আৰু ই-কমাৰ্চ',
    hospitality: 'আতিথ্য আৰু পৰ্যটন',
    services: 'পেছাদাৰী সেৱা',
    healthcare: 'স্বাস্থ্যসেৱা',
    education: 'শিক্ষা',
    agriculture: 'কৃষি',
    other: 'অন্যান্য ব্যৱসায়',
  },
};

const SOLUTION_LABELS: Record<AjasipoLang, Record<string, string>> = {
  en: {
    not_sure: 'Open to recommendation',
    custom_internal: 'Custom internal app',
    operations_platform: 'Operations management',
    ai_assistant: 'Voice / document automation',
    automation: 'Workflow automation',
    dashboard: 'Owner visibility dashboard',
    customer_portal: 'Customer portal',
    vendor_portal: 'Vendor portal',
    inventory_procurement: 'Inventory / procurement',
    finance_workflow: 'Billing & finance flow',
    mobile_app: 'Mobile field app',
    new_saas: 'New digital product',
    other: 'Other custom workflow',
  },
  as: {
    not_sure: 'পৰামৰ্শ বিচাৰে',
    custom_internal: 'কাষ্টম অভ্যন্তৰীণ এপ',
    operations_platform: 'অপাৰেশ্যন ব্যৱস্থাপনা',
    ai_assistant: 'ভইচ / নথি অট’মেশ্যন',
    automation: 'কৰ্মপ্ৰবাহ অট’মেশ্যন',
    dashboard: 'মালিকৰ ডেছব’ৰ্ড',
    customer_portal: 'গ্ৰাহক পৰ্টেল',
    vendor_portal: 'ভেন্ডৰ পৰ্টেল',
    inventory_procurement: 'ইনভেণ্টৰী / ক্ৰয় ব্যৱস্থা',
    finance_workflow: 'বিলিং আৰু হিচাপ',
    mobile_app: 'ম’বাইল ফিল্ড এপ',
    new_saas: 'নতুন ডিজিটেল প্ৰডাক্ট',
    other: 'অন্যান্য সমাধান',
  },
};

export function labelPainPoint(code: string, lang: AjasipoLang): string {
  return PAIN_LABELS[lang][code] ?? code;
}

export function labelTool(code: string, lang: AjasipoLang): string {
  return TOOL_LABELS[lang][code] ?? code;
}

export function labelIndustry(code: string, lang: AjasipoLang): string {
  return INDUSTRY_LABELS[lang][code] ?? code;
}

export function labelSolution(code: string, lang: AjasipoLang): string {
  return SOLUTION_LABELS[lang][code] ?? code;
}

/**
 * Live Business Mind Map builder — turns customer inputs into a structured, real-time visual map.
 */
export function buildBusinessMindMap(
  answers: Partial<SurveyAnswers>,
  lang: AjasipoLang
): BusinessMindMapData {
  const isAs = lang === 'as';
  const bizName = answers.businessName?.trim();
  const indLabel = answers.industry ? labelIndustry(answers.industry, lang) : '';

  const opsItems: string[] = [];
  if (answers.departments?.length) {
    opsItems.push(...answers.departments.slice(0, 3).map((d) => d.replace(/_/g, ' ')));
  }
  if (answers.industrySpecific) {
    Object.values(answers.industrySpecific)
      .filter((v) => v && v.trim())
      .slice(0, 2)
      .forEach((v) => opsItems.push(v.trim().slice(0, 28)));
  }
  if (answers.dailyFlow?.trim() && opsItems.length < 3) {
    opsItems.push(answers.dailyFlow.trim().slice(0, 32));
  }

  const challengeItems = (answers.painPoints ?? []).slice(0, 4).map((p) => labelPainPoint(p, lang));
  if (challengeItems.length === 0 && answers.biggestProblem?.trim()) {
    challengeItems.push(answers.biggestProblem.trim().slice(0, 30));
  }

  const toolItems = (answers.existingToolTypes ?? []).slice(0, 4).map((t) => labelTool(t, lang));
  if (answers.toolsUsed?.trim() && toolItems.length < 4) {
    toolItems.push(answers.toolsUsed.trim().slice(0, 26));
  }

  const peopleItems: string[] = [];
  if (answers.teamSize) {
    peopleItems.push(isAs ? `${answers.teamSize} জন` : `${answers.teamSize} people`);
  }
  if (answers.role?.trim()) peopleItems.push(answers.role.trim().slice(0, 24));
  if (answers.whoAffected?.trim()) peopleItems.push(answers.whoAffected.trim().slice(0, 26));

  const oppItems: string[] = [];
  if (answers.priorityAreas?.length) {
    oppItems.push(...answers.priorityAreas.slice(0, 3));
  } else if (answers.solutions?.length) {
    oppItems.push(...answers.solutions.slice(0, 3).map((s) => labelSolution(s, lang)));
  } else {
    if ((answers.painPoints ?? []).includes('procurement_materials')) {
      oppItems.push(isAs ? 'ক্ৰয়-চালান মিলোৱা' : 'Matched PO & delivery');
    }
    if ((answers.painPoints ?? []).includes('manual_work')) {
      oppItems.push(isAs ? 'কম দুবাৰ এণ্ট্ৰি' : 'Remove double entry');
    }
    if ((answers.painPoints ?? []).includes('whatsapp')) {
      oppItems.push(isAs ? 'একক স্পষ্ট ৰেকৰ্ড' : 'Single clean record');
    }
    if ((answers.painPoints ?? []).includes('visibility')) {
      oppItems.push(isAs ? 'মালিকৰ স্পষ্ট ছবি' : 'Clear owner view');
    }
  }

  const branches: MindMapBranch[] = [
    {
      id: 'operations',
      label: isAs ? 'দৈনন্দিন কাম' : 'Operations',
      tone: 'navy',
      items: opsItems,
      stageId: 'operations',
    },
    {
      id: 'challenges',
      label: isAs ? 'মূল বাধা' : 'Challenges',
      tone: 'brick',
      items: challengeItems,
      stageId: 'challenges',
    },
    {
      id: 'tools',
      label: isAs ? 'বৰ্তমান সঁজুলি' : 'Current tools',
      tone: 'slate',
      items: toolItems,
      stageId: 'systems',
    },
    {
      id: 'people',
      label: isAs ? 'দল ও দায়িত্ব' : 'People & roles',
      tone: 'ink',
      items: peopleItems,
      stageId: 'business',
    },
    {
      id: 'opportunities',
      label: isAs ? 'সুযোগ' : 'Opportunities',
      tone: 'sage',
      items: oppItems,
      stageId: 'improvements',
    },
  ];

  const filledCount = branches.reduce((s, b) => s + (b.items.length > 0 ? 1 : 0), 0);

  return {
    centerTitle: bizName || indLabel || (isAs ? 'আপোনাৰ ব্যৱসায়' : 'Your Business'),
    centerSubtitle: bizName && indLabel ? indLabel : isAs ? 'লাইভ ব্যৱসায়িক মেপ' : 'Live business map',
    branches,
    filledCount,
  };
}

/**
 * Deterministic 10-section Discovery Brief for Admin review.
 * STRICT RULE: Customer statements and unverified hypotheses are ALWAYS kept separate.
 * Zero invented financial losses, percentages, or unstated causes.
 */
export function generateDiscoveryBrief(
  answers: Partial<SurveyAnswers>,
  lang: AjasipoLang = 'en'
): StructuredDiscoveryBrief {
  const isAs = lang === 'as';
  const clean = (s?: string) => (s && s.trim() ? s.trim() : '');
  const pains = answers.painPoints ?? [];
  const tools = answers.existingToolTypes ?? [];

  const profileItems: { k: string; v: string }[] = [
    { k: isAs ? 'ব্যৱসায়' : 'Business', v: clean(answers.businessName) || '—' },
    { k: isAs ? 'উদ্যোগ' : 'Industry', v: answers.industry ? labelIndustry(answers.industry, lang) : '—' },
    { k: isAs ? 'স্থান' : 'Location', v: clean(answers.location) || '—' },
    { k: isAs ? 'দলৰ আকাৰ' : 'Team size', v: clean(answers.teamSize) || '—' },
    { k: isAs ? 'যোগাযোগকাৰী' : 'Contact & role', v: [clean(answers.fullName), clean(answers.role)].filter(Boolean).join(' · ') || '—' },
  ];

  if (clean(answers.businessSummary)) {
    profileItems.push({ k: isAs ? 'ব্যৱসায়ৰ সাৰাংশ' : 'Customer summary', v: clean(answers.businessSummary) });
  }

  const workflowStatements: string[] = [];
  if (clean(answers.dailyFlow)) workflowStatements.push(clean(answers.dailyFlow));
  if (clean(answers.currentManagement)) workflowStatements.push(clean(answers.currentManagement));
  if (clean(answers.peopleResponsibilities)) {
    workflowStatements.push(`${isAs ? 'দায়িত্ব:' : 'Responsibilities:'} ${clean(answers.peopleResponsibilities)}`);
  }
  if (clean(answers.approvalBottlenecks)) {
    workflowStatements.push(`${isAs ? 'অনুমোদন:' : 'Approvals:'} ${clean(answers.approvalBottlenecks)}`);
  }
  if (answers.industrySpecific) {
    Object.entries(answers.industrySpecific).forEach(([k, v]) => {
      if (clean(v)) workflowStatements.push(`${k}: ${clean(v)}`);
    });
  }
  if (clean(answers.procRaiseMethod)) workflowStatements.push(`PR/PO raised via: ${clean(answers.procRaiseMethod)}`);
  if (clean(answers.procApprover)) workflowStatements.push(`Purchase approval: ${clean(answers.procApprover)}`);
  if (clean(answers.procDeliveryVerify)) workflowStatements.push(`Delivery verification: ${clean(answers.procDeliveryVerify)}`);
  if (clean(answers.procShortageDetect)) workflowStatements.push(`Shortage detection: ${clean(answers.procShortageDetect)}`);
  if (clean(answers.procInvoiceMatch)) workflowStatements.push(`PO-invoice matching: ${clean(answers.procInvoiceMatch)}`);
  if (clean(answers.procProjectAlloc)) workflowStatements.push(`Project allocation: ${clean(answers.procProjectAlloc)}`);

  const impactStatements: string[] = [];
  if (clean(answers.unresolvedImpact)) impactStatements.push(clean(answers.unresolvedImpact));
  if (clean(answers.whoAffected)) impactStatements.push(`${isAs ? 'প্ৰভাৱিত:' : 'Affected:'} ${clean(answers.whoAffected)}`);
  if (clean(answers.hoursLostWeekly)) impactStatements.push(`${isAs ? 'ব্যৱহাৰকাৰীয়ে উল্লেখ কৰা সময়:' : 'Reported effort/week:'} ${clean(answers.hoursLostWeekly)}`);
  if (clean(answers.manualTimeSpent)) impactStatements.push(`${isAs ? 'পুনৰাবৃত্তিমূলক সময়:' : 'Manual task time:'} ${clean(answers.manualTimeSpent)}`);
  if (clean(answers.manualDelayImpact)) impactStatements.push(`${isAs ? 'পলমৰ প্ৰভাৱ:' : 'If delayed/missed:'} ${clean(answers.manualDelayImpact)}`);

  // Clearly unverified hypotheses strictly derived from stated patterns — no invented metrics!
  const hypotheses: string[] = [];
  if (pains.includes('whatsapp') || tools.includes('whatsapp')) {
    hypotheses.push(
      isAs
        ? 'অনুমান: অৰ্ডাৰ আৰু অনুমোদন চেটত থকাৰ বাবে তথ্য বিচাৰি উলিয়াবলৈ আৰু হিচাপ মিলাবলৈ অসুবিধা হ’ব পাৰে (আলোচনাত নিশ্চিত কৰিব লাগিব)।'
        : 'Hypothesis: Operational commitments sitting in chat threads may be difficult to search, verify, or audit reliably (confirm during discovery call).'
    );
  }
  if (pains.includes('manual_work') || pains.includes('duplication')) {
    hypotheses.push(
      isAs
        ? 'অনুমান: একেটা তথ্য কেইবাঠাইতো লিখা-পঢ়া হোৱাৰ ফলত পলম আৰু ভুলৰ সম্ভাৱনা বাঢ়িব পাৰে।'
        : 'Hypothesis: Re-entering the same data across disconnected steps may introduce avoidable delays and copy errors.'
    );
  }
  if (pains.includes('procurement_materials')) {
    hypotheses.push(
      isAs
        ? 'অনুমান: PO, চালান আৰু বিলৰ মাজত স্পষ্ট সংযোগ নথকাত অমিল পেমেণ্টৰ আগতে ধৰা নপৰিব পাৰে।'
        : 'Hypothesis: Without a linked PO → delivery slip → invoice record, quantity or rate mismatches may surface only after payment.'
    );
  }
  if (pains.includes('visibility') || pains.includes('slow_decisions')) {
    hypotheses.push(
      isAs
        ? 'অনুমান: মালিকৰ ওচৰত একক আপডেট নোহোৱাত সিদ্ধান্তবোৰ মৌখিক ফ’ল’-আপৰ ওপৰত নিৰ্ভৰ কৰিব পাৰে।'
        : 'Hypothesis: Decisions may depend on verbal follow-ups because operational status is not consolidated in one place.'
    );
  }
  if (hypotheses.length === 0) {
    hypotheses.push(
      isAs
        ? 'এতিয়ালৈকে কোনো স্পষ্ট মূল-কাৰণ অনুমান নাই — প্ৰথম আলোচনাত দৈনন্দিন কৰ্মপ্ৰবাহ চাই লোৱা উচিত।'
        : 'No strong root-cause hypothesis yet — walk through one live order or job together during the first consultation.'
    );
  }

  const opportunities: string[] = [];
  if (pains.includes('procurement_materials')) {
    opportunities.push(
      isAs ? 'অৰ্ডাৰৰ পৰা চালান আৰু বিল মিলোৱালৈ এটা স্পষ্ট ধাপ।' : 'Standardize purchase request → approval → delivery receipt → invoice check.'
    );
  }
  if (pains.includes('manual_work') || pains.includes('duplication')) {
    opportunities.push(
      isAs ? 'প্ৰথমে বিনা খৰচৰ সহজ ফৰ্ম বা নিয়মৰ জৰিয়তে দুবাৰ এণ্ট্ৰি কমোৱা।' : 'Eliminate duplicate data entry starting with low-cost process changes before building software.'
    );
  }
  if (pains.includes('whatsapp') || tools.includes('paper')) {
    opportunities.push(
      isAs ? 'গুৰুত্বপূৰ্ণ অনুমোদন আৰু চালানসমূহ এটা অনুসন্ধানযোগ্য স্থানত ৰখা।' : 'Move high-stakes approvals and delivery proofs out of ad-hoc chat into a searchable record.'
    );
  }
  if (clean(answers.successDefinition)) {
    opportunities.push(`${isAs ? 'গ্ৰাহকৰ লক্ষ্য:' : 'Customer target:'} ${clean(answers.successDefinition)}`);
  }
  if (clean(answers.fasterSimpler)) {
    opportunities.push(`${isAs ? 'সহজ কৰিবলগীয়া:' : 'To simplify:'} ${clean(answers.fasterSimpler)}`);
  }

  const nextSteps: string[] = [
    isAs
      ? `১. ${answers.preferredContact ? answers.preferredContact : 'ফোন / WhatsApp'}-ৰ জৰিয়তে চুটি প্ৰাথমিক আলোচনা আয়োজন কৰক।`
      : `1. Schedule a short discovery call via ${answers.preferredContact || 'preferred contact method'}.`,
    isAs
      ? '২. এটা বাস্তৱ অৰ্ডাৰ বা কাম আৰম্ভৰ পৰা পেমেণ্টলৈ একেলগে মেপ কৰক।'
      : '2. Trace one real end-to-end order, job, or purchase together to verify bottlenecks.',
  ];
  if (answers.industry === 'construction' || shouldShowProcurementFollowUp(answers)) {
    nextSteps.push(
      isAs
        ? '৩. প্ৰাসংগিক হ’লে KARYO-ৰ বাস্তৱ প্ৰ’ট’টাইপ উদাহৰণ হিচাপে দেখুৱাওক।'
        : '3. Optionally walk through KARYO as a concrete reference for procurement and 3-way matching.'
    );
  }
  nextSteps.push(
    isAs
      ? '৪. চফটৱেৰ কিনাৰ আগতে বিনা খৰচৰ প্ৰক্ৰিয়া শুধৰণি আৰু লিখিত পৰামৰ্শ দিয়ক।'
      : '4. Separate no-cost process fixes from custom tool options in a clear written proposal.'
  );

  return {
    businessProfile: {
      label: isAs ? '১. ব্যৱসায়িক পৰিচয়' : '1. Business Profile',
      items: profileItems,
    },
    workflowDescription: {
      label: isAs ? '২. কৰ্মপ্ৰবাহৰ বিৱৰণ (গ্ৰাহকৰ বক্তব্য)' : '2. Workflow Description (Customer statements)',
      statements: workflowStatements,
    },
    identifiedChallenges: {
      label: isAs ? '৩. চিনাক্তকৃত সমস্যা' : '3. Identified Challenges',
      items: pains.map((p) => labelPainPoint(p, lang)),
      customerStatement: clean(answers.biggestProblem) || clean(answers.voiceTranscript),
    },
    existingTools: {
      label: isAs ? '৪. বৰ্তমানৰ সঁজুলি আৰু প্ৰণালী' : '4. Existing Tools & Systems',
      tools: [...tools.map((t) => labelTool(t, lang)), ...(clean(answers.toolsUsed) ? [clean(answers.toolsUsed)] : [])],
      notes: [clean(answers.toolFeedback), clean(answers.integrationSystems)].filter(Boolean).join(' · '),
    },
    operationalImpact: {
      label: isAs ? '৫. কাম-কাজত প্ৰভাৱ (গ্ৰাহকে জনোৱা মতে)' : '5. Operational Impact (Reported by customer)',
      statements: impactStatements,
      severityNote: answers.impactScale
        ? isAs
          ? `গ্ৰাহকে দিয়া গুৰুত্ব: ${answers.impactScale} / ৫`
          : `Customer-rated severity: ${answers.impactScale} / 5`
        : '',
    },
    rootCauseHypotheses: {
      label: isAs ? '৬. সম্ভাৱ্য মূল-কাৰণৰ অনুমান' : '6. Possible Root-Cause Hypotheses',
      disclaimer: isAs
        ? 'অনিশ্চিত অনুমান — এইবোৰ গ্ৰাহকৰ বক্তব্য নহয়; আলোচনাত যাচাই কৰিব লাগিব।'
        : 'Unverified hypotheses derived from selected patterns — NOT confirmed facts or customer quotes.',
      hypotheses,
    },
    improvementOpportunities: {
      label: isAs ? '৭. উন্নতিৰ সুযোগ' : '7. Improvement Opportunities',
      items: opportunities,
    },
    priorityAreas: {
      label: isAs ? '৮. অগ্ৰাধিকাৰ ক্ষেত্ৰ' : '8. Priority Areas',
      items: [
        ...(answers.priorityAreas ?? []),
        ...(answers.solutions ?? []).map((s) => labelSolution(s, lang)),
      ].filter((v, i, arr) => v && arr.indexOf(v) === i),
    },
    implementationReadiness: {
      label: isAs ? '৯. কাৰ্যকৰী প্ৰস্তুতি' : '9. Implementation Readiness',
      items: [
        { k: isAs ? 'সময়সীমা' : 'Timeline', v: clean(answers.timeline) || '—' },
        { k: isAs ? 'প্ৰস্তুতি স্ক’ৰ' : 'Readiness', v: answers.readinessScore ? `${answers.readinessScore} / 5` : '—' },
        { k: isAs ? 'টেক দল' : 'In-house tech team', v: clean(answers.hasTechTeam) || '—' },
        { k: isAs ? 'বাজেট স্থিতি' : 'Budget context', v: clean(answers.budgetRange) || clean(answers.budgetStatus) || '—' },
        { k: isAs ? 'যোগাযোগৰ মাধ্যম' : 'Preferred contact', v: clean(answers.preferredContact) || '—' },
      ],
    },
    recommendedNextSteps: {
      label: isAs ? '১০. পৰামৰ্শিত পৰৱৰ্তী পদক্ষেপ' : '10. Recommended Consultation Next Steps',
      steps: nextSteps,
    },
  };
}
