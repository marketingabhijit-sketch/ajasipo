import { AjasipoLang } from './LanguageContext';

export const ADMIN_COPY: Record<
  AjasipoLang,
  {
    badge: string;
    title: string;
    backHome: string;
    setupTitle: string;
    setupDesc: string;
    setupSteps: string[];
    setupAction: string;
    loginTitle: string;
    loginDesc: string;
    emailLabel: string;
    passwordLabel: string;
    signInBtn: string;
    signingIn: string;
    signOutBtn: string;
    authError: string;
    notAdminError: string;
    searchPlaceholder: string;
    filterStatusAll: string;
    filterLangAll: string;
    filterIndustryAll: string;
    exportCsv: string;
    refresh: string;
    emptyTitle: string;
    emptyDesc: string;
    stats: {
      total: string;
      newCount: string;
      reviewing: string;
      qualified: string;
      assamese: string;
    };
    cols: {
      id: string;
      business: string;
      industry: string;
      contact: string;
      problem: string;
      solution: string;
      timeline: string;
      budget: string;
      date: string;
      lang: string;
      status: string;
    };
    statuses: Record<string, string>;
    drawer: {
      title: string;
      close: string;
      statusLabel: string;
      notesLabel: string;
      notesPlaceholder: string;
      saveBtn: string;
      saving: string;
      saved: string;
      rawAnswers: string;
    };
  }
