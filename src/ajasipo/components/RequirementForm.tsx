import React, { useState } from 'react';
import { Mail, Copy, Check, AlertCircle } from 'lucide-react';
import { STUDIO_CONTACT_EMAIL } from '../data';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_COPY } from '../i18n/site';

interface FormState {
  name: string;
  organization: string;
  email: string;
  category: string;
  description: string;
}

export const RequirementForm: React.FC = () => {
  const { lang } = useLanguage();
  const c = SITE_COPY[lang].contact;

  const [form, setForm] = useState<FormState>({
    name: '',
    organization: '',
    email: '',
    category: '',
    description: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [copied, setCopied] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = c.errors.name;
    if (!form.organization.trim()) next.organization = c.errors.org;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = c.errors.email;
    if (form.description.trim().length < 15) next.description = c.errors.desc;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildPlainText = () =>
    [
      `Name: ${form.name.trim()}`,
      `Business / Organisation: ${form.organization.trim()}`,
      `Email: ${form.email.trim()}`,
      form.category ? `Topic: ${form.category}` : null,
      '',
      form.description.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');

  const handleOpenMail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`AJASIPO Inquiry — ${form.organization.trim()}`);
    const body = encodeURIComponent(buildPlainText());
    window.location.href = `mailto:${STUDIO_CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  const handleCopyBrief = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildPlainText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const fieldCls = (hasErr?: string) =>
    `w-full bg-transparent border-b py-2.5 text-[15px] text-ajasipo-ink placeholder:text-ajasipo-muted focus:outline-none transition-colors ${
      hasErr ? 'border-red-600 focus:border-red-600' : 'border-ajasipo-line-strong focus:border-ajasipo-cobalt'
    }`;

  return (
    <form onSubmit={handleOpenMail} noValidate className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {c.categories.map((cat) => {
          const active = form.category === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setForm((f) => ({ ...f, category: active ? '' : cat }))}
              className={`px-3 py-1.5 rounded-full text-[12.5px] font-medium border transition-colors ${
                active
                  ? 'bg-ajasipo-cobalt text-white border-ajasipo-cobalt'
                  : 'bg-white text-ajasipo-stone border-ajasipo-line hover:border-ajasipo-ink/40 hover:text-ajasipo-ink'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="aj-name" className="block text-[12px] font-medium text-ajasipo-stone">
            {c.fields.nameLabel}
          </label>
          <input
            id="aj-name"
            type="text"
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            placeholder={c.fields.namePlaceholder}
            className={fieldCls(errors.name)}
          />
          {errors.name && (
            <p className="mt-1.5 text-[12px] text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="aj-org" className="block text-[12px] font-medium text-ajasipo-stone">
            {c.fields.orgLabel}
          </label>
          <input
            id="aj-org"
            type="text"
            value={form.organization}
            onChange={(e) => {
              setForm({ ...form, organization: e.target.value });
              if (errors.organization) setErrors({ ...errors, organization: undefined });
            }}
            placeholder={c.fields.orgPlaceholder}
            className={fieldCls(errors.organization)}
          />
          {errors.organization && (
            <p className="mt-1.5 text-[12px] text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.organization}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="aj-email" className="block text-[12px] font-medium text-ajasipo-stone">
          {c.fields.emailLabel}
        </label>
        <input
          id="aj-email"
          type="email"
          value={form.email}
          onChange={(e) => {
            setForm({ ...form, email: e.target.value });
            if (errors.email) setErrors({ ...errors, email: undefined });
          }}
          placeholder={c.fields.emailPlaceholder}
          className={fieldCls(errors.email)}
        />
        {errors.email && (
          <p className="mt-1.5 text-[12px] text-red-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="aj-desc" className="block text-[12px] font-medium text-ajasipo-stone">
          {c.fields.descLabel}
        </label>
        <textarea
          id="aj-desc"
          rows={3}
          value={form.description}
          onChange={(e) => {
            setForm({ ...form, description: e.target.value });
            if (errors.description) setErrors({ ...errors, description: undefined });
          }}
          placeholder={c.fields.descPlaceholder}
          className={`${fieldCls(errors.description)} resize-y`}
        />
        {errors.description && (
          <p className="mt-1.5 text-[12px] text-red-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.description}
          </p>
        )}
      </div>

      <div className="pt-1 space-y-2.5">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[14px] font-medium hover:bg-ajasipo-cobalt transition-colors"
          >
            <Mail className="w-4 h-4" />
            {c.submitBtn}
          </button>
          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-ajasipo-line-strong bg-white text-ajasipo-ink text-[14px] font-medium hover:border-ajasipo-ink transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            {copied ? c.copiedBtn : c.copyBtn}
          </button>
        </div>

        <p className="text-[12px] leading-relaxed text-ajasipo-muted">
          {c.fallbackNoteBefore}{' '}
          <a href={`mailto:${STUDIO_CONTACT_EMAIL}`} className="underline text-ajasipo-stone hover:text-ajasipo-cobalt">
            {STUDIO_CONTACT_EMAIL}
          </a>{' '}
          {c.fallbackNoteAfter}
        </p>

        {draftOpened && <p className="text-[12px] text-ajasipo-cobalt font-medium">{c.draftReady}</p>}
      </div>
    </form>
  );
};
