export interface SurveyAnswers {
  // Stage 1 — About You
  fullName: string;
  businessName: string;
  industry: string;
  location: string;
  role: string;
  email: string;
  phone: string;

  // Stage 2 — Understanding Your Business
  businessSummary: string;
  teamSize: string;
  currentManagement: string;
  departments: string[];

  // Stage 3 — Identifying the Problem
  painPoints: string[];
  biggestProblem: string;
  frequency: string;
  whoAffected: string;
  unresolvedImpact: string;

  // Stage 4 — Existing Tools & Workflows
  existingToolTypes: string[];
  toolsUsed: string;
  toolFeedback: string;
  needsIntegration: string;
  integrationSystems: string;

  // Stage 5 — What Would You Like to Build?
  solutions: string[];
  solutionGoal: string;
  targetUsers: string;
  platformPreference: string;
  references: string;

  // Conditional Follow-Ups (Stage 5)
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

  // Stage 6 — Expected Outcomes
  successDefinition: string;
  fasterSimpler: string;
  tasksToAutomate: string;
  expectedUsers: string;
  importantIntegrations: string;
  deploymentModel: string;

  // Stage 7 — Project Readiness
  timeline: string;
  budgetStatus: string;
  budgetRange: string;
  hasTechTeam: string;
  wantsConsultation: string;
  preferredContact: string;
  anythingElse: string;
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

  painPoints: [],
  biggestProblem: '',
  frequency: '',
  whoAffected: '',
  unresolvedImpact: '',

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
  wantsConsultation: '',
  preferredContact: '',
  anythingElse: '',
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
