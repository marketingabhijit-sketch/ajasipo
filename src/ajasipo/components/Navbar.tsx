import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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
 * Calm, trustworthy light sticky navbar (fast, zero heavy blur lag).
 */
export const Navbar: React.FC<NavbarProps> = ({ onOpenSurvey }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang } = useLanguage();
  const t = SITE_COPY[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || open
          ? 'bg-white/95 backdrop-blur-sm border-b border-[#DCE3EC] shadow-[0_1px_12px_rgba(22,31,46,0.04)]'
          : 'bg-[#F4F6F9]/88 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4">
        <a
          href="#top"
          aria-label="AJASIPO Home"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E] rounded-lg"
        >
          <AjasipoWordmark size="sm" />
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {primaryLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14px] font-medium text-[#4A5568] hover:text-[#161F2E] transition-colors whitespace-nowrap"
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
            className="group inline-flex items-center gap-0 h-9 rounded-full bg-[#2B4C7E] hover:bg-[#1F3A63] text-white text-[13px] font-semibold transition-colors whitespace-nowrap pr-4 pl-1"
          >
            <span className="w-7 h-7 rounded-full bg-[#161F2E] flex items-center justify-center mr-2.5 shrink-0 transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]">
              <ArrowUpRight className="w-3.5 h-3.5 text-white" aria-hidden="true" />
            </span>
            {t.cta}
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
            className="w-10 h-10 rounded-full border border-[#DCE3EC] bg-white flex items-center justify-center text-[#161F2E] shrink-0"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden border-t border-[#DCE3EC] bg-white px-5 py-5 space-y-1 shadow-lg"
        >
          {primaryLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3.5 text-[16px] font-medium text-[#161F2E] border-b border-[#EBF0F5]"
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenSurvey();
            }}
            className="mt-4 w-full py-3.5 rounded-full bg-[#2B4C7E] text-white text-[15px] font-semibold"
          >
            {t.cta}
          </button>
        </nav>
      )}
    </header>
  );
};
