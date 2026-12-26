import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Sparkles } from 'lucide-react';
import { AjasipoMark, AjasipoWordmark } from '../components/AjasipoMark';
import { LanguageToggle } from '../components/LanguageToggle';
import { useLanguage } from '../i18n/LanguageContext';
import { AJASIPO_SWATCHES, AJASIPO_TYPE_META } from './tokens';
import {
  StudioBadge,
  StudioButton,
  StudioCard,
  StudioContainer,
  StudioSectionEyebrow,
} from './Primitives';
import {
  ConnectedSystemDiagram,
  EditorialReveal,
  MagneticAction,
  MaskedHeadline,
  ScrollRule,
} from './MotionPrimitives';

export const BrandSystemShowcase: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
  const { lang } = useLanguage();
  const [connected, setConnected] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const motionRef = useRef<HTMLDivElement>(null);

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="min-h-screen bg-ajasipo-cream text-ajasipo-ink font-sans antialiased">
      {/* Top sticky header with live scroll progress rule */}
      <header className="sticky top-0 z-40 bg-ajasipo-cream/95 backdrop-blur-md border-b border-ajasipo-line">
        <StudioContainer className="h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ajasipo-stone hover:text-ajasipo-teal transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <span className="h-4 w-px bg-ajasipo-line" />
            <AjasipoWordmark showTag size="sm" />
          </div>

          <div className="flex items-center gap-3">
            <StudioBadge tone="teal">Phase 3 · Brand System v2</StudioBadge>
            <LanguageToggle />
          </div>
        </StudioContainer>
        <ScrollRule />
      </header>

      <main>
        {/* Intro Hero Specimen */}
        <section className="relative border-b border-ajasipo-line overflow-hidden">
          <div className="absolute inset-0 ajasipo-grid opacity-70 pointer-events-none" aria-hidden="true" />
          <StudioContainer className="relative py-16 sm:py-24">
            <StudioSectionEyebrow index="03" label="Brand Identity & Design System" />
            <MaskedHeadline
              as="h1"
              lines={
                lang === 'as'
                  ? ['আমি আপোনাৰ ব্যৱসায়ৰ', 'উপযোগী সমাধান নিৰ্মাণ কৰোঁ।']
                  : ['We build what your', 'business needs.']
              }
              accentLineIndex={1}
              className="mt-5 font-display text-[40px] sm:text-[62px] lg:text-[74px] font-bold tracking-[-0.035em] leading-[1.06] max-w-[16ch]"
            />
            <EditorialReveal delay={0.18} className="mt-6 flex flex-wrap items-center gap-4">
              <p className="text-[17px] text-ajasipo-stone max-w-[54ch] leading-[1.62]">
                {lang === 'as'
                  ? 'বুজোঁ। উন্নত কৰোঁ। নিৰ্মাণ কৰোঁ। — ডিীপ মিনাৰেল টিল (#0E5A58) আৰু উষ্ণ লাইমষ্টোন (#F6F4EF) ৰঙৰ সৈতে আধুনিক কনছালটিং ডিজাইন ছিষ্টেম।'
                  : 'Understand. Improve. Build. — Deep Mineral Teal (#0E5A58), Warm Limestone (#F6F4EF), and Obsidian (#111214) anchored by restrained, Motive-One-inspired motion.'}
              </p>
            </EditorialReveal>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticAction>
                <StudioButton variant="primary" size="lg" onClick={() => setConnected((c) => !c)}>
                  Toggle System Preview
                  <ArrowRight className="w-4 h-4" />
                </StudioButton>
              </MagneticAction>
              <StudioBadge tone="neutral">WCAG AA Verified Tokens</StudioBadge>
              <StudioBadge tone="emerald">Noto Sans Assamese Loaded</StudioBadge>
            </div>
          </StudioContainer>
        </section>

        {/* 01 Logo & Symbol Lockups */}
        <section className="py-16 sm:py-24 border-b border-ajasipo-line">
          <StudioContainer className="space-y-10">
            <div className="space-y-2">
              <StudioSectionEyebrow index="01" label="Logo & Brand Symbol v2" />
              <h2 className="font-display text-[30px] sm:text-[38px] font-semibold tracking-[-0.025em]">
                Converging paths around one Signal Node.
              </h2>
              <p className="text-[15px] text-ajasipo-stone max-w-[60ch]">
                Two architectural strokes meet at a Deep Mineral Teal hub — representing scattered workflows resolving into one practical business system. Crisp from 16px favicon to full hero scale.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <StudioCard className="flex flex-col justify-between gap-10 min-h-[210px]">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ajasipo-muted">
                  Primary · Light Surface
                </span>
                <AjasipoWordmark showTag size="lg" />
              </StudioCard>

              <StudioCard tone="dark" className="flex flex-col justify-between gap-10 min-h-[210px]">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-neutral-400">
                  Inverted · Obsidian Surface
                </span>
                <AjasipoWordmark inverted showTag size="lg" />
              </StudioCard>

              <StudioCard tone="paper" className="flex flex-col justify-between gap-8 min-h-[210px]">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ajasipo-muted">
                  Scalability Check (16 → 64px)
                </span>
                <div className="flex items-end gap-5 flex-wrap">
                  {[16, 24, 32, 48, 64].map((sz) => (
                    <div key={sz} className="flex flex-col items-center gap-2">
                      <AjasipoMark size={sz} variant={sz === 32 ? 'outline' : 'dark'} />
                      <span className="font-mono text-[10px] text-ajasipo-muted">{sz}px</span>
                    </div>
                  ))}
                </div>
              </StudioCard>
            </div>
          </StudioContainer>
        </section>

        {/* 02 Color System */}
        <section className="py-16 sm:py-24 bg-ajasipo-paper border-b border-ajasipo-line">
          <StudioContainer className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <StudioSectionEyebrow index="02" label="Color System" />
                <h2 className="font-display text-[30px] sm:text-[38px] font-semibold tracking-[-0.025em]">
                  Deep Mineral Teal on Warm Limestone.
                </h2>
              </div>
              <p className="text-[13px] font-mono text-ajasipo-muted">Click any swatch to copy hex</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {AJASIPO_SWATCHES.map((s) => (
                <button
                  key={s.token}
                  type="button"
                  onClick={() => copyHex(s.hex)}
                  className="text-left group rounded-2xl overflow-hidden border border-ajasipo-line bg-white hover:border-ajasipo-teal transition-colors"
                >
                  <div
                    className="h-24 w-full flex items-end justify-between p-3"
                    style={{ backgroundColor: s.hex }}
                  >
                    <span
                      className={`font-mono text-[11px] font-medium ${
                        s.dark ? 'text-white/90' : 'text-ajasipo-ink/75'
                      }`}
                    >
                      {s.hex}
                    </span>
                    <span
                      className={`opacity-0 group-hover:opacity-100 transition-opacity ${
                        s.dark ? 'text-white' : 'text-ajasipo-ink'
                      }`}
                    >
                      {copiedHex === s.hex ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </span>
                  </div>
                  <div className="p-3.5 space-y-0.5">
                    <p className="text-[13px] font-semibold text-ajasipo-ink">{s.name}</p>
                    <p className="text-[11.5px] text-ajasipo-stone leading-snug">{s.usage}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[12.5px] text-ajasipo-stone">
              <span className="inline-block w-3 h-3 rounded-full bg-[#2553EB]" />
              <span>
                Product-level note: <strong>KARYO Cobalt (#2553EB)</strong> stays strictly inside KARYO product interfaces, preserving clear visual separation between parent consultancy and product.
              </span>
            </div>
          </StudioContainer>
        </section>

        {/* 03 Bilingual Typography */}
        <section className="py-16 sm:py-24 border-b border-ajasipo-line">
          <StudioContainer className="space-y-10">
            <div className="space-y-2">
              <StudioSectionEyebrow index="03" label="Typography · EN & অসমীয়া" />
              <h2 className="font-display text-[30px] sm:text-[38px] font-semibold tracking-[-0.025em]">
                Paired for clarity across English and Assamese.
              </h2>
            </div>

            <div className="divide-y divide-ajasipo-line border-y border-ajasipo-line">
              {AJASIPO_TYPE_META.map((row, idx) => (
                <div key={row.role} className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-4 space-y-1">
                    <p className="text-[13.5px] font-semibold text-ajasipo-ink">{row.role}</p>
                    <p className="font-mono text-[11.5px] text-ajasipo-teal">{row.family}</p>
                    <p className="font-mono text-[11px] text-ajasipo-muted">{row.specs}</p>
                  </div>
                  <div className="lg:col-span-8 space-y-3">
                    <p
                      className={
                        idx === 0
                          ? 'font-display text-[28px] sm:text-[36px] font-semibold tracking-[-0.025em] leading-[1.12]'
                          : idx === 2
                          ? 'font-mono text-[12px] tracking-[0.12em] uppercase text-ajasipo-stone'
                          : 'text-[16.5px] leading-[1.62] text-ajasipo-ink/90 max-w-[60ch]'
                      }
                    >
                      {row.sampleEn}
                    </p>
                    <p
                      lang="as"
                      className={
                        idx === 0
                          ? 'font-assamese text-[24px] sm:text-[30px] font-semibold leading-[1.36] text-ajasipo-ink/85'
                          : idx === 2
                          ? 'font-assamese text-[13px] font-medium text-ajasipo-teal'
                          : 'font-assamese text-[16px] leading-[1.7] text-ajasipo-stone max-w-[58ch]'
                      }
                    >
                      {row.sampleAs}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </StudioContainer>
        </section>

        {/* 04 Motion & Connected-System Language */}
        <section ref={motionRef} className="py-16 sm:py-24 bg-ajasipo-ink text-ajasipo-cream border-b border-white/10">
          <StudioContainer className="space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2">
                <StudioSectionEyebrow index="04" label="Motion Language · Motive One Reference" inverted />
                <h2 className="font-display text-[30px] sm:text-[40px] font-semibold tracking-[-0.025em]">
                  Friction resolving into calm order.
                </h2>
              </div>
              <StudioButton variant="inverted" onClick={() => setConnected((c) => !c)}>
                <Sparkles className="w-4 h-4 text-ajasipo-teal" />
                {connected ? 'View Fragmented State' : 'Connect the System'}
              </StudioButton>
            </div>

            <ScrollRule targetRef={motionRef} tone="light" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <StudioBadge tone="dark">
                  {connected ? 'STATE: CONNECTED SYSTEM' : 'STATE: DISCONNECTED OPERATIONS'}
                </StudioBadge>
                <p className="text-[16px] text-neutral-300 leading-[1.65]">
                  {connected
                    ? 'Processes align through one tailored workflow — fewer follow-ups, clearer visibility, and zero forced off-the-shelf bloat.'
                    : 'Messages, conflicting sheets, manual approvals, and delayed reports float in isolation. Our motion language visualizes transforming this chaos into clarity.'}
                </p>
                <div className="pt-2 font-mono text-[11px] text-neutral-400 space-y-1">
                  <p>EASING: cubic-bezier(0.22, 1, 0.36, 1)</p>
                  <p>POLICY: &lt;MotionConfig reducedMotion="user"&gt;</p>
                  <p>FALLBACK: Static SVG on coarse-pointer / reduced-motion</p>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-3xl bg-ajasipo-cream p-6 sm:p-10 border border-white/10">
                <ConnectedSystemDiagram connected={connected} />
              </div>
            </div>
          </StudioContainer>
        </section>

        {/* 05 UI Primitives */}
        <section className="py-16 sm:py-24">
          <StudioContainer className="space-y-10">
            <div className="space-y-2">
              <StudioSectionEyebrow index="05" label="Core UI Primitives" />
              <h2 className="font-display text-[30px] sm:text-[38px] font-semibold tracking-[-0.025em]">
                Buttons, badges &amp; architectural cards.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <StudioCard className="space-y-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ajasipo-muted">Buttons</p>
                <div className="flex flex-wrap items-center gap-3">
                  <StudioButton variant="primary">
                    Start Discovery <ArrowRight className="w-4 h-4" />
                  </StudioButton>
                  <StudioButton variant="accent">Deep Teal Action</StudioButton>
                  <StudioButton variant="secondary">Explore Work</StudioButton>
                  <StudioButton variant="ghost">Learn More</StudioButton>
                </div>
                <div className="pt-4 border-t border-ajasipo-line flex flex-wrap gap-2">
                  <StudioBadge tone="neutral">Neutral</StudioBadge>
                  <StudioBadge tone="teal">Consulting</StudioBadge>
                  <StudioBadge tone="terracotta">Bottleneck</StudioBadge>
                  <StudioBadge tone="emerald">Verified</StudioBadge>
                </div>
              </StudioCard>

              <StudioCard interactive className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-ajasipo-teal font-semibold">01 · INTERACTIVE CARD</span>
                  <StudioBadge tone="teal">Hover Me</StudioBadge>
                </div>
                <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em]">
                  Hairline surfaces, restrained elevation.
                </h3>
                <p className="text-[14.5px] text-ajasipo-stone leading-[1.6]">
                  No heavy drop shadows, no dark purple gradients, no glassmorphism soup. Clean 1px architectural boundaries shift to Deep Mineral Teal on interaction.
                </p>
              </StudioCard>
            </div>
          </StudioContainer>
        </section>
      </main>
    </div>
  );
};
