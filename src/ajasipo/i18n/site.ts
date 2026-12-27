import { AjasipoLang } from './LanguageContext';

export interface ProblemStory {
  id: 'scattered' | 'manual' | 'visibility' | 'mismatch';
  tab: string;
  eyebrow: string;
  title: string;
  summary: string;
  impact: string;
  nodes: { label: string; tag: string; issue: boolean }[];
}

export interface ApproachStage {
  index: string;
  title: string;
  summary: string;
  outcome: string;
}

export interface CapabilityModule {
  index: string;
  id: 'consulting' | 'workflow' | 'custom' | 'ai';
  title: string;
  summary: string;
  examples: string[];
  span: 'wide' | 'normal';
}

export interface WorkStage {
  index: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface ProductMedia {
  id: string;
  label: string;
  title: string;
  src: string;
  alt: string;
  frame: 'desktop' | 'mobile';
  caption: string;
}

export interface ProductEntry {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  category: string;
  status: string;
  description: string;
  capabilities: string[];
  demoLabel: string;
  secondaryLabel?: string;
  media: ProductMedia[];
}

export interface SiteCopyV2 {
  metaTitle: string;
  metaDescription: string;
  nav: {
    brandTag: string;
    whatWeDo: string;
    howWeWork: string;
    products: string;
    about: string;
    solutions: string;
    contact: string;
    karyo: string;
    cta: string;
    menuLabel: string;
    moreLabel: string;
  };
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineAccent: string;
    headlineEnd: string;
    headlineLines: string[];
    accentLineIndex: number;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    triad: string;
    beforeLabel: string;
    afterLabel: string;
    beforeCaption: string;
    afterCaption: string;
    sliderAriaLabel: string;
    sliderHint: string;
    visualCaption: string;
    visualConnected: string;
    visualDisconnected: string;
    nodes: {
      hub: string;
      a: string;
      b: string;
      c: string;
      d: string;
      e: string;
    };
  };
  problem: {
    eyebrow: string;
    headingLines: string[];
    subtitle: string;
    items: ProblemStory[];
    stateBefore: string;
    stateAfter: string;
  };
  approach: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    stages: ApproachStage[];
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: CapabilityModule[];
  };
  products: {
    eyebrow: string;
    heading: string;
    relationship: string;
    items: ProductEntry[];
    futureNote: string;
  };
  work: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    stages: WorkStage[];
  };
  discoveryCta: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    voiceChip: string;
    textChip: string;
    langChip: string;
    cta: string;
    note: string;
    emailPrefix: string;
  };
  finalCta: {
    heading: string;
    subtitle: string;
    cta: string;
  };
  footer: {
    tagline: string;
    companyHeading: string;
    capabilitiesHeading: string;
    productsHeading: string;
    aboutLink: string;
    howWeWorkLink: string;
    discoveryLink: string;
    contactLink: string;
    brandSystemLink: string;
    solutionsLink: string;
    rights: string;
    ownership: string;
  };
  // Backward-compatible keys kept for sub-pages not yet rebuilt in Phase 5
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    emailPrefix: string;
    surveyCardTitle: string;
    surveyCardDesc: string;
    surveyCardCta: string;
    quickFormLabel: string;
    categories: string[];
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      orgLabel: string;
      orgPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      descLabel: string;
      descPlaceholder: string;
    };
    errors: {
      name: string;
      org: string;
      email: string;
      desc: string;
    };
    submitBtn: string;
    copyBtn: string;
    copiedBtn: string;
    fallbackNoteBefore: string;
    fallbackNoteAfter: string;
    draftReady: string;
  };
}

