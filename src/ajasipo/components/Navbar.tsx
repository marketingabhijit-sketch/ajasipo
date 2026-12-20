import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AjasipoWordmark } from './AjasipoMark';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_COPY } from '../i18n/site';

interface NavbarProps {
  onOpenKaryo: () => void;
  onOpenSurvey: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenKaryo, onOpenSurvey }) => {
  const [open, setOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const t = SITE_COPY[lang].nav;

  const navLinks = [
    { href: '#capabilities', label: t.capabilities },
    { href: '#process', label: t.process },
    { href: '#products', label: t.products },
  ];

  return (
    <header className="sticky top-0 z-40 bg-ajasipo-cream/95 backdrop-blur-md border-b border-ajasipo-line">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#top" aria-label="AJASIPO Home" className="shrink-0">
          <AjasipoWordmark showTag />
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13.5px] font-medium text-ajasipo-stone hover:text-ajasipo-ink transition-colors whitespace-nowrap"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageToggle />
          <button
            type="button"
            onClick={onOpenKaryo}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-ajasipo-stone hover:text-ajasipo-cobalt transition-colors px-2 py-1 whitespace-nowrap"
          >
            {t.karyo}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onOpenSurvey}
            className="inline-flex items-center justify-center h-9 px-4 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[13px] font-medium hover:bg-ajasipo-cobalt transition-colors whitespace-nowrap"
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
      </div>

      {open && (
        <div className="lg:hidden border-t border-ajasipo-line bg-ajasipo-cream px-5 py-4 space-y-1 animate-fade-in">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-[15px] font-medium text-ajasipo-ink border-b border-ajasipo-line/70"
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenKaryo();
            }}
            className="w-full py-2.5 flex items-center justify-between text-[15px] font-medium text-ajasipo-cobalt border-b border-ajasipo-line/70"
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
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setLang('en');
                setOpen(false);
                onOpenSurvey();
              }}
              className="py-2 rounded-xl border border-ajasipo-line bg-white text-[12.5px] font-medium text-ajasipo-ink"
            >
              Survey (English)
            </button>
            <button
              type="button"
              onClick={() => {
                setLang('as');
                setOpen(false);
                onOpenSurvey();
              }}
              className="py-2 rounded-xl border border-ajasipo-line bg-white text-[12.5px] font-medium text-ajasipo-ink"
            >
              জৰীপ (অসমীয়া)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
