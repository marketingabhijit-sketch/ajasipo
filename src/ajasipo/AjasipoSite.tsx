import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Minus,
  Layers,
} from 'lucide-react';
import {
  CAPABILITIES,
  PROCESS_STAGES,
  STUDIO_PRODUCTS,
  STUDIO_CONTACT_EMAIL,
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

export const AjasipoSite: React.FC<AjasipoSiteProps> = ({ onOpenKaryo }) => {
  const [openCap, setOpenCap] = useState<string>(CAPABILITIES[0].index);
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
              <div className="lg:col-span-7 space-y-7">
                <div className="inline-flex items-center gap-2.5 text-[11.5px] font-mono tracking-[0.14em] uppercase text-ajasipo-stone">
                  <span className="w-2 h-2 rounded-full bg-ajasipo-cobalt" />
                  <span>AJASIPO · Technology &amp; Product Innovation Studio</span>
                </div>

                <h1 className="font-display text-[44px] sm:text-[60px] lg:text-[72px] font-semibold tracking-[-0.04em] leading-[1.02] text-ajasipo-ink max-w-[14ch]">
                  Business is unique. Its technology should be too.
                </h1>

                <p className="text-[17px] sm:text-[19px] leading-[1.6] text-ajasipo-stone max-w-[54ch]">
                  We explore, design and build digital products, intelligent tools and custom systems around the way businesses actually work.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href="#requirements"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[14.5px] font-medium hover:bg-ajasipo-cobalt transition-colors"
                  >
                    Have a requirement? Let&apos;s explore.
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#products"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-ajasipo-line-strong bg-ajasipo-cream/80 text-ajasipo-ink text-[14.5px] font-medium hover:border-ajasipo-ink transition-colors"
                  >
                    Explore our work
                  </a>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] font-mono text-ajasipo-muted">
                  <span>Custom Digital Products</span>
                  <span className="hidden sm:inline text-ajasipo-line-strong">/</span>
                  <span>Intelligent Systems</span>
                  <span className="hidden sm:inline text-ajasipo-line-strong">/</span>
                  <span>Independent Product Lab</span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroComposition />
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════════════
            SECTION 02 — THE PHILOSOPHY
           ════════════════════════════════════════════════════════════════════ */}
        <section id="philosophy" className="py-24 sm:py-32 border-b border-ajasipo-line scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <div className="lg:col-span-4 space-y-3">
                  <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-ajasipo-cobalt font-medium">
                    02 — The Philosophy
                  </p>
                  <p className="text-[13px] text-ajasipo-muted leading-relaxed max-w-[28ch]">
                    We turn business requirements into useful digital products.
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-8">
                  <h2 className="font-display text-[34px] sm:text-[46px] lg:text-[52px] font-semibold tracking-[-0.035em] leading-[1.08] text-ajasipo-ink">
                    Not every problem needs another off-the-shelf tool.
                  </h2>

                  <div className="space-y-5 text-[17px] sm:text-[18.5px] leading-[1.65] text-ajasipo-stone max-w-[60ch]">
                    <p>
                      Every business has its own processes, people, challenges and ambitions. Sometimes existing software doesn&apos;t fit. Sometimes the right solution doesn&apos;t exist yet.
                    </p>
                    <p className="text-ajasipo-ink font-medium text-[20px] sm:text-[22px] font-display tracking-[-0.02em]">
                      That&apos;s where we come in.
                    </p>
                    <p>
                      We understand the requirement first, challenge assumptions, explore possibilities and build technology that makes practical sense.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════════════
            SECTION 03 — WHAT WE CREATE (Interactive Editorial Index)
           ════════════════════════════════════════════════════════════════════ */}
        <section id="capabilities" className="py-24 sm:py-32 bg-ajasipo-paper border-b border-ajasipo-line scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
                <div className="lg:col-span-7 space-y-3">
                  <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-ajasipo-cobalt font-medium">
                    03 — What We Create
                  </p>
                  <h2 className="font-display text-[34px] sm:text-[44px] font-semibold tracking-[-0.035em] leading-[1.08] text-ajasipo-ink">
                    Five disciplines, combined around the problem.
                  </h2>
                </div>
                <p className="lg:col-span-5 text-[15.5px] leading-[1.6] text-ajasipo-stone">
                  We don&apos;t sell rigid software packages. We assemble the right mix of product thinking, engineering, design and automation for each requirement.
                </p>
              </div>
            </Reveal>

            <div className="border-t border-ajasipo-line-strong">
              {CAPABILITIES.map((cap, idx) => {
                const isOpen = openCap === cap.index;
                return (
                  <Reveal key={cap.index} delayMs={idx * 40}>
                    <div
                      className={`border-b border-ajasipo-line-strong transition-colors ${
                        isOpen ? 'bg-ajasipo-cream/70' : 'hover:bg-ajasipo-cream/40'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenCap(isOpen ? '' : cap.index)}
                        onMouseEnter={() => {
                          if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
                            setOpenCap(cap.index);
                          }
                        }}
                        aria-expanded={isOpen}
                        className="w-full py-7 sm:py-8 px-2 sm:px-4 grid grid-cols-12 gap-4 items-center text-left"
                      >
                        <span
                          className={`col-span-2 sm:col-span-1 font-mono text-[12px] font-semibold ${
                            isOpen ? 'text-ajasipo-cobalt' : 'text-ajasipo-muted'
                          }`}
                        >
                          {cap.index}
                        </span>
                        <h3 className="col-span-8 sm:col-span-5 font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-ajasipo-ink">
                          {cap.title}
                        </h3>
                        <p className="hidden sm:block sm:col-span-5 text-[14.5px] leading-[1.55] text-ajasipo-stone">
                          {cap.summary}
                        </p>
                        <span className="col-span-2 sm:col-span-1 flex justify-end text-ajasipo-ink/70">
                          {isOpen ? <Minus className="w-4 h-4 text-ajasipo-cobalt" /> : <Plus className="w-4 h-4" />}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="px-2 sm:px-4 pb-8 grid grid-cols-12 gap-4 animate-fade-in">
                          <div className="col-span-12 sm:col-start-2 sm:col-span-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1 border-t border-ajasipo-line">
                            <p className="sm:hidden text-[14.5px] leading-[1.6] text-ajasipo-stone pt-3">
                              {cap.summary}
                            </p>
                            <div className="flex flex-wrap items-center gap-2 pt-3">
                              {cap.examples.map((ex) => (
                                <span
                                  key={ex}
                                  className="px-3 py-1 rounded-full border border-ajasipo-line-strong bg-white font-mono text-[11.5px] text-ajasipo-ink/85"
                                >
                                  {ex}
                                </span>
                              ))}
                            </div>
                            <p className="text-[13px] italic text-ajasipo-cobalt pt-2 sm:pt-3 shrink-0">
                              {cap.accentNote}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════════════
            SECTION 04 — HOW WE WORK (Animated 5-Stage Process)
           ════════════════════════════════════════════════════════════════════ */}
        <section id="process" className="py-24 sm:py-32 bg-ajasipo-ink text-ajasipo-cream border-b border-white/10 scroll-mt-16 overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
                <div className="space-y-3 max-w-2xl">
                  <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-blue-400 font-medium">
                    04 — How We Work
                  </p>
                  <h2 className="font-display text-[34px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-[1.06]">
                    From a business problem to something that works.
                  </h2>
                </div>
                <p className="text-[14.5px] text-neutral-400 max-w-[34ch] leading-relaxed">
                  Select a stage to inspect how ideas move from messy reality into working software.
                </p>
              </div>
            </Reveal>

            {/* Horizontal animated progress rail (desktop) */}
            <div className="hidden lg:block relative mb-10">
              <div className="h-[1px] w-full bg-white/15" />
              <div
                className="h-[2px] bg-ajasipo-cobalt absolute top-0 left-0 transition-all duration-500 ease-out"
                style={{ width: `${((activeStage + 1) / PROCESS_STAGES.length) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5 items-start">
              {PROCESS_STAGES.map((stage, i) => {
                const isActive = i === activeStage;
                const isCompleted = i <= activeStage;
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
                    className={`group flex flex-col items-start text-left h-full p-5 lg:p-0 lg:pr-4 rounded-xl lg:rounded-none border lg:border-0 transition-all ${
                      isActive
                        ? 'border-ajasipo-cobalt bg-white/[0.06] lg:bg-transparent'
                        : 'border-white/10 hover:border-white/25 bg-white/[0.02] lg:bg-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-4 w-full">
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-[11px] font-semibold transition-colors ${
                          isCompleted
                            ? 'bg-ajasipo-cobalt text-white'
                            : 'bg-white/10 text-neutral-400 group-hover:text-white'
                        }`}
                      >
                        {stage.index}
                      </span>
                      <span
                        className={`hidden lg:block h-[1px] flex-1 transition-colors ${
                          i < activeStage ? 'bg-ajasipo-cobalt' : 'bg-white/10'
                        }`}
                      />
                    </div>
                    <h3
                      className={`font-display text-[22px] font-semibold tracking-[-0.02em] transition-colors ${
                        isActive ? 'text-white' : 'text-neutral-300 group-hover:text-white'
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-neutral-400">
                      {stage.description}
                    </p>
                    <p
                      className={`mt-4 pt-3 border-t border-white/10 font-mono text-[11px] transition-colors ${
                        isActive ? 'text-blue-300' : 'text-neutral-500'
                      }`}
                    >
                      → {stage.artifact}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════════════
            SECTION 05 — OUR PRODUCTS (Extensible Studio Portfolio)
           ════════════════════════════════════════════════════════════════════ */}
        <section id="products" className="py-24 sm:py-32 border-b border-ajasipo-line scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
                <div className="lg:col-span-7 space-y-3 min-w-0">
                  <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-ajasipo-cobalt font-medium">
                    05 — Our Products
                  </p>
                  <h2 className="font-display text-[32px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-[1.06] text-ajasipo-ink">
                    Some ideas deserve to become products.
                  </h2>
                </div>
                <p className="lg:col-span-5 text-[15.5px] leading-[1.6] text-ajasipo-stone min-w-0">
                  Alongside custom work, AJASIPO originates and builds its own independent product portfolio. KARYO is the first product born in the studio.
                </p>
              </div>
            </Reveal>

            {/* Flexible Product Portfolio — append future products inside src/ajasipo/data.ts */}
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

            {/* Restrained architectural slot signalling extensibility (no invented products) */}
            <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 px-5 rounded-2xl border border-dashed border-ajasipo-line-strong bg-ajasipo-paper/60">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-9 h-9 rounded-lg border border-ajasipo-line bg-white flex items-center justify-center text-ajasipo-cobalt shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-ajasipo-ink">
                    Future studio products live here.
                  </p>
                  <p className="text-[13px] text-ajasipo-stone">
                    We only publish products once they are real and ready to examine — no vaporware or placeholder tiles.
                  </p>
                </div>
              </div>
              <a
                href="#requirements"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ajasipo-cobalt hover:underline shrink-0"
              >
                Bring a problem worth solving
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════════════
            SECTION 06 — CUSTOM REQUIREMENTS
           ════════════════════════════════════════════════════════════════════ */}
        <section id="requirements" className="py-24 sm:py-32 bg-ajasipo-paper border-b border-ajasipo-line scroll-mt-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className="lg:col-span-5 space-y-6 min-w-0">
                  <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-ajasipo-cobalt font-medium">
                    06 — Custom Requirements
                  </p>
                  <h2 className="font-display text-[34px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.08] text-ajasipo-ink">
                    Have a requirement that doesn&apos;t fit into a ready-made tool?
                  </h2>
                  <p className="text-[16px] leading-[1.65] text-ajasipo-stone">
                    Tell us how your business works, what is slowing it down and what you wish existed. We&apos;ll explore the problem and help shape a practical digital solution.
                  </p>

                  <div className="pt-4 border-t border-ajasipo-line space-y-2 text-[13.5px] text-ajasipo-stone">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ajasipo-muted">
                      Direct Studio Email
                    </p>
                    <a
                      href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                      className="inline-flex items-center gap-1.5 text-[16px] font-display font-semibold text-ajasipo-ink hover:text-ajasipo-cobalt transition-colors"
                    >
                      {STUDIO_CONTACT_EMAIL}
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 min-w-0">
                  <RequirementForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════════════
            SECTION 07 — FINAL CALL TO ACTION
           ════════════════════════════════════════════════════════════════════ */}
        <section className="py-24 sm:py-32 bg-ajasipo-cream">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="max-w-3xl space-y-7">
                <p className="font-mono text-[11.5px] tracking-[0.14em] uppercase text-ajasipo-cobalt font-medium">
                  07 — Start Exploring
                </p>
                <h2 className="font-display text-[38px] sm:text-[54px] lg:text-[62px] font-semibold tracking-[-0.04em] leading-[1.04] text-ajasipo-ink">
                  Let&apos;s build something that makes sense for your business.
                </h2>
                <p className="text-[17px] sm:text-[19px] leading-[1.6] text-ajasipo-stone max-w-[46ch]">
                  Start with the problem. We&apos;ll explore what technology can make possible.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#requirements"
                    className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-ajasipo-cobalt text-white text-[15px] font-medium hover:bg-ajasipo-cobalt-dark transition-colors"
                  >
                    Start a conversation
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenKaryo(false)}
                    className="inline-flex items-center gap-1.5 h-12 px-5 text-[14.5px] font-medium text-ajasipo-ink hover:text-ajasipo-cobalt transition-colors"
                  >
                    Inspect KARYO prototype
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Brand Signature & Footer */}
      <footer className="border-t border-ajasipo-line bg-ajasipo-ink text-ajasipo-cream">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <AjasipoWordmark inverted />
              <p className="font-display text-[17px] text-white/90">
                Technology &amp; Product Innovation Studio.
              </p>
              <p className="text-[13.5px] text-neutral-400 max-w-sm leading-relaxed">
                We turn business requirements into useful digital products, intelligent tools, and custom operational systems.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">Studio</p>
              <ul className="space-y-2 text-[14px] text-neutral-300">
                <li><a href="#philosophy" className="hover:text-white transition-colors">Philosophy</a></li>
                <li><a href="#capabilities" className="hover:text-white transition-colors">What We Create</a></li>
                <li><a href="#process" className="hover:text-white transition-colors">How We Work</a></li>
                <li><a href="#requirements" className="hover:text-white transition-colors">Custom Requirements</a></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">Products &amp; Contact</p>
              <ul className="space-y-2 text-[14px] text-neutral-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenKaryo(false)}
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    KARYO — Interactive Prototype
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenKaryo(true)}
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    KARYO — 74s Intro Walkthrough
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </li>
                <li>
                  <a href={`mailto:${STUDIO_CONTACT_EMAIL}`} className="hover:text-white transition-colors">
                    {STUDIO_CONTACT_EMAIL}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] font-mono text-neutral-500">
            <span>© {new Date().getFullYear()} AJASIPO · Technology &amp; Product Innovation Studio.</span>
            <span>KARYO is an independent product of AJASIPO.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
