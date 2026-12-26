import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export const LanguageToggle: React.FC<{ inverted?: boolean; className?: string }> = ({
  inverted = false,
  className = '',
}) => {
  const { lang, setLang } = useLanguage();

  const shell = inverted
    ? 'bg-white/8 border-white/15'
    : 'bg-ajasipo-surface/80 border-ajasipo-line';

  const activeCls = inverted
    ? 'bg-ajasipo-cream text-ajasipo-ink'
    : 'bg-ajasipo-ink text-ajasipo-cream';

  const idleCls = inverted
    ? 'text-neutral-300 hover:text-white'
    : 'text-ajasipo-stone hover:text-ajasipo-ink';

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center p-0.5 rounded-full border shrink-0 ${shell} ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-signal focus-visible:ring-offset-1 ${
          lang === 'en' ? activeCls : idleCls
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('as')}
        aria-pressed={lang === 'as'}
        className={`px-2.5 py-1 rounded-full text-[11.5px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-signal focus-visible:ring-offset-1 ${
          lang === 'as' ? activeCls : idleCls
        }`}
      >
        অসমীয়া
      </button>
    </div>
  );
};