export const SITE_COPY: Record<AjasipoLang, SiteCopyV2> = {
  en: {
    metaTitle: 'AJASIPO — Business Technology & Innovation Studio',
    metaDescription:
      'We build what your business needs. AJASIPO combines business process consulting, workflow optimisation, custom technology, and intelligent automation.',
    nav: {
      brandTag: 'BUSINESS TECHNOLOGY CONSULTANCY',
      whatWeDo: 'Where We Help',
      howWeWork: 'How We Work',
      products: 'Case Example',
      about: 'About',
      solutions: 'How We Work',
      contact: 'Contact',
      karyo: 'KARYO',
      cta: 'Tell Us Your Problem',
      menuLabel: 'Toggle navigation menu',
      moreLabel: 'More',
    },
    hero: {
      eyebrow: 'Business Technology Studio',
      headlineStart: 'We build what your ',
      headlineAccent: 'business',
      headlineEnd: ' actually needs.',
      headlineLines: ['We build what your business', 'actually needs.'],
      accentLineIndex: 1,
      subtitle:
        'Tired of running your business on WhatsApp, notebooks, and Excel? We fix messy daily work and build simple tools your team actually uses.',
      primaryCta: 'Tell Us Your Problem',
      secondaryCta: 'See What We Built',
      triad: 'Listen · Simplify · Build',
      beforeLabel: 'Before',
      afterLabel: 'After',
      beforeCaption:
        'Orders on chat, records across sheets, approvals stuck on phone calls.',
      afterCaption:
        'One calm, connected system shaped around how your team actually operates.',
      sliderAriaLabel: 'Compare disorganized manual workflows before and unified system after',
      sliderHint: 'Drag or use arrow keys',
      visualCaption: 'Drag to compare fragmented workflows and a unified system',
      visualConnected: 'Unified System',
      visualDisconnected: 'Disconnected Tools',
      nodes: {
        hub: 'YOUR SYSTEM',
        a: 'Messages',
        b: 'Spreadsheets',
        c: 'Approvals',
        d: 'Operations',
        e: 'Visibility',
      },
    },
    problem: {
      eyebrow: 'Everyday Problems',
      headingLines: ['Growing is hard enough.', 'Messy systems make it harder.'],
      subtitle:
        'Your team works hard. Time gets wasted because orders, bills, and updates live in five different places.',
      stateBefore: 'Today: messy',
      stateAfter: 'With clarity: connected',
      items: [
        {
          id: 'scattered',
          tab: 'Everything is Scattered',
          eyebrow: 'Orders on WhatsApp, stock in Excel, bills on paper',
          title: 'Work spread across too many places.',
          summary:
            'Orders come on WhatsApp, bills sit in notebooks, stock stays in Excel — and finding one answer means checking three phones.',
          impact: 'Important details get missed, causing delays and repeat work.',
          nodes: [
            { label: 'WhatsApp Messages', tag: 'Lost easily', issue: true },
            { label: 'Separate Excel Files', tag: 'Out of sync', issue: true },
            { label: 'Phone Calls', tag: 'Repeated', issue: true },
            { label: 'Paper Slips', tag: 'Unlinked', issue: true },
          ],
        },
        {
          id: 'manual',
          tab: 'Too Much Manual Work',
          eyebrow: 'Hours wasted typing the same thing twice',
          title: 'Repetitive tasks eat up your day.',
          summary:
            'Staff write the same bill in three places, chase approvals by phone, and spend evenings copying numbers just to make a weekly report.',
          impact: 'Good people spend their day on paperwork instead of customers.',
          nodes: [
            { label: 'Double Entry', tag: 'Mistakes happen', issue: true },
            { label: 'Chasing Approvals', tag: 'Slow', issue: true },
            { label: 'Handwritten Registers', tag: 'Hard to search', issue: true },
            { label: 'Late Reports', tag: 'Delayed', issue: true },
          ],
        },
        {
          id: 'visibility',
          tab: 'Hard to See What’s Pending',
          eyebrow: 'Making calls just to know what’s going on',
          title: 'No clear view of today’s business.',
          summary:
            'You know everyone is busy — yet knowing which orders are pending, who still needs to be paid, or what stock is low takes three phone calls.',
          impact: 'You end up making decisions with yesterday’s numbers.',
          nodes: [
            { label: 'Pending Orders', tag: 'Unclear', issue: true },
            { label: 'Payments Due', tag: 'Scattered', issue: true },
            { label: 'Hidden Delays', tag: 'Hard to spot', issue: true },
            { label: 'Missing Records', tag: 'Risky', issue: true },
          ],
        },
        {
          id: 'mismatch',
          tab: 'Software That Doesn’t Fit',
          eyebrow: 'Paying for apps your staff avoid using',
          title: 'Generic software slows people down.',
          summary:
            'Ready-made software adds confusing screens your staff never use — so everyone quietly goes back to WhatsApp and Excel anyway.',
          impact: 'You keep paying monthly while the real problem stays unsolved.',
          nodes: [
            { label: 'Confusing Menus', tag: 'Unused', issue: true },
            { label: 'Extra Steps', tag: 'Slow', issue: true },
            { label: 'Side Excel Sheets', tag: 'Workaround', issue: true },
            { label: 'Staff Avoid It', tag: 'Stalled', issue: true },
          ],
        },
      ],
    },
    approach: {
      eyebrow: 'How We Help',
      heading: 'We listen to how you work before building anything.',
      subtitle:
        'Four simple steps so we only build what actually saves time and money.',
      stages: [
        {
          index: '01',
          title: 'Listen',
          summary:
            'We understand how your team runs daily work, approvals, billing, and deliveries.',
          outcome: 'Clear picture of your daily work',
        },
        {
          index: '02',
          title: 'Simplify',
          summary:
            'We spot where time is wasted, what gets repeated, and the easiest fix first.',
          outcome: 'Simple, practical action plan',
        },
        {
          index: '03',
          title: 'Build',
          summary:
            'We make easy-to-use tools, apps, or automations built around how your staff actually work.',
          outcome: 'Working tool your team uses',
        },
        {
          index: '04',
          title: 'Improve',
          summary:
            'As your business grows, we adjust the system and add what you need next.',
          outcome: 'Less stress as you grow',
        },
      ],
    },
    capabilities: {
      eyebrow: 'How We Can Help',
      heading: 'Simple solutions built around your real work.',
      subtitle:
        'Four ways we help businesses cut paperwork and run smoothly.',
      items: [
        {
          index: '01',
          id: 'consulting',
          title: 'Find What’s Slowing You Down',
          summary:
            'Before spending money on software, we look at how work moves today and show you the simplest way to fix delays.',
          examples: ['Spot delays', 'Cut extra steps', 'Clear plan first'],
          span: 'wide',
        },
        {
          index: '02',
          id: 'workflow',
          title: 'Make Daily Work Smoother',
          summary:
            'Replace endless phone calls and copy-paste tasks with clear approvals, updates, and connected tools.',
          examples: ['Faster approvals', 'Less follow-up', 'Connect your tools'],
          span: 'normal',
        },
        {
          index: '03',
          id: 'custom',
          title: 'Custom Apps & Dashboards',
          summary:
            'Simple phone and computer apps made specifically for your business — no confusing menus nobody needs.',
          examples: ['Staff & field apps', 'Simple reports', 'Client & vendor portals'],
          span: 'normal',
        },
        {
          index: '04',
          id: 'ai',
          title: 'Smart Time-Saving Automation',
          summary:
            'Turn voice notes, bills, and paper photos into neat digital records automatically — always double-checked by your team.',
          examples: ['Bill scanning', 'Auto summaries', 'Voice-to-notes'],
          span: 'wide',
        },
      ],
    },
    products: {
      eyebrow: 'Selected Work',
      heading: 'One studio. Many forms of software.',
      relationship:
        'KARYO is one product built by Ajasipo — a concrete example of how we turn complex operations into calm software. It is not our entire identity.',
      futureNote: 'New studio builds and products are added here as they move into release.',
      items: [
        {
          id: 'karyo',
          badge: 'AJASIPO PRODUCT · 01',
          name: 'KARYO',
          tagline: 'Technology Built Around Business.',
          category: 'Business Operations SaaS',
          status: 'Interactive Prototype V1.1 · Illustrative Sample Data',
          description:
            'Born from real operational friction across projects, vendors, logistics, and payments — bringing procurement, delivery proof, and financial control into one connected workspace.',
          capabilities: [
            'Project & budget tracking',
            'Vendor & PO approvals',
            'Logistics & delivery proof',
            '3-way invoice matching',
            'English / অসমীয়া field app',
          ],
          demoLabel: 'Open KARYO Prototype',
          secondaryLabel: 'Watch Intro',
          media: [
            {
              id: 'overview',
              label: 'Owner Overview',
              title: 'Separated financial visibility',
              src: '/assets/karyo/karyo-overview.png',
              alt: 'KARYO Owner Overview Dashboard displaying budget, commitments, verified expenses, and payments',
              frame: 'desktop',
              caption: 'Approved budget, commitments, verified expenses, and actual payments tracked cleanly.',
            },
            {
              id: 'match',
              label: '3-Way Match',
              title: 'Spot billing discrepancies early',
              src: '/assets/karyo/karyo-3way-match.png',
              alt: 'KARYO 3-Way Match queue comparing PO, delivery challan, and vendor invoice',
              frame: 'desktop',
              caption: 'Flags quantity mismatches between PO, delivery receipt, and invoice before payment.',
            },
            {
              id: 'mobile-home',
              label: 'Field App',
              title: 'Simple for site teams',
              src: '/assets/karyo/karyo-mobile-home.png',
              alt: 'KARYO Site Supervisor mobile app home screen',
              frame: 'mobile',
              caption: 'Thumb-friendly arriving delivery actions built for non-technical field users.',
            },
            {
              id: 'mobile-as',
              label: 'অসমীয়া UX',
              title: 'Local-language verification',
              src: '/assets/karyo/karyo-mobile-assamese.png',
              alt: 'KARYO delivery confirmation localized in Assamese',
              frame: 'mobile',
              caption: 'Single-screen English and Assamese confirmation with photo proof slots.',
            },
          ],
        },
      ],
    },
    work: {
      eyebrow: 'How We Work',
      heading: 'A collaborative path from problem to working system.',
      subtitle: 'Select any stage to see how every engagement stays grounded and transparent.',
      stages: [
        {
          index: '01',
          title: 'Discovery',
          summary: 'Listen closely to how the business runs today and gather context from the people involved.',
          deliverable: 'Structured Requirements Brief',
        },
        {
          index: '02',
          title: 'Strategy',
          summary: 'Separate process fixes from technology builds and agree on the simplest high-impact plan.',
          deliverable: 'Prioritised Scope & Roadmap',
        },
        {
          index: '03',
          title: 'Design',
          summary: 'Translate workflows into clear interfaces, user journeys, and testable prototypes.',
          deliverable: 'Interactive UX Prototype',
        },
        {
          index: '04',
          title: 'Development',
          summary: 'Build reliable software, integrations, and intelligent automations in clear milestones.',
          deliverable: 'Working Application',
        },
        {
          index: '05',
          title: 'Deployment',
          summary: 'Launch cleanly, configure security and access, and onboard your team without disruption.',
          deliverable: 'Production Rollout & Onboarding',
        },
        {
          index: '06',
          title: 'Continuous Improvement',
          summary: 'Monitor real usage, refine edge cases, and evolve the system as requirements shift.',
          deliverable: 'Ongoing Support & Iteration',
        },
      ],
    },
    discoveryCta: {
      eyebrow: 'Tell Us Your Problem',
      heading: 'What takes too much time in your business?',
      subtitle:
        'You don’t need technical words or a ready plan. Just explain what’s messy in English or অসমীয়া — by typing or speaking a quick voice note.',
      voiceChip: 'Record a voice note',
      textChip: 'Or simply type',
      langChip: 'English & অসমীয়া',
      cta: 'Tell Us Your Problem',
      note: 'Takes 1 minute · Free to ask · Kept private',
      emailPrefix: 'Prefer email?',
    },
    finalCta: {
      heading: "Let's build something your business actually needs.",
      subtitle: 'Start with the real operational problem. We will explore the right path together.',
      cta: 'Start Your Business Discovery',
    },
    footer: {
      tagline: 'Business Technology & Innovation Studio.',
      companyHeading: 'Studio',
      capabilitiesHeading: 'Capabilities',
      productsHeading: 'Products',
      aboutLink: 'About Ajasipo',
      howWeWorkLink: 'How We Work',
      solutionsLink: 'Solutions',
      discoveryLink: 'Business Discovery',
      contactLink: 'Contact',
      brandSystemLink: 'Design System',
      rights: '© 2026 AJASIPO.',
      ownership: 'Understand. Improve. Build. · KARYO is a product by AJASIPO.',
    },
    contact: {
      eyebrow: 'Contact',
      heading: 'Have something in mind?',
      subtitle: "Tell us what you're trying to improve. We'll help explore what makes practical sense.",
      emailPrefix: 'Or email us at',
      surveyCardTitle: 'Structured Business Discovery',
      surveyCardDesc: 'Walk through our guided discovery in English or অসমীয়া.',
      surveyCardCta: 'Start Discovery',
      quickFormLabel: 'Or send a quick brief',
      categories: [
        'Business consulting',
        'Workflow optimisation',
        'Custom software',
        'AI & automation',
        'Dashboard & reporting',
        'New product',
      ],
      fields: {
        nameLabel: 'Name *',
        namePlaceholder: 'Your name',
        orgLabel: 'Business / Organisation *',
        orgPlaceholder: 'Company or team',
        emailLabel: 'Email *',
        emailPlaceholder: 'you@company.com',
        descLabel: 'Tell us about your requirement *',
        descPlaceholder: 'What workflow or business challenge would you like to improve?',
      },
      errors: {
        name: 'Enter your name.',
        org: 'Enter your business or organisation.',
        email: 'Enter a valid email address.',
        desc: 'Share a brief note (at least 15 characters).',
      },
      submitBtn: 'Discuss Your Requirement',
      copyBtn: 'Copy brief',
      copiedBtn: 'Copied',
      fallbackNoteBefore: 'Quick email fallback: opens a pre-filled draft to',
      fallbackNoteAfter: '(not sent automatically).',
      draftReady: 'Email draft prepared. If your mail app did not open, use "Copy brief" above.',
    },
  },

  as: {
    metaTitle: 'AJASIPO — ব্যৱসায়িক প্ৰযুক্তি আৰু উদ্ভাৱন ষ্টুডিঅ’',
    metaDescription:
      'আমি আপোনাৰ ব্যৱসায়ৰ প্ৰকৃত প্ৰয়োজন অনুসৰি সমাধান নিৰ্মাণ কৰোঁ। ব্যৱসায়িক পৰামৰ্শ, কৰ্মপ্ৰবাহ উন্নয়ন, কাষ্টম চফটৱেৰ আৰু বুদ্ধিমান অট’মেশ্যন।',
    nav: {
      brandTag: 'ব্যৱসায়িক প্ৰযুক্তি পৰামৰ্শ',
      whatWeDo: 'আমি ক’ত সহায় কৰোঁ',
      howWeWork: 'আমাৰ পদ্ধতি',
      products: 'উদাহৰণ',
      about: 'ষ্টুডিঅ’',
      solutions: 'আমাৰ পদ্ধতি',
      contact: 'যোগাযোগ',
      karyo: 'KARYO',
      cta: 'আপোনাৰ সমস্যা কওক',
      menuLabel: 'নেভিগেশ্যন মেনু খোলক বা বন্ধ কৰক',
      moreLabel: 'অধিক',
    },
    hero: {
      eyebrow: 'ব্যৱসায়িক প্ৰযুক্তি আৰু উদ্ভাৱন ষ্টুডিঅ’',
      headlineStart: 'আমি আপোনাৰ ',
      headlineAccent: 'ব্যৱসায়ৰ',
      headlineEnd: ' প্ৰকৃত প্ৰয়োজন নিৰ্মাণ কৰোঁ।',
      headlineLines: ['আপোনাৰ ব্যৱসায়ৰ প্ৰকৃত', 'প্ৰয়োজন অনুসৰি নিৰ্মাণ কৰোঁ।'],
      accentLineIndex: 1,
      subtitle:
        'আমি বাস্তৱ ব্যৱসায়িক সমস্যা বুজি লওঁ, কামৰ পদ্ধতি সহজ কৰোঁ, আৰু তাৰ আধাৰত কাষ্টম চফটৱেৰ আৰু বুদ্ধিমান প্ৰণালী নিৰ্মাণ কৰোঁ।',
      primaryCta: 'আপোনাৰ সমস্যা কওক',
      secondaryCta: 'আমাৰ কাম চাওক',
      triad: 'বুজোঁ · উন্নত কৰোঁ · নিৰ্মাণ কৰোঁ',
      beforeLabel: 'আগতে',
      afterLabel: 'পাছত',
      beforeCaption:
        'মেছেজত অৰ্ডাৰ, বেলেগ বেলেগ এক্সেল শ্বিট আৰু ফোনতে আবদ্ধ অনুমোদন।',
      afterCaption:
        'আপোনাৰ দলৰ কামৰ ধৰণ অনুযায়ী গঢ়া এটা শান্ত আৰু সংযুক্ত প্ৰণালী।',
      sliderAriaLabel: 'আগৰ মেনুৱেল পদ্ধতি আৰু পাছৰ সংযুক্ত প্ৰণালীৰ তুলনা কৰক',
      sliderHint: 'ড্ৰেগ কৰক বা কাড় চাবি ব্যৱহাৰ কৰক',
      visualCaption: 'বিচ্ছিন্ন প্ৰক্ৰিয়াসমূহ কেনেকৈ একেলগে সংযুক্ত হয় চাওক',
      visualConnected: 'সংযুক্ত প্ৰণালী',
      visualDisconnected: 'বিচ্ছিন্ন সঁজুলি',
      nodes: {
        hub: 'আপোনাৰ প্ৰণালী',
        a: 'বাৰ্তাসমূহ',
        b: 'স্প্ৰেডশ্বিট',
        c: 'অনুমোদন',
        d: 'অপাৰেশ্যন',
        e: 'স্বচ্ছতা',
      },
    },
    problem: {
      eyebrow: 'ব্যৱসায়ৰ বাস্তৱ ছবি',
      headingLines: ['ব্যৱসায় বাঢ়িলে জটিলতাও বাঢ়ে।', 'পুৰণি পদ্ধতিয়ে তাক বঢ়াই তোলে।'],
      subtitle:
        'বেছিভাগ ব্যৱসায়ত মানুহৰ পৰিশ্ৰমৰ অভাৱ নহয় — সমস্যা হয় যেতিয়া দৈনন্দিন কামবোৰ বিচ্ছিন্ন সঁজুলি আৰু মেনুৱেল প্ৰক্ৰিয়াত আবদ্ধ হৈ থাকে।',
      stateBefore: 'আজি: বিচ্ছিন্ন',
      stateAfter: 'স্পষ্টতাৰ সৈতে: সংযুক্ত',
      items: [
        {
          id: 'scattered',
          tab: 'বিচ্ছিন্ন সঁজুলি',
          eyebrow: 'তথ্য সকলোতে, কিন্তু স্পষ্টতা ক’তো নাই',
          title: 'বিভিন্ন বিচ্ছিন্ন সঁজুলিত দলসমূহৰ কাম।',
          summary:
            'অৰ্ডাৰ হোৱাটছএপত আহে, আপডেট ইমেইলত থাকে, ষ্টকৰ তথ্য বেলেগ বেলেগ এক্সেলত থাকে আৰু শেষ সিদ্ধান্তৰ বাবে বাৰ্তা বিচাৰি থাকিবলগীয়া হয়।',
          impact: 'গুৰুত্বপূৰ্ণ তথ্য হেৰাই যায়, কামত পলম হয় আৰু একেটা কাম দুবাৰ কৰিবলগীয়া হয়।',
          nodes: [
            { label: 'হোৱাটছএপ থ্ৰেড', tag: 'অব্যৱস্থিত', issue: true },
            { label: 'একাধিক শ্বিট', tag: 'অমিল', issue: true },
            { label: 'ফোন ফ’ল’-আপ', tag: 'বাৰে বাৰে', issue: true },
            { label: 'কাগজৰ চ্লিপ', tag: 'অসংযুক্ত', issue: true },
          ],
        },
        {
          id: 'manual',
          tab: 'মেনুৱেল প্ৰক্ৰিয়া',
          eyebrow: 'ব্যৱসায় বঢ়োৱাৰ সলনি সমন্বয়তে সময় যায়',
          title: 'পুনৰাবৃত্তিমূলক কামে মূল্যৱান সময় খৰচ কৰে।',
          summary:
            'একেটা তথ্য তিনিঠাইত টাইপ কৰা, অনুমোদনৰ বাবে হাতে হাতে ফ’ল’-আপ কৰা আৰু ৰাতিলৈকে ৰিপ’ৰ্ট তৈয়াৰ কৰা।',
          impact: 'দক্ষ কৰ্মীসকলে গ্ৰাহকক সেৱা কৰাৰ সলনি হিচাপ মিলোৱাতেই দিনটো কটায়।',
          nodes: [
            { label: 'দুবাৰ এণ্ট্ৰি', tag: 'ভুলৰ আশংকা', issue: true },
            { label: 'হাতে হাতে অনুমোদন', tag: 'মন্থৰ', issue: true },
            { label: 'হাতে লিখা বহী', tag: 'বিচাৰিবলৈ কঠিন', issue: true },
            { label: 'কপি-পেষ্ট ৰিপ’ৰ্ট', tag: 'পলম', issue: true },
          ],
        },
        {
          id: 'visibility',
          tab: 'দৃশ্যমানতাৰ অভাৱ',
          eyebrow: 'স্পষ্ট ছবি নথকাকৈ সিদ্ধান্ত লোৱা',
          title: 'ব্যৱসায়ৰ প্ৰকৃত অৱস্থা দেখা নাপায়।',
          summary:
            'কাম বহু চলি আছে, কিন্তু কোনটো কাম বাকী, প্ৰকৃত খৰচ কিমান বা কাৰ পেমেণ্ট ৰৈ আছে জানিবলৈ তিনিজন মানুহক ফোন কৰিবলগীয়া হয়।',
          impact: 'সিদ্ধান্তবোৰ বৰ্তমানৰ তথ্যৰ সলনি কালিৰ স্প্ৰেডশ্বিটৰ ওপৰত নিৰ্ভৰ কৰে।',
          nodes: [
            { label: 'বাকী কামৰ অৱস্থা', tag: 'অস্পষ্ট', issue: true },
            { label: 'পৰিশোধৰ তথ্য', tag: 'বিচ্ছিন্ন', issue: true },
            { label: 'বাধাসমূহ', tag: 'লুকাই থকা', issue: true },
            { label: 'অডিট ৰেকৰ্ড', tag: 'অনুপস্থিত', issue: true },
          ],
        },
        {
          id: 'mismatch',
          tab: 'অনুপযুক্ত চফটৱেৰ',
          eyebrow: 'ব্যৱহাৰ নকৰা চফটৱেৰৰ বাবে খৰচ',
          title: 'বৰ্তমানৰ চফটৱেৰ আপোনাৰ কামৰ লগত নিমিলে।',
          summary:
            'সাধাৰণ চফটৱেৰৰ জটিল নিয়ম মানি চলিব নোৱাৰি শেষত আপোনাৰ দলে পুনৰ এক্সেল আৰু হোৱাটছএপলৈ উভতি যায়।',
          impact: 'চাবস্ক্ৰিপশ্যনত খৰচ হৈ থাকে, কিন্তু মূল ব্যৱসায়িক সমস্যাটো সমাধান নহয়।',
          nodes: [
            { label: 'অপ্ৰয়োজনীয় ফিচাৰ', tag: 'বোজা', issue: true },
            { label: 'কঠিন ধাপসমূহ', tag: 'জটিলতা', issue: true },
            { label: 'বিকল্প এক্সেল', tag: 'ৱৰ্কএৰাউণ্ড', issue: true },
            { label: 'কম ব্যৱহাৰ', tag: 'অসফল', issue: true },
          ],
        },
      ],
    },
    approach: {
      eyebrow: 'AJASIPO-ৰ কাৰ্যপদ্ধতি',
      heading: 'আমি চফটৱেৰেৰে নহয়, আপোনাৰ ব্যৱসায় বুজাৰে আৰম্ভ কৰোঁ।',
      subtitle: 'প্ৰতিটো কাম চাৰিটা স্পষ্ট স্তৰৰ মাজেৰে আগবাঢ়ে যাতে কেৱল সঁচাকৈ প্ৰয়োজনীয় সমাধানহে গঢ়ি তোলা হয়।',
      stages: [
        {
          index: '01',
          title: 'বুজোঁ (Understand)',
          summary: 'আপোনাৰ ব্যৱসায় কেনেকৈ চলে — দল, গ্ৰাহক, অনুমোদন আৰু দৈনন্দিন বাস্তৱতা অধ্যয়ন কৰোঁ।',
          outcome: 'বাস্তৱ কাম-কাজৰ স্পষ্ট ছবি',
        },
        {
          index: '02',
          title: 'চিনাক্ত কৰোঁ (Identify)',
          summary: 'মেনুৱেল বাধা, দুবাৰ কৰা কাম, তথ্যৰ অভাৱ আৰু আটাইতকৈ লাভজনক উন্নতিৰ ক্ষেত্ৰবোৰ বাছি উলিয়াওঁ।',
          outcome: 'প্ৰাথমিক সমস্যা আৰু সুযোগৰ তালিকা',
        },
        {
          index: '03',
          title: 'নিৰ্মাণ কৰোঁ (Build)',
          summary: 'আপোনাৰ দলৰ বাবে উপযুক্ত সঁজুলি, কৰ্মপ্ৰবাহ, ডেছব’ৰ্ড বা বুদ্ধিমান প্ৰণালী ডিজাইন আৰু নিৰ্মাণ কৰোঁ।',
          outcome: 'আপোনাৰ কামৰ উপযোগী কাৰ্যক্ষম সমাধান',
        },
        {
          index: '04',
          title: 'বিকশিত কৰোঁ (Evolve)',
          summary: 'ব্যৱসায় বাঢ়ি অহাৰ লগে লগে প্ৰক্ৰিয়া উন্নত কৰোঁ আৰু নতুন ব্যৱস্থাৰ সৈতে সংযোগ ঘটাওঁ।',
          outcome: 'দীৰ্ঘম্যাদী স্বচ্ছতা আৰু বৃদ্ধি',
        },
      ],
    },
    capabilities: {
      eyebrow: 'আমি কেনেকৈ সহায় কৰোঁ',
      heading: 'আপোনাৰ দৈনন্দিন কাম সহজ কৰা সৰল সমাধান।',
      subtitle: 'কাগজ-পত্ৰ আৰু ফোন ফ’ল’-আপ কমাবলৈ আমাৰ চাৰিটা সহজ উপায়।',
      items: [
        {
          index: '01',
          id: 'consulting',
          title: 'সমস্যাটো ক’ত বিচাৰি উলিয়াওঁ',
          summary: 'চফটৱেৰত খৰচ কৰাৰ আগতে আপোনাৰ কাম কেনেকৈ চলে চাই আটাইতকৈ সহজ সমাধানটো দেখুৱাওঁ।',
          examples: ['পলম চিনাক্ত', 'অতিৰিক্ত ধাপ কমাওক', 'প্ৰথমে স্পষ্ট পৰিকল্পনা'],
          span: 'wide',
        },
        {
          index: '02',
          id: 'workflow',
          title: 'দৈনন্দিন কাম সহজ কৰোঁ',
          summary: 'বাৰে বাৰে ফোন কৰা আৰু দুবাৰ টাইপ কৰাৰ সলনি সহজ অনুমোদন আৰু সংযুক্ত সঁজুলি।',
          examples: ['দ্ৰুত অনুমোদন', 'কম ফ’ল’-আপ', 'সঁজুলিবোৰ সংযোগ'],
          span: 'normal',
        },
        {
          index: '03',
          id: 'custom',
          title: 'আপোনাৰ বাবে সহজ এপ',
          summary: 'আপোনাৰ দলৰ বাবে বিশেষভাৱে তৈয়াৰ কৰা সহজ ফোন আৰু কম্পিউটাৰ এপ।',
          examples: ['কৰ্মী আৰু ফিল্ড এপ', 'সহজ হিচাপ', 'গ্ৰাহক পৰ্টেল'],
          span: 'normal',
        },
        {
          index: '04',
          id: 'ai',
          title: 'সময় বচোৱা স্মাৰ্ট অট’মেশ্যন',
          summary: 'ভইচ নোট, বিল আৰু ফটোৰ পৰা নিজে নিজে তথ্য সাজু কৰে — সদায় আপোনাৰ পৰীক্ষাৰ সৈতে।',
          examples: ['বিল স্কেনিং', 'সহজ সাৰাংশ', 'ভইচৰ পৰা নোট'],
          span: 'wide',
        },
      ],
    },
    products: {
      eyebrow: 'নিৰ্বাচিত কাম',
      heading: 'এটা ষ্টুডিঅ’। বিভিন্ন ধৰণৰ সমাধান।',
      relationship:
        'KARYO হৈছে Ajasipo-এ নিৰ্মাণ কৰা এটা প্ৰডাক্ট — জটিল কাম-কাজ কেনেকৈ সহজ চফটৱেৰলৈ ৰূপান্তৰ কৰোঁ তাৰ এটা উদাহৰণ। ই আমাৰ সমগ্ৰ পৰিচয় নহয়।',
      futureNote: 'নতুন ষ্টুডিঅ’ প্ৰডাক্টসমূহ ইয়াত ক্ৰমে যোগ দিয়া হ’ব।',
      items: [
        {
          id: 'karyo',
          badge: 'AJASIPO প্ৰডাক্ট · ০১',
          name: 'KARYO',
          tagline: 'ব্যৱসায়ৰ উপযোগীকৈ নিৰ্মিত প্ৰযুক্তি।',
          category: 'ব্যৱসায়িক অপাৰেশ্যনচ SaaS',
          status: 'ইন্টাৰেক্টিভ প্ৰ’ট’টাইপ V1.1 · নমুনা তথ্য',
          description:
            'প্ৰকল্প, ভেন্ডৰ, লজিষ্টিক্স আৰু পেমেণ্টৰ বাস্তৱ সমস্যাৰ পৰা জন্ম লোৱা এটা সংযুক্ত প্লেটফৰ্ম।',
          capabilities: [
            'প্ৰকল্প আৰু বাজেট ট্ৰেকিং',
            'ভেন্ডৰ আৰু PO অনুমোদন',
            'লজিষ্টিক্স আৰু ডেলিভাৰী প্ৰমাণ',
            '3-Way ইনভইচ মিলোৱা',
            'English / অসমীয়া ফিল্ড এপ',
          ],
          demoLabel: 'KARYO প্ৰ’ট’টাইপ খোলক',
          secondaryLabel: 'পৰিচয় ভিডিঅ’',
          media: [
            {
              id: 'overview',
              label: 'মালিকৰ ডেছব’ৰ্ড',
              title: 'পৃথক বিত্তীয় স্বচ্ছতা',
              src: '/assets/karyo/karyo-overview.png',
              alt: 'KARYO-ৰ মালিকৰ ডেছব’ৰ্ড স্ক্ৰীণশ্বট',
              frame: 'desktop',
              caption: 'অনুমোদিত বাজেট, কমিটমেণ্ট, যাচাইকৃত খৰচ আৰু পৰিশোধ স্পষ্টকৈ পৃথক।',
            },
            {
              id: 'match',
              label: '3-Way Match',
              title: 'বিলৰ অমিল আগতীয়াকৈ ধৰা পেলাওক',
              src: '/assets/karyo/karyo-3way-match.png',
              alt: 'KARYO-ৰ 3-Way Match কিউ',
              frame: 'desktop',
              caption: 'পৰিশোধৰ আগতে PO, চালান আৰু ইনভইচ মিলাই অমিল চিহ্নিত কৰে।',
            },
            {
              id: 'mobile-home',
              label: 'ফিল্ড এপ',
              title: 'ছাইট টীমৰ বাবে সহজ',
              src: '/assets/karyo/karyo-mobile-home.png',
              alt: 'KARYO ছাইট চুপাৰভাইজাৰ ম’বাইল এপ',
              frame: 'mobile',
              caption: 'ম’বাইলত দ্ৰুতভাৱে ব্যৱহাৰ কৰিব পৰা ডেলিভাৰী নিশ্চিতকৰণ।',
            },
            {
              id: 'mobile-as',
              label: 'অসমীয়া UX',
              title: 'নিজৰ ভাষাত নিশ্চিতকৰণ',
              src: '/assets/karyo/karyo-mobile-assamese.png',
              alt: 'অসমীয়া ভাষাত KARYO ডেলিভাৰী স্ক্ৰীণ',
              frame: 'mobile',
              caption: 'চালানৰ ফটোৰ সৈতে ইংৰাজী আৰু অসমীয়াত এটা পৰ্দাত ডেলিভাৰী নিশ্চিতকৰণ।',
            },
          ],
        },
      ],
    },
    work: {
      eyebrow: 'আমাৰ কাৰ্যপদ্ধতি',
      heading: 'সমস্যাৰ পৰা কাৰ্যক্ষম প্ৰণালীলৈ সহযোগিতামূলক যাত্ৰা।',
      subtitle: 'প্ৰতিটো ধাপত ক্লিক কৰি চাওক আপুনি কি ফলাফল লাভ কৰিব।',
      stages: [
        {
          index: '01',
          title: 'অন্বেষণ (Discovery)',
          summary: 'ব্যৱসায় কেনেকৈ চলে আৰু মূল সমস্যা ক’ত, সেয়া মনোযোগেৰে শুনি বুজি লোৱা হয়।',
          deliverable: 'গঠনমূলক প্ৰয়োজনীয়তা ব্ৰিফ',
        },
        {
          index: '02',
          title: 'কৌশল (Strategy)',
          summary: 'প্ৰক্ৰিয়াৰ শুধৰণি আৰু প্ৰযুক্তি নিৰ্মাণৰ মাজত আটাইতকৈ সহজ পথ নিৰ্ধাৰণ।',
          deliverable: 'প্ৰাথমিক পৰিসৰ আৰু ৰোডমেপ',
        },
        {
          index: '03',
          title: 'ডিজাইন (Design)',
          summary: 'কৰ্মপ্ৰবাহবোৰ সহজ ইণ্টাৰফেচ আৰু পৰীক্ষাযোগ্য প্ৰ’ট’টাইপলৈ ৰূপান্তৰ।',
          deliverable: 'ইন্টাৰেক্টিভ UX প্ৰ’ট’টাইপ',
        },
        {
          index: '04',
          title: 'নিৰ্মাণ (Development)',
          summary: 'নিৰ্ভৰযোগ্য চফটৱেৰ, সংযোগ আৰু বুদ্ধিমান অট’মেশ্যন ধাপে ধাপে নিৰ্মাণ।',
          deliverable: 'কাৰ্যক্ষম এপ্লিকেচন',
        },
        {
          index: '05',
          title: 'প্ৰয়োগ (Deployment)',
          summary: 'সুৰক্ষিতভাৱে লঞ্চ কৰা আৰু দলক সহজভাৱে প্ৰশিক্ষণ প্ৰদান।',
          deliverable: 'প্ৰডাকশ্যন লঞ্চ আৰু অ’নব’ৰ্ডিং',
        },
        {
          index: '06',
          title: 'নিৰন্তৰ উন্নয়ন',
          summary: 'বাস্তৱ ব্যৱহাৰৰ ভিত্তিত নিয়মিত উন্নতি আৰু নতুন প্ৰয়োজনৰ লগত সামঞ্জস্য।',
          deliverable: 'নিয়মীয়া সহায়তা আৰু আপডেট',
        },
      ],
    },
    discoveryCta: {
      eyebrow: 'আপোনাৰ সমস্যা কওক',
      heading: 'কি কথাই আপোনাৰ ব্যৱসায় লেহেমীয়া কৰিছে আমাক জনাওক।',
      subtitle:
        'কোনো কাৰিকৰী স্পেচিফিকেচনৰ প্ৰয়োজন নাই। ইংৰাজী বা অসমীয়াত লিখি — বা এটা চমু ভইচ নোট ৰেকৰ্ড কৰি — আপোনাৰ ব্যৱসায়ৰ বাস্তৱতা জনাওক।',
      voiceChip: 'ভইচ নোট ৰেকৰ্ড কৰক',
      textChip: 'নিজৰ সুবিধা মতে লিখক',
      langChip: 'English আৰু অসমীয়া',
      cta: 'আপোনাৰ সমস্যা কওক',
      note: '১ মিনিট সময় · বিনামূলীয়া · গোপনীয় তথ্য',
      emailPrefix: 'ইমেইল কৰিব বিচাৰে?',
    },
    finalCta: {
      heading: 'আপোনাৰ ব্যৱসায়ৰ বাবে সঁচাকৈ প্ৰয়োজনীয় কিবা এটা নিৰ্মাণ কৰোঁ আহক।',
      subtitle: 'বাস্তৱ সমস্যাটোৰ পৰাই আৰম্ভ কৰক। আমি একেলগে সঠিক সমাধান বিচাৰি উলিয়াম।',
      cta: 'ব্যৱসায়িক অন্বেষণ আৰম্ভ কৰক',
    },
    footer: {
      tagline: 'ব্যৱসায়িক প্ৰযুক্তি আৰু উদ্ভাৱন ষ্টুডিঅ’।',
      companyHeading: 'ষ্টুডিঅ’',
      capabilitiesHeading: 'সামৰ্থ্য',
      productsHeading: 'প্ৰডাক্ট',
      aboutLink: 'Ajasipo-ৰ বিষয়ে',
      howWeWorkLink: 'আমাৰ পদ্ধতি',
      solutionsLink: 'সমাধান',
      discoveryLink: 'ব্যৱসায়িক অন্বেষণ',
      contactLink: 'যোগাযোগ',
      brandSystemLink: 'ডিজাইন ছিষ্টেম',
      rights: '© ২০২৬ AJASIPO।',
      ownership: 'বুজোঁ। উন্নত কৰোঁ। নিৰ্মাণ কৰোঁ। · KARYO হৈছে AJASIPO-ৰ এটা প্ৰডাক্ট।',
    },
    contact: {
      eyebrow: 'যোগাযোগ',
      heading: 'আপোনাৰ মনত কোনো ধাৰণা আছেনে?',
      subtitle: 'আপুনি কি উন্নত কৰিব বিচাৰে আমাক জনাওক।',
      emailPrefix: 'বা ইমেইল কৰক:',
      surveyCardTitle: 'ব্যৱসায়িক অন্বেষণ জৰীপ',
      surveyCardDesc: 'ইংৰাজী বা অসমীয়াত আমাৰ নিৰ্দেশিত জৰীপটো পূৰণ কৰক।',
      surveyCardCta: 'জৰীপ আৰম্ভ কৰক',
      quickFormLabel: 'বা এটা চমু বাৰ্তা পঠিয়াওক',
      categories: [
        'ব্যৱসায়িক পৰামৰ্শ',
        'কৰ্মপ্ৰবাহ উন্নয়ন',
        'কাষ্টম চফটৱেৰ',
        'AI আৰু অট’মেশ্যন',
        'ডেছব’ৰ্ড আৰু ৰিপ’ৰ্টিং',
        'নতুন প্ৰডাক্ট',
      ],
      fields: {
        nameLabel: 'নাম *',
        namePlaceholder: 'আপোনাৰ নাম',
        orgLabel: 'ব্যৱসায় / প্ৰতিষ্ঠান *',
        orgPlaceholder: 'কোম্পানী বা দলৰ নাম',
        emailLabel: 'ইমেইল *',
        emailPlaceholder: 'you@company.com',
        descLabel: 'প্ৰয়োজনীয়তাৰ বিষয়ে জনাওক *',
        descPlaceholder: 'কোনটো কৰ্মপ্ৰবাহ বা সমস্যা উন্নত কৰিব বিচাৰে?',
      },
      errors: {
        name: 'অনুগ্ৰহ কৰি আপোনাৰ নাম লিখক।',
        org: 'আপোনাৰ ব্যৱসায় বা প্ৰতিষ্ঠানৰ নাম লিখক।',
        email: 'এটা সঠিক ইমেইল ঠিকনা লিখক।',
        desc: 'অন্ততঃ ১৫টা আখৰৰ চমু বিৱৰণ লিখক।',
      },
      submitBtn: 'প্ৰয়োজনীয়তা আলোচনা কৰক',
      copyBtn: 'বিৱৰণ কপি কৰক',
      copiedBtn: 'কপি হ’ল',
      fallbackNoteBefore: 'ইমেইল বিকল্প: পূৰ্ব-পূৰিত খচৰা খোলা হ’ব —',
      fallbackNoteAfter: '(স্বয়ংক্ৰিয়ভাৱে পঠিওৱা নহয়)।',
      draftReady: 'ইমেইল খচৰা সাজু হৈছে।',
    },
  },
};
