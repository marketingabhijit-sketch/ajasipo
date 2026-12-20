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
    category: REQUIREMENT_CATEGORIES[0],
    description: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [copied, setCopied] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.organization.trim()) next.organization = 'Please enter your business or organisation.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (form.description.trim().length < 20) {
      next.description = 'Share a short description (at least 20 characters) so we understand the problem.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildPlainText = () =>
    [
      `Name: ${form.name.trim()}`,
      `Business / Organisation: ${form.organization.trim()}`,
      `Email: ${form.email.trim()}`,
      `Requirement Type: ${form.category}`,
      '',
      'Brief Description:',
      form.description.trim(),
    ].join('\n');

  const handleOpenMail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`AJASIPO Requirement — ${form.organization.trim()}`);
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
    <div className="space-y-8">
      {/* Clickable Example Requirement Chips */}
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ajasipo-muted mb-3">
          Select a starting direction (or describe anything custom)
        </p>
        <div className="flex flex-wrap gap-2">
          {REQUIREMENT_CATEGORIES.map((cat) => {
            const active = form.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setForm((f) => ({ ...f, category: cat }))}
                className={`px-3.5 py-2 rounded-full text-[13px] font-medium border transition-colors text-left ${
                  active
                    ? 'bg-ajasipo-cobalt text-white border-ajasipo-cobalt'
                    : 'bg-white text-ajasipo-ink/85 border-ajasipo-line hover:border-ajasipo-ink/50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Underline Form (No generic boxy card!) */}
      <form onSubmit={handleOpenMail} noValidate className="space-y-6">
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
              placeholder="Company or venture name"
              className={fieldCls(errors.organization)}
            />
            {errors.organization && (
              <p className="mt-1.5 text-[12px] text-red-700 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.organization}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
            <label htmlFor="aj-cat" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ajasipo-stone">
              What are you trying to build?
            </label>
            <select
              id="aj-cat"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className={fieldCls()}
            >
              {REQUIREMENT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
              <option value="Something else entirely">Something else entirely</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="aj-desc" className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ajasipo-stone">
            Brief requirement description *
          </label>
          <textarea
            id="aj-desc"
            rows={4}
            value={form.description}
            onChange={(e) => {
              setForm({ ...form, description: e.target.value });
              if (errors.description) setErrors({ ...errors, description: undefined });
            }}
            placeholder="How does your business currently handle this, what is slowing it down, and what do you wish existed?"
            className={`${fieldCls(errors.description)} resize-y`}
          />
          {errors.description && (
            <p className="mt-1.5 text-[12px] text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.description}
            </p>
          )}
        </div>

        {/* Honest No-Backend Contact-Link Fallback */}
        <div className="pt-2 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[14px] font-medium hover:bg-ajasipo-cobalt transition-colors"
            >
              <Mail className="w-4 h-4" />
              Discuss your idea (Email Draft)
            </button>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-ajasipo-line-strong bg-white text-ajasipo-ink text-[14px] font-medium hover:border-ajasipo-ink transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Brief copied' : 'Copy brief'}
            </button>
          </div>

          <p className="text-[12.5px] leading-relaxed text-ajasipo-muted">
            <strong className="text-ajasipo-stone font-medium">Direct contact fallback:</strong> No form backend is connected in this frontend build yet — submitting validates your brief and opens a pre-filled email draft to{' '}
            <a href={`mailto:${STUDIO_CONTACT_EMAIL}`} className="underline text-ajasipo-ink hover:text-ajasipo-cobalt">
              {STUDIO_CONTACT_EMAIL}
            </a>{' '}
            (not sent automatically). You can also copy the formatted brief to share on any channel.
          </p>

          {draftOpened && (
            <p className="text-[12.5px] text-ajasipo-cobalt font-medium">
              Email draft prepared for your default mail app. If nothing opened, use “Copy brief” or email {STUDIO_CONTACT_EMAIL} directly.
            </p>
          )}
        </div>
      </form>
    </div>
  );
};
