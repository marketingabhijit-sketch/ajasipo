import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  Layers,
  Check,
  KeyRound,
  PlayCircle,
} from 'lucide-react';
import { useKaryo } from '../store/useKaryoStore';
import { IndustryPreset, UserRole } from '../types';
import { Button, KaryoWordmark, inputCls, labelCls } from '../components/ui';

export const LoginOnboarding: React.FC = () => {
  const { loginAs, language, setLanguage, settings, updateSettings, pushToast } = useKaryo();
  const [mode, setMode] = useState<'signin' | 'onboard' | 'forgot'>('signin');
  const [role, setRole] = useState<UserRole>('owner');
  const [phoneOrEmail, setPhoneOrEmail] = useState('+91 98640 11220');
  const [otpMode, setOtpMode] = useState(false);
  const [passOrOtp, setPassOrOtp] = useState('');
  const [obStep, setObStep] = useState<1 | 2 | 3>(1);
  const [companyName, setCompanyName] = useState(settings.companyName);
  const [gstin, setGstin] = useState(settings.gstin);
  const [preset, setPreset] = useState<IndustryPreset>(settings.industryPreset);
  const [firstProject, setFirstProject] = useState('NH-27 Flyover Widening — Guwahati');
  const [invitePhone, setInvitePhone] = useState('+91 98640 55108');
  const [resetSent, setResetSent] = useState(false);

  const roles: { id: UserRole; label: string; desc: string; sample: string }[] = [
    { id: 'owner', label: 'Owner', desc: 'Overview & approvals', sample: '+91 98640 11220' },
    { id: 'admin', label: 'Administrator', desc: 'Ops & team control', sample: '+91 98640 33104' },
    { id: 'accountant', label: 'Accountant', desc: '3-way match & ledger', sample: '+91 94350 44102' },
    { id: 'supervisor', label: 'Site Supervisor', desc: 'Mobile field app', sample: '+91 98640 55108' },
  ];

  const selectRole = (r: UserRole) => {
    setRole(r);
    const match = roles.find((x) => x.id === r);
    if (match) setPhoneOrEmail(match.sample);
  };

  return (
    <div className="min-h-screen bg-karyo-canvas flex flex-col">
      <header className="h-16 px-6 lg:px-10 bg-white border-b border-karyo-border flex items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('ajasipo:open-studio'))}
            className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-medium text-karyo-ink-secondary hover:text-karyo-ink transition-colors pr-3 border-r border-karyo-border"
            title="Return to AJASIPO Studio"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            AJASIPO
          </button>
          <KaryoWordmark size="md" subtitle="an AJASIPO product" />
        </div>
        <div className="flex items-center gap-3">
          <div className="inline-flex p-0.5 rounded-lg bg-karyo-canvas border border-karyo-border">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-[6px] text-[12px] font-medium ${language === 'en' ? 'bg-white text-karyo-ink border border-karyo-border' : 'text-karyo-ink-secondary'}`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('as')}
              className={`px-2.5 py-1 rounded-[6px] text-[12px] font-assamese font-medium ${language === 'as' ? 'bg-white text-karyo-ink border border-karyo-border' : 'text-karyo-ink-secondary'}`}
            >
              অসমীয়া
            </button>
          </div>
          <Button variant="secondary" size="sm" onClick={() => window.dispatchEvent(new Event('karyo:open-intro'))}>
            <PlayCircle className="w-3.5 h-3.5" />
            Watch Intro
          </Button>
          <Button variant="secondary" size="sm" onClick={() => loginAs('owner')}>
            Launch Demo
          </Button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <section className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-karyo-border text-[12px] font-medium text-karyo-ink-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-karyo-accent" />
              KARYO Operations · Business Operations SaaS
            </div>
            <div>
              <h1 className="text-[36px] lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-karyo-ink">
                Technology Built
                <br />
                Around Business.
              </h1>
              <p className="text-[15px] text-karyo-ink-secondary mt-4 max-w-lg leading-relaxed">
                Unify budgets, procurement, receiving, vendor ledgers, and field operations in one disciplined workspace—built for owners, accountants, administrators, and frontline teams.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {[
                {
                  icon: Layers,
                  title: 'Strict Financial Separation',
                  desc: 'Track Approved Budget, PO Commitments, Verified Expenses, and Actual Payments independently.',
                },
                {
                  icon: Smartphone,
                  title: '30-Second Field Workflows',
                  desc: 'Offline-ready mobile delivery confirmation with camera-first proof and bilingual English / অসমীয়া support.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Audit-Ready Control',
                  desc: 'Role-based permissions, 3-way invoice matching, debit notes, and WhatsApp executive digests.',
                },
              ].map((p) => (
                <div key={p.title} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-karyo-border flex items-center justify-center text-karyo-obsidian shrink-0">
                    <p.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-karyo-ink">{p.title}</p>
                    <p className="text-[13px] text-karyo-ink-secondary mt-0.5">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-6">
            <div className="bg-white border border-karyo-border rounded-2xl p-6 lg:p-7">
              {mode !== 'forgot' && (
                <div className="grid grid-cols-2 p-1 rounded-lg bg-karyo-canvas border border-karyo-border mb-5">
                  <button
                    type="button"
                    onClick={() => setMode('signin')}
                    className={`py-2 rounded-[6px] text-[13px] font-medium transition-colors ${mode === 'signin' ? 'bg-white text-karyo-ink border border-karyo-border' : 'text-karyo-ink-secondary'}`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('onboard');
                      setObStep(1);
                    }}
                    className={`py-2 rounded-[6px] text-[13px] font-medium transition-colors ${mode === 'onboard' ? 'bg-white text-karyo-ink border border-karyo-border' : 'text-karyo-ink-secondary'}`}
                  >
                    Workspace Setup
                  </button>
                </div>
              )}

              {mode === 'signin' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    loginAs(role);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <h2 className="text-[18px] font-semibold text-karyo-ink">Sign in to KARYO</h2>
                    <p className="text-[13px] text-karyo-ink-secondary mt-0.5">Select your workspace role to continue.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {roles.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => selectRole(r.id)}
                        className={`p-2.5 rounded-lg border text-left transition-colors ${
                          role === r.id
                            ? 'border-karyo-accent bg-karyo-accent-tint/60'
                            : 'border-karyo-border bg-white hover:border-karyo-border-strong'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-[13px] font-semibold ${role === r.id ? 'text-karyo-accent-text' : 'text-karyo-ink'}`}>
                            {r.label}
                          </span>
                          {role === r.id && <Check className="w-3.5 h-3.5 text-karyo-accent" />}
                        </div>
                        <span className="block text-[11px] text-karyo-ink-muted mt-0.5">{r.desc}</span>
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className={labelCls}>Mobile Number or Work Email</label>
                    <input
                      type="text"
                      value={phoneOrEmail}
                      onChange={(e) => setPhoneOrEmail(e.target.value)}
                      className={`${inputCls} tnum`}
                      placeholder="+91 98640 11220"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[12px] font-medium text-karyo-ink-secondary">
                        {otpMode ? '6-Digit WhatsApp OTP' : 'Password'}
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setOtpMode(!otpMode);
                          pushToast({ title: !otpMode ? 'WhatsApp OTP sent (demo: any code works).' : 'Switched to password login.', type: 'info' });
                        }}
                        className="text-[12px] font-medium text-karyo-accent hover:underline"
                      >
                        {otpMode ? 'Use password' : 'Send WhatsApp OTP'}
                      </button>
                    </div>
                    <input
                      type={otpMode ? 'text' : 'password'}
                      value={passOrOtp}
                      onChange={(e) => setPassOrOtp(e.target.value)}
                      placeholder={otpMode ? 'Enter 6-digit code' : 'Enter password (optional in demo)'}
                      className={inputCls}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[12px]">
                    <button
                      type="button"
                      onClick={() => {
                        setMode('forgot');
                        setResetSent(false);
                      }}
                      className="text-karyo-ink-secondary hover:text-karyo-ink hover:underline"
                    >
                      Forgot password?
                    </button>
                    <span className="text-karyo-ink-muted">Demo mode ready</span>
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Continue as {roles.find((r) => r.id === role)?.label}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </form>
              )}

              {mode === 'forgot' && (
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setMode('signin')}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-karyo-ink-secondary hover:text-karyo-ink"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to Sign In
                  </button>
                  <div className="w-10 h-10 rounded-xl bg-karyo-accent-tint flex items-center justify-center text-karyo-accent">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-[18px] font-semibold text-karyo-ink">Reset your password</h2>
                    <p className="text-[13px] text-karyo-ink-secondary mt-0.5">
                      We will send a secure reset link via Email or WhatsApp OTP.
                    </p>
                  </div>
                  {resetSent ? (
                    <div className="p-3.5 rounded-lg bg-status-success-tint border border-status-success-border flex items-start gap-2.5 text-[13px] text-status-success-text">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>Reset instructions sent to <strong>{phoneOrEmail}</strong>.</span>
                    </div>
                  ) : (
                    <>
                      <div>
                        <label className={labelCls}>Registered Mobile or Email</label>
                        <input value={phoneOrEmail} onChange={(e) => setPhoneOrEmail(e.target.value)} className={inputCls} />
                      </div>
                      <Button variant="primary" size="lg" className="w-full" onClick={() => setResetSent(true)}>
                        Send Reset Instructions
                      </Button>
                    </>
                  )}
                </div>
              )}

              {mode === 'onboard' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-[18px] font-semibold text-karyo-ink">Set Up Your Workspace</h2>
                      <p className="text-[12px] text-karyo-ink-muted mt-0.5">Step {obStep} of 3</p>
                    </div>
                    <div className="flex gap-1.5">
                      {[1, 2, 3].map((s) => (
                        <span
                          key={s}
                          className={`w-7 h-1.5 rounded-full ${s <= obStep ? 'bg-karyo-accent' : 'bg-karyo-border'}`}
                        />
                      ))}
                    </div>
                  </div>

                  {obStep === 1 && (
                    <div className="space-y-3.5">
                      <div>
                        <label className={labelCls}>Legal Company Name</label>
                        <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={inputCls} />
                      </div>
                      <div>
                        <label className={labelCls}>GSTIN (optional during trial)</label>
                        <input value={gstin} onChange={(e) => setGstin(e.target.value.toUpperCase())} className={`${inputCls} font-mono`} maxLength={15} />
                      </div>
                      <div>
                        <label className={labelCls}>Industry Operations Template</label>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { id: 'infrastructure' as const, label: 'Infrastructure & Projects' },
                            { id: 'trading' as const, label: 'Distribution & Trading' },
                            { id: 'manufacturing' as const, label: 'Manufacturing' },
                            { id: 'logistics' as const, label: 'Fleet & Logistics' },
                          ].map((tpl) => (
                            <button
                              key={tpl.id}
                              type="button"
                              onClick={() => setPreset(tpl.id)}
                              className={`px-3 py-2 rounded-lg border text-[12px] font-medium text-left ${
                                preset === tpl.id
                                  ? 'border-karyo-accent bg-karyo-accent-tint/60 text-karyo-accent-text'
                                  : 'border-karyo-border text-karyo-ink-secondary'
                              }`}
                            >
                              {tpl.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {obStep === 2 && (
                    <div className="space-y-3.5">
                      <div>
                        <label className={labelCls}>First Active Project / Branch</label>
                        <input value={firstProject} onChange={(e) => setFirstProject(e.target.value)} className={inputCls} />
                      </div>
                      <div className="p-3.5 rounded-lg bg-karyo-canvas border border-karyo-border text-[12px] text-karyo-ink-secondary space-y-1">
                        <p className="font-semibold text-karyo-ink">Template configured: {preset}</p>
                        <p>Default workflows enabled: Purchase Orders, Receiving & Challans, 3-Way Match, Vendor Ledger, and Bilingual EN/অসমীয়া Field App.</p>
                      </div>
                    </div>
                  )}

                  {obStep === 3 && (
                    <div className="space-y-3.5">
                      <div>
                        <label className={labelCls}>Invite a Field Supervisor or Accountant (WhatsApp)</label>
                        <input value={invitePhone} onChange={(e) => setInvitePhone(e.target.value)} className={`${inputCls} tnum`} />
                      </div>
                      <div className="p-3.5 rounded-lg bg-status-success-tint border border-status-success-border flex items-center justify-between gap-2 text-[12px]">
                        <div>
                          <p className="font-semibold text-status-success-text">Dual WhatsApp Executive Digest</p>
                          <p className="text-status-success-text/80">08:00 AM Morning Brief · 08:00 PM Recap</p>
                        </div>
                        <CheckCircle2 className="w-5 h-5 text-status-success shrink-0" />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 gap-3">
                    {obStep > 1 ? (
                      <Button variant="secondary" onClick={() => setObStep((obStep - 1) as 1 | 2 | 3)}>
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </Button>
                    ) : (
                      <span />
                    )}
                    {obStep < 3 ? (
                      <Button variant="primary" onClick={() => setObStep((obStep + 1) as 1 | 2 | 3)}>
                        Next Step
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    ) : (
                      <Button
                        variant="primary"
                        onClick={() => {
                          updateSettings({ companyName, gstin, industryPreset: preset });
                          loginAs('owner');
                        }}
                      >
                        Create & Launch Workspace
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
            <p className="text-center text-[11px] text-karyo-ink-muted mt-4">
              © 2026 KARYO Technologies · Business Operations SaaS
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};
