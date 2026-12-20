import { AjasipoLang } from './LanguageContext';

export interface SiteCapability {
  index: string;
  title: string;
  summary: string;
  icon: 'layers' | 'sparkles' | 'layout' | 'workflow' | 'compass';
}

export interface SiteProcessStage {
  index: string;
  title: string;
  description: string;
  artifact: string;
}

export interface SiteProductMedia {
  id: string;
  label: string;
  title: string;
  src: string;
  alt: string;
  frame: 'desktop' | 'mobile';
  caption: string;
}

export interface SiteCopy {
  metaTitle: string;
  metaDescription: string;
  nav: {
    brandTag: string;
    capabilities: string;
    process: string;
    products: string;
    survey: string;
    karyo: string;
    cta: string;
    menuLabel: string;
    langSwitchLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    tags: string;
    nodes: {
      inputLabel: string;
      inputTitle: string;
      logicLabel: string;
      logicTitle: string;
      systemLabel: string;
      outputLabel: string;
      outputTitle: string;
      outputSub: string;
      graphTag: string;
    };
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: SiteCapability[];
    customCard: {
      label: string;
      title: string;
      desc: string;
    };
  };
  process: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    stages: SiteProcessStage[];
  };
  products: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    karyo: {
      badge: string;
      name: string;
      tagline: string;
      category: string;
      status: string;
      description: string;
      capabilities: string[];
      demoLabel: string;
      secondaryLabel: string;
      media: SiteProductMedia[];
    };
  };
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
  footer: {
    tagline: string;
    capabilities: string;
    process: string;
    products: string;
    survey: string;
    karyo: string;
    rights: string;
    ownership: string;
  };
}

