export interface VoiceTranscriptEntry {
  questionId: string;
  questionLabel: string;
  transcript: string;
  language: 'en-IN' | 'as-IN' | 'hi-IN';
  durationSec: number;
  recordedAt: string;
}

export interface SurveyAnswers {
  // Stage 1 — About You / Business Profile
  fullName: string;
  businessName: string;
  industry: string;
  location: string;
  role: string;
  email: string;
  phone: string;

  // Stage 2 — Understanding Daily Operations
  businessSummary: string;
  teamSize: string;
  currentManagement: string;
  departments: string[];
  dailyFlow: string;
  workflowStyle: string;
  peopleResponsibilities: string;
  approvalBottlenecks: string;

  // Stage 3 — Operational Problems & Impact
  painPoints: string[];
  biggestProblem: string;
  frequency: string;
  impactScale: number; // 1–5
  whoAffected: string;
  unresolvedImpact: string;
  hoursLostWeekly: string;

  // Challenge Deep-Dive: Procurement & Material Tracking
  procRaiseMethod: string;
  procApprover: string;
  procDeliveryVerify: string;
  procShortageDetect: string;
  procInvoiceMatch: string;
  procProjectAlloc: string;

  // Challenge Deep-Dive: Repeated Manual Work
  manualActivities: string;
  manualWhoPerforms: string;
  manualFrequency: string;
  manualTimeSpent: string;
  manualDelayImpact: string;

  // Industry-Specific Deep-Dive (Construction / Retail / Services / Manufacturing / General)
  industrySpecific: Record<string, string>;

  // Stage 4 — Existing Tools & Systems
  existingToolTypes: string[];
  toolsUsed: string;
  toolFeedback: string;
  needsIntegration: string;
  integrationSystems: string;

  // Stage 5 — Desired Improvements & What to Build
  solutions: string[];
  solutionGoal: string;
  targetUsers: string;
  platformPreference: string;
  references: string;
  priorityAreas: string[];

  // Conditional Follow-Ups (Solution Interest)
  aiDecisions: string;
  aiKnowledgeSources: string;
  aiDesiredAutomation: string;
  appWorkflows: string;
  appRolesApprovals: string;
  appReporting: string;
  autoSystems: string;
  autoTriggers: string;
  mobileFieldUsers: string;
  mobileConnectivity: string;
  mobileDevices: string;
  saasCustomers: string;
  saasVision: string;
  saasMonetisation: string;

  // Outcomes & Success
  successDefinition: string;
  fasterSimpler: string;
  tasksToAutomate: string;
  expectedUsers: string;
  importantIntegrations: string;
  deploymentModel: string;

  // Stage 6 — Readiness & Consultation
  timeline: string;
  budgetStatus: string;
  budgetRange: string;
  hasTechTeam: string;
  readinessScore: number; // 1–5
  wantsConsultation: string;
  preferredContact: string;
  anythingElse: string;
  consentAccepted: boolean;

  // Voice Transcripts & Audio Q&A (kept strictly separate from typed answers)
  voiceTranscript: string;
  voiceTranscriptLang: 'en-IN' | 'as-IN' | 'hi-IN' | '';
  audioQa: VoiceTranscriptEntry[];

  // Entry context
  entrySource?: 'direct' | 'assistant' | 'karyo-page' | 'audio-qa';
  productInterest?: string;
}

export const EMPTY_SURVEY_ANSWERS: SurveyAnswers = {
  fullName: '',
  businessName: '',
  industry: '',
  location: '',
  role: '',
  email: '',
  phone: '',

  businessSummary: '',
  teamSize: '',
  currentManagement: '',
  departments: [],
  dailyFlow: '',
  workflowStyle: '',
  peopleResponsibilities: '',
  approvalBottlenecks: '',

  painPoints: [],
  biggestProblem: '',
  frequency: '',
  impactScale: 3,
  whoAffected: '',
  unresolvedImpact: '',
  hoursLostWeekly: '',

  procRaiseMethod: '',
  procApprover: '',
  procDeliveryVerify: '',
  procShortageDetect: '',
  procInvoiceMatch: '',
  procProjectAlloc: '',

  manualActivities: '',
  manualWhoPerforms: '',
  manualFrequency: '',
  manualTimeSpent: '',
  manualDelayImpact: '',

  industrySpecific: {},

  existingToolTypes: [],
  toolsUsed: '',
  toolFeedback: '',
  needsIntegration: '',
  integrationSystems: '',

  solutions: [],
  solutionGoal: '',
  targetUsers: '',
  platformPreference: '',
  references: '',
  priorityAreas: [],

  aiDecisions: '',
  aiKnowledgeSources: '',
  aiDesiredAutomation: '',
  appWorkflows: '',
  appRolesApprovals: '',
  appReporting: '',
  autoSystems: '',
  autoTriggers: '',
  mobileFieldUsers: '',
  mobileConnectivity: '',
  mobileDevices: '',
  saasCustomers: '',
  saasVision: '',
  saasMonetisation: '',

  successDefinition: '',
  fasterSimpler: '',
  tasksToAutomate: '',
  expectedUsers: '',
  importantIntegrations: '',
  deploymentModel: '',

  timeline: '',
  budgetStatus: '',
  budgetRange: '',
  hasTechTeam: '',
  readinessScore: 3,
  wantsConsultation: '',
  preferredContact: '',
  anythingElse: '',
  consentAccepted: false,

  voiceTranscript: '',
  voiceTranscriptLang: '',
  audioQa: [],

  entrySource: 'direct',
  productInterest: '',
};

export type InquiryStatus = 'new' | 'reviewing' | 'contacted' | 'qualified' | 'archived';

export interface DiscoveryVoiceNoteRow {
  id: string;
  inquiry_id: string;
  storage_path: string;
  mime_type: string;
  duration_sec: number;
  file_size_bytes: number;
  language: 'en' | 'as';
  created_at: string;
}

export interface DiscoveryInquiryRow {
  id: string;
  submission_code: string;
  language: 'en' | 'as';
  status: InquiryStatus;
  full_name: string;
  business_name: string;
  industry: string;
  location: string | null;
  role: string | null;
  email: string;
  phone: string | null;
  timeline: string | null;
  budget_status: string | null;
  budget_range: string | null;
  primary_problem: string | null;
  requested_solutions: string[];
  answers: Partial<SurveyAnswers>;
  internal_notes: string;
  created_at: string;
  updated_at: string;
}

export interface StructuredDiscoveryBrief {
  businessProfile: {
    label: string;
    items: { k: string; v: string }[];
  };
  workflowDescription: {
    label: string;
    statements: string[];
  };
  identifiedChallenges: {
    label: string;
    items: string[];
    customerStatement: string;
  };
  existingTools: {
    label: string;
    tools: string[];
    notes: string;
  };
  operationalImpact: {
    label: string;
    statements: string[];
    severityNote: string;
  };
  rootCauseHypotheses: {
    label: string;
    disclaimer: string;
    hypotheses: string[];
  };
  improvementOpportunities: {
    label: string;
    items: string[];
  };
  priorityAreas: {
    label: string;
    items: string[];
  };
  implementationReadiness: {
    label: string;
    items: { k: string; v: string }[];
  };
  recommendedNextSteps: {
    label: string;
    steps: string[];
  };
}
