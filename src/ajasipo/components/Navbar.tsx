import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { AjasipoWordmark } from './AjasipoMark';
import { LanguageToggle } from './LanguageToggle';
import { ScrollRule } from '../design/MotionPrimitives';
import { StudioContainer } from '../design/Primitives';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_COPY } from '../i18n/site';

interface NavbarProps {
  onOpenKaryo: () => void;
  onOpenSurvey: () => void;
  onNavigate?: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenKaryo, onOpenSurvey, onNavigate }) => {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { lang } = useLanguage();
  const t = SITE_COPY[lang].nav;

  const primaryLinks = [
    { href: '#what-we-build', label: t.whatWeDo },
    { href: '#how-we-work', label: t.howWeWork },
    { href: '#products', label: t.products },
    { href: '#approach', label: t.about },
  ];

  const handleBrandSystem = () => {
    setMoreOpen(false);
    setOpen(false);
    if (onNavigate) {
      onNavigate('/brand');
    } else {
      window.history.pushState({}, '', '/brand');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-ajasipo-cream/95 backdrop-blur-md border-b border-ajasipo-line">
      <StudioContainer className="h-16 flex items-center justify-between gap-4">
        <a href="#top" aria-label="AJASIPO Home" className="shrink-0">
          <AjasipoWordmark showTag tag={t.brandTag} size="sm" />
        </a>

        {/* Uncluttered desktop primary nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {primaryLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13.5px] font-medium text-ajasipo-stone hover:text-ajasipo-ink transition-colors whitespace-nowrap"
            >
              {l.label}
            </a>
          ))}

          {/* Secondary links tucked cleanly into a dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className="inline-flex items-center gap-1 text-[13.5px] font-medium text-ajasipo-stone hover:text-ajasipo-ink transition-colors whitespace-nowrap"
            >
              {t.moreLabel}
              <ChevronDown className="w-3.5 h-3.5 opacity-75" />
            </button>

            {moreOpen && (
              <div className="absolute right-0 top-full pt-2.5 w-48 z-50">
                <div className="rounded-xl border border-ajasipo-line bg-white shadow-popover p-1.5 space-y-0.5">
                  <a
                    href="#problem"
                    onClick={() => setMoreOpen(false)}
                    className="block px-3 py-2 rounded-lg text-[13px] font-medium text-ajasipo-ink hover:bg-ajasipo-paper/70"
                  >
                    {t.solutions}
                  </a>
                  <a
                    href="#discovery"
                    onClick={() => setMoreOpen(false)}
                    className="block px-3 py-2 rounded-lg text-[13px] font-medium text-ajasipo-ink hover:bg-ajasipo-paper/70"
                  >
                    {t.contact}
                  </a>
                  <button
                    type="button"
                    onClick={handleBrandSystem}
                    className="w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium text-ajasipo-stone hover:bg-ajasipo-paper/70"
                  >
                    Design System
                  </button>
                  <div className="my-1 border-t border-ajasipo-line" />
                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      onOpenKaryo();
                    }}
                    className="w-full px-3 py-2 rounded-lg flex items-center justify-between text-[13px] font-medium text-[#2553EB] hover:bg-[#EFF4FF]"
                  >
                    <span>{t.karyo}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageToggle />
          <button
            type="button"
            onClick={onOpenSurvey}
            className="inline-flex items-center justify-center h-9 px-4 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[13px] font-medium hover:bg-ajasipo-teal transition-colors whitespace-nowrap"
          >
            {t.cta}
          </button>
        </div>

        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={t.menuLabel}
            className="w-9 h-9 rounded-full border border-ajasipo-line flex items-center justify-center text-ajasipo-ink shrink-0"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </StudioContainer>

      <ScrollRule />

      {open && (
        <div className="lg:hidden border-t border-ajasipo-line bg-ajasipo-cream px-5 py-4 space-y-1 animate-fade-in">
          {primaryLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-[15px] font-medium text-ajasipo-ink border-b border-ajasipo-line/70"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#problem"
            onClick={() => setOpen(false)}
            className="block py-2.5 text-[15px] font-medium text-ajasipo-stone border-b border-ajasipo-line/70"
          >
            {t.solutions}
          </a>
          <a
            href="#discovery"
            onClick={() => setOpen(false)}
            className="block py-2.5 text-[15px] font-medium text-ajasipo-stone border-b border-ajasipo-line/70"
          >
            {t.contact}
          </a>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenKaryo();
            }}
            className="w-full py-2.5 flex items-center justify-between text-[15px] font-medium text-[#2553EB] border-b border-ajasipo-line/70"
          >
            <span>{t.karyo}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenSurvey();
            }}
            className="mt-3 block w-full text-center py-3 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[14px] font-medium"
          >
            {t.cta}
          </button>
        </div>
      )}
    </header>
  );
};
