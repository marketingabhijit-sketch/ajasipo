import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export const LanguageToggle: React.FC<{ inverted?: boolean; className?: string }> = ({
  inverted = false,
  className = '',
}) => {
  const { lang, setLang } = useLanguage();

  const shell = inverted
    ? 'border-white/20 bg-white/10'
    : 'border-[#DCE3EC] bg-white';

  const activeCls = inverted
    ? 'bg-white text-[#141D2E]'
    : 'bg-[#161F2E] text-white';

  const idleCls = inverted
    ? 'text-slate-200 hover:text-white'
    : 'text-[#4A5568] hover:text-[#161F2E]';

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
        className={`px-2.5 py-1.5 rounded-full text-[11px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E] ${
          lang === 'en' ? activeCls : idleCls
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('as')}
        aria-pressed={lang === 'as'}
        className={`px-2.5 py-1.5 rounded-full text-[11.5px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E] ${
          lang === 'as' ? activeCls : idleCls
        }`}
      >
        অসমীয়া
      </button>
    </div>
  );
};