> = {
  en: {
    badge: 'AJASIPO STUDIO · PRIVATE',
    title: 'Discovery Inquiry Dashboard',
    backHome: 'Back to AJASIPO',
    setupTitle: 'Backend database not configured yet',
    setupDesc:
      'To protect client submissions, the private /admin dashboard requires Supabase Auth and Row Level Security. No mock inquiries or simulated login are shown.',
    setupSteps: [
      'Create a Supabase project and run supabase/schema.sql.',
      'Deploy supabase/functions/submit-inquiry for validated public submissions.',
      'Add your admin user UUID to public.studio_admins.',
      'Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment and redeploy.',
    ],
    setupAction: 'Open Discovery Survey',
    loginTitle: 'Studio Team Sign In',
    loginDesc: 'Authorized AJASIPO administrators only. Access is enforced via Supabase Row Level Security.',
    emailLabel: 'Admin Email',
    passwordLabel: 'Password',
    signInBtn: 'Sign In',
    signingIn: 'Signing in…',
    signOutBtn: 'Sign Out',
    authError: 'Invalid credentials or unable to reach authentication service.',
    notAdminError: 'This account is authenticated, but not listed in studio_admins.',
    searchPlaceholder: 'Search ID, business, name, email, or problem…',
    filterStatusAll: 'All Statuses',
    filterLangAll: 'All Languages',
    filterIndustryAll: 'All Industries',
    exportCsv: 'Export CSV',
    refresh: 'Refresh',
    emptyTitle: 'No matching inquiries',
    emptyDesc: 'Submissions will appear here as respondents complete /start.',
    stats: {
      total: 'Total',
      newCount: 'New',
      reviewing: 'Reviewing',
      qualified: 'Qualified',
      assamese: 'Assamese',
    },
    cols: {
      id: 'Submission ID',
      business: 'Business',
      industry: 'Industry',
      contact: 'Contact',
      problem: 'Main Problem',
      solution: 'Requested Solution',
      timeline: 'Timeline',
      budget: 'Budget',
      date: 'Date',
      lang: 'Lang',
      status: 'Status',
    },
    statuses: {
      new: 'New',
      reviewing: 'Reviewing',
      contacted: 'Contacted',
      qualified: 'Qualified',
      archived: 'Archived',
    },
    drawer: {
      title: 'Inquiry Detail',
      close: 'Close',
      statusLabel: 'Inquiry Status',
      notesLabel: 'Internal Notes',
      notesPlaceholder: 'Discovery observations, follow-up plan, or technical direction…',
      saveBtn: 'Save Changes',
      saving: 'Saving…',
      saved: 'Saved',
      rawAnswers: 'Full Discovery Responses',
    },
  },
  as: {
    badge: 'AJASIPO ষ্টুডিঅ’ · ব্যক্তিগত',
    title: 'প্ৰয়োজনীয়তা অনুসন্ধান ডেছব’ৰ্ড',
    backHome: 'AJASIPO-লৈ ঘূৰি যাওক',
    setupTitle: 'বেকএণ্ড ডাটাবেচ এতিয়াও সংযোগ কৰা হোৱা নাই',
    setupDesc:
      'গ্ৰাহকৰ তথ্য সুৰক্ষিত ৰাখিবলৈ /admin ডেছব’ৰ্ডত Supabase Auth আৰু Row Level Security প্ৰয়োজন। ইয়াত কোনো ভুৱা তথ্য বা নকল লগইন দেখুওৱা নহয়।',
    setupSteps: [
      'এটা Supabase প্ৰকল্প বনাওক আৰু supabase/schema.sql চলাওক।',
      'জৰীপ জমা ল’বলৈ supabase/functions/submit-inquiry ডিপ্লয় কৰক।',
      'আপোনাৰ এডমিন UUID public.studio_admins তালিকাত যোগ কৰক।',
      'VITE_SUPABASE_URL আৰু VITE_SUPABASE_ANON_KEY সংযোগ কৰি পুনৰ ডিপ্লয় কৰক।',
    ],
    setupAction: 'জৰীপটো খোলক',
    loginTitle: 'ষ্টুডিঅ’ দলৰ লগইন',
    loginDesc: 'কেৱল অনুমোদিত AJASIPO প্ৰশাসকৰ বাবে। সুৰক্ষা Supabase RLS-ৰ দ্বাৰা নিশ্চিত কৰা হয়।',
    emailLabel: 'এডমিন ইমেইল',
    passwordLabel: 'পাছৱৰ্ড',
    signInBtn: 'লগইন কৰক',
    signingIn: 'লগইন হৈ আছে…',
    signOutBtn: 'লগআউট',
    authError: 'ইমেইল বা পাছৱৰ্ড ভুল, নতুবা প্ৰমাণীকৰণ সেৱাত সংযোগ হোৱা নাই।',
    notAdminError: 'এই একাউণ্টটো studio_admins তালিকাত অন্তৰ্ভুক্ত নহয়।',
    searchPlaceholder: 'ID, ব্যৱসায়, নাম, ইমেইল বা সমস্যা বিচাৰক…',
    filterStatusAll: 'সকলো অৱস্থা',
    filterLangAll: 'সকলো ভাষা',
    filterIndustryAll: 'সকলো উদ্যোগ',
    exportCsv: 'CSV ডাউনলোড',
    refresh: 'সতেজ কৰক',
    emptyTitle: 'কোনো অনুসন্ধান পোৱা নগ’ল',
    emptyDesc: 'ব্যৱহাৰকাৰীয়ে /start জৰীপ জমা দিলে ইয়াত দেখা যাব।',
    stats: {
      total: 'মুঠ',
      newCount: 'নতুন',
      reviewing: 'পৰ্যালোচনাত',
      qualified: 'উপযুক্ত',
      assamese: 'অসমীয়া',
    },
    cols: {
      id: 'জমা ID',
      business: 'ব্যৱসায়',
      industry: 'উদ্যোগ',
      contact: 'যোগাযোগ',
      problem: 'মূল সমস্যা',
      solution: 'বিচৰা সমাধান',
      timeline: 'সময়সীমা',
      budget: 'বাজেট',
      date: 'তাৰিখ',
      lang: 'ভাষা',
      status: 'অৱস্থা',
    },
    statuses: {
      new: 'নতুন',
      reviewing: 'পৰ্যালোচনাত',
      contacted: 'যোগাযোগ কৰা হ’ল',
      qualified: 'উপযুক্ত',
      archived: 'সংৰক্ষিত',
    },
    drawer: {
      title: 'অনুসন্ধানৰ সবিশেষ',
      close: 'বন্ধ কৰক',
      statusLabel: 'অৱস্থা',
      notesLabel: 'অভ্যন্তৰীণ টোকা',
      notesPlaceholder: 'আলোচনা, পৰৱৰ্তী পদক্ষেপ বা প্ৰযুক্তিগত ধাৰণা…',
      saveBtn: 'সংৰক্ষণ কৰক',
      saving: 'সংৰক্ষণ হৈ আছে…',
      saved: 'সংৰক্ষিত হ’ল',
      rawAnswers: 'সম্পূৰ্ণ জৰীপৰ উত্তৰসমূহ',
    },
  },
};
