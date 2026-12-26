import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Mic,
  MessageSquareText,
  Globe,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { STUDIO_CONTACT_EMAIL } from './data';
import { useLanguage } from './i18n/LanguageContext';
import { SITE_COPY } from './i18n/site';
import { Navbar } from './components/Navbar';
import { HeroConnectedSystem } from './components/HeroConnectedSystem';
import { CapabilityVisual } from './components/CapabilityVisual';
import { IntegrationArc } from './components/IntegrationArc';
import { ProductShowcase } from './components/ProductShowcase';
import { AjasipoWordmark } from './components/AjasipoMark';
import {
  StudioBadge,
  StudioButton,
  StudioCard,
  StudioContainer,
  StudioSectionEyebrow,
} from './design/Primitives';
import {
  ConnectedSystemDiagram,
  EditorialReveal,
  MagneticAction,
  MaskedHeadline,
  ScrollRule,
} from './design/MotionPrimitives';
import { AJASIPO_MOTION } from './design/tokens';

interface AjasipoSiteProps {
  onOpenKaryo: (openIntro?: boolean) => void;
  onOpenSurvey: () => void;
}

export const AjasipoSite: React.FC<AjasipoSiteProps> = ({ onOpenKaryo, onOpenSurvey }) => {
  const { lang } = useLanguage();
  const t = SITE_COPY[lang];

  const [activeProblem, setActiveProblem] = useState(0);
  const [problemResolved, setProblemResolved] = useState(false);
  const [activeApproach, setActiveApproach] = useState(0);
  const [activeWork, setActiveWork] = useState(0);

  const approachRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = t.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.metaDescription);
  }, [t.metaTitle, t.metaDescription]);

  const currentProblem = t.problem.items[activeProblem] ?? t.problem.items[0];
  const currentWork = t.work.stages[activeWork] ?? t.work.stages[0];

  const navigateBrand = () => {
    window.history.pushState({}, '', '/brand');
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div
      id="top"
      className="min-h-screen w-full overflow-x-clip bg-ajasipo-cream text-ajasipo-ink font-sans antialiased selection:bg-ajasipo-teal/15 selection:text-ajasipo-teal"
    >
      <Navbar onOpenKaryo={() => onOpenKaryo(false)} onOpenSurvey={onOpenSurvey} />

      <main>
        {/* ═══ 01 — HERO (Conversion-focused, clear above the fold) ═══ */}
        <section className="relative overflow-hidden border-b border-ajasipo-line">
          <div className="absolute inset-0 ajasipo-grid opacity-65 pointer-events-none" aria-hidden="true" />
          <StudioContainer className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-6 min-w-0">
                <StudioSectionEyebrow label={t.hero.eyebrow} />

                <MaskedHeadline
                  as="h1"
                  lines={t.hero.headlineLines}
                  accentLineIndex={t.hero.accentLineIndex}
                  className={
                    lang === 'as'
                      ? 'font-display text-[34px] sm:text-[48px] lg:text-[56px] font-bold tracking-[-0.02em] leading-[1.26] text-ajasipo-ink'
                      : 'font-display text-[42px] sm:text-[58px] lg:text-[68px] font-bold tracking-[-0.038em] leading-[1.04] text-ajasipo-ink'
                  }
                />

                <EditorialReveal delay={0.14}>
                  <p className="text-[16.5px] sm:text-[18.5px] leading-[1.64] text-ajasipo-stone max-w-[50ch]">
                    {t.hero.subtitle}
                  </p>
                </EditorialReveal>

                <EditorialReveal delay={0.22} className="flex flex-wrap items-center gap-3.5 pt-2">
                  <MagneticAction>
                    <StudioButton variant="primary" size="lg" onClick={onOpenSurvey}>
                      {t.hero.primaryCta}
                      <ArrowRight className="w-4 h-4" />
                    </StudioButton>
                  </MagneticAction>
                  <a
                    href="#what-we-build"
                    className="inline-flex items-center justify-center h-12 px-6 rounded-full border border-ajasipo-line-strong bg-white/80 text-ajasipo-ink text-[14.5px] font-medium hover:border-ajasipo-ink transition-colors whitespace-nowrap"
                  >
                    {t.hero.secondaryCta}
                  </a>
                </EditorialReveal>

                <EditorialReveal delay={0.28}>
                  <p className="pt-2 font-mono text-[11.5px] tracking-[0.12em] uppercase text-ajasipo-teal font-medium">
                    {t.hero.triad}
                  </p>
                </EditorialReveal>
              </div>

              <div className="lg:col-span-5 min-w-0">
                <HeroConnectedSystem />
              </div>
            </div>
          </StudioContainer>
        </section>

        {/* ═══ 02 — THE BUSINESS PROBLEM (Interactive Storytelling) ═══ */}
        <section
          id="problem"
          className="py-20 sm:py-28 bg-ajasipo-paper border-b border-ajasipo-line scroll-mt-16"
        >
          <StudioContainer className="space-y-12">
            <EditorialReveal className="max-w-2xl space-y-4">
              <StudioSectionEyebrow index="02" label={t.problem.eyebrow} />
              <MaskedHeadline
                lines={t.problem.headingLines}
                className={
                  lang === 'as'
                    ? 'font-display text-[30px] sm:text-[42px] font-semibold leading-[1.3] text-ajasipo-ink'
                    : 'font-display text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-ajasipo-ink'
                }
              />
              <p className="text-[16px] leading-[1.64] text-ajasipo-stone max-w-[54ch]">
                {t.problem.subtitle}
              </p>
            </EditorialReveal>

            {/* Interactive Problem Switcher Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist">
              {t.problem.items.map((item, idx) => {
                const active = idx === activeProblem;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveProblem(idx);
                      setProblemResolved(false);
                    }}
                    className={`px-4 py-2 rounded-full text-[13.5px] font-medium border whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-ajasipo-ink text-ajasipo-cream border-ajasipo-ink'
                        : 'bg-white text-ajasipo-stone border-ajasipo-line hover:border-ajasipo-ink/40 hover:text-ajasipo-ink'
                    }`}
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProblem.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: AJASIPO_MOTION.ease }}
                    className="space-y-5"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ajasipo-terracotta font-medium">
                      {currentProblem.eyebrow}
                    </p>
                    <h3 className="font-display text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em] leading-[1.18] text-ajasipo-ink">
                      {currentProblem.title}
                    </h3>
                    <p className="text-[16px] leading-[1.66] text-ajasipo-stone max-w-[50ch]">
                      {currentProblem.summary}
                    </p>
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      {currentProblem.nodes.map((node) => (
                        <div
                          key={node.label}
                          className="rounded-xl bg-white border border-ajasipo-line px-4 py-3 flex flex-col gap-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13.5px] font-semibold text-ajasipo-ink truncate">
                              {node.label}
                            </span>
                            <AlertTriangle className="w-3.5 h-3.5 text-ajasipo-terracotta shrink-0" />
                          </div>
                          <span className="font-mono text-[10.5px] text-ajasipo-terracotta uppercase tracking-[0.06em]">
                            {node.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[14px] text-ajasipo-ink/85 pt-2 border-t border-ajasipo-line-strong/60">
                      {currentProblem.impact}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="lg:col-span-6">
                <StudioCard className="p-5 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <StudioBadge tone={problemResolved ? 'teal' : 'terracotta'}>
                      {problemResolved ? t.problem.stateAfter : t.problem.stateBefore}
                    </StudioBadge>
                    <button
                      type="button"
                      onClick={() => setProblemResolved((v) => !v)}
                      className="text-[12.5px] font-semibold text-ajasipo-teal hover:underline underline-offset-4"
                    >
                      {problemResolved ? 'Show friction' : 'See it connected →'}
                    </button>
                  </div>
                  <ConnectedSystemDiagram connected={problemResolved} />
                </StudioCard>
              </div>
            </div>
          </StudioContainer>
        </section>

        {/* ═══ 03 — THE AJASIPO APPROACH (4 Stages, Scroll-Linked) ═══ */}
        <section
          id="approach"
          ref={approachRef}
          className="py-20 sm:py-28 border-b border-ajasipo-line scroll-mt-16"
        >
          <StudioContainer className="space-y-12">
            <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <StudioSectionEyebrow index="03" label={t.approach.eyebrow} />
                <h2 className="font-display text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.12]">
                  {t.approach.heading}
                </h2>
              </div>
              <p className="text-[15.5px] leading-[1.6] text-ajasipo-stone max-w-[38ch]">
                {t.approach.subtitle}
              </p>
            </EditorialReveal>

            <ScrollRule targetRef={approachRef} />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.approach.stages.map((stage, i) => {
                const active = i === activeApproach;
                return (
                  <button
                    key={stage.index}
                    type="button"
                    onClick={() => setActiveApproach(i)}
                    onMouseEnter={() => {
                      if (window.innerWidth >= 1024) setActiveApproach(i);
                    }}
                    className={`text-left rounded-2xl border p-6 flex flex-col justify-between gap-6 transition-all duration-300 ${
                      active
                        ? 'bg-ajasipo-ink text-ajasipo-cream border-ajasipo-ink shadow-editorial'
                        : 'bg-white text-ajasipo-ink border-ajasipo-line hover:border-ajasipo-teal/60'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-[12px] font-semibold px-2.5 py-1 rounded-full ${
                            active
                              ? 'bg-[#167A77] text-white'
                              : 'bg-ajasipo-teal-soft text-ajasipo-teal'
                          }`}
                        >
                          {stage.index}
                        </span>
                        <span
                          className={`w-2 h-2 rounded-full ${
                            active ? 'bg-[#56A8A4]' : 'bg-ajasipo-line-strong'
                          }`}
                        />
                      </div>
                      <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em]">
                        {stage.title}
                      </h3>
                      <p
                        className={`text-[14.5px] leading-[1.62] ${
                          active ? 'text-neutral-300' : 'text-ajasipo-stone'
                        }`}
                      >
                        {stage.summary}
                      </p>
                    </div>
                    <p
                      className={`pt-4 border-t font-mono text-[11px] tracking-[0.04em] ${
                        active
                          ? 'border-white/15 text-[#89C2BF]'
                          : 'border-ajasipo-line text-ajasipo-muted'
                      }`}
                    >
                      → {stage.outcome}
                    </p>
                  </button>
                );
              })}
            </div>
          </StudioContainer>
        </section>

        {/* ═══ 04 — WHAT WE BUILD (4 Asymmetric Editorial Capabilities) ═══ */}
        <section
          id="what-we-build"
          className="py-20 sm:py-28 bg-ajasipo-paper border-b border-ajasipo-line scroll-mt-16"
        >
          <StudioContainer className="space-y-12">
            <EditorialReveal className="max-w-2xl space-y-3">
              <StudioSectionEyebrow index="04" label={t.capabilities.eyebrow} />
              <h2 className="font-display text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.12]">
                {t.capabilities.heading}
              </h2>
              <p className="text-[16px] leading-[1.62] text-ajasipo-stone max-w-[54ch]">
                {t.capabilities.subtitle}
              </p>
            </EditorialReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {t.capabilities.items.map((cap, i) => (
                <EditorialReveal
                  key={cap.id}
                  delay={i * 0.06}
                  className={cap.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5'}
                >
                  <StudioCard interactive className="h-full flex flex-col justify-between gap-7 p-7">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[11.5px] font-semibold text-ajasipo-teal tracking-[0.12em]">
                          {cap.index}
                        </span>
                        <div className="flex flex-wrap gap-1.5 justify-end">
                          {cap.examples.map((ex) => (
                            <span
                              key={ex}
                              className="px-2.5 py-0.5 rounded-full bg-ajasipo-paper text-[11px] font-medium text-ajasipo-stone"
                            >
                              {ex}
                            </span>
                          ))}
                        </div>
                      </div>
                      <h3 className="font-display text-[25px] sm:text-[28px] font-semibold tracking-[-0.025em] text-ajasipo-ink">
                        {cap.title}
                      </h3>
                      <p className="text-[15px] leading-[1.64] text-ajasipo-stone max-w-[56ch]">
                        {cap.summary}
                      </p>
                    </div>

                    <CapabilityVisual id={cap.id} />
                  </StudioCard>
                </EditorialReveal>
              ))}
            </div>

            <EditorialReveal delay={0.12}>
              <IntegrationArc />
            </EditorialReveal>
          </StudioContainer>
        </section>

        {/* ═══ 05 — OUR PRODUCTS (Obsidian Band · KARYO clearly positioned as 1 product) ═══ */}
        <section
          id="products"
          className="relative py-20 sm:py-28 bg-ajasipo-ink text-ajasipo-cream scroll-mt-16 overflow-hidden"
        >
          {/* Subtle dark isometric blueprint wireframe inspired by digital-twin telemetry */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 500"
            className="absolute top-0 right-0 w-[860px] max-w-none h-auto opacity-[0.14] pointer-events-none"
            fill="none"
          >
            <g stroke="#56A8A4" strokeWidth="1">
              <polygon points="820,40 1120,190 820,340 520,190" />
              <polygon points="820,90 1020,190 820,290 620,190" />
              <polygon points="820,140 920,190 820,240 720,190" />
              <line x1="670" y1="115" x2="970" y2="265" strokeDasharray="4 8" />
              <line x1="970" y1="115" x2="670" y2="265" strokeDasharray="4 8" />
              <circle cx="820" cy="190" r="5" fill="#56A8A4" />
              <circle cx="620" cy="190" r="3.5" fill="#60A5FA" />
              <circle cx="1020" cy="190" r="3.5" fill="#60A5FA" />
            </g>
          </svg>
          <StudioContainer className="relative space-y-12">
            <EditorialReveal className="max-w-2xl space-y-3">
              <StudioSectionEyebrow index="05" label={t.products.eyebrow} inverted />
              <h2 className="font-display text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.12]">
                {t.products.heading}
              </h2>
              <p className="text-[16.5px] leading-[1.62] text-neutral-300 max-w-[56ch]">
                {t.products.relationship}
              </p>
            </EditorialReveal>

            <div className="space-y-14">
              {t.products.items.map((product) => (
                <ProductShowcase
                  key={product.id}
                  product={product}
                  onLaunchDemo={(openIntro) => onOpenKaryo(openIntro)}
                />
              ))}
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-neutral-400">
              <span>{t.products.futureNote}</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#89C2BF]">
                Extensible Product Portfolio
              </span>
            </div>
          </StudioContainer>
        </section>

        {/* ═══ 06 — HOW WE WORK (6-Stage Collaborative Process) ═══ */}
        <section
          id="how-we-work"
          className="py-20 sm:py-28 border-b border-ajasipo-line scroll-mt-16"
        >
          <StudioContainer className="space-y-12">
            <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-3 max-w-2xl">
                <StudioSectionEyebrow index="06" label={t.work.eyebrow} />
                <h2 className="font-display text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.12]">
                  {t.work.heading}
                </h2>
              </div>
              <p className="text-[15px] text-ajasipo-stone">{t.work.subtitle}</p>
            </EditorialReveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {t.work.stages.map((st, idx) => {
                const active = idx === activeWork;
                return (
                  <button
                    key={st.index}
                    type="button"
                    onClick={() => setActiveWork(idx)}
                    className={`text-left p-4 rounded-xl border transition-all duration-200 flex flex-col gap-3 ${
                      active
                        ? 'bg-ajasipo-teal text-white border-ajasipo-teal'
                        : 'bg-white text-ajasipo-ink border-ajasipo-line hover:border-ajasipo-teal/55'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        active ? 'text-white/80' : 'text-ajasipo-teal'
                      }`}
                    >
                      {st.index}
                    </span>
                    <span className="font-display text-[15.5px] font-semibold leading-snug">
                      {st.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentWork.index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: AJASIPO_MOTION.ease }}
                className="rounded-2xl bg-ajasipo-paper border border-ajasipo-line p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ajasipo-teal font-semibold">
                    Stage {currentWork.index} · {currentWork.title}
                  </p>
                  <p className="text-[17px] leading-[1.6] text-ajasipo-ink">
                    {currentWork.summary}
                  </p>
                </div>
                <div className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-ajasipo-line text-[13px] font-medium text-ajasipo-ink">
                  <CheckCircle2 className="w-4 h-4 text-ajasipo-emerald shrink-0" />
                  <span>{currentWork.deliverable}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </StudioContainer>
        </section>

        {/* ═══ 07 — BUSINESS DISCOVERY CTA (Voice-Optional High-Conversion) ═══ */}
        <section id="discovery" className="py-20 sm:py-28 bg-ajasipo-paper scroll-mt-16">
          <StudioContainer>
            <EditorialReveal>
              <div className="rounded-3xl bg-white border border-ajasipo-line p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-editorial">
                <div className="lg:col-span-7 space-y-5">
                  <StudioSectionEyebrow index="07" label={t.discoveryCta.eyebrow} />
                  <h2 className="font-display text-[32px] sm:text-[46px] font-bold tracking-[-0.03em] leading-[1.1] text-ajasipo-ink">
                    {t.discoveryCta.heading}
                  </h2>
                  <p className="text-[16.5px] leading-[1.65] text-ajasipo-stone max-w-[54ch]">
                    {t.discoveryCta.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <StudioBadge tone="teal">
                      <Mic className="w-3.5 h-3.5" />
                      {t.discoveryCta.voiceChip}
                    </StudioBadge>
                    <StudioBadge tone="neutral">
                      <MessageSquareText className="w-3.5 h-3.5" />
                      {t.discoveryCta.textChip}
                    </StudioBadge>
                    <StudioBadge tone="neutral">
                      <Globe className="w-3.5 h-3.5" />
                      {t.discoveryCta.langChip}
                    </StudioBadge>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
                  <MagneticAction>
                    <StudioButton variant="accent" size="lg" onClick={onOpenSurvey}>
                      {t.discoveryCta.cta}
                      <ArrowRight className="w-4 h-4" />
                    </StudioButton>
                  </MagneticAction>
                  <p className="text-[13px] font-mono text-ajasipo-muted lg:text-right">
                    {t.discoveryCta.note}
                  </p>
                  <a
                    href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                    className="text-[13.5px] font-medium text-ajasipo-stone hover:text-ajasipo-teal underline underline-offset-4 transition-colors"
                  >
                    {STUDIO_CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </EditorialReveal>
          </StudioContainer>
        </section>
      </main>

      {/* ═══ 08 — FINAL CTA & FOOTER ═══ */}
      <footer className="bg-ajasipo-ink text-ajasipo-cream border-t border-white/10">
        <StudioContainer className="py-16 sm:py-20 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-white/10">
            <div className="space-y-4 max-w-2xl">
              <h2 className="font-display text-[32px] sm:text-[46px] font-bold tracking-[-0.03em] leading-[1.08] text-ajasipo-cream">
                {t.finalCta.heading}
              </h2>
              <p className="text-[16px] text-neutral-400 leading-[1.6]">
                {t.finalCta.subtitle}
              </p>
            </div>
            <MagneticAction>
              <StudioButton variant="inverted" size="lg" onClick={onOpenSurvey}>
                {t.finalCta.cta}
                <ArrowRight className="w-4 h-4" />
              </StudioButton>
            </MagneticAction>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-3">
              <AjasipoWordmark inverted showTag tag={t.nav.brandTag} />
              <p className="text-[14px] text-neutral-400 max-w-[38ch] leading-[1.6]">
                {t.footer.tagline}
              </p>
              <a
                href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                className="inline-block text-[13.5px] font-medium text-[#89C2BF] hover:text-white transition-colors"
              >
                {STUDIO_CONTACT_EMAIL}
              </a>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                {t.footer.companyHeading}
              </p>
              <ul className="space-y-2.5 text-[14px] text-neutral-300">
                <li><a href="#approach" className="hover:text-white transition-colors">{t.footer.aboutLink}</a></li>
                <li><a href="#how-we-work" className="hover:text-white transition-colors">{t.footer.howWeWorkLink}</a></li>
                <li><a href="#problem" className="hover:text-white transition-colors">{t.footer.solutionsLink}</a></li>
                <li>
                  <button type="button" onClick={navigateBrand} className="hover:text-white transition-colors">
                    {t.footer.brandSystemLink}
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                {t.footer.capabilitiesHeading}
              </p>
              <ul className="space-y-2.5 text-[14px] text-neutral-300">
                {t.capabilities.items.map((cap) => (
                  <li key={cap.id}>
                    <a href="#what-we-build" className="hover:text-white transition-colors">
                      {cap.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                {t.footer.productsHeading}
              </p>
              <ul className="space-y-2.5 text-[14px] text-neutral-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenKaryo(false)}
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    KARYO <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSurvey}
                    className="hover:text-white transition-colors"
                  >
                    {t.footer.discoveryLink}
                  </button>
                </li>
                <li>
                  <a href="#discovery" className="hover:text-white transition-colors">
                    {t.footer.contactLink}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] font-mono text-neutral-500">
            <span>{t.footer.rights}</span>
            <span>{t.footer.ownership}</span>
          </div>
        </StudioContainer>
      </footer>
    </div>
  );
};
