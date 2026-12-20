export interface Capability {
  index: string;
  title: string;
  summary: string;
  icon: 'layers' | 'sparkles' | 'layout' | 'workflow' | 'compass';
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
  title: string;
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
  capabilities: string[];
  media: ProductMedia[];
  demoLabel: string;
  secondaryLabel?: string;
}

export const STUDIO_CONTACT_EMAIL = 'hello@ajasipo.com';

export const CAPABILITIES: Capability[] = [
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
];

export const PROCESS_STAGES: ProcessStage[] = [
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
];

// Flexible portfolio list — future AJASIPO products simply append here.
export const STUDIO_PRODUCTS: StudioProduct[] = [
  {
    id: 'karyo',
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
    demoLabel: 'Explore KARYO',
    secondaryLabel: 'Watch 74s Introduction',
  },
];

export const REQUIREMENT_CATEGORIES = [
  'Custom web app',
  'Operations platform',
  'AI assistant',
  'Workflow automation',
  'Client / vendor portal',
  'New product',
];
