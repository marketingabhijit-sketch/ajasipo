import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  MessageSquareText,
  Mic,
  Minus,
  Plus,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { STUDIO_CONTACT_EMAIL } from './data';
import { useLanguage } from './i18n/LanguageContext';
import { SITE_COPY } from './i18n/site';
import { Navbar } from './components/Navbar';
import { TransformationStage } from './components/TransformationStage';
import { ProductShowcase } from './components/ProductShowcase';
import { AjasipoWordmark } from './components/AjasipoMark';
import { AJASIPO_MOTION } from './design/tokens';

interface AjasipoSiteProps {
  onOpenKaryo: (openIntro?: boolean) => void;
  onOpenSurvey: () => void;
  onOpenBrand?: () => void;
}

export const AjasipoSite: React.FC<AjasipoSiteProps> = ({
  onOpenKaryo,
  onOpenSurvey,
  onOpenBrand,
}) => {
  const { lang } = useLanguage();
  const t = SITE_COPY[lang];
  const prefersReduced = useReducedMotion();

  const [openProblemIdx, setOpenProblemIdx] = useState<number>(0);

  useEffect(() => {
    document.title = t.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.metaDescription);
  }, [t.metaTitle, t.metaDescription]);

  const navigateBrand = () => {
    if (onOpenBrand) {
      onOpenBrand();
      return;
    }
    const qs = new URLSearchParams(window.location.search).get('lang');
    const target = qs === 'en' || qs === 'as' ? `/brand?lang=${qs}` : '/brand';
    window.history.pushState({}, '', target);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Combine studio method beats concisely (Understand -> Improve -> Build)
  const methodSteps = [
    {
      index: '01',
      title: lang === 'as' ? 'বুজোঁ' : 'Understand',
      summary: t.approach.stages[0]?.summary ?? '',
    },
    {
      index: '02',
      title: lang === 'as' ? 'উন্নত কৰোঁ' : 'Improve',
      summary: t.approach.stages[1]?.summary ?? '',
    },
    {
      index: '03',
      title: lang === 'as' ? 'নিৰ্মাণ কৰোঁ' : 'Build',
      summary: t.approach.stages[2]?.summary ?? '',
    },
  ];

  const revealInitial = prefersReduced ? false : { opacity: 0, y: 18 };
  const revealViewport = { once: true, amount: 0.15 };

  return (
    <div
      id="top"
      className="min-h-screen w-full overflow-x-clip bg-ajasipo-cream text-ajasipo-ink font-sans antialiased selection:bg-ajasipo-signal/15 selection:text-ajasipo-ink"
    >
      {/* Accessible Skip Link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-ajasipo-ink focus:text-ajasipo-cream focus:text-[13px] focus:font-medium"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenKaryo={() => onOpenKaryo(false)}
        onOpenSurvey={onOpenSurvey}
        onNavigate={(path) => {
          if (path === '/brand') navigateBrand();
        }}
      />

      <main id="main">
        {/* ═══ HERO — Editorial Statement + Interactive Real-Photo Transformation ═══ */}
        <section className="pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-ajasipo-line">
          <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10 lg:space-y-12">
            {/* Typographic Header Spread */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ajasipo-stone">
                  <span className="w-2 h-2 rounded-[2px] bg-ajasipo-signal shrink-0" aria-hidden="true" />
                  <span>{t.hero.eyebrow}</span>
                </div>

                <h1
                  className={
                    lang === 'as'
                      ? 'font-display text-[34px] sm:text-[48px] lg:text-[58px] font-bold leading-[1.24] tracking-[-0.015em] text-ajasipo-ink text-balance'
                      : 'font-display text-[40px] sm:text-[56px] lg:text-[72px] font-semibold leading-[1.01] tracking-[-0.038em] text-ajasipo-ink text-balance'
                  }
                >
                  {t.hero.headlineStart}
                  {lang === 'en' ? (
                    <span className="font-serif italic font-normal text-ajasipo-signal text-[1.12em] tracking-[-0.01em]">
                      {t.hero.headlineAccent}
                    </span>
                  ) : (
                    <span className="text-ajasipo-signal">{t.hero.headlineAccent}</span>
                  )}
                  {t.hero.headlineEnd}
                </h1>
              </div>

              <div className="lg:col-span-4 space-y-6 lg:pb-1.5">
                <p className="text-[15.5px] sm:text-[16px] leading-[1.64] text-ajasipo-stone text-pretty max-w-[44ch]">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <button
                    type="button"
                    onClick={onOpenSurvey}
                    className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[14px] font-medium hover:bg-ajasipo-signal transition-colors whitespace-nowrap touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ajasipo-cream"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#work"
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ajasipo-ink border-b border-ajasipo-ink/40 hover:border-ajasipo-signal hover:text-ajasipo-signal pb-0.5 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-signal"
                  >
                    <span>{t.hero.secondaryCta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Before / After Limestone Desk Curtain */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: AJASIPO_MOTION.ease }}
            >
              <TransformationStage
                beforeLabel={t.hero.beforeLabel}
                afterLabel={t.hero.afterLabel}
                beforeCaption={t.hero.beforeCaption}
                afterCaption={t.hero.afterCaption}
                sliderAriaLabel={t.hero.sliderAriaLabel}
                hintLabel={t.hero.sliderHint}
              />
            </motion.div>
          </div>
        </section>

        {/* ═══ 01 — THE FRICTION (Editorial Hairline Index, Zero Card Soup) ═══ */}
        <section
          id="friction"
          className="py-16 sm:py-24 lg:py-28 border-b border-ajasipo-line scroll-mt-16"
        >
          <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <motion.div
              initial={revealInitial}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={revealViewport}
              transition={{ duration: 0.55, ease: AJASIPO_MOTION.ease }}
              className="lg:col-span-4 space-y-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ajasipo-signal font-medium">
                01 — {t.problem.eyebrow}
              </p>
              <h2
                className={
                  lang === 'as'
                    ? 'font-display text-[28px] sm:text-[36px] font-semibold leading-[1.3] text-ajasipo-ink text-balance'
                    : 'font-display text-[30px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.08] text-ajasipo-ink text-balance'
                }
              >
                {t.problem.headingLines.join(' ')}
              </h2>
              <p className="text-[15px] leading-[1.66] text-ajasipo-stone text-pretty max-w-[38ch]">
                {t.problem.subtitle}
              </p>
            </motion.div>

            <div className="lg:col-span-8 border-t border-ajasipo-line-strong">
              {t.problem.items.map((item, idx) => {
                const isOpen = openProblemIdx === idx;
                return (
                  <div
                    key={item.id}
                    className="border-b border-ajasipo-line transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenProblemIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`friction-panel-${item.id}`}
                      className="w-full py-6 flex items-center justify-between gap-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-signal rounded-sm"
                    >
                      <div className="flex items-baseline gap-5 sm:gap-8 min-w-0">
                        <span
                          className={`font-mono text-[12px] font-medium tnum shrink-0 transition-colors ${
                            isOpen
                              ? 'text-ajasipo-signal'
                              : 'text-ajasipo-muted group-hover:text-ajasipo-ink'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-[21px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-snug text-ajasipo-ink group-hover:text-ajasipo-signal transition-colors">
                            {item.tab}
                          </h3>
                          {!isOpen && (
                            <p className="text-[13.5px] text-ajasipo-muted mt-0.5 truncate">
                              {item.eyebrow}
                            </p>
                          )}
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-ajasipo-ink border-ajasipo-ink text-ajasipo-cream'
                            : 'border-ajasipo-line-strong text-ajasipo-stone group-hover:border-ajasipo-ink group-hover:text-ajasipo-ink'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`friction-panel-${item.id}`}
                          initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: AJASIPO_MOTION.ease }}
                          className="overflow-hidden"
                        >
                          <div className="pb-7 pl-9 sm:pl-14 pr-2 space-y-4">
                            <p className="text-[15.5px] leading-[1.66] text-ajasipo-stone max-w-[60ch]">
                              {item.summary}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {item.nodes.map((n) => (
                                <span
                                  key={n.label}
                                  className="px-3 py-1 rounded-full border border-ajasipo-line bg-ajasipo-surface text-[12px] font-medium text-ajasipo-ink"
                                >
                                  {n.label}
                                </span>
                              ))}
                            </div>
                            <p className="text-[13.5px] font-medium text-ajasipo-signal pt-1">
                              {item.impact}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══ 02 — METHOD & CAPABILITIES (Unified Studio Band) ═══ */}
        <section
          id="capabilities"
          className="py-16 sm:py-24 lg:py-28 bg-ajasipo-paper border-b border-ajasipo-line scroll-mt-16"
        >
          <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left: Sticky Method Narrative (Understand · Improve · Build) */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 self-start space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ajasipo-signal font-medium">
                  02 — {t.capabilities.eyebrow}
                </p>
                <h2
                  className={
                    lang === 'as'
                      ? 'font-display text-[28px] sm:text-[36px] font-semibold leading-[1.3] text-ajasipo-ink text-balance'
                      : 'font-display text-[30px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.08] text-ajasipo-ink text-balance'
                  }
                >
                  {t.approach.heading}
                </h2>
                <p className="text-[15.5px] leading-[1.64] text-ajasipo-stone max-w-[42ch] text-pretty">
                  {t.capabilities.subtitle}
                </p>
              </div>

              <ol className="border-t border-ajasipo-line-strong">
                {methodSteps.map((step) => (
                  <li
                    key={step.index}
                    className="py-4 border-b border-ajasipo-line flex items-baseline gap-5"
                  >
                    <span className="font-mono text-[11px] font-medium text-ajasipo-signal tnum shrink-0">
                      {step.index}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <p className="font-display text-[17px] font-semibold text-ajasipo-ink">
                        {step.title}
                      </p>
                      <p className="text-[13.5px] leading-[1.58] text-ajasipo-stone">
                        {step.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right: 4 Architectural Capability Plates */}
            <div className="lg:col-span-7 divide-y divide-ajasipo-line-strong border-t border-b border-ajasipo-line-strong">
              {t.capabilities.items.map((cap, idx) => (
                <motion.article
                  key={cap.id}
                  initial={revealInitial}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={revealViewport}
                  transition={{
                    duration: 0.5,
                    delay: prefersReduced ? 0 : idx * 0.05,
                    ease: AJASIPO_MOTION.ease,
                  }}
                  className="py-8 sm:py-10 group space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2.5">
                      <span className="font-mono text-[11px] font-medium text-ajasipo-muted group-hover:text-ajasipo-signal transition-colors tnum">
                        {cap.index}
                      </span>
                      <h3 className="font-display text-[25px] sm:text-[31px] font-semibold tracking-[-0.025em] leading-[1.14] text-ajasipo-ink">
                        {cap.title}
                      </h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-6 w-2 h-2 rounded-full bg-ajasipo-line-strong group-hover:bg-ajasipo-signal transition-colors shrink-0"
                    />
                  </div>

                  <p className="text-[15.5px] leading-[1.66] text-ajasipo-stone max-w-[56ch]">
                    {cap.summary}
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 font-mono text-[11.5px] text-ajasipo-ink/75">
                    {cap.examples.map((ex) => (
                      <span key={ex} className="inline-flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-ajasipo-signal/80" aria-hidden="true" />
                        {ex}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 03 — SELECTED WORK: KARYO (Matte Graphite Contrast Band) ═══ */}
        <section
          id="work"
          className="py-16 sm:py-24 lg:py-28 bg-ajasipo-ink text-ajasipo-cream scroll-mt-16"
        >
          <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            <motion.div
              initial={revealInitial}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={revealViewport}
              transition={{ duration: 0.55, ease: AJASIPO_MOTION.ease }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
            >
              <div className="lg:col-span-7 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ajasipo-signal font-medium">
                  03 — {t.products.eyebrow}
                </p>
                <h2
                  className={
                    lang === 'as'
                      ? 'font-display text-[30px] sm:text-[40px] font-semibold leading-[1.28] text-ajasipo-cream text-balance'
                      : 'font-display text-[32px] sm:text-[46px] font-semibold tracking-[-0.03em] leading-[1.06] text-ajasipo-cream text-balance'
                  }
                >
                  {t.products.heading}
                </h2>
              </div>
              <p className="lg:col-span-5 text-[15.5px] leading-[1.64] text-neutral-300 max-w-[46ch] text-pretty">
                {t.products.relationship}
              </p>
            </motion.div>

            {t.products.items.map((product) => (
              <ProductShowcase
                key={product.id}
                product={product}
                onLaunchDemo={(openIntro) => onOpenKaryo(openIntro)}
              />
            ))}

            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-neutral-400">
              <span>{t.products.futureNote}</span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-neutral-500">
                {t.hero.triad}
              </span>
            </div>
          </div>
        </section>

        {/* ═══ 04 — START A CONVERSATION (Single Focused Conversion Band) ═══ */}
        <section
          id="start-conversation"
          className="py-16 sm:py-24 lg:py-28 bg-ajasipo-cream scroll-mt-16"
        >
          <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
            <motion.div
              initial={revealInitial}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={revealViewport}
              transition={{ duration: 0.55, ease: AJASIPO_MOTION.ease }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end border-t border-ajasipo-line-strong pt-12 sm:pt-16"
            >
              <div className="lg:col-span-7 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ajasipo-signal font-medium">
                  04 — {t.discoveryCta.eyebrow}
                </p>
                <h2
                  className={
                    lang === 'as'
                      ? 'font-display text-[30px] sm:text-[42px] font-semibold leading-[1.28] text-ajasipo-ink text-balance'
                      : 'font-display text-[34px] sm:text-[52px] font-semibold tracking-[-0.035em] leading-[1.03] text-ajasipo-ink text-balance'
                  }
                >
                  {t.discoveryCta.heading}
                </h2>
                <p className="text-[16px] leading-[1.66] text-ajasipo-stone max-w-[54ch] text-pretty">
                  {t.discoveryCta.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-[13px] text-ajasipo-stone">
                  <span className="inline-flex items-center gap-2">
                    <Mic className="w-3.5 h-3.5 text-ajasipo-signal" aria-hidden="true" />
                    {t.discoveryCta.voiceChip}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MessageSquareText className="w-3.5 h-3.5 text-ajasipo-ink/70" aria-hidden="true" />
                    {t.discoveryCta.textChip}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-ajasipo-ink/70" aria-hidden="true" />
                    {t.discoveryCta.langChip}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
                <button
                  type="button"
                  onClick={onOpenSurvey}
                  className="inline-flex items-center justify-center gap-2.5 h-13 px-7 rounded-full bg-ajasipo-signal text-white text-[15px] font-medium hover:bg-ajasipo-signal-dark transition-colors whitespace-nowrap touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ajasipo-cream"
                >
                  <span>{t.discoveryCta.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <p className="font-mono text-[11px] text-ajasipo-muted lg:text-right">
                  {t.discoveryCta.note}
                </p>

                <p className="text-[13.5px] text-ajasipo-stone pt-1">
                  {t.discoveryCta.emailPrefix}{' '}
                  <a
                    href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                    className="font-medium text-ajasipo-ink underline underline-offset-4 hover:text-ajasipo-signal transition-colors"
                  >
                    {STUDIO_CONTACT_EMAIL}
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ═══ FOOTER COLOPHON — Quiet & Uncluttered ═══ */}
      <footer className="border-t border-ajasipo-line bg-ajasipo-paper/60">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-12 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <AjasipoWordmark showTag tag={t.nav.brandTag} size="sm" />
              <p className="text-[13px] text-ajasipo-stone">{t.footer.tagline}</p>
            </div>

            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-2.5 text-[13.5px] text-ajasipo-stone">
              <a href="#friction" className="hover:text-ajasipo-ink transition-colors">
                {t.nav.solutions}
              </a>
              <a href="#capabilities" className="hover:text-ajasipo-ink transition-colors">
                {t.nav.whatWeDo}
              </a>
              <button
                type="button"
                onClick={() => onOpenKaryo(false)}
                className="inline-flex items-center gap-1 hover:text-ajasipo-ink transition-colors"
              >
                <span translate="no">KARYO</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenSurvey}
                className="hover:text-ajasipo-ink transition-colors"
              >
                {t.footer.discoveryLink}
              </button>
              <button
                type="button"
                onClick={navigateBrand}
                className="hover:text-ajasipo-ink transition-colors text-ajasipo-muted"
              >
                {t.footer.brandSystemLink}
              </button>
            </nav>
          </div>

          <div className="pt-5 border-t border-ajasipo-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-ajasipo-muted">
            <span>{t.footer.rights}</span>
            <span>{t.footer.ownership}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
