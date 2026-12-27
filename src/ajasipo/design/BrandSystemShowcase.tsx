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
    <div className="min-h-screen bg-[#F4F6F9] text-[#161F2E] font-sans antialiased">
      {/* Top sticky header with live scroll progress rule */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE3EC]">
        <StudioContainer className="h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4A5568] hover:text-[#161F2E] transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <span className="h-4 w-px bg-[#DCE3EC] shrink-0" />
            <AjasipoWordmark showTag size="sm" />
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <StudioBadge tone="teal" className="hidden sm:inline-flex">
              Brand System v3
            </StudioBadge>
            <LanguageToggle />
          </div>
        </StudioContainer>
        <ScrollRule />
      </header>

      <main>
        {/* Intro Hero Specimen */}
        <section className="relative border-b border-[#DCE3EC] bg-white overflow-hidden">
          <div className="absolute inset-0 ajasipo-grid opacity-55 pointer-events-none" aria-hidden="true" />
          <StudioContainer className="relative py-16 sm:py-24">
            <StudioSectionEyebrow index="V3" label="Brand Identity & Design System" />
            <MaskedHeadline
              as="h1"
              lines={
                lang === 'as'
                  ? ['আমি আপোনাৰ ব্যৱসায়ৰ', 'উপযোগী সমাধান নিৰ্মাণ কৰোঁ।']
                  : ['We build what your', 'business needs.']
              }
              accentLineIndex={1}
              className="mt-5 font-display text-[38px] sm:text-[58px] lg:text-[68px] font-semibold tracking-[-0.03em] leading-[1.08] max-w-[16ch] text-[#161F2E]"
            />
            <EditorialReveal delay={0.14} className="mt-6 flex flex-wrap items-center gap-4">
              <p className="text-[16.5px] sm:text-[17.5px] text-[#4A5568] max-w-[54ch] leading-[1.62]">
                {lang === 'as'
                  ? 'শুনো। সহজ কৰোঁ। নিৰ্মাণ কৰোঁ। — শান্ত শ্লেট-হোৱাইট (#F4F6F9), নেভি (#2B4C7E) আৰু ছেজ (#2A6F5B) ৰঙৰ স্পষ্ট ডিজাইন ছিষ্টেম।'
                  : 'Listen. Simplify. Build. — A calm executive palette of Slate White (#F4F6F9), Muted Navy (#2B4C7E), and Connected Sage (#2A6F5B) paired with real photography.'}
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
        <section className="py-16 sm:py-24 border-b border-[#DCE3EC]">
          <StudioContainer className="space-y-10">
            <div className="space-y-2">
              <StudioSectionEyebrow index="01" label="Logo & Brand Symbol" />
              <h2 className="font-display text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-[#161F2E]">
                Converging paths around one calm focal point.
              </h2>
              <p className="text-[15px] text-[#4A5568] max-w-[60ch]">
                Two clean strokes meet at a steady signal node — representing scattered daily work resolving into one practical business system. Crisp from 16px favicon to header scale.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <StudioCard className="flex flex-col justify-between gap-10 min-h-[200px] overflow-hidden">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#64748B]">
                  Primary · Light Surface
                </span>
                <AjasipoWordmark showTag size="md" />
              </StudioCard>

              <StudioCard tone="dark" className="flex flex-col justify-between gap-10 min-h-[200px] overflow-hidden">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-400">
                  Inverted · Slate-Navy Band
                </span>
                <AjasipoWordmark inverted showTag size="md" />
              </StudioCard>

              <StudioCard tone="paper" className="flex flex-col justify-between gap-8 min-h-[200px]">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#64748B]">
                  Scalability Check (16 → 64px)
                </span>
                <div className="flex items-end gap-5 flex-wrap">
                  {[16, 24, 32, 48, 64].map((sz) => (
                    <div key={sz} className="flex flex-col items-center gap-2">
                      <AjasipoMark size={sz} variant={sz === 32 ? 'outline' : 'dark'} />
                      <span className="font-mono text-[10px] text-[#64748B]">{sz}px</span>
                    </div>
                  ))}
                </div>
              </StudioCard>
            </div>
          </StudioContainer>
        </section>

        {/* 02 Color System */}
        <section className="py-16 sm:py-24 bg-white border-b border-[#DCE3EC]">
          <StudioContainer className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <StudioSectionEyebrow index="02" label="Color System" />
                <h2 className="font-display text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-[#161F2E]">
                  Calm Slate-White &amp; Muted Navy.
                </h2>
              </div>
              <p className="text-[13px] font-mono text-[#64748B]">Click any swatch to copy hex</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {AJASIPO_SWATCHES.map((s) => (
                <button
                  key={s.token}
                  type="button"
                  onClick={() => copyHex(s.hex)}
                  className="text-left group rounded-2xl overflow-hidden border border-[#DCE3EC] bg-white hover:border-[#2B4C7E] transition-colors"
                >
                  <div
                    className="h-24 w-full flex items-end justify-between p-3 border-b border-[#DCE3EC]/60"
                    style={{ backgroundColor: s.hex }}
                  >
                    <span
                      className={`font-mono text-[11px] font-medium ${
                        s.dark ? 'text-white/95' : 'text-[#161F2E]/85'
                      }`}
                    >
                      {s.hex}
                    </span>
                    <span
                      className={`opacity-0 group-hover:opacity-100 transition-opacity ${
                        s.dark ? 'text-white' : 'text-[#161F2E]'
                      }`}
                    >
                      {copiedHex === s.hex ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </span>
                  </div>
                  <div className="p-3.5 space-y-0.5">
                    <p className="text-[13px] font-semibold text-[#161F2E]">{s.name}</p>
                    <p className="text-[11.5px] text-[#64748B] leading-snug">{s.usage}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#4A5568]">
              <span className="inline-block w-3 h-3 rounded-full bg-[#2553EB] shrink-0" />
              <span>
                Product-level note: <strong>KARYO Cobalt (#2553EB)</strong> stays strictly inside KARYO product interfaces, preserving clear visual separation between studio and product.
              </span>
            </div>
          </StudioContainer>
        </section>

        {/* 03 Bilingual Typography */}
        <section className="py-16 sm:py-24 border-b border-[#DCE3EC]">
          <StudioContainer className="space-y-10">
            <div className="space-y-2">
              <StudioSectionEyebrow index="03" label="Typography · EN & অসমীয়া" />
              <h2 className="font-display text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-[#161F2E]">
                Paired for clarity across English and Assamese.
              </h2>
            </div>

            <div className="divide-y divide-[#DCE3EC] border-y border-[#DCE3EC]">
              {AJASIPO_TYPE_META.map((row, idx) => (
                <div key={row.role} className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-4 space-y-1">
                    <p className="text-[13.5px] font-semibold text-[#161F2E]">{row.role}</p>
                    <p className="font-mono text-[11.5px] text-[#2B4C7E]">{row.family}</p>
                    <p className="font-mono text-[11px] text-[#64748B]">{row.specs}</p>
                  </div>
                  <div className="lg:col-span-8 space-y-3">
                    <p
                      className={
                        idx === 0
                          ? 'font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] leading-[1.14] text-[#161F2E]'
                          : idx === 2
                          ? 'font-mono text-[12px] tracking-[0.12em] uppercase text-[#4A5568]'
                          : 'text-[16.5px] leading-[1.62] text-[#161F2E] max-w-[60ch]'
                      }
                    >
                      {row.sampleEn}
                    </p>
                    <p
                      lang="as"
                      className={
                        idx === 0
                          ? 'font-assamese text-[24px] sm:text-[28px] font-semibold leading-[1.36] text-[#2B4C7E]'
                          : idx === 2
                          ? 'font-assamese text-[13px] font-medium text-[#2A6F5B]'
                          : 'font-assamese text-[16px] leading-[1.7] text-[#4A5568] max-w-[58ch]'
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
        <section ref={motionRef} className="py-16 sm:py-24 bg-[#141D2E] text-white border-b border-white/10">
          <StudioContainer className="space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2">
                <StudioSectionEyebrow index="04" label="Motion Language" inverted />
                <h2 className="font-display text-[28px] sm:text-[38px] font-semibold tracking-[-0.02em]">
                  Friction resolving into calm order.
                </h2>
              </div>
              <StudioButton variant="inverted" onClick={() => setConnected((c) => !c)}>
                <Sparkles className="w-4 h-4 text-[#2B4C7E]" />
                {connected ? 'View Fragmented State' : 'Connect the System'}
              </StudioButton>
            </div>

            <ScrollRule targetRef={motionRef} tone="light" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <StudioBadge tone="dark">
                  {connected ? 'STATE: CONNECTED SYSTEM' : 'STATE: DISCONNECTED OPERATIONS'}
                </StudioBadge>
                <p className="text-[15.5px] text-slate-300 leading-[1.65]">
                  {connected
                    ? 'Processes align through one tailored workflow — fewer follow-ups, clearer visibility, and zero forced software bloat.'
                    : 'Messages, conflicting sheets, manual approvals, and delayed reports sit in isolation. Our motion language illustrates turning that friction into clarity.'}
                </p>
                <div className="pt-2 font-mono text-[11px] text-slate-400 space-y-1">
                  <p>EASING: cubic-bezier(0.22, 1, 0.36, 1)</p>
                  <p>POLICY: &lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</p>
                  <p>FALLBACK: Static SVG on reduced-motion preference</p>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-2xl bg-[#F4F6F9] p-6 sm:p-10 border border-white/15">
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
              <h2 className="font-display text-[28px] sm:text-[36px] font-semibold tracking-[-0.02em] text-[#161F2E]">
                Buttons, badges &amp; hairline cards.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <StudioCard className="space-y-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#64748B]">Buttons</p>
                <div className="flex flex-wrap items-center gap-3">
                  <StudioButton variant="primary">
                    Start Discovery <ArrowRight className="w-4 h-4" />
                  </StudioButton>
                  <StudioButton variant="accent">Sage Action</StudioButton>
                  <StudioButton variant="secondary">Explore Work</StudioButton>
                  <StudioButton variant="ghost">Learn More</StudioButton>
                </div>
                <div className="pt-4 border-t border-[#DCE3EC] flex flex-wrap gap-2">
                  <StudioBadge tone="neutral">Neutral</StudioBadge>
                  <StudioBadge tone="teal">Advisory</StudioBadge>
                  <StudioBadge tone="terracotta">Bottleneck</StudioBadge>
                  <StudioBadge tone="emerald">Connected</StudioBadge>
                </div>
              </StudioCard>

              <StudioCard interactive className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#2B4C7E] font-semibold">01 · INTERACTIVE CARD</span>
                  <StudioBadge tone="teal">Hover Me</StudioBadge>
                </div>
                <h3 className="font-display text-[21px] font-semibold tracking-[-0.02em] text-[#161F2E]">
                  Crisp white surfaces, restrained elevation.
                </h3>
                <p className="text-[14.5px] text-[#4A5568] leading-[1.6]">
                  Fast static paint, crisp 1px slate hairlines, real editorial photography, and lightweight SVG motion — comfortable to read on every phone and desktop screen.
                </p>
              </StudioCard>
            </div>
          </StudioContainer>
        </section>
      </main>
    </div>
  );
};