export const SITE_COPY: Record<AjasipoLang, SiteCopy> = {
  en: {
    metaTitle: 'AJASIPO — Technology & Product Innovation Studio',
    metaDescription:
      'AJASIPO designs and builds custom digital products, intelligent systems, and business applications around real requirements. Creators of KARYO.',
    nav: {
      brandTag: 'INNOVATION STUDIO',
      capabilities: 'What We Create',
      process: 'How We Work',
      products: 'Products',
      survey: 'Discovery Survey',
      karyo: 'KARYO',
      cta: 'Start Survey',
      menuLabel: 'Toggle navigation menu',
      langSwitchLabel: 'Switch language',
    },
    hero: {
      eyebrow: 'AJASIPO · Technology & Product Innovation Studio',
      headline: 'Business is unique. Its technology should be too.',
      subtitle:
        'We design and build custom digital products, intelligent systems, and business applications.',
      primaryCta: 'Start Discovery Survey',
      secondaryCta: 'Explore Our Work',
      tags: 'Custom Products · AI Systems · Business Technology',
      nodes: {
        inputLabel: 'Input · 01',
        inputTitle: 'Business Requirement',
        logicLabel: 'Logic · AI',
        logicTitle: 'Workflow Architecture',
        systemLabel: 'System',
        outputLabel: 'Product · Out',
        outputTitle: 'KARYO Operations',
        outputSub: 'Featured Studio Product',
        graphTag: 'LAB // SYSTEM-GRAPH',
      },
    },
    capabilities: {
      eyebrow: '02 — What We Create',
      heading: 'Technology shaped around your business.',
      subtitle:
        'From custom applications to intelligent automation, we build solutions around real requirements.',
      items: [
        {
          index: '01',
          title: 'Custom Digital Products',
          summary: 'Web applications, internal platforms, and purpose-built software.',
          icon: 'layers',
        },
        {
          index: '02',
          title: 'AI & Intelligent Systems',
          summary: 'AI assistants, intelligent workflows, and document automation.',
          icon: 'sparkles',
        },
        {
          index: '03',
          title: 'Business Applications',
          summary: 'Operations, procurement, finance, and management systems.',
          icon: 'layout',
        },
        {
          index: '04',
          title: 'Automation & Integrations',
          summary: 'Connected workflows, APIs, and business process automation.',
          icon: 'workflow',
        },
        {
          index: '05',
          title: 'Product Strategy & Design',
          summary: 'Discovery, UX/UI, prototypes, and MVP development.',
          icon: 'compass',
        },
      ],
      customCard: {
        label: 'Not sure yet?',
        title: 'Start with the problem.',
        desc: 'Take our guided discovery survey — we help shape the right approach.',
      },
    },
    process: {
      eyebrow: '03 — How We Work',
      heading: 'From requirement to reality.',
      subtitle: 'Every project starts with understanding the problem.',
      stages: [
        {
          index: '01',
          title: 'Understand',
          description: 'Map workflows, people, and the actual bottleneck before writing a line of code.',
          artifact: 'Workflow map & scope',
        },
        {
          index: '02',
          title: 'Explore',
          description: 'Challenge assumptions and identify the simplest practical architecture.',
          artifact: 'System concept',
        },
        {
          index: '03',
          title: 'Design',
          description: 'Shape user journeys, interfaces, and interactive prototypes.',
          artifact: 'Interactive UI blueprint',
        },
        {
          index: '04',
          title: 'Build',
          description: 'Engineer the application, automation, or connected platform.',
          artifact: 'Working product',
        },
        {
          index: '05',
          title: 'Evolve',
          description: 'Test in the field, integrate, and refine as operations grow.',
          artifact: 'Iteration & scale',
        },
      ],
    },
    products: {
      eyebrow: '04 — Our Products',
      heading: 'Ideas built into real products.',
      subtitle: 'Alongside custom development, we create independent products through our studio.',
      karyo: {
        badge: 'AN AJASIPO PRODUCT · 01',
        name: 'KARYO',
        tagline: 'Technology Built Around Business.',
        category: 'Business Operations SaaS',
        status: 'Interactive Prototype V1.1 · Illustrative Data',
        description:
          'A connected platform for managing projects, procurement, deliveries, and financial operations.',
        capabilities: [
          'Project and budget management',
          'Purchase orders and approvals',
          'Dispatch and delivery verification',
          'Invoice matching and vendor payments',
          'Bilingual field experience',
        ],
        demoLabel: 'Explore KARYO',
        secondaryLabel: 'Watch 74s Introduction',
        media: [
          {
            id: 'overview',
            label: 'Owner Overview',
            title: 'Financial control at a glance',
            src: '/assets/karyo/karyo-overview.png',
            alt: 'KARYO Owner Overview Dashboard showing separated financial pillars, project health bars, and approval queue',
            frame: 'desktop',
            caption: 'Approved budget, commitments, verified expenses, and payments tracked separately in one executive view.',
          },
          {
            id: 'match',
            label: '3-Way Match',
            title: 'Catch billing mismatches early',
            src: '/assets/karyo/karyo-3way-match.png',
            alt: 'KARYO Finance 3-Way Match Queue flagging a cement shortage between PO, GRN challan, and invoice',
            frame: 'desktop',
            caption: 'Compares PO, delivery receipt, and invoice before approving payment or issuing a debit note.',
          },
          {
            id: 'mobile-home',
            label: 'Field App',
            title: 'Built for site teams',
            src: '/assets/karyo/karyo-mobile-home.png',
            alt: 'KARYO Site Supervisor mobile app home screen with arriving truck action card',
            frame: 'mobile',
            caption: 'Arriving deliveries and quick actions designed for fast, thumb-friendly field entry.',
          },
          {
            id: 'mobile-as',
            label: 'অসমীয়া UX',
            title: 'Local-language confirmation',
            src: '/assets/karyo/karyo-mobile-assamese.png',
            alt: 'KARYO single-screen delivery confirmation interface localized in Assamese',
            frame: 'mobile',
            caption: 'English and Assamese single-screen delivery confirmation with photo proof slots.',
          },
        ],
      },
    },
    contact: {
      eyebrow: '05 — Custom Requirements',
      heading: 'Have something in mind?',
      subtitle: "Tell us what you're trying to build. We'll help explore the possibilities.",
      emailPrefix: 'Or email us at',
      surveyCardTitle: 'Structured Business Requirement Discovery',
      surveyCardDesc:
        'Not sure whether you need an app, AI, or automation? Answer our guided 7-stage discovery survey in English or অসমীয়া.',
      surveyCardCta: 'Open Guided Survey',
      quickFormLabel: 'Or send a quick brief',
      categories: [
        'Custom web app',
        'Operations platform',
        'AI assistant',
        'Workflow automation',
        'Client / vendor portal',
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
        descPlaceholder: 'What are you trying to build, or what workflow needs fixing?',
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
    footer: {
      tagline: 'Technology & Product Innovation Studio.',
      capabilities: 'What We Create',
      process: 'How We Work',
      products: 'Products',
      survey: 'Discovery Survey',
      karyo: 'KARYO',
      rights: '© 2026 AJASIPO.',
      ownership: 'KARYO is an independent product of AJASIPO.',
    },
  },
  as: {
    metaTitle: 'AJASIPO — প্ৰযুক্তি আৰু প্ৰডাক্ট উদ্ভাৱন ষ্টুডিঅ’',
    metaDescription:
      'AJASIPO-এ ব্যৱসায়ৰ প্ৰকৃত প্ৰয়োজন অনুসৰি কাষ্টম ডিজিটেল প্ৰডাক্ট, বুদ্ধিমান প্ৰযুক্তি (AI) আৰু ব্যৱসায়িক এপ্লিকেচন ডিজাইন আৰু নিৰ্মাণ কৰে। KARYO-ৰ নিৰ্মাতা।',
    nav: {
      brandTag: 'উদ্ভাৱন ষ্টুডিঅ’',
      capabilities: 'আমি কি নিৰ্মাণ কৰোঁ',
      process: 'আমাৰ কাৰ্যপদ্ধতি',
      products: 'প্ৰডাক্টসমূহ',
      survey: 'প্ৰয়োজনীয়তা জৰীপ',
      karyo: 'KARYO',
      cta: 'জৰীপ আৰম্ভ কৰক',
      menuLabel: 'নেভিগেশ্যন মেনু খোলক বা বন্ধ কৰক',
      langSwitchLabel: 'ভাষা সলনি কৰক',
    },
    hero: {
      eyebrow: 'AJASIPO · প্ৰযুক্তি আৰু প্ৰডাক্ট উদ্ভাৱন ষ্টুডিঅ’',
      headline: 'প্ৰতিটো ব্যৱসায় অনন্য। ইয়াৰ প্ৰযুক্তিও তেনে হোৱা উচিত।',
      subtitle:
        'আমি কাষ্টম ডিজিটেল প্ৰডাক্ট, বুদ্ধিমান প্ৰযুক্তি (AI Systems) আৰু ব্যৱসায়িক এপ্লিকেচন ডিজাইন আৰু নিৰ্মাণ কৰোঁ।',
      primaryCta: 'প্ৰয়োজনীয়তা জৰীপ আৰম্ভ কৰক',
      secondaryCta: 'আমাৰ কাম চাওক',
      tags: 'কাষ্টম প্ৰডাক্ট · AI প্ৰযুক্তি · ব্যৱসায়িক চফটৱেৰ',
      nodes: {
        inputLabel: 'ইনপুট · ০১',
        inputTitle: 'ব্যৱসায়িক প্ৰয়োজন',
        logicLabel: 'লজিক · AI',
        logicTitle: 'কৰ্মপ্ৰবাহৰ গাঁথনি',
        systemLabel: 'প্ৰণালী',
        outputLabel: 'প্ৰডাক্ট · ফলাফল',
        outputTitle: 'KARYO অপাৰেশ্যনচ',
        outputSub: 'ষ্টুডিঅ’ৰ প্ৰথম প্ৰডাক্ট',
        graphTag: 'LAB // SYSTEM-GRAPH',
      },
    },
    capabilities: {
      eyebrow: '০২ — আমি কি নিৰ্মাণ কৰোঁ',
      heading: 'আপোনাৰ ব্যৱসায়ৰ উপযোগী প্ৰযুক্তি।',
      subtitle:
        'কাষ্টম এপ্লিকেচনৰ পৰা বুদ্ধিমান অট’মেশ্যনলৈকে, আমি বাস্তৱ প্ৰয়োজনৰ ভিত্তিত সমাধান গঢ়ি তোলোঁ।',
      items: [
        {
          index: '01',
          title: 'কাষ্টম ডিজিটেল প্ৰডাক্ট',
          summary: 'ৱেব এপ্লিকেচন, অভ্যন্তৰীণ প্লেটফৰ্ম আৰু বিশেষভাৱে নিৰ্মিত চফটৱেৰ।',
          icon: 'layers',
        },
        {
          index: '02',
          title: 'AI আৰু বুদ্ধিমান প্ৰণালী',
          summary: 'AI সহায়ক, স্মাৰ্ট কৰ্মপ্ৰবাহ আৰু নথিপত্ৰ অট’মেশ্যন।',
          icon: 'sparkles',
        },
        {
          index: '03',
          title: 'ব্যৱসায়িক এপ্লিকেচন',
          summary: 'অপাৰেশ্যন, ক্ৰয়-বিক্ৰয়, বিত্তীয় আৰু ব্যৱস্থাপনা প্ৰণালী।',
          icon: 'layout',
        },
        {
          index: '04',
          title: 'অট’মেশ্যন আৰু সংযোজন (Integrations)',
          summary: 'সংযুক্ত কৰ্মপ্ৰবাহ, API আৰু ব্যৱসায়িক প্ৰক্ৰিয়াৰ স্বয়ংক্ৰিয়কৰণ।',
          icon: 'workflow',
        },
        {
          index: '05',
          title: 'প্ৰডাক্ট কৌশল আৰু ডিজাইন',
          summary: 'প্ৰয়োজনীয়তা বিশ্লেষণ, UX/UI, প্ৰ’ট’টাইপ আৰু MVP নিৰ্মাণ।',
          icon: 'compass',
        },
      ],
      customCard: {
        label: 'এতিয়াও নিশ্চিত নহয়নে?',
        title: 'সমস্যাটোৰ পৰাই আৰম্ভ কৰক।',
        desc: 'আমাৰ নিৰ্দেশিত জৰীপটো পূৰণ কৰক — আমি সঠিক পথটো নিৰ্ধাৰণত সহায় কৰিম।',
      },
    },
    process: {
      eyebrow: '০৩ — আমাৰ কাৰ্যপদ্ধতি',
      heading: 'প্ৰয়োজনৰ পৰা বাস্তৱ ৰূপলৈ।',
      subtitle: 'প্ৰতিটো প্ৰকল্প সমস্যাটো বুজি লোৱাৰ পৰাই আৰম্ভ হয়।',
      stages: [
        {
          index: '01',
          title: 'বুজোঁ (Understand)',
          description: 'ক’ড লিখাৰ আগতে আপোনাৰ কৰ্মপ্ৰবাহ, দল আৰু মূল সমস্যাটো বুজি লোৱা হয়।',
          artifact: 'কৰ্মপ্ৰবাহৰ মেপ আৰু পৰিসৰ',
        },
        {
          index: '02',
          title: 'অন্বেষণ কৰোঁ (Explore)',
          description: 'পুৰণি ধাৰণাক প্ৰশ্ন কৰি আটাইতকৈ সহজ আৰু উপযুক্ত সমাধান বিচাৰি উলিওৱা হয়।',
          artifact: 'প্ৰযুক্তিগত ধাৰণা',
        },
        {
          index: '03',
          title: 'ডিজাইন কৰোঁ (Design)',
          description: 'ব্যৱহাৰকাৰীৰ যাত্ৰা, ইণ্টাৰফেচ আৰু ইন্টাৰেক্টিভ প্ৰ’ট’টাইপ প্ৰস্তুত কৰা হয়।',
          artifact: 'ইন্টাৰেক্টিভ UI ব্লুপ্ৰিণ্ট',
        },
        {
          index: '04',
          title: 'নিৰ্মাণ কৰোঁ (Build)',
          description: 'এপ্লিকেচন, অট’মেশ্যন বা সংযুক্ত প্লেটফৰ্মটো সম্পূৰ্ণকৈ গঢ়ি তোলা হয়।',
          artifact: 'কাৰ্যক্ষম প্ৰডাক্ট',
        },
        {
          index: '05',
          title: 'বিকশিত কৰোঁ (Evolve)',
          description: 'বাস্তৱ ব্যৱহাৰৰ ভিত্তিত পৰীক্ষা, সংযোজন আৰু নিৰন্তৰ উন্নতি কৰা হয়।',
          artifact: 'উন্নয়ন আৰু সম্প্ৰসাৰণ',
        },
      ],
    },
    products: {
      eyebrow: '০৪ — আমাৰ প্ৰডাক্টসমূহ',
      heading: 'ধাৰণাক বাস্তৱ প্ৰডাক্টলৈ ৰূপান্তৰ।',
      subtitle: 'কাষ্টম কামৰ লগতে, আমি আমাৰ ষ্টুডিঅ’ৰ পৰা স্বতন্ত্ৰ প্ৰডাক্টো নিৰ্মাণ কৰোঁ।',
      karyo: {
        badge: 'AJASIPO-ৰ এক প্ৰডাক্ট · ০১',
        name: 'KARYO',
        tagline: 'ব্যৱসায়ৰ উপযোগীকৈ নিৰ্মিত প্ৰযুক্তি।',
        category: 'ব্যৱসায়িক অপাৰেশ্যনচ SaaS',
        status: 'ইন্টাৰেক্টিভ প্ৰ’ট’টাইপ V1.1 · নমুনা তথ্য (Illustrative Data)',
        description:
          'প্ৰকল্প, ক্ৰয় (Procurement), ডেলিভাৰী আৰু বিত্তীয় কাম-কাজ একেলগে পৰিচালনা কৰাৰ এটা সংযুক্ত প্লেটফৰ্ম।',
        capabilities: [
          'প্ৰকল্প আৰু বাজেট ব্যৱস্থাপনা',
          'পাৰ্চেজ অৰ্ডাৰ (PO) আৰু অনুমোদন',
          'প্ৰেৰণ আৰু ডেলিভাৰী নিশ্চিতকৰণ',
          'ইনভইচ মিলোৱা আৰু ভেন্ডৰ পৰিশোধ',
          'দ্বিভাষিক ফিল্ড এপ (English / অসমীয়া)',
        ],
        demoLabel: 'KARYO চাওক',
        secondaryLabel: '৭৪ ছেকেণ্ডৰ পৰিচয় চাওক',
        media: [
          {
            id: 'overview',
            label: 'মালিকৰ ডেছব’ৰ্ড',
            title: 'এটা নজৰতে বিত্তীয় নিয়ন্ত্ৰণ',
            src: '/assets/karyo/karyo-overview.png',
            alt: 'KARYO-ৰ মালিকৰ ডেছব’ৰ্ড য’ত বাজেট, কমিটমেণ্ট, খৰচ আৰু পৰিশোধ পৃথককৈ দেখুওৱা হৈছে',
            frame: 'desktop',
            caption: 'অনুমোদিত বাজেট, PO কমিটমেণ্ট, যাচাইকৃত খৰচ আৰু পৰিশোধ পৃথককৈ একেটা পৰ্দাত দেখা যায়।',
          },
          {
            id: 'match',
            label: '3-Way Match',
            title: 'বিলৰ অমিল আগতীয়াকৈ ধৰা পেলাওক',
            src: '/assets/karyo/karyo-3way-match.png',
            alt: 'KARYO-ৰ 3-Way Match কিউ য’ত PO, চালান আৰু ইনভইচৰ মাজৰ অমিল চিহ্নিত কৰা হৈছে',
            frame: 'desktop',
            caption: 'পৰিশোধ অনুমোদনৰ আগতে PO, ডেলিভাৰী ৰচিদ আৰু ইনভইচ মিলাই অমিল থাকিলে ডেবিট নোটৰ বাবে চিহ্নিত কৰে।',
          },
          {
            id: 'mobile-home',
            label: 'ফিল্ড এপ',
            title: 'ছাইট টীমৰ বাবে সহজ এপ',
            src: '/assets/karyo/karyo-mobile-home.png',
            alt: 'KARYO ছাইট চুপাৰভাইজাৰৰ ম’বাইল এপৰ হোম স্ক্ৰীণ',
            frame: 'mobile',
            caption: 'অহা ট্ৰাকৰ তথ্য আৰু দ্ৰুত পদক্ষেপসমূহ ম’বাইলত সহজে ব্যৱহাৰ কৰিব পৰাকৈ সজোৱা হৈছে।',
          },
          {
            id: 'mobile-as',
            label: 'অসমীয়া UX',
            title: 'নিজৰ ভাষাত ডেলিভাৰী নিশ্চিতকৰণ',
            src: '/assets/karyo/karyo-mobile-assamese.png',
            alt: 'অসমীয়া ভাষাত KARYO-ৰ ডেলিভাৰী নিশ্চিতকৰণ স্ক্ৰীণ',
            frame: 'mobile',
            caption: 'চালানৰ ফটোৰ সৈতে ইংৰাজী আৰু অসমীয়াত এটা স্ক্ৰীণতে ডেলিভাৰী নিশ্চিত কৰিব পাৰি।',
          },
        ],
      },
    },
    contact: {
      eyebrow: '০৫ — কাষ্টম প্ৰয়োজন',
      heading: 'আপোনাৰ মনত কোনো ধাৰণা আছেনে?',
      subtitle: 'আপুনি কি নিৰ্মাণ কৰিব বিচাৰে আমাক জনাওক। আমি সম্ভাৱনাবোৰ একেলগে বিচাৰি চাম।',
      emailPrefix: 'বা পোনপটীয়াকৈ ইমেইল কৰক:',
      surveyCardTitle: 'ব্যৱসায়িক প্ৰয়োজনীয়তা অন্বেষণ জৰীপ',
      surveyCardDesc:
        'আপোনাক এপ, AI নে অট’মেশ্যন লাগে নিশ্চিত নহয়নে? ইংৰাজী বা অসমীয়াত আমাৰ ৭-স্তৰৰ নিৰ্দেশিত জৰীপটো পূৰণ কৰক।',
      surveyCardCta: 'জৰীপ আৰম্ভ কৰক',
      quickFormLabel: 'বা এটা চমু বাৰ্তা পঠিয়াওক',
      categories: [
        'কাষ্টম ৱেব এপ',
        'অপাৰেশ্যনচ প্লেটফৰ্ম',
        'AI সহায়ক',
        'কৰ্মপ্ৰবাহ অট’মেশ্যন',
        'গ্ৰাহক / ভেন্ডৰ পৰ্টেল',
        'নতুন প্ৰডাক্ট',
      ],
      fields: {
        nameLabel: 'নাম *',
        namePlaceholder: 'আপোনাৰ নাম',
        orgLabel: 'ব্যৱসায় / প্ৰতিষ্ঠান *',
        orgPlaceholder: 'কোম্পানী বা দলৰ নাম',
        emailLabel: 'ইমেইল *',
        emailPlaceholder: 'you@company.com',
        descLabel: 'আপোনাৰ প্ৰয়োজনীয়তাৰ বিষয়ে জনাওক *',
        descPlaceholder: 'আপুনি কি নিৰ্মাণ কৰিব বিচাৰে বা কোনটো কাম সহজ কৰিব বিচাৰে?',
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
      fallbackNoteBefore: 'পোনপটীয়া ইমেইল বিকল্প: ইয়াৰ দ্বাৰা এটা পূৰ্ব-পূৰিত ইমেইল খচৰা খোলা হ’ব —',
      fallbackNoteAfter: '(স্বয়ংক্ৰিয়ভাৱে পঠিওৱা নহয়)।',
      draftReady: 'ইমেইলৰ খচৰা সাজু হৈছে। যদি ইমেইল এপ খোলা নাই, ওপৰৰ "বিৱৰণ কপি কৰক" ব্যৱহাৰ কৰক।',
    },
    footer: {
      tagline: 'প্ৰযুক্তি আৰু প্ৰডাক্ট উদ্ভাৱন ষ্টুডিঅ’।',
      capabilities: 'আমি কি নিৰ্মাণ কৰোঁ',
      process: 'আমাৰ কাৰ্যপদ্ধতি',
      products: 'প্ৰডাক্টসমূহ',
      survey: 'প্ৰয়োজনীয়তা জৰীপ',
      karyo: 'KARYO',
      rights: '© ২০২৬ AJASIPO।',
      ownership: 'KARYO হৈছে AJASIPO-ৰ এটা স্বতন্ত্ৰ প্ৰডাক্ট।',
    },
  },
};
