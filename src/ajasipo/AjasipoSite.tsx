import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Sparkles,
  LayoutDashboard,
  Workflow,
  Compass,
} from 'lucide-react';
import {
  CAPABILITIES,
  PROCESS_STAGES,
  STUDIO_PRODUCTS,
  STUDIO_CONTACT_EMAIL,
  type Capability,
} from './data';
import { Navbar } from './components/Navbar';
import { HeroComposition } from './components/HeroComposition';
import { ProductShowcase } from './components/ProductShowcase';
import { RequirementForm } from './components/RequirementForm';
import { Reveal } from './components/Reveal';
import { AjasipoWordmark } from './components/AjasipoMark';

interface AjasipoSiteProps {
  onOpenKaryo: (openIntro?: boolean) => void;
}

const CAP_ICONS: Record<Capability['icon'], React.ComponentType<{ className?: string }>> = {
  layers: Layers,
  sparkles: Sparkles,
  layout: LayoutDashboard,
  workflow: Workflow,
  compass: Compass,
};

export const AjasipoSite: React.FC<AjasipoSiteProps> = ({ onOpenKaryo }) => {
  const [activeStage, setActiveStage] = useState<number>(0);

  return (
    <div id="top" className="min-h-screen w-full overflow-x-clip bg-ajasipo-cream text-ajasipo-ink font-sans antialiased selection:bg-ajasipo-cobalt selection:text-white">
      <Navbar onOpenKaryo={() => onOpenKaryo(false)} />

      <main>
        {/* ════════════════════════════════════════════════════════════════════
            SECTION 01 — HERO
           ════════════════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden border-b border-ajasipo-line">
          <div className="absolute inset-0 ajasipo-grid opacity-[0.45] pointer-events-none" aria-hidden="true" />
          <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-6 min-w-0">
                <div className="inline-flex items-center gap-2.5 text-[11.5px] font-mono tracking-[0.14em] uppercase text-ajasipo-stone">
                  <span className="w-2 h-2 rounded-full bg-ajasipo-cobalt shrink-0" />
                  <span>AJASIPO · Technology &amp; Product Innovation Studio</span>
                </div>

                <h1 className="font-display text-[44px] sm:text-[60px] lg:text-[72px] font-semibold tracking-[-0.04em] leading-[1.02] text-ajasipo-ink max-w-[13ch]">
                  Business is unique. Its technology should be too.
                </h1>

                <p className="text-[17px] sm:text-[19px] leading-[1.55] text-ajasipo-stone max-w-[46ch]">
                  We design and build custom digital products, intelligent systems, and business applications.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[14.5px] font-medium hover:bg-ajasipo-cobalt transition-colors"
                  >
                    Discuss a Requirement
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#products"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-ajasipo-line-strong bg-ajasipo-cream/80 text-ajasipo-ink text-[14.5px] font-medium hover:border-ajasipo-ink transition-colors"
                  >
                    Explore Our Work
                  </a>
                </div>

                <p className="pt-3 text-[12px] font-mono tracking-[0.06em] text-ajasipo-muted">
                  Custom Products · AI Systems · Business Technology
                </p>
              </div>

              <div className="lg:col-span-5 min-w-0">
                <HeroComposition />
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════════════
            SECTION 02 — WHAT WE CREATE (5 Compact Interactive Cards)
           ════════════════════════════════════════════════════════════════════ */}
        <section id="capabilities" className="py-20 sm:py-28 bg-ajasipo-paper border-b border-ajasipo-line scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl space-y-3 mb-12">
                <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-ajasipo-cobalt font-medium">
                  02 — What We Create
                </p>
                <h2 className="font-display text-[34px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-[1.06] text-ajasipo-ink">
                  Technology shaped around your business.
                </h2>
                <p className="text-[16px] leading-[1.6] text-ajasipo-stone max-w-[52ch]">
                  From custom applications to intelligent automation, we build solutions around real requirements.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {CAPABILITIES.map((cap, idx) => {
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
                        <h3 className="font-display text-[21px] font-semibold tracking-[-0.025em] text-ajasipo-ink">
                          {cap.title}
                        </h3>
                        <p className="text-[14.5px] leading-[1.55] text-ajasipo-stone">
                          {cap.summary}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}

              {/* Symmetrical 6th interactive prompt tile */}
              <Reveal delayMs={225} className="h-full">
                <a
                  href="#contact"
                  className="group h-full p-6 rounded-2xl bg-ajasipo-ink text-ajasipo-cream border border-ajasipo-ink hover:bg-ajasipo-cobalt hover:border-ajasipo-cobalt transition-colors duration-300 flex flex-col justify-between gap-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-blue-300 group-hover:text-white/90">
                      Custom Scope
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-white/70 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-display text-[22px] font-semibold tracking-[-0.025em]">
                      Not sure which fits?
                    </p>
                    <p className="text-[14px] text-neutral-300 group-hover:text-white/90">
                      Tell us the problem — we&apos;ll help shape the approach.
                    </p>
                  </div>
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════════════
            SECTION 03 — HOW WE WORK (Interactive 5-Step Process)
           ════════════════════════════════════════════════════════════════════ */}
        <section id="process" className="py-20 sm:py-28 bg-ajasipo-ink text-ajasipo-cream scroll-mt-16 overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-14">
                <div className="space-y-3">
                  <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-blue-400 font-medium">
                    03 — How We Work
                  </p>
                  <h2 className="font-display text-[34px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-[1.06]">
                    From requirement to reality.
                  </h2>
                </div>
                <p className="text-[15px] text-neutral-400">
                  Every project starts with understanding the problem.
                </p>
              </div>
            </Reveal>

            {/* Horizontal animated rail (desktop) */}
            <div className="hidden lg:block relative mb-8">
              <div className="h-[1px] w-full bg-white/15" />
              <div
                className="h-[2px] bg-ajasipo-cobalt absolute top-0 left-0 transition-all duration-500 ease-out"
                style={{ width: `${((activeStage + 1) / PROCESS_STAGES.length) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-4 items-start">
              {PROCESS_STAGES.map((stage, i) => {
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
                      className={`font-display text-[21px] font-semibold tracking-[-0.02em] transition-colors ${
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

            {/* Single sleek interactive detail bar (desktop) */}
            <div className="hidden lg:flex items-center justify-between gap-8 mt-10 pt-6 border-t border-white/10">
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="font-mono text-[12px] font-semibold text-blue-400 shrink-0">
                  {PROCESS_STAGES[activeStage].index} · {PROCESS_STAGES[activeStage].title}
                </span>
                <p className="text-[16px] text-white/90">
                  {PROCESS_STAGES[activeStage].description}
                </p>
              </div>
              <span className="font-mono text-[12px] text-blue-300 shrink-0">
                → {PROCESS_STAGES[activeStage].artifact}
              </span>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════════════
            SECTION 04 — OUR PRODUCTS (KARYO Showcase)
           ════════════════════════════════════════════════════════════════════ */}
        <section id="products" className="py-20 sm:py-28 border-b border-ajasipo-line scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl space-y-3 mb-10">
                <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-ajasipo-cobalt font-medium">
                  04 — Our Products
                </p>
                <h2 className="font-display text-[34px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-[1.06] text-ajasipo-ink">
                  Ideas built into real products.
                </h2>
                <p className="text-[16px] leading-[1.6] text-ajasipo-stone max-w-[54ch]">
                  Alongside custom development, we create independent products through our studio.
                </p>
              </div>
            </Reveal>

            <div className="space-y-16">
              {STUDIO_PRODUCTS.map((product) => (
                <Reveal key={product.id}>
                  <ProductShowcase
                    product={product}
                    onLaunchDemo={(openIntro) => onOpenKaryo(openIntro)}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════════════
            SECTION 05 — LET'S TALK
           ════════════════════════════════════════════════════════════════════ */}
        <section id="contact" className="py-20 sm:py-28 bg-ajasipo-paper scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className="lg:col-span-5 space-y-5 min-w-0">
                  <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-ajasipo-cobalt font-medium">
                    05 — Let&apos;s Talk
                  </p>
                  <h2 className="font-display text-[36px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-[1.06] text-ajasipo-ink">
                    Have something in mind?
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-ajasipo-stone max-w-[38ch]">
                    Tell us what you&apos;re trying to build. We&apos;ll help explore the possibilities.
                  </p>
                  <p className="text-[14.5px] text-ajasipo-stone pt-2">
                    Or email us at{' '}
                    <a
                      href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                      className="font-medium text-ajasipo-ink underline underline-offset-4 hover:text-ajasipo-cobalt transition-colors"
                    >
                      {STUDIO_CONTACT_EMAIL}
                    </a>
                  </p>
                </div>

                <div className="lg:col-span-7 min-w-0">
                  <RequirementForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="bg-ajasipo-ink text-ajasipo-cream border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <AjasipoWordmark inverted />
              <p className="text-[13px] text-neutral-400">
                Technology &amp; Product Innovation Studio.
              </p>
            </div>

            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13.5px] text-neutral-300">
              <a href="#capabilities" className="hover:text-white transition-colors">What We Create</a>
              <a href="#process" className="hover:text-white transition-colors">How We Work</a>
              <a href="#products" className="hover:text-white transition-colors">Products</a>
              <button
                type="button"
                onClick={() => onOpenKaryo(false)}
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                KARYO <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <a href={`mailto:${STUDIO_CONTACT_EMAIL}`} className="hover:text-white transition-colors">
                {STUDIO_CONTACT_EMAIL}
              </a>
            </nav>
          </div>

          <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] font-mono text-neutral-500">
            <span>© {new Date().getFullYear()} AJASIPO.</span>
            <span>KARYO is an independent product of AJASIPO.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
