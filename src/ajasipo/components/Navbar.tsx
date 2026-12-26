import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { AjasipoWordmark } from './AjasipoMark';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_COPY } from '../i18n/site';

interface NavbarProps {
  onOpenKaryo: () => void;
  onOpenSurvey: () => void;
  onNavigate?: (path: string) => void;
}

/**
 * Minimal Monograph Navbar:
 * 3 focused anchor links, bilingual toggle, 1 decisive CTA.
 * Zero dropdowns, zero crowding, clean mobile sheet.
 */
export const Navbar: React.FC<NavbarProps> = ({ onOpenSurvey }) => {
  const [open, setOpen] = useState(false);
  const { lang } = useLanguage();
  const t = SITE_COPY[lang].nav;

  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const primaryLinks = [
    { href: '#friction', label: t.solutions },
    { href: '#capabilities', label: t.whatWeDo },
    { href: '#work', label: t.products },
  ];

  return (
    <header className="sticky top-0 z-40 bg-ajasipo-cream/92 backdrop-blur-md border-b border-ajasipo-line">
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          aria-label="AJASIPO Home"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-signal rounded-lg"
        >
          <AjasipoWordmark showTag tag={t.brandTag} size="sm" />
        </a>

        {/* Desktop navigation — strictly 3 clear anchors */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {primaryLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13.5px] font-medium text-ajasipo-stone hover:text-ajasipo-ink transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-signal rounded-sm"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <LanguageToggle />
          <button
            type="button"
            onClick={onOpenSurvey}
            className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[13px] font-medium hover:bg-ajasipo-signal transition-colors whitespace-nowrap touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ajasipo-cream"
          >
            <span>{t.cta}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex md:hidden items-center gap-2 shrink-0">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={t.menuLabel}
            className="w-9 h-9 rounded-full border border-ajasipo-line-strong flex items-center justify-center text-ajasipo-ink shrink-0 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-signal"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Subtle hairline reading progress rule */}
      <div aria-hidden="true" className="h-[1px] w-full bg-transparent overflow-hidden">
        <motion.div
          style={{ scaleX: progressX, transformOrigin: '0% 50%' }}
          className="h-full w-full bg-ajasipo-signal"
        />
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden border-t border-ajasipo-line bg-ajasipo-cream px-5 py-5 space-y-1 animate-fade-in"
        >
          {primaryLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-[16px] font-medium text-ajasipo-ink border-b border-ajasipo-line/80"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#start-conversation"
            onClick={() => setOpen(false)}
            className="block py-3 text-[16px] font-medium text-ajasipo-stone border-b border-ajasipo-line/80"
          >
            {t.contact}
          </a>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenSurvey();
            }}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[14.5px] font-medium hover:bg-ajasipo-signal transition-colors"
          >
            {t.cta}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </header>
  );
};
