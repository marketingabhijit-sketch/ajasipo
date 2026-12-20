import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Sparkles,
  LayoutDashboard,
  Workflow,
  Compass,
  ClipboardCheck,
} from 'lucide-react';
import { STUDIO_CONTACT_EMAIL } from './data';
import { useLanguage } from './i18n/LanguageContext';
import { SITE_COPY, type SiteCapability } from './i18n/site';
import { Navbar } from './components/Navbar';
import { HeroComposition } from './components/HeroComposition';
import { ProductShowcase } from './components/ProductShowcase';
import { RequirementForm } from './components/RequirementForm';
import { Reveal } from './components/Reveal';
import { AjasipoWordmark } from './components/AjasipoMark';

interface AjasipoSiteProps {
  onOpenKaryo: (openIntro?: boolean) => void;
  onOpenSurvey: () => void;
}

const CAP_ICONS: Record<SiteCapability['icon'], React.ComponentType<{ className?: string }>> = {
  layers: Layers,
  sparkles: Sparkles,
  layout: LayoutDashboard,
  workflow: Workflow,
  compass: Compass,
};

export const AjasipoSite: React.FC<AjasipoSiteProps> = ({ onOpenKaryo, onOpenSurvey }) => {
  const { lang } = useLanguage();
  const t = SITE_COPY[lang];
  const [activeStage, setActiveStage] = useState<number>(0);

  useEffect(() => {
    document.title = t.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.metaDescription);
  }, [t.metaTitle, t.metaDescription]);

  return (
    <div id="top" className="min-h-screen w-full overflow-x-clip bg-ajasipo-cream text-ajasipo-ink font-sans antialiased selection:bg-ajasipo-cobalt selection:text-white">
      <Navbar onOpenKaryo={() => onOpenKaryo(false)} onOpenSurvey={onOpenSurvey} />

      <main>
        {/* 01 — HERO */}
        <section className="relative overflow-hidden border-b border-ajasipo-line">
          <div className="absolute inset-0 ajasipo-grid opacity-[0.45] pointer-events-none" aria-hidden="true" />
          <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-6 min-w-0">
                <div className="inline-flex items-center gap-2.5 text-[11.5px] font-mono tracking-[0.12em] uppercase text-ajasipo-stone">
                  <span className="w-2 h-2 rounded-full bg-ajasipo-cobalt shrink-0" />
                  <span>{t.hero.eyebrow}</span>
                </div>

                <h1
                  className={`font-display font-semibold tracking-[-0.038em] text-ajasipo-ink ${
                    lang === 'as'
                      ? 'text-[36px] sm:text-[50px] lg:text-[60px] leading-[1.22] max-w-[18ch]'
                      : 'text-[44px] sm:text-[60px] lg:text-[72px] leading-[1.02] max-w-[13ch]'
                  }`}
                >
                  {t.hero.headline}
                </h1>

                <p className="text-[17px] sm:text-[19px] leading-[1.6] text-ajasipo-stone max-w-[48ch]">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={onOpenSurvey}
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[14.5px] font-medium hover:bg-ajasipo-cobalt transition-colors"
                  >
                    {t.hero.primaryCta}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#products"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-ajasipo-line-strong bg-ajasipo-cream/80 text-ajasipo-ink text-[14.5px] font-medium hover:border-ajasipo-ink transition-colors"
                  >
                    {t.hero.secondaryCta}
                  </a>
                </div>

                <p className="pt-3 text-[12px] font-mono tracking-[0.05em] text-ajasipo-muted">
                  {t.hero.tags}
                </p>
              </div>

              <div className="lg:col-span-5 min-w-0">
                <HeroComposition />
              </div>
            </div>
          </div>
        </section>

        {/* 02 — WHAT WE CREATE */}
        <section id="capabilities" className="py-20 sm:py-28 bg-ajasipo-paper border-b border-ajasipo-line scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl space-y-3 mb-12">
                <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-ajasipo-cobalt font-medium">
                  {t.capabilities.eyebrow}
                </p>
                <h2 className="font-display text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.12] text-ajasipo-ink">
                  {t.capabilities.heading}
                </h2>
                <p className="text-[16px] leading-[1.6] text-ajasipo-stone max-w-[52ch]">
                  {t.capabilities.subtitle}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {t.capabilities.items.map((cap, idx) => {
                const Icon = CAP_ICONS[cap.icon];
                return (
                  <Reveal key={cap.index} delayMs={idx * 45} className="h-full">
                    <div className="group h-full p-6 rounded-2xl bg-ajasipo-cream border border-ajasipo-line hover:border-ajasipo-cobalt/60 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between gap-6">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-white border border-ajasipo-line flex items-center justify-center text-ajasipo-ink group-hover:bg-ajasipo-cobalt group-hover:text-white group-hover:border-ajasipo-cobalt transition-colors">
                          <Icon className="w-[18px] h-[18px]" />
                        </div>
                        <span className="font-mono text-[11.5px] font-medium text-ajasipo-muted group-hover:text-ajasipo-cobalt transition-colors">
                          {cap.index}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-ajasipo-ink">
                          {cap.title}
                        </h3>
                        <p className="text-[14.5px] leading-[1.6] text-ajasipo-stone">{cap.summary}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}

              <Reveal delayMs={225} className="h-full">
                <button
                  type="button"
                  onClick={onOpenSurvey}
                  className="group w-full h-full text-left p-6 rounded-2xl bg-ajasipo-ink text-ajasipo-cream border border-ajasipo-ink hover:bg-ajasipo-cobalt hover:border-ajasipo-cobalt transition-colors duration-300 flex flex-col justify-between gap-6"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-blue-300 group-hover:text-white/90">
                      {t.capabilities.customCard.label}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-white/70 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-display text-[22px] font-semibold tracking-[-0.02em]">
                      {t.capabilities.customCard.title}
                    </p>
                    <p className="text-[14px] text-neutral-300 group-hover:text-white/90 leading-relaxed">
                      {t.capabilities.customCard.desc}
                    </p>
                  </div>
                </button>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 03 — HOW WE WORK */}
        <section id="process" className="py-20 sm:py-28 bg-ajasipo-ink text-ajasipo-cream scroll-mt-16 overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-14">
                <div className="space-y-3">
                  <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-blue-400 font-medium">
                    {t.process.eyebrow}
                  </p>
                  <h2 className="font-display text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1]">
                    {t.process.heading}
                  </h2>
                </div>
                <p className="text-[15px] text-neutral-400">{t.process.subtitle}</p>
              </div>
            </Reveal>

            <div className="hidden lg:block relative mb-8">
              <div className="h-[1px] w-full bg-white/15" />
              <div
                className="h-[2px] bg-ajasipo-cobalt absolute top-0 left-0 transition-all duration-500 ease-out"
                style={{ width: `${((activeStage + 1) / t.process.stages.length) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-4 items-start">
              {t.process.stages.map((stage, i) => {
                const isActive = i === activeStage;
                const isDone = i <= activeStage;
                return (
                  <button
                    key={stage.index}
                    type="button"
                    onClick={() => setActiveStage(i)}
                    onMouseEnter={() => {
                      if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
                        setActiveStage(i);
                      }
                    }}
                    className={`flex flex-col items-start text-left p-4 lg:p-0 lg:pr-3 rounded-xl lg:rounded-none border lg:border-0 transition-colors ${
                      isActive
                        ? 'border-ajasipo-cobalt bg-white/[0.06] lg:bg-transparent'
                        : 'border-white/10 hover:border-white/25 bg-white/[0.02] lg:bg-transparent'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-[11px] font-semibold mb-3 transition-colors ${
                        isDone ? 'bg-ajasipo-cobalt text-white' : 'bg-white/10 text-neutral-400'
                      }`}
                    >
                      {stage.index}
                    </span>
                    <span
                      className={`font-display text-[19px] font-semibold tracking-[-0.02em] transition-colors ${
                        isActive ? 'text-white' : 'text-neutral-300'
                      }`}
                    >
                      {stage.title}
                    </span>
                    <span className="lg:hidden mt-1.5 text-[13px] text-neutral-400 leading-relaxed">
                      {stage.description}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center justify-between gap-8 mt-10 pt-6 border-t border-white/10">
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="font-mono text-[12px] font-semibold text-blue-400 shrink-0">
                  {t.process.stages[activeStage].index} · {t.process.stages[activeStage].title}
                </span>
                <p className="text-[16px] text-white/90">{t.process.stages[activeStage].description}</p>
              </div>
              <span className="font-mono text-[12px] text-blue-300 shrink-0">
                → {t.process.stages[activeStage].artifact}
              </span>
            </div>
          </div>
        </section>

        {/* 04 — OUR PRODUCTS */}
        <section id="products" className="py-20 sm:py-28 border-b border-ajasipo-line scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl space-y-3 mb-10">
                <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-ajasipo-cobalt font-medium">
                  {t.products.eyebrow}
                </p>
                <h2 className="font-display text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-ajasipo-ink">
                  {t.products.heading}
                </h2>
                <p className="text-[16px] leading-[1.6] text-ajasipo-stone max-w-[54ch]">
                  {t.products.subtitle}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <ProductShowcase
                product={t.products.karyo}
                onLaunchDemo={(openIntro) => onOpenKaryo(openIntro)}
              />
            </Reveal>
          </div>
        </section>

        {/* 05 — CUSTOM REQUIREMENTS */}
        <section id="contact" className="py-20 sm:py-28 bg-ajasipo-paper scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className="lg:col-span-5 space-y-6 min-w-0">
                  <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-ajasipo-cobalt font-medium">
                    {t.contact.eyebrow}
                  </p>
                  <h2 className="font-display text-[34px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-ajasipo-ink">
                    {t.contact.heading}
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-ajasipo-stone max-w-[40ch]">
                    {t.contact.subtitle}
                  </p>

                  {/* Guided Discovery Survey Callout */}
                  <div className="rounded-2xl bg-ajasipo-ink text-ajasipo-cream p-6 space-y-4">
                    <div className="flex items-center gap-2.5 text-blue-300">
                      <ClipboardCheck className="w-5 h-5" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em]">/start</span>
                    </div>
                    <h3 className="font-display text-[20px] font-semibold leading-snug">
                      {t.contact.surveyCardTitle}
                    </h3>
                    <p className="text-[14px] text-neutral-300 leading-relaxed">
                      {t.contact.surveyCardDesc}
                    </p>
                    <button
                      type="button"
                      onClick={onOpenSurvey}
                      className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-ajasipo-cobalt text-white text-[14px] font-medium hover:bg-blue-600 transition-colors"
                    >
                      {t.contact.surveyCardCta}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-[14.5px] text-ajasipo-stone">
                    {t.contact.emailPrefix}{' '}
                    <a
                      href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                      className="font-medium text-ajasipo-ink underline underline-offset-4 hover:text-ajasipo-cobalt transition-colors"
                    >
                      {STUDIO_CONTACT_EMAIL}
                    </a>
                  </p>
                </div>

                <div className="lg:col-span-7 min-w-0 space-y-5">
                  <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-ajasipo-muted">
                    {t.contact.quickFormLabel}
                  </p>
                  <RequirementForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-ajasipo-ink text-ajasipo-cream border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <AjasipoWordmark inverted />
              <p className="text-[13px] text-neutral-400">{t.footer.tagline}</p>
            </div>

            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13.5px] text-neutral-300">
              <a href="#capabilities" className="hover:text-white transition-colors">{t.footer.capabilities}</a>
              <a href="#process" className="hover:text-white transition-colors">{t.footer.process}</a>
              <a href="#products" className="hover:text-white transition-colors">{t.footer.products}</a>
              <button
                type="button"
                onClick={onOpenSurvey}
                className="hover:text-white transition-colors"
              >
                {t.footer.survey}
              </button>
              <button
                type="button"
                onClick={() => onOpenKaryo(false)}
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                {t.footer.karyo} <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <a href={`mailto:${STUDIO_CONTACT_EMAIL}`} className="hover:text-white transition-colors">
                {STUDIO_CONTACT_EMAIL}
              </a>
            </nav>
          </div>

          <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] font-mono text-neutral-500">
            <span>{t.footer.rights}</span>
            <span>{t.footer.ownership}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
