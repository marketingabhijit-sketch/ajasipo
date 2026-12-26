/**
 * AJASIPO v2 Canonical Design Tokens
 * Brand Category: Business Technology & Innovation Studio
 * Primary Tagline: "We build what your business needs."
 * Supporting Triad: "Understand. Improve. Build."
 */

export const AJASIPO_COLORS = {
  canvas: '#F6F4EF',         // Warm Limestone
  paper: '#ECE9E1',          // Alternate section band
  surface: '#FFFFFF',        // Crisp card surface
  ink: '#111214',            // Obsidian ink & anchor dark bands
  inkSoft: '#1B1D20',        // Elevated surface on dark bands
  stone: '#4E5056',          // Body copy (WCAG AA+ on limestone & white)
  muted: '#6E7077',          // Indices, eyebrows, metadata
  line: '#DDD9D0',           // Hairline border
  lineStrong: '#C5C0B5',     // Input & emphasized borders
  teal: '#0E5A58',           // Primary signature accent — Deep Mineral Teal
  tealDark: '#094342',       // Hover / active state
  tealLight: '#167A77',      // Subtle interactive lift / dark-band contrast
  tealSoft: '#E6F1F0',       // Soft tint fill
  tealBorder: '#B8D6D4',     // Accent hairline border
  terracotta: '#C85A32',     // Bottleneck / friction indicator only
  terracottaSoft: '#FBF0EC',
  emerald: '#157A57',        // Connected / verified / submitted state
  emeraldSoft: '#EAF6F1',
  // Product-level accent reserved strictly for KARYO showcase frames
  karyoCobalt: '#2553EB',
} as const;

/** Motive-One-inspired restrained editorial easing & timing */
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
    base: 0.45,
    reveal: 0.65,
    path: 0.9,
    heroCycle: 5.5,
  },
  viewport: {
    once: true,
    amount: 0.2,
  },
} as const;

export const AJASIPO_TYPE_META = [
  {
    role: 'Display / Headlines',
    family: 'Space Grotesk',
    specs: '500–700 · tracking -0.03em · line-height 1.04–1.14',
    sampleEn: 'Your business has challenges. We build what it needs.',
    sampleAs: 'আপোনাৰ ব্যৱসায়ৰ সমস্যা আছে। আমি উপযুক্ত সমাধান নিৰ্মাণ কৰোঁ।',
  },
  {
    role: 'Body / Consulting Copy',
    family: 'Inter + Noto Sans Assamese',
    specs: '400–500 · 15–18px · line-height 1.62 (EN) / 1.66 (AS)',
    sampleEn:
      'Every business operates differently. We understand workflows first, remove bottlenecks, and build practical technology.',
    sampleAs:
      'প্ৰতিটো ব্যৱসায় ভিন্নভাৱে চলে। আমি প্ৰথমে কৰ্মপ্ৰবাহ বুজোঁ, সমস্যাবোৰ চিনাক্ত কৰোঁ আৰু ব্যৱহাৰিক প্ৰযুক্তি নিৰ্মাণ কৰোঁ।',
  },
  {
    role: 'System Indices / Metadata',
    family: 'JetBrains Mono',
    specs: '500–600 · 11–12px · uppercase · tracking 0.12em',
    sampleEn: '01 UNDERSTAND · 02 IDENTIFY · 03 BUILD · 04 EVOLVE',
    sampleAs: '০১ বুজোঁ · ০২ চিনাক্ত · ০৩ নিৰ্মাণ · ০৪ বিকশিত',
  },
] as const;

export const AJASIPO_SWATCHES = [
  { name: 'Warm Limestone', token: 'canvas', hex: '#F6F4EF', usage: 'Primary page canvas', dark: false },
  { name: 'Studio Paper', token: 'paper', hex: '#ECE9E1', usage: 'Alternate section bands', dark: false },
  { name: 'Chalk Surface', token: 'surface', hex: '#FFFFFF', usage: 'Cards, inputs, product frames', dark: false },
  { name: 'Obsidian Ink', token: 'ink', hex: '#111214', usage: 'Headlines, dark contrast bands', dark: true },
  { name: 'Slate Stone', token: 'stone', hex: '#4E5056', usage: 'Primary body copy (AA+)', dark: true },
  { name: 'Hairline Rule', token: 'line', hex: '#DDD9D0', usage: '1px structural dividers', dark: false },
  { name: 'Deep Mineral Teal', token: 'teal', hex: '#0E5A58', usage: 'Signature brand accent', dark: true },
  { name: 'Teal Soft', token: 'tealSoft', hex: '#E6F1F0', usage: 'Active chips, tinted callouts', dark: false },
  { name: 'Signal Terracotta', token: 'terracotta', hex: '#C85A32', usage: 'Friction / bottleneck highlight', dark: true },
  { name: 'Connected Emerald', token: 'emerald', hex: '#157A57', usage: 'Verified / connected state', dark: true },
] as const;
