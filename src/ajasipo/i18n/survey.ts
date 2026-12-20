import { AjasipoLang } from './LanguageContext';

export interface SurveyOption {
  value: string;
  label: string;
}

export interface SurveyCopy {
  metaTitle: string;
  pageTitle: string;
  badge: string;
  intro: string;
  backHome: string;
  shareBtn: string;
  sharedBtn: string;
  draftSaved: string;
  resetDraft: string;
  resetConfirm: string;
  optionalTag: string;
  multiHint: string;
  stepOf: (current: number, total: number) => string;
  backBtn: string;
  continueBtn: string;
  reviewBtn: string;
  submitBtn: string;
  submittingBtn: string;
  editBtn: string;
  privacyTitle: string;
  privacyText: string;
  errors: {
    required: string;
    invalidEmail: string;
    selectOne: string;
    fixAbove: string;
  };
  stages: {
    id: string;
    shortTitle: string;
    title: string;
    subtitle: string;
  }[];
  fields: {
    // Stage 1
    fullName: string;
    fullNamePh: string;
    businessName: string;
    businessNamePh: string;
    industry: string;
    industryPh: string;
    location: string;
    locationPh: string;
    role: string;
    rolePh: string;
    email: string;
    emailPh: string;
    phone: string;
    phonePh: string;

    // Stage 2
    businessSummary: string;
    businessSummaryPh: string;
    teamSize: string;
    currentManagement: string;
    currentManagementPh: string;
    departments: string;

    // Stage 3
    painPoints: string;
    biggestProblem: string;
    biggestProblemPh: string;
    frequency: string;
    whoAffected: string;
    whoAffectedPh: string;
    unresolvedImpact: string;
    unresolvedImpactPh: string;

    // Stage 4
    existingToolTypes: string;
    toolsUsed: string;
    toolsUsedPh: string;
    toolFeedback: string;
    toolFeedbackPh: string;
    needsIntegration: string;
    integrationSystems: string;
    integrationSystemsPh: string;

    // Stage 5
    solutions: string;
    notSureHighlightTitle: string;
    notSureHighlightDesc: string;
    solutionGoal: string;
    solutionGoalPh: string;
    targetUsers: string;
    targetUsersPh: string;
    platformPreference: string;
    references: string;
    referencesPh: string;

    // Conditional
    conditionalBadge: string;
    conditionalTitle: string;
    aiGroup: string;
    aiDecisions: string;
    aiDecisionsPh: string;
    aiKnowledgeSources: string;
    aiKnowledgeSourcesPh: string;
    aiDesiredAutomation: string;
    aiDesiredAutomationPh: string;
    appGroup: string;
    appWorkflows: string;
    appWorkflowsPh: string;
    appRolesApprovals: string;
    appRolesApprovalsPh: string;
    appReporting: string;
    appReportingPh: string;
    autoGroup: string;
    autoSystems: string;
    autoSystemsPh: string;
    autoTriggers: string;
    autoTriggersPh: string;
    mobileGroup: string;
    mobileFieldUsers: string;
    mobileFieldUsersPh: string;
    mobileConnectivity: string;
    mobileConnectivityPh: string;
    mobileDevices: string;
    mobileDevicesPh: string;
    saasGroup: string;
    saasCustomers: string;
    saasCustomersPh: string;
    saasVision: string;
    saasVisionPh: string;
    saasMonetisation: string;
    saasMonetisationPh: string;

    // Stage 6
    successDefinition: string;
    successDefinitionPh: string;
    fasterSimpler: string;
    fasterSimplerPh: string;
    tasksToAutomate: string;
    tasksToAutomatePh: string;
    expectedUsers: string;
    expectedUsersPh: string;
    importantIntegrations: string;
    importantIntegrationsPh: string;
    deploymentModel: string;

    // Stage 7
    timeline: string;
    budgetStatus: string;
    budgetRange: string;
    hasTechTeam: string;
    wantsConsultation: string;
    preferredContact: string;
    anythingElse: string;
    anythingElsePh: string;
  };
  options: {
    industries: SurveyOption[];
    teamSizes: SurveyOption[];
    departments: SurveyOption[];
    painPoints: SurveyOption[];
    frequencies: SurveyOption[];
    existingToolTypes: SurveyOption[];
    yesNoUnsure: SurveyOption[];
    solutions: SurveyOption[];
    platforms: SurveyOption[];
    deploymentModels: SurveyOption[];
    timelines: SurveyOption[];
    budgetStatuses: SurveyOption[];
    budgetRanges: SurveyOption[];
    contactMethods: SurveyOption[];
  };
  review: {
    title: string;
    subtitle: string;
    emptyVal: string;
  };
  confirm: {
    storedTitle: string;
    storedSubtitle: string;
    refLabel: string;
    dateLabel: string;
    copyBtn: string;
    copiedBtn: string;
    downloadBtn: string;
    startNewBtn: string;
    backHomeBtn: string;
    unconfiguredTitle: string;
    unconfiguredSubtitle: string;
    emailFallbackBtn: string;
    downloadJsonBtn: string;
    setupNote: string;
    errorBanner: string;
  };
}

