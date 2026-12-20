export interface Capability {
  index: string;
  title: string;
  summary: string;
  examples: string[];
  accentNote: string;
}

export interface ProcessStage {
  index: string;
  title: string;
  description: string;
  artifact: string;
}

export interface ProductMedia {
  id: string;
  label: string;
  src: string;
  alt: string;
  frame: 'desktop' | 'mobile';
  caption: string;
}

export interface StudioProduct {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  category: string;
  status: string;
  description: string;
  problemSolved: string;
  capabilities: string[];
  media: ProductMedia[];
  demoHref: string;
  demoLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  disclaimer: string;
}

export const STUDIO_CONTACT_EMAIL = 'hello@ajasipo.com';

export const CAPABILITIES: Capability[] = [
  {
    index: '01',
    title: 'Custom Digital Products',
    summary: 'Purpose-built web applications, internal platforms and business tools shaped around unique operating models.',
    examples: ['Multi-site portals', 'Bespoke client apps', 'Internal workspaces'],
    accentNote: 'Designed from scratch when templates fall short.',
  },
  {
    index: '02',
    title: 'AI & Intelligent Systems',
    summary: 'AI-powered workflows, assistants, document intelligence and practical automation that remove repetitive friction.',
    examples: ['Document extraction', 'Operational copilots', 'Smart routing'],
    accentNote: 'Applied where intelligence actually saves hours.',
  },
  {
    index: '03',
    title: 'Business Applications',
    summary: 'Operational dashboards, workflow management, procurement, finance and management systems built for clarity.',
    examples: ['Procurement & POs', 'Financial ledgers', 'Field coordination'],
    accentNote: 'Structured visibility without generic ERP bloat.',
  },
  {
    index: '04',
    title: 'Automation & Integrations',
    summary: 'APIs, interconnected tools, business process automation and system integrations that unify scattered teams.',
    examples: ['API bridges', 'Messaging triggers', 'Cross-tool sync'],
    accentNote: 'Connecting what already works, replacing what drags.',
  },
  {
    index: '05',
    title: 'Product Strategy & Design',
    summary: 'Requirement discovery, UX/UI, product architecture, prototyping and MVP development before heavy engineering spend.',
    examples: ['Discovery sprints', 'Interactive prototypes', 'Design systems'],
    accentNote: 'Validating the right idea before scaling code.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01',
    title: 'Understand',
    description: 'Discover the business, its people, workflows and actual requirements.',
    artifact: 'Workflow map & core friction points',
  },
  {
    index: '02',
    title: 'Explore',
    description: 'Research possibilities, challenge assumptions and identify the right approach.',
    artifact: 'System concept & feasibility direction',
  },
  {
    index: '03',
    title: 'Design',
    description: 'Translate requirements into product concepts, user journeys and interfaces.',
    artifact: 'Interactive UI & architecture blueprint',
  },
  {
    index: '04',
    title: 'Build',
    description: 'Develop the application, automation or digital system.',
    artifact: 'Working product ready for real testing',
  },
  {
    index: '05',
    title: 'Evolve',
    description: 'Test, improve, integrate and support the product as requirements grow.',
    artifact: 'Continuous iteration & scale path',
  },
];

// Flexible portfolio list — future AJASIPO products simply append here.
export const STUDIO_PRODUCTS: StudioProduct[] = [
  {
    id: 'karyo',
    badge: 'AN AJASIPO PRODUCT · 01',
    name: 'KARYO',
    tagline: 'Technology Built Around Business.',
    category: 'Business Operations SaaS',
    status: 'Interactive Prototype (V1.1)',
    description:
      'A connected business operations platform designed to bring projects, procurement, dispatch, delivery verification and financial control into one workspace.',
    problemSolved:
      'Born from observing how project-based businesses juggle scattered chats, paper challans, unclear commitments, and billing discrepancies between site teams and head office.',
    capabilities: [
      'Four financial pillars + Open Payables kept strictly separated',
      '7-tab project workspace with project-scoped payables & audit logs',
      'Multi-line Purchase Orders with live GST & budget headroom checks',
      '3-Way Match queue (PO ↔ GRN ↔ Invoice) with verified-only payment gate',
      'Tally-aligned creditor ledger conventions, TDS/retention & CSV exports',
      '390px bilingual (English / অসমীয়া) site supervisor delivery confirmation',
    ],
    media: [
      {
        id: 'overview',
        label: 'Owner Overview',
        src: '/assets/karyo/karyo-overview.png',
        alt: 'KARYO Owner Overview Dashboard showing separated financial pillars, project health bars, and approval queue',
        frame: 'desktop',
        caption: 'Unified executive command: Approved Budget, PO Commitments, Verified Expenses, Actual Payments & Open Payables.',
      },
      {
        id: 'match',
        label: '3-Way Match',
        src: '/assets/karyo/karyo-3way-match.png',
        alt: 'KARYO Finance 3-Way Match Queue flagging a cement shortage between PO, GRN challan, and invoice',
        frame: 'desktop',
        caption: 'Catches delivery discrepancies before payment — blocking unverified bills until reviewed or adjusted via Debit Note.',
      },
      {
        id: 'mobile-home',
        label: 'Field App',
        src: '/assets/karyo/karyo-mobile-home.png',
        alt: 'KARYO Site Supervisor mobile app home screen with arriving truck action card',
        frame: 'mobile',
        caption: 'Thumb-friendly mobile home built for non-technical field teams — arriving truck details and quick actions front and center.',
      },
      {
        id: 'mobile-as',
        label: 'অসমীয়া UX',
        src: '/assets/karyo/karyo-mobile-assamese.png',
        alt: 'KARYO single-screen delivery confirmation interface localized in Assamese',
        frame: 'mobile',
        caption: '1-screen delivery confirmation in English & অসমীয়া with live variance feedback and challan photo slots.',
      },
    ],
    demoHref: '?app=karyo',
    demoLabel: 'Explore Interactive Prototype',
    secondaryHref: '?app=karyo&intro=1',
    secondaryLabel: 'Watch 74s Intro',
    disclaimer:
      'Displayed screens reflect KARYO V1.1 interactive client-side prototype using illustrative sample data. Production backend, real OTP auth, file storage, GPS telemetry, and WhatsApp API are planned next stages.',
  },
];

export const REQUIREMENT_CATEGORIES = [
  'A custom internal business application',
  'An operational management platform',
  'An AI-powered business assistant',
  'A workflow automation system',
  'A customer or vendor portal',
  'A completely new digital product',
];
