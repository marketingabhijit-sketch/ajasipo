/**
 * AJASIPO v3 Canonical Design Tokens
 * Calm Executive Slate-White & Muted Navy Identity
 * Brand Category: Business Technology & Innovation Studio
 * Primary Tagline: "We build what your business needs."
 * Supporting Triad: "Listen. Simplify. Build."
 */

export const AJASIPO_COLORS = {
  canvas: '#F4F6F9',          // Calm Slate-White background
  paper: '#EBF0F5',           // Soft tonal band / chip track
  surface: '#FFFFFF',         // Pure white editorial card surface
  ink: '#161F2E',             // Deep charcoal-navy primary ink
  inkSoft: '#1E2B42',         // Elevated dark slate surface
  navy: '#141D2E',            // Contrast band (KARYO showcase)
  stone: '#4A5568',           // Secondary body slate (WCAG AA+)
  muted: '#64748B',           // Indices, eyebrows, metadata
  line: '#DCE3EC',            // Crisp architectural hairline
  lineStrong: '#C5D0DF',      // Emphasized input / button border
  teal: '#2A6F5B',            // Muted sage/forest connected state
  tealDark: '#1E5445',        // Hover / active sage
  tealLight: '#3D8B74',       // Subtle sage highlight
  tealSoft: '#E8F3EF',        // Soft sage tint fill
  tealBorder: '#BBD8CF',      // Sage hairline border
  signal: '#2B4C7E',          // Muted slate-navy primary CTA
  signalDark: '#1F3A63',      // Primary CTA hover
  signalSoft: '#EBF0F7',      // Soft muted navy tint
  terracotta: '#B8533A',      // Muted brick manual friction cue
  terracottaSoft: '#FAEEEA',  // Soft brick tint
  emerald: '#2A6F5B',         // Verified / connected alias
  emeraldSoft: '#E8F3EF',
  // Product-level accent reserved strictly for KARYO showcase frames
  karyoCobalt: '#2553EB',
} as const;

/** Calm, deliberate easing & timing */
export const AJASIPO_MOTION = {
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  easeSnappy: [0.16, 1, 0.3, 1] as [number, number, number, number],
  easeExit: [0.4, 0, 1, 1] as [number, number, number, number],
  springScroll: {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  },
  springTilt: {
    stiffness: 120,
    damping: 22,
  },
  duration: {
    fast: 0.22,
    base: 0.4,
    reveal: 0.55,
    path: 0.8,
    heroCycle: 5.5,
  },
  viewport: {
    once: true,
    amount: 0.18,
  },
} as const;

export const AJASIPO_TYPE_META = [
  {
    role: 'Display / Headlines',
    family: 'Manrope + Noto Sans Assamese',
    specs: '500–700 · tracking -0.025em · line-height 1.12–1.28',
    sampleEn: 'Your business has challenges. We build what it needs.',
    sampleAs: 'আপোনাৰ ব্যৱসায়ৰ সমস্যা আছে। আমি উপযুক্ত সমাধান নিৰ্মাণ কৰোঁ।',
  },
  {
    role: 'Body / Plain Copy',
    family: 'Manrope + Noto Sans Assamese',
    specs: '400–500 · 15–17.5px · line-height 1.6 (EN) / 1.66 (AS)',
    sampleEn:
      'Every business works differently. We listen first, spot what slows your team down, and build simple tools that fit.',
    sampleAs:
      'প্ৰতিটো ব্যৱসায় ভিন্নভাৱে চলে। আমি প্ৰথমে কাম-কাজ বুজোঁ, সমস্যাবোৰ চিনাক্ত কৰোঁ আৰু ব্যৱহাৰিক সমাধান গঢ়োঁ।',
  },
  {
    role: 'System Indices / Metadata',
    family: 'JetBrains Mono',
    specs: '500–600 · 11–12px · uppercase · tracking 0.12em',
    sampleEn: '01 LISTEN · 02 SIMPLIFY · 03 BUILD · 04 SUPPORT',
    sampleAs: '০১ শুনো · ০২ সহজ কৰোঁ · ০৩ নিৰ্মাণ · ০৪ সহায়',
  },
] as const;

export const AJASIPO_SWATCHES = [
  { name: 'Slate White', token: 'canvas', hex: '#F4F6F9', usage: 'Primary calm page canvas', dark: false },
  { name: 'Mist Band', token: 'paper', hex: '#EBF0F5', usage: 'Soft tonal separation & tracks', dark: false },
  { name: 'Pure Surface', token: 'surface', hex: '#FFFFFF', usage: 'Editorial cards & content bands', dark: false },
  { name: 'Hairline Slate', token: 'line', hex: '#DCE3EC', usage: 'Subtle borders & dividers', dark: false },
  { name: 'Charcoal Ink', token: 'ink', hex: '#161F2E', usage: 'Headlines & primary mark', dark: true },
  { name: 'Slate Navy', token: 'navy', hex: '#141D2E', usage: 'KARYO & contrast bands', dark: true },
  { name: 'Muted Navy', token: 'signal', hex: '#2B4C7E', usage: 'Primary buttons & accents', dark: true },
  { name: 'Connected Sage', token: 'teal', hex: '#2A6F5B', usage: 'Connected flows & verified cues', dark: true },
  { name: 'Muted Brick', token: 'terracotta', hex: '#B8533A', usage: 'Manual friction highlights', dark: true },
  { name: 'KARYO Cobalt', token: 'karyoCobalt', hex: '#2553EB', usage: 'KARYO product actions only', dark: true },
] as const;