export const SURVEY_COPY: Record<AjasipoLang, SurveyCopy> = {
  en: {
    metaTitle: 'Business Requirement Discovery — AJASIPO',
    pageTitle: 'Business Requirement Discovery',
    badge: 'AJASIPO · GUIDED DISCOVERY',
    intro:
      "Tell us how your business works, what challenges you face and what you wish existed. We'll explore the right technology with you.",
    backHome: 'Back to AJASIPO',
    shareBtn: 'Share link',
    sharedBtn: 'Link copied',
    draftSaved: 'Draft saved locally',
    resetDraft: 'Clear draft',
    resetConfirm: 'Clear all saved answers and restart the survey?',
    optionalTag: 'Optional',
    multiHint: 'Select all that apply',
    stepOf: (c, t) => `Stage ${c} of ${t}`,
    backBtn: 'Back',
    continueBtn: 'Continue',
    reviewBtn: 'Review Answers',
    submitBtn: 'Submit Discovery',
    submittingBtn: 'Submitting…',
    editBtn: 'Edit',
    privacyTitle: 'Privacy & Data Protection',
    privacyText:
      'Your answers are used solely to understand your business requirement and prepare a relevant discussion. Submitted inquiries are private and never shared publicly.',
    errors: {
      required: 'This field is required.',
      invalidEmail: 'Please enter a valid email address.',
      selectOne: 'Please select at least one option.',
      fixAbove: 'Please complete the highlighted fields before continuing.',
    },
    stages: [
      {
        id: 'about',
        shortTitle: 'About You',
        title: 'About You',
        subtitle: 'Who should we speak with and what sector do you operate in?',
      },
      {
        id: 'business',
        shortTitle: 'Business',
        title: 'Understanding Your Business',
        subtitle: 'Help us understand your team and day-to-day operations.',
      },
      {
        id: 'problem',
        shortTitle: 'Problem',
        title: 'Identifying the Problem',
        subtitle: 'What is currently difficult, repetitive, time-consuming or expensive?',
      },
      {
        id: 'tools',
        shortTitle: 'Tools',
        title: 'Existing Tools & Workflows',
        subtitle: 'How do you handle work today, and what already exists?',
      },
      {
        id: 'build',
        shortTitle: 'Solution',
        title: 'What Would You Like to Build?',
        subtitle: 'Pick ideas that feel relevant — or simply tell us you want help exploring.',
      },
      {
        id: 'outcomes',
        shortTitle: 'Outcomes',
        title: 'Expected Outcomes',
        subtitle: 'Describe what a successful result looks like in your own words.',
      },
      {
        id: 'readiness',
        shortTitle: 'Readiness',
        title: 'Project Readiness',
        subtitle: 'Timeline, planning context, and how you prefer to continue.',
      },
      {
        id: 'review',
        shortTitle: 'Review',
        title: 'Review & Submit',
        subtitle: 'Check your responses before sharing them with AJASIPO.',
      },
    ],
    fields: {
      fullName: 'Full name',
      fullNamePh: 'Your full name',
      businessName: 'Business / organisation name',
      businessNamePh: 'Company, firm or organisation',
      industry: 'Industry',
      industryPh: 'Select an industry',
      location: 'City / district / location',
      locationPh: 'e.g. Guwahati, Assam',
      role: 'Your role in the business',
      rolePh: 'e.g. Founder, Operations Head, Director',
      email: 'Email address',
      emailPh: 'you@company.com',
      phone: 'Phone / WhatsApp number',
      phonePh: '+91 98XXX XXXXX',

      businessSummary: 'What does your business do?',
      businessSummaryPh: 'Briefly describe your products, services, or core operations…',
      teamSize: 'How many people are involved in your daily operations?',
      currentManagement: 'How do you currently manage your business activities?',
      currentManagementPh: 'Describe a typical workflow from order/request to completion…',
      departments: 'Which departments or workflows are involved?',

      painPoints: 'What is currently difficult, repetitive, time-consuming or expensive in your business?',
      biggestProblem: 'Describe the biggest problem.',
      biggestProblemPh: 'Walk us through what breaks down or slows everyone down…',
      frequency: 'How frequently does it occur?',
      whoAffected: 'Who is affected?',
      whoAffectedPh: 'e.g. owners, accountants, site supervisors, customers',
      unresolvedImpact: 'What happens if the problem remains unresolved?',
      unresolvedImpactPh: 'e.g. billing leaks, delayed deliveries, lost leads, staff fatigue',

      existingToolTypes: 'How does your business currently handle its operations?',
      toolsUsed: 'Which tools are currently used?',
      toolsUsedPh: 'e.g. Excel, Tally Prime, WhatsApp groups, Zoho, Google Drive',
      toolFeedback: 'What do you like or dislike about them?',
      toolFeedbackPh: 'What works well, and what feels clunky or missing?',
      needsIntegration: 'Would the new solution need to connect with existing software?',
      integrationSystems: 'If yes, which software or systems?',
      integrationSystemsPh: 'e.g. Tally, GST portal, WhatsApp Business, payment gateway, ERP',

      solutions: 'Which directions interest you?',
      notSureHighlightTitle: "I'm not sure what I need; I just know there's a problem.",
      notSureHighlightDesc:
        'No technical terminology required — AJASIPO will help figure out whether you need an app, AI, automation, or a simpler workflow.',
      solutionGoal: 'What should the solution do?',
      solutionGoalPh: 'In plain words, what would make your daily work easier?',
      targetUsers: 'Who will use it?',
      targetUsersPh: 'e.g. management, office staff, field teams, vendors, customers',
      platformPreference: 'Desktop, mobile or both?',
      references: 'Do you have examples or reference applications?',
      referencesPh: 'Links or app names you admire (optional)',

      conditionalBadge: 'Smart Follow-Up',
      conditionalTitle: 'A few focused questions based on what you selected',
      aiGroup: 'AI & Intelligent Systems',
      aiDecisions: 'Which repetitive decisions or queries take the most time?',
      aiDecisionsPh: 'e.g. classifying invoices, answering client questions, summarizing reports',
      aiKnowledgeSources: 'What documents, data, or knowledge sources exist?',
      aiKnowledgeSourcesPh: 'e.g. PDFs, invoices, WhatsApp logs, spreadsheets, SOP manuals',
      aiDesiredAutomation: 'What should AI draft, flag, or handle automatically?',
      aiDesiredAutomationPh: 'Describe where human review stays in control vs. automation…',
      appGroup: 'Business Applications',
      appWorkflows: 'Which core workflows need to live in one place?',
      appWorkflowsPh: 'e.g. PO → delivery → invoice → payment',
      appRolesApprovals: 'What user roles and approval steps matter?',
      appRolesApprovalsPh: 'e.g. staff drafts, manager approves, owner releases payment',
      appReporting: 'What reports or dashboards do you need most?',
      appReportingPh: 'e.g. project margins, pending approvals, overdue balances',
      autoGroup: 'Workflow Automation',
      autoSystems: 'Which systems need to exchange data?',
      autoSystemsPh: 'e.g. Google Sheets ↔ WhatsApp ↔ Tally',
      autoTriggers: 'Which tasks should trigger automatically?',
      autoTriggersPh: 'e.g. send alert when payment is due or stock drops below threshold',
      mobileGroup: 'Mobile Application',
      mobileFieldUsers: 'Who will use the mobile app in the field?',
      mobileFieldUsersPh: 'e.g. site supervisors, sales reps, delivery staff',
      mobileConnectivity: 'What is internet connectivity like where they work?',
      mobileConnectivityPh: 'e.g. strong 4G/5G, patchy rural sites, needs offline mode',
      mobileDevices: 'What devices and languages should be supported?',
      mobileDevicesPh: 'e.g. budget Android phones, English + Assamese',
      saasGroup: 'New SaaS / Digital Product',
      saasCustomers: 'Who are your target customers?',
      saasCustomersPh: 'e.g. SMEs in Northeast India, clinics, contractors, agencies',
      saasVision: 'What is the core product vision?',
      saasVisionPh: 'What gap in the market does this product solve?',
      saasMonetisation: 'How do you plan to monetise it?',
      saasMonetisationPh: 'e.g. monthly subscription, per-seat pricing, marketplace commission, unsure',

      successDefinition: 'What would success look like?',
      successDefinitionPh: 'How will you know this solution genuinely worked?',
      fasterSimpler: 'What should become faster, simpler or more accurate?',
      fasterSimplerPh: 'e.g. daily approvals, monthly reconciliation, customer onboarding',
      tasksToAutomate: 'What tasks should be automated?',
      tasksToAutomatePh: 'List repetitive steps your team currently does by hand…',
      expectedUsers: 'How many users might use the solution?',
      expectedUsersPh: 'e.g. 5 office staff + 20 field users',
      importantIntegrations: 'What integrations are important?',
      importantIntegrationsPh: 'e.g. WhatsApp, Email, Tally, Razorpay, Google Workspace',
      deploymentModel: 'Is there a preferred deployment model?',

      timeline: 'When would you like to begin?',
      budgetStatus: 'Do you have an existing budget?',
      budgetRange: 'Approximate budget range (INR)',
      hasTechTeam: 'Do you already have a technical team?',
      wantsConsultation: 'Would you like a discovery consultation?',
      preferredContact: 'Preferred contact method',
      anythingElse: 'Is there anything else we should know?',
      anythingElsePh: 'Context, constraints, upcoming deadlines, or questions for us…',
    },
    options: {
      industries: [
        { value: 'construction', label: 'Construction and Infrastructure' },
        { value: 'trading', label: 'Trading and Distribution' },
        { value: 'manufacturing', label: 'Manufacturing' },
        { value: 'retail', label: 'Retail and E-commerce' },
        { value: 'hospitality', label: 'Hospitality and Tourism' },
        { value: 'services', label: 'Professional Services' },
        { value: 'healthcare', label: 'Healthcare' },
        { value: 'education', label: 'Education' },
        { value: 'agriculture', label: 'Agriculture' },
        { value: 'other', label: 'Other' },
      ],
      teamSizes: [
        { value: '1-5', label: '1–5 people' },
        { value: '6-15', label: '6–15 people' },
        { value: '16-50', label: '16–50 people' },
        { value: '51-200', label: '51–200 people' },
        { value: '200+', label: '200+ people' },
      ],
      departments: [
        { value: 'operations', label: 'Operations' },
        { value: 'finance', label: 'Finance and Accounting' },
        { value: 'sales', label: 'Sales' },
        { value: 'procurement', label: 'Procurement' },
        { value: 'inventory', label: 'Inventory' },
        { value: 'logistics', label: 'Logistics' },
        { value: 'customers', label: 'Customer Management' },
        { value: 'hr', label: 'Human Resources' },
        { value: 'projects', label: 'Project Management' },
        { value: 'other', label: 'Other' },
      ],
      painPoints: [
        { value: 'manual_work', label: 'Too much manual work' },
        { value: 'spreadsheets', label: 'Excel and spreadsheet dependency' },
        { value: 'whatsapp', label: 'WhatsApp-based coordination' },
        { value: 'visibility', label: 'Lack of reporting and visibility' },
        { value: 'disconnected', label: 'Disconnected software' },
        { value: 'duplication', label: 'Data duplication and errors' },
        { value: 'finance_tracking', label: 'Payment or financial tracking difficulties' },
        { value: 'coordination', label: 'Customer / vendor coordination' },
        { value: 'slow_decisions', label: 'Delayed decision-making' },
        { value: 'other', label: 'Other' },
      ],
      frequencies: [
        { value: 'daily', label: 'Daily' },
        { value: 'weekly', label: 'Several times a week' },
        { value: 'monthly', label: 'Monthly' },
        { value: 'occasionally', label: 'Occasionally / project-based' },
      ],
      existingToolTypes: [
        { value: 'paper', label: 'Paper registers' },
        { value: 'excel', label: 'Excel / Google Sheets' },
        { value: 'whatsapp', label: 'WhatsApp' },
        { value: 'tally', label: 'Tally / accounting software' },
        { value: 'erp_crm', label: 'Existing ERP / CRM' },
        { value: 'custom', label: 'Custom software' },
        { value: 'manual', label: 'Manual processes' },
        { value: 'multiple_disconnected', label: 'Multiple disconnected tools' },
      ],
      yesNoUnsure: [
        { value: 'yes', label: 'Yes' },
        { value: 'no', label: 'No' },
        { value: 'unsure', label: 'Not sure yet' },
      ],
      solutions: [
        { value: 'not_sure', label: "I'm not sure what I need; I just know there's a problem." },
        { value: 'custom_internal', label: 'Custom internal business application' },
        { value: 'operations_platform', label: 'Business operations management platform' },
        { value: 'ai_assistant', label: 'AI-powered assistant' },
        { value: 'automation', label: 'Workflow automation' },
        { value: 'dashboard', label: 'Management dashboard' },
        { value: 'customer_portal', label: 'Customer portal' },
        { value: 'vendor_portal', label: 'Vendor / supplier portal' },
        { value: 'inventory_procurement', label: 'Inventory or procurement system' },
        { value: 'finance_workflow', label: 'Finance or accounting workflow' },
        { value: 'mobile_app', label: 'Mobile application' },
        { value: 'new_saas', label: 'New SaaS / digital product' },
        { value: 'other', label: 'Something else' },
      ],
      platforms: [
        { value: 'desktop', label: 'Desktop / Web' },
        { value: 'mobile', label: 'Mobile' },
        { value: 'both', label: 'Both desktop and mobile' },
        { value: 'unsure', label: 'Not sure yet' },
      ],
      deploymentModels: [
        { value: 'cloud', label: 'Cloud (managed web app)' },
        { value: 'on_prem', label: 'On-premise / private server' },
        { value: 'hybrid', label: 'Hybrid' },
        { value: 'unsure', label: 'Open to recommendation' },
      ],
      timelines: [
        { value: 'immediately', label: 'Immediately' },
        { value: '1_month', label: 'Within one month' },
        { value: '3_months', label: 'Within three months' },
        { value: '6_months', label: 'Within six months' },
        { value: 'exploring', label: 'Exploring for now' },
      ],
      budgetStatuses: [
        { value: 'yes', label: 'Yes' },
        { value: 'no', label: 'No' },
        { value: 'need_help', label: 'Need help estimating' },
      ],
      budgetRanges: [
        { value: 'under_1l', label: 'Under ₹1,00,000' },
        { value: '1l_3l', label: '₹1,00,000 – ₹3,00,000' },
        { value: '3l_8l', label: '₹3,00,000 – ₹8,00,000' },
        { value: '8l_20l', label: '₹8,00,000 – ₹20,00,000' },
        { value: '20l_plus', label: '₹20,00,000+' },
        { value: 'prefer_discuss', label: 'Prefer to discuss later' },
      ],
      contactMethods: [
        { value: 'email', label: 'Email' },
        { value: 'phone', label: 'Phone' },
        { value: 'whatsapp', label: 'WhatsApp' },
      ],
    },
    review: {
      title: 'Review your discovery brief',
      subtitle: 'Verify any details below — you can jump back to edit any stage.',
      emptyVal: 'Not provided',
    },
    confirm: {
      storedTitle: 'Discovery inquiry received',
      storedSubtitle:
        'Thank you for sharing your requirements with AJASIPO. Our studio team will review your brief and reach out using your preferred contact method.',
      refLabel: 'Submission Reference',
      dateLabel: 'Received',
      copyBtn: 'Copy full summary',
      copiedBtn: 'Copied',
      downloadBtn: 'Download summary (.txt)',
      startNewBtn: 'Start another survey',
      backHomeBtn: 'Return to AJASIPO',
      unconfiguredTitle: 'Database storage is not connected yet',
      unconfiguredSubtitle:
        'Your answers are complete and saved locally in this browser — nothing has been pretended to be stored on a server. Share this brief directly via email draft, copy it, or download it below.',
      emailFallbackBtn: 'Open pre-filled Email Draft',
      downloadJsonBtn: 'Download JSON backup',
      setupNote:
        'For studio operators: connect Supabase using docs/BACKEND_SETUP.md to enable persistent storage and the private /admin dashboard.',
      errorBanner: 'Submission could not be saved right now. Your answers are still safe in this browser.',
    },
  },
  as: {
    metaTitle: 'ব্যৱসায়িক প্ৰয়োজনীয়তা অন্বেষণ — AJASIPO',
    pageTitle: 'ব্যৱসায়িক প্ৰয়োজনীয়তা অন্বেষণ',
    badge: 'AJASIPO · নিৰ্দেশিত জৰীপ',
    intro:
      'আপোনাৰ ব্যৱসায় কেনেদৰে চলে, আপুনি কি কি সমস্যাৰ সন্মুখীন হয় আৰু আপুনি কেনে ধৰণৰ সমাধান বিচাৰে, আমাক জনাওক। আমি আপোনাৰ সৈতে মিলি উপযুক্ত প্ৰযুক্তিগত সমাধান বিচাৰি উলিয়াম।',
    backHome: 'AJASIPO-লৈ ঘূৰি যাওক',
    shareBtn: 'লিংক শ্বেয়াৰ কৰক',
    sharedBtn: 'লিংক কপি হ’ল',
    draftSaved: 'খচৰা এই ব্ৰাউজাৰত সংৰক্ষিত আছে',
    resetDraft: 'খচৰা মচক',
    resetConfirm: 'সংৰক্ষিত সকলো উত্তৰ মচি জৰীপটো নতুনকৈ আৰম্ভ কৰিব নেকি?',
    optionalTag: 'ঐচ্ছিক',
    multiHint: 'প্ৰযোজ্য সকলোবোৰ বাছনি কৰক',
    stepOf: (c, t) => `স্তৰ ${c} / ${t}`,
    backBtn: 'পাছলৈ',
    continueBtn: 'আগবাঢ়ক',
    reviewBtn: 'উত্তৰসমূহ পৰ্যালোচনা কৰক',
    submitBtn: 'জৰীপ জমা দিয়ক',
    submittingBtn: 'জমা হৈ আছে…',
    editBtn: 'সম্পাদনা',
    privacyTitle: 'গোপনীয়তা আৰু তথ্যৰ সুৰক্ষা',
    privacyText:
      'আপোনাৰ উত্তৰসমূহ কেৱল আপোনাৰ ব্যৱসায়িক প্ৰয়োজন বুজি ল’বলৈ আৰু উপযুক্ত আলোচনা প্ৰস্তুত কৰিবলৈ ব্যৱহাৰ কৰা হ’ব। জমা দিয়া তথ্য সম্পূৰ্ণ ব্যক্তিগত আৰু কেতিয়াও ৰাজহুৱাকৈ প্ৰকাশ কৰা নহয়।',
    errors: {
      required: 'এই তথ্যটো দিয়াটো আৱশ্যক।',
      invalidEmail: 'অনুগ্ৰহ কৰি এটা সঠিক ইমেইল ঠিকনা লিখক।',
      selectOne: 'অনুগ্ৰহ কৰি অন্ততঃ এটা বিকল্প বাছনি কৰক।',
      fixAbove: 'আগবঢ়াৰ আগতে চিহ্নিত অংশবোৰ সম্পূৰ্ণ কৰক।',
    },
    stages: [
      {
        id: 'about',
        shortTitle: 'পৰিচয়',
        title: 'আপোনাৰ বিষয়ে',
        subtitle: 'আমি কাৰ লগত যোগাযোগ কৰিম আৰু আপুনি কোনটো ক্ষেত্ৰত কাম কৰে?',
      },
      {
        id: 'business',
        shortTitle: 'ব্যৱসায়',
        title: 'আপোনাৰ ব্যৱসায়ৰ পৰিচয়',
        subtitle: 'আপোনাৰ দল আৰু দৈনন্দিন কাম-কাজৰ বিষয়ে চমুকৈ জনাওক।',
      },
      {
        id: 'problem',
        shortTitle: 'সমস্যা',
        title: 'সমস্যাটো চিনাক্তকৰণ',
        subtitle: 'বৰ্তমান আপোনাৰ ব্যৱসায়ত কি কাম কঠিন, সময়সাপেক্ষ বা ব্যয়বহুল?',
      },
      {
        id: 'tools',
        shortTitle: 'সঁজুলি',
        title: 'বৰ্তমানৰ সঁজুলি আৰু কৰ্মপদ্ধতি',
        subtitle: 'এতিয়া কামবোৰ কেনেদৰে পৰিচালনা কৰা হয়?',
      },
      {
        id: 'build',
        shortTitle: 'সমাধান',
        title: 'আপুনি কি নিৰ্মাণ কৰিব বিচাৰে?',
        subtitle: 'উপযুক্ত ধাৰণাবোৰ বাছনি কৰক — বা কেৱল আমাৰ সৈতে অন্বেষণ কৰিব বিচাৰিলে সেয়াও ক’ব পাৰে।',
      },
      {
        id: 'outcomes',
        shortTitle: 'ফলাফল',
        title: 'প্ৰত্যাশিত ফলাফল',
        subtitle: 'এটা সফল সমাধান আপোনাৰ বাবে কেনে হ’ব নিজৰ ভাষাত লিখক।',
      },
      {
        id: 'readiness',
        shortTitle: 'প্ৰস্তুতি',
        title: 'প্ৰকল্পৰ প্ৰস্তুতি',
        subtitle: 'সময়সীমা, পৰিকল্পনা আৰু যোগাযোগৰ পছন্দ।',
      },
      {
        id: 'review',
        shortTitle: 'পৰ্যালোচনা',
        title: 'পৰ্যালোচনা আৰু জমা',
        subtitle: 'AJASIPO-লৈ পঠিওৱাৰ আগতে আপোনাৰ উত্তৰসমূহ এবাৰ চাই লওক।',
      },
    ],
    fields: {
      fullName: 'সম্পূৰ্ণ নাম',
      fullNamePh: 'আপোনাৰ সম্পূৰ্ণ নাম',
      businessName: 'ব্যৱসায় / প্ৰতিষ্ঠানৰ নাম',
      businessNamePh: 'কোম্পানী বা প্ৰতিষ্ঠানৰ নাম',
      industry: 'উদ্যোগ (Industry)',
      industryPh: 'এটা উদ্যোগ বাছনি কৰক',
      location: 'চহৰ / জিলা / স্থান',
      locationPh: 'যেনে: গুৱাহাটী, অসম',
      role: 'ব্যৱসায়ত আপোনাৰ ভূমিকা',
      rolePh: 'যেনে: স্বত্বাধিকাৰী, পৰিচালক, অপাৰেশ্যন মুৰব্বী',
      email: 'ইমেইল ঠিকনা',
      emailPh: 'you@company.com',
      phone: 'ফোন / WhatsApp নম্বৰ',
      phonePh: '+91 98XXX XXXXX',

      businessSummary: 'আপোনাৰ ব্যৱসায়ত কি কাম হয়?',
      businessSummaryPh: 'আপোনাৰ সামগ্ৰী, সেৱা বা মূল কাম-কাজ চমুকৈ লিখক…',
      teamSize: 'আপোনাৰ দৈনন্দিন কাম-কাজত কিমানজন লোক জড়িত?',
      currentManagement: 'বৰ্তমান ব্যৱসায়িক কামবোৰ কেনেদৰে পৰিচালনা কৰে?',
      currentManagementPh: 'অৰ্ডাৰ বা অনুৰোধৰ পৰা কাম সম্পূৰ্ণ হোৱালৈকে সাধাৰণ প্ৰক্ৰিয়াটো লিখক…',
      departments: 'কোনবোৰ বিভাগ বা কৰ্মপ্ৰবাহ জড়িত?',

      painPoints: 'বৰ্তমান আপোনাৰ ব্যৱসায়ত কি কাম কঠিন, পুনৰাবৃত্তিমূলক, সময়সাপেক্ষ বা ব্যয়বহুল?',
      biggestProblem: 'আটাইতকৈ ডাঙৰ সমস্যাটো বৰ্ণনা কৰক।',
      biggestProblemPh: 'ক’ত বেছি বিলম্ব, ভুল বা অশান্তি হয় আমাক জনাওক…',
      frequency: 'এই সমস্যাটো কিমান ঘনকৈ হয়?',
      whoAffected: 'কাৰ ওপৰত ইয়াৰ প্ৰভাৱ পৰে?',
      whoAffectedPh: 'যেনে: মালিক, হিচাপৰক্ষক, ছাইট চুপাৰভাইজাৰ, গ্ৰাহক',
      unresolvedImpact: 'সমস্যাটো সমাধান নকৰিলে কি হ’ব পাৰে?',
      unresolvedImpactPh: 'যেনে: বিলৰ লোকচান, ডেলিভাৰীত পলম, গ্ৰাহক হেৰুওৱা, কামৰ চাপ',

      existingToolTypes: 'বৰ্তমান ব্যৱসায়িক কামবোৰ কিহেৰে চলে?',
      toolsUsed: 'বৰ্তমান কোনবোৰ সঁজুলি বা চফটৱেৰ ব্যৱহাৰ কৰে?',
      toolsUsedPh: 'যেনে: Excel, Tally Prime, WhatsApp গ্ৰুপ, Zoho, Google Drive',
      toolFeedback: 'এইবোৰৰ কি দিশ ভাল লাগে বা অসুবিধা লাগে?',
      toolFeedbackPh: 'কি ভালকৈ চলে আৰু কি অভাৱ বা অসুবিধা অনুভৱ কৰে?',
      needsIntegration: 'নতুন সমাধানটো বৰ্তমানৰ চফটৱেৰৰ লগত সংযোগ হ’ব লাগিব নেকি?',
      integrationSystems: 'যদি হয়, কোনবোৰ চফটৱেৰ বা প্ৰণালী?',
      integrationSystemsPh: 'যেনে: Tally, GST পৰ্টেল, WhatsApp Business, পেমেণ্ট গেটৱে, ERP',

      solutions: 'কোনবোৰ সমাধান আপোনাৰ বাবে উপযুক্ত যেন লাগে?',
      notSureHighlightTitle: 'মই নিশ্চিত নহয় মোক কি লাগে; মই কেৱল জানো যে এটা সমস্যা আছে।',
      notSureHighlightDesc:
        'কোনো কাৰিকৰী শব্দৰ প্ৰয়োজন নাই — আপোনাক এপ, AI, অট’মেশ্যন নে সহজ কৰ্মপ্ৰবাহ লাগে AJASIPO-এ বিচাৰি উলিওৱাত সহায় কৰিব।',
      solutionGoal: 'সমাধানটোৱে কি কাম কৰিব লাগে?',
      solutionGoalPh: 'সাধাৰণ ভাষাত কওক, কি হ’লে আপোনাৰ দৈনন্দিন কাম সহজ হ’ব?',
      targetUsers: 'এইটো কোনে ব্যৱহাৰ কৰিব?',
      targetUsersPh: 'যেনে: মেনেজমেণ্ট, অফিচৰ কৰ্মচাৰী, ফিল্ড টীম, ভেন্ডৰ, গ্ৰাহক',
      platformPreference: 'ডেস্কটপ, ম’বাইল নে দুয়োটা?',
      references: 'কোনো উদাহৰণ বা পচন্দৰ এপ আছেনে?',
      referencesPh: 'লিংক বা এপৰ নাম (ঐচ্ছিক)',

      conditionalBadge: 'অতিৰিক্ত প্ৰশ্ন',
      conditionalTitle: 'আপোনাৰ বাছনি অনুসৰি কেইটামান বিশেষ প্ৰশ্ন',
      aiGroup: 'AI আৰু বুদ্ধিমান প্ৰণালী',
      aiDecisions: 'কোনবোৰ পুনৰাবৃত্তিমূলক সিদ্ধান্ত বা প্ৰশ্নত বেছি সময় যায়?',
      aiDecisionsPh: 'যেনে: ইনভইচ পৰীক্ষা, গ্ৰাহকৰ প্ৰশ্নৰ উত্তৰ, ৰিপ’ৰ্টৰ সাৰাংশ',
      aiKnowledgeSources: 'বৰ্তমান কি নথিপত্ৰ বা তথ্যৰ উৎস আছে?',
      aiKnowledgeSourcesPh: 'যেনে: PDF, ইনভইচ, WhatsApp তথ্য, স্প্ৰেডশ্বীট, SOP',
      aiDesiredAutomation: 'AI-এ কি স্বয়ংক্ৰিয়ভাৱে খচৰা, চিহ্নিত বা সম্পাদন কৰিব লাগে?',
      aiDesiredAutomationPh: 'ক’ত মানুহৰ অনুমোদন থাকিব আৰু ক’ত স্বয়ংক্ৰিয় হ’ব লিখক…',
      appGroup: 'ব্যৱসায়িক এপ্লিকেচন',
      appWorkflows: 'কোনবোৰ মূল কৰ্মপ্ৰবাহ একে ঠাইত থাকিব লাগে?',
      appWorkflowsPh: 'যেনে: PO → ডেলিভাৰী → ইনভইচ → পৰিশোধ',
      appRolesApprovals: 'কি কি ইউজাৰ ৰোল আৰু অনুমোদন স্তৰ দৰকাৰ?',
      appRolesApprovalsPh: 'যেনে: কৰ্মচাৰীয়ে খচৰা কৰিব, মেনেজাৰে অনুমোদন, মালিকে পৰিশোধ',
      appReporting: 'আপোনাক কোনবোৰ ৰিপ’ৰ্ট বা ডেছব’ৰ্ড আটাইতকৈ বেছি লাগে?',
      appReportingPh: 'যেনে: প্ৰকল্পৰ লাভ-লোকচান, বাকী অনুমোদন, পাবলগীয়া/দিবলগীয়া',
      autoGroup: 'কৰ্মপ্ৰবাহ অট’মেশ্যন (Workflow Automation)',
      autoSystems: 'কোনবোৰ প্ৰণালীৰ মাজত তথ্য আদান-প্ৰদান হ’ব?',
      autoSystemsPh: 'যেনে: Google Sheets ↔ WhatsApp ↔ Tally',
      autoTriggers: 'কোনবোৰ কাম স্বয়ংক্ৰিয়ভাৱে আৰম্ভ হ’ব লাগে?',
      autoTriggersPh: 'যেনে: পৰিশোধৰ তাৰিখ আহিলে বা ষ্টক কমিলে বাৰ্তা পঠিওৱা',
      mobileGroup: 'ম’বাইল এপ্লিকেচন',
      mobileFieldUsers: 'ফিল্ডত কোনে এই ম’বাইল এপটো ব্যৱহাৰ কৰিব?',
      mobileFieldUsersPh: 'যেনে: ছাইট চুপাৰভাইজাৰ, চেলছ দল, ডেলিভাৰী কৰ্মচাৰী',
      mobileConnectivity: 'তেওঁলোকে কাম কৰা ঠাইত ইণ্টাৰনেট কেনেকুৱা?',
      mobileConnectivityPh: 'যেনে: ভাল 4G/5G, দুৰ্বল নেটৱৰ্ক, অফলাইন ছাপ’ৰ্ট লাগে',
      mobileDevices: 'কি ডিভাইচ আৰু ভাষা সমৰ্থন দৰকাৰ?',
      mobileDevicesPh: 'যেনে: সাধাৰণ Android ফোন, ইংৰাজী + অসমীয়া',
      saasGroup: 'নতুন SaaS / ডিজিটেল প্ৰডাক্ট',
      saasCustomers: 'আপোনাৰ লক্ষ্য গ্ৰাহক কোন?',
      saasCustomersPh: 'যেনে: উত্তৰ-পূব ভাৰতৰ ব্যৱসায়, ক্লিনিক, ঠিকাদাৰ, এজেন্সি',
      saasVision: 'প্ৰডাক্টটোৰ মূল দৃষ্টিভংগী কি?',
      saasVisionPh: 'বজাৰৰ কোনটো শূন্যতা এই প্ৰডাক্টে পূৰণ কৰিব?',
      saasMonetisation: 'ইয়াৰ পৰা উপাৰ্জনৰ পৰিকল্পনা কেনেকুৱা?',
      saasMonetisationPh: 'যেনে: মাহিলী ছাবস্ক্ৰিপশ্যন, প্ৰতিজন ব্যৱহাৰকাৰীৰ মূল্য, কমিচন, এতিয়াও নিশ্চিত নহয়',

      successDefinition: 'সফলতা বুলিলে আপুনি কি বুজে?',
      successDefinitionPh: 'কোনো সমাধান সফল হ’ল বুলি আপুনি কেনেদৰে বুজিব?',
      fasterSimpler: 'কোনবোৰ কাম দ্ৰুত, সহজ বা অধিক সঠিক হোৱাটো বিচাৰে?',
      fasterSimplerPh: 'যেনে: দৈনন্দিন অনুমোদন, মাহিলী হিচাপ মিলোৱা, গ্ৰাহকৰ সেৱা',
      tasksToAutomate: 'কোনবোৰ কাম স্বয়ংক্ৰিয় (Automate) কৰিব বিচাৰে?',
      tasksToAutomatePh: 'বৰ্তমান হাতেৰে কৰা পুনৰাবৃত্তিমূলক কামবোৰ লিখক…',
      expectedUsers: 'আনুমানিক কিমানজন লোকে এই সমাধান ব্যৱহাৰ কৰিব?',
      expectedUsersPh: 'যেনে: ৫ জন অফিচ কৰ্মচাৰী + ২০ জন ফিল্ড ব্যৱহাৰকাৰী',
      importantIntegrations: 'কোনবোৰ সংযোগ (Integrations) গুৰুত্বপূৰ্ণ?',
      importantIntegrationsPh: 'যেনে: WhatsApp, Email, Tally, Razorpay, Google Workspace',
      deploymentModel: 'ডিপ্লয়মেণ্টৰ কোনো বিশেষ পছন্দ আছেনে?',

      timeline: 'আপুনি কেতিয়া আৰম্ভ কৰিব বিচাৰে?',
      budgetStatus: 'আপোনাৰ কিবা নিৰ্দিষ্ট বাজেট আছেনে?',
      budgetRange: 'আনুমানিক বাজেটৰ পৰিসৰ (ভাৰতীয় টকা)',
      hasTechTeam: 'আপোনাৰ ইতিমধ্যে এটা কাৰিকৰী (Technical) দল আছেনে?',
      wantsConsultation: 'আপুনি আমাৰ সৈতে এক প্ৰাথমিক আলোচনা (Discovery Consultation) বিচাৰেনে?',
      preferredContact: 'যোগাযোগৰ পছন্দৰ মাধ্যম',
      anythingElse: 'আৰু কিবা আমাক জনাবলগীয়া আছেনে?',
      anythingElsePh: 'অতিৰিক্ত তথ্য, সময়সীমা বা আমাৰ বাবে কোনো প্ৰশ্ন…',
    },
    options: {
      industries: [
        { value: 'construction', label: 'নিৰ্মাণ আৰু আন্তঃগাঁথনি (Construction & Infrastructure)' },
        { value: 'trading', label: 'ব্যৱসায় আৰু বিতৰণ (Trading & Distribution)' },
        { value: 'manufacturing', label: 'উৎপাদন (Manufacturing)' },
        { value: 'retail', label: 'খুচুৰা আৰু ই-কমাৰ্চ (Retail & E-commerce)' },
        { value: 'hospitality', label: 'আতিথ্য আৰু পৰ্যটন (Hospitality & Tourism)' },
        { value: 'services', label: 'পেছাদাৰী সেৱা (Professional Services)' },
        { value: 'healthcare', label: 'স্বাস্থ্যসেৱা (Healthcare)' },
        { value: 'education', label: 'শিক্ষা (Education)' },
        { value: 'agriculture', label: 'কৃষি (Agriculture)' },
        { value: 'other', label: 'অন্যান্য (Other)' },
      ],
      teamSizes: [
        { value: '1-5', label: '১–৫ জন' },
        { value: '6-15', label: '৬–১৫ জন' },
        { value: '16-50', label: '১৬–৫০ জন' },
        { value: '51-200', label: '৫১–২০০ জন' },
        { value: '200+', label: '২০০+ জন' },
      ],
      departments: [
        { value: 'operations', label: 'অপাৰেশ্যন (Operations)' },
        { value: 'finance', label: 'বিত্ত আৰু হিচাপ (Finance & Accounting)' },
        { value: 'sales', label: 'বিক্ৰী (Sales)' },
        { value: 'procurement', label: 'ক্ৰয় (Procurement)' },
        { value: 'inventory', label: 'মজুত / ইনভেণ্টৰী (Inventory)' },
        { value: 'logistics', label: 'পৰিবহণ / লজিষ্টিক্‌ছ (Logistics)' },
        { value: 'customers', label: 'গ্ৰাহক ব্যৱস্থাপনা (Customer Management)' },
        { value: 'hr', label: 'মানৱ সম্পদ (HR)' },
        { value: 'projects', label: 'প্ৰকল্প ব্যৱস্থাপনা (Project Management)' },
        { value: 'other', label: 'অন্যান্য' },
      ],
      painPoints: [
        { value: 'manual_work', label: 'অত্যধিক হাতেৰে কৰা কাম' },
        { value: 'spreadsheets', label: 'Excel আৰু স্প্ৰেডশ্বীটৰ ওপৰত নিৰ্ভৰশীলতা' },
        { value: 'whatsapp', label: 'WhatsApp-ভিত্তিক সমন্বয়' },
        { value: 'visibility', label: 'ৰিপ’ৰ্ট আৰু স্পষ্ট দৃশ্যমানতাৰ অভাৱ' },
        { value: 'disconnected', label: 'পৰস্পৰ অসংযুক্ত চফটৱেৰ' },
        { value: 'duplication', label: 'তথ্যৰ পুনৰাবৃত্তি আৰু ভুল' },
        { value: 'finance_tracking', label: 'পৰিশোধ বা বিত্তীয় হিচাপ ৰখাত অসুবিধা' },
        { value: 'coordination', label: 'গ্ৰাহক / ভেন্ডৰৰ লগত সমন্বয়' },
        { value: 'slow_decisions', label: 'সিদ্ধান্ত লোৱাত বিলম্ব' },
        { value: 'other', label: 'অন্যান্য' },
      ],
      frequencies: [
        { value: 'daily', label: 'প্ৰতিদিনে' },
        { value: 'weekly', label: 'সপ্তাহত কেইবাবাৰো' },
        { value: 'monthly', label: 'মাহিলী' },
        { value: 'occasionally', label: 'মাজে-সময়ে / প্ৰকল্প ভিত্তিক' },
      ],
      existingToolTypes: [
        { value: 'paper', label: 'কাগজৰ বহী / ৰেজিষ্টাৰ' },
        { value: 'excel', label: 'Excel / Google Sheets' },
        { value: 'whatsapp', label: 'WhatsApp' },
        { value: 'tally', label: 'Tally / হিচাপ চফটৱেৰ' },
        { value: 'erp_crm', label: 'বৰ্তমানৰ ERP / CRM' },
        { value: 'custom', label: 'কাষ্টম চফটৱেৰ' },
        { value: 'manual', label: 'মেনুৱেল প্ৰক্ৰিয়া' },
        { value: 'multiple_disconnected', label: 'একাধিক অসংযুক্ত সঁজুলি' },
      ],
      yesNoUnsure: [
        { value: 'yes', label: 'হয়' },
        { value: 'no', label: 'নহয়' },
        { value: 'unsure', label: 'এতিয়াও নিশ্চিত নহয়' },
      ],
      solutions: [
        { value: 'not_sure', label: 'মই নিশ্চিত নহয় মোক কি লাগে; মই কেৱল জানো যে এটা সমস্যা আছে।' },
        { value: 'custom_internal', label: 'কাষ্টম অভ্যন্তৰীণ ব্যৱসায়িক এপ্লিকেচন' },
        { value: 'operations_platform', label: 'ব্যৱসায়িক অপাৰেশ্যন ব্যৱস্থাপনা প্লেটফৰ্ম' },
        { value: 'ai_assistant', label: 'AI-চালিত সহায়ক' },
        { value: 'automation', label: 'কৰ্মপ্ৰবাহ অট’মেশ্যন (Workflow Automation)' },
        { value: 'dashboard', label: 'মেনেজমেণ্ট ডেছব’ৰ্ড' },
        { value: 'customer_portal', label: 'গ্ৰাহক পৰ্টেল' },
        { value: 'vendor_portal', label: 'ভেন্ডৰ / যোগানকাৰী পৰ্টেল' },
        { value: 'inventory_procurement', label: 'ইনভেণ্টৰী বা ক্ৰয় প্ৰণালী' },
        { value: 'finance_workflow', label: 'বিত্তীয় বা হিচাপৰ কৰ্মপ্ৰবাহ' },
        { value: 'mobile_app', label: 'ম’বাইল এপ্লিকেচন' },
        { value: 'new_saas', label: 'নতুন SaaS / ডিজিটেল প্ৰডাক্ট' },
        { value: 'other', label: 'আন কিবা' },
      ],
      platforms: [
        { value: 'desktop', label: 'ডেস্কটপ / ৱেব' },
        { value: 'mobile', label: 'ম’বাইল' },
        { value: 'both', label: 'ডেস্কটপ আৰু ম’বাইল দুয়োটা' },
        { value: 'unsure', label: 'এতিয়াও নিশ্চিত নহয়' },
      ],
      deploymentModels: [
        { value: 'cloud', label: 'ক্লাউড (পৰিচালিত ৱেব এপ)' },
        { value: 'on_prem', label: 'নিজস্ব চাৰ্ভাৰ (On-premise)' },
        { value: 'hybrid', label: 'হাইব্ৰিড' },
        { value: 'unsure', label: 'পৰামৰ্শৰ বাবে মুকলি' },
      ],
      timelines: [
        { value: 'immediately', label: 'তৎক্ষণাৎ' },
        { value: '1_month', label: 'এমাহৰ ভিতৰত' },
        { value: '3_months', label: 'তিনিমাহৰ ভিতৰত' },
        { value: '6_months', label: 'ছয়মাহৰ ভিতৰত' },
        { value: 'exploring', label: 'বৰ্তমান কেৱল অন্বেষণ কৰি আছোঁ' },
      ],
      budgetStatuses: [
        { value: 'yes', label: 'হয়, আছে' },
        { value: 'no', label: 'নাই' },
        { value: 'need_help', label: 'আনুমানিক হিচাপত সহায় লাগে' },
      ],
      budgetRanges: [
        { value: 'under_1l', label: '₹১,০০,০০০-ৰ তলত' },
        { value: '1l_3l', label: '₹১,০০,০০০ – ₹৩,০০,০০০' },
        { value: '3l_8l', label: '₹৩,০০,০০০ – ₹৮,০০,০০০' },
        { value: '8l_20l', label: '₹৮,০০,০০০ – ₹২০,০০,০০০' },
        { value: '20l_plus', label: '₹২০,০০,০০০+' },
        { value: 'prefer_discuss', label: 'পিছত আলোচনা কৰিব বিচাৰোঁ' },
      ],
      contactMethods: [
        { value: 'email', label: 'ইমেইল' },
        { value: 'phone', label: 'ফোন' },
        { value: 'whatsapp', label: 'WhatsApp' },
      ],
    },
    review: {
      title: 'আপোনাৰ উত্তৰসমূহ পৰ্যালোচনা কৰক',
      subtitle: 'তলত দিয়া তথ্যসমূহ পৰীক্ষা কৰক — যিকোনো স্তৰলৈ ঘূৰি গৈ সলনি কৰিব পাৰে।',
      emptyVal: 'দিয়া হোৱা নাই',
    },
    confirm: {
      storedTitle: 'আপোনাৰ অনুসন্ধান সফলতাৰে লাভ কৰা হ’ল',
      storedSubtitle:
        'AJASIPO-ৰ সৈতে আপোনাৰ প্ৰয়োজনীয়তা ভাগ-বতৰা কৰাৰ বাবে ধন্যবাদ। আমাৰ দলে আপোনাৰ বিৱৰণ পৰ্যালোচনা কৰি আপোনাৰ পছন্দৰ মাধ্যমত যোগাযোগ কৰিব।',
      refLabel: 'প্ৰসংগ নম্বৰ (Submission ID)',
      dateLabel: 'লাভ কৰাৰ সময়',
      copyBtn: 'সম্পূৰ্ণ সাৰাংশ কপি কৰক',
      copiedBtn: 'কপি হ’ল',
      downloadBtn: 'সাৰাংশ ডাউনলোড কৰক (.txt)',
      startNewBtn: 'আন এটা জৰীপ আৰম্ভ কৰক',
      backHomeBtn: 'AJASIPO-লৈ ঘূৰি যাওক',
      unconfiguredTitle: 'ডাটাবেচ সংৰক্ষণ এতিয়াও সংযোগ কৰা হোৱা নাই',
      unconfiguredSubtitle:
        'আপোনাৰ উত্তৰসমূহ সম্পূৰ্ণ হৈছে আৰু এই ব্ৰাউজাৰত সংৰক্ষিত আছে — কোনো ভুৱা চাৰ্ভাৰ সংৰক্ষণ দেখুওৱা হোৱা নাই। তলৰ ইমেইল খচৰা, কপি বা ডাউনলোডৰ জৰিয়তে পোনপটীয়াকৈ পঠিয়াব পাৰে।',
      emailFallbackBtn: 'পূৰ্ব-পূৰিত ইমেইল খচৰা খোলক',
      downloadJsonBtn: 'JSON বেকআপ ডাউনলোড কৰক',
      setupNote:
        'ষ্টুডিঅ’ দলৰ বাবে: স্থায়ী সংৰক্ষণ আৰু ব্যক্তিগত /admin ডেছব’ৰ্ড সক্ৰিয় কৰিবলৈ docs/BACKEND_SETUP.md অনুসৰি Supabase সংযোগ কৰক।',
      errorBanner: 'এই মুহূৰ্তত জমা সংৰক্ষণ কৰিব পৰা নগ’ল। আপোনাৰ উত্তৰসমূহ এতিয়াও এই ব্ৰাউজাৰত সুৰক্ষিত আছে।',
    },
  },
};
