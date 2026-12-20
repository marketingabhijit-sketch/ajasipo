import React, { useState } from 'react';
import { Mail, Copy, Check, AlertCircle } from 'lucide-react';
import { REQUIREMENT_CATEGORIES, STUDIO_CONTACT_EMAIL } from '../data';

interface FormState {
  name: string;
  organization: string;
  email: string;
  category: string;
  description: string;
}

export const RequirementForm: React.FC = () => {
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
    if (!form.name.trim()) next.name = 'Enter your name.';
    if (!form.organization.trim()) next.organization = 'Enter your business or organisation.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (form.description.trim().length < 15) {
      next.description = 'Share a brief note (at least 15 characters).';
    }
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
      {/* Optional single-select chips (no duplicate dropdown) */}
      <div className="flex flex-wrap gap-2">
        {REQUIREMENT_CATEGORIES.map((cat) => {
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

      {/* 4 Clean Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="aj-name" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ajasipo-stone">
            Name *
          </label>
          <input
            id="aj-name"
            type="text"
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            placeholder="Your name"
            className={fieldCls(errors.name)}
          />
          {errors.name && (
            <p className="mt-1.5 text-[12px] text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="aj-org" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ajasipo-stone">
            Business / Organisation *
          </label>
          <input
            id="aj-org"
            type="text"
            value={form.organization}
            onChange={(e) => {
              setForm({ ...form, organization: e.target.value });
              if (errors.organization) setErrors({ ...errors, organization: undefined });
            }}
            placeholder="Company or team"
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
        <label htmlFor="aj-email" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ajasipo-stone">
          Email *
        </label>
        <input
          id="aj-email"
          type="email"
          value={form.email}
          onChange={(e) => {
            setForm({ ...form, email: e.target.value });
            if (errors.email) setErrors({ ...errors, email: undefined });
          }}
          placeholder="you@company.com"
          className={fieldCls(errors.email)}
        />
        {errors.email && (
          <p className="mt-1.5 text-[12px] text-red-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="aj-desc" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ajasipo-stone">
          Tell us about your requirement *
        </label>
        <textarea
          id="aj-desc"
          rows={3}
          value={form.description}
          onChange={(e) => {
            setForm({ ...form, description: e.target.value });
            if (errors.description) setErrors({ ...errors, description: undefined });
          }}
          placeholder="What are you trying to build, or what workflow needs fixing?"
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
            Discuss Your Requirement
          </button>
          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-ajasipo-line-strong bg-white text-ajasipo-ink text-[14px] font-medium hover:border-ajasipo-ink transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy brief'}
          </button>
        </div>

        <p className="text-[12px] leading-relaxed text-ajasipo-muted">
          No backend is connected yet — submitting opens a pre-filled email draft to{' '}
          <a href={`mailto:${STUDIO_CONTACT_EMAIL}`} className="underline text-ajasipo-stone hover:text-ajasipo-cobalt">
            {STUDIO_CONTACT_EMAIL}
          </a>{' '}
          (not sent automatically).
        </p>

        {draftOpened && (
          <p className="text-[12px] text-ajasipo-cobalt font-medium">
            Email draft prepared. If your mail app didn&apos;t open, use &ldquo;Copy brief&rdquo; above.
          </p>
        )}
      </div>
    </form>
  );
};
