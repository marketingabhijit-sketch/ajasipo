import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Download,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  X,
  Database,
  Check,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ADMIN_COPY } from '../i18n/admin';
import {
  AdminSession,
  clearAdminSession,
  fetchInquiries,
  fetchVoiceNotes,
  getSignedVoiceNoteUrl,
  isBackendConfigured,
  restoreAdminSession,
  signInStudioAdmin,
  updateInquiry,
  verifyStudioAdmin,
} from '../lib/backend';
import { DiscoveryInquiryRow, DiscoveryVoiceNoteRow, InquiryStatus } from '../survey/types';
import { AjasipoWordmark } from '../components/AjasipoMark';
import { LanguageToggle } from '../components/LanguageToggle';

// Prevent CSV formula injection
const csvCell = (val: unknown) => {
  const s = String(val ?? '').replace(/\r?\n/g, ' ');
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
};

export const AdminDashboard: React.FC<{ onGoHome: () => void; onOpenSurvey: () => void }> = ({
  onGoHome,
  onOpenSurvey,
}) => {
  const { lang } = useLanguage();
  const c = ADMIN_COPY[lang];
  const configured = isBackendConfigured();

  const [session, setSession] = useState<AdminSession | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [rows, setRows] = useState<DiscoveryInquiryRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [langFilter, setLangFilter] = useState('all');
  const [industryFilter, setIndustryFilter] = useState('all');

  const [selected, setSelected] = useState<DiscoveryInquiryRow | null>(null);
  const [draftStatus, setDraftStatus] = useState<InquiryStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedFlag, setSavedFlag] = useState(false);
  const [voiceNotes, setVoiceNotes] = useState<Array<DiscoveryVoiceNoteRow & { signedUrl: string | null }>>([]);
  const [loadingAudio, setLoadingAudio] = useState(false);

  useEffect(() => {
    if (!configured) return;
    let active = true;
    restoreAdminSession().then((restored) => {
      if (active && restored) setSession(restored);
    });
    return () => {
      active = false;
    };
  }, [configured]);

  const loadData = async (tok: string) => {
    setLoading(true);
    try {
      const ok = await verifyStudioAdmin(tok);
      if (!ok) {
        setAuthError(c.notAdminError);
        clearAdminSession();
        setSession(null);
        return;
      }
      const data = await fetchInquiries(tok);
      setRows(data);
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        clearAdminSession();
        setSession(null);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (configured && session?.access_token) {
      loadData(session.access_token);
    }
  }, [configured, session?.access_token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const s = await signInStudioAdmin(email.trim(), password);
      const ok = await verifyStudioAdmin(s.access_token);
      if (!ok) {
        clearAdminSession();
        setAuthError(c.notAdminError);
        return;
      }
      setSession(s);
    } catch {
      setAuthError(c.authError);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await clearAdminSession();
    setSession(null);
    setRows([]);
    setSelected(null);
    setVoiceNotes([]);
  };

  const industries = useMemo(
    () => Array.from(new Set(rows.map((r) => r.industry).filter(Boolean))).sort(),
    [rows]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (langFilter !== 'all' && r.language !== langFilter) return false;
      if (industryFilter !== 'all' && r.industry !== industryFilter) return false;
      if (!q) return true;
      return [
        r.submission_code,
        r.business_name,
        r.full_name,
        r.email,
        r.industry,
        r.primary_problem ?? '',
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [rows, search, statusFilter, langFilter, industryFilter]);

  const openDrawer = async (row: DiscoveryInquiryRow) => {
    setSelected(row);
    setDraftStatus(row.status);
    setDraftNotes(row.internal_notes ?? '');
    setSavedFlag(false);
    setVoiceNotes([]);
    setLoadingAudio(true);
    try {
      const notes = await fetchVoiceNotes(row.id);
      const hydrated = await Promise.all(
        notes.map(async (note) => ({
          ...note,
          signedUrl: await getSignedVoiceNoteUrl(note.storage_path),
        }))
      );
      setVoiceNotes(hydrated);
    } finally {
      setLoadingAudio(false);
    }
  };

  const handleSaveDrawer = async () => {
    if (!selected || !session) return;
    setSaving(true);
    try {
      const updated = await updateInquiry(session.access_token, selected.id, {
        status: draftStatus,
        internal_notes: draftNotes,
      });
      setRows((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      setSelected(updated);
      setSavedFlag(true);
      setTimeout(() => setSavedFlag(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  const handleExportCsv = () => {
    const header = [
      'Submission ID',
      'Date',
      'Language',
      'Status',
      'Full Name',
      'Business Name',
      'Industry',
      'Location',
      'Email',
      'Phone',
      'Timeline',
      'Budget Status',
      'Budget Range',
      'Primary Problem',
      'Requested Solutions',
      'Internal Notes',
    ];
    const body = filtered.map((r) => [
      r.submission_code,
      r.created_at,
      r.language,
      r.status,
      r.full_name,
      r.business_name,
      r.industry,
      r.location ?? '',
      r.email,
      r.phone ?? '',
      r.timeline ?? '',
      r.budget_status ?? '',
      r.budget_range ?? '',
      r.primary_problem ?? '',
      (r.requested_solutions ?? []).join('; '),
      r.internal_notes ?? '',
    ]);
    const csv = [header, ...body].map((row) => row.map(csvCell).join(',')).join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ajasipo-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const statusTone: Record<InquiryStatus, string> = {
    new: 'bg-blue-50 text-blue-700 border-blue-200',
    reviewing: 'bg-amber-50 text-amber-800 border-amber-200',
    contacted: 'bg-purple-50 text-purple-700 border-purple-200',
    qualified: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    archived: 'bg-neutral-100 text-neutral-600 border-neutral-200',
  };

  return (
    <div className="min-h-screen bg-ajasipo-cream text-ajasipo-ink flex flex-col">
      <header className="h-16 border-b border-ajasipo-line bg-ajasipo-cream/95 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ajasipo-stone hover:text-ajasipo-ink"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{c.backHome}</span>
            </button>
            <span className="h-5 w-[1px] bg-ajasipo-line-strong hidden sm:block" />
            <AjasipoWordmark />
          </div>
          <div className="flex items-center gap-2.5">
            <LanguageToggle />
            {session && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-ajasipo-line bg-white text-[12px] font-medium text-ajasipo-stone hover:text-red-700"
              >
                <LogOut className="w-3.5 h-3.5" />
                {c.signOutBtn}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-10">
        {!configured ? (
          <div className="max-w-xl mx-auto rounded-3xl bg-white border border-ajasipo-line p-8 space-y-5">
            <div className="w-11 h-11 rounded-2xl bg-ajasipo-cobalt-soft text-ajasipo-cobalt flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ajasipo-cobalt font-semibold">
              {c.badge}
            </p>
            <h1 className="font-display text-[28px] font-semibold tracking-[-0.025em]">{c.setupTitle}</h1>
            <p className="text-[15px] text-ajasipo-stone leading-relaxed">{c.setupDesc}</p>
            <ol className="space-y-2 text-[14px] text-ajasipo-ink/90 list-decimal pl-5">
              {c.setupSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenSurvey}
                className="h-10 px-5 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[13.5px] font-medium hover:bg-ajasipo-cobalt transition-colors"
              >
                {c.setupAction}
              </button>
              <button
                type="button"
                onClick={onGoHome}
                className="h-10 px-5 rounded-full border border-ajasipo-line-strong text-[13.5px] font-medium text-ajasipo-ink"
              >
                {c.backHome}
              </button>
            </div>
          </div>
        ) : !session ? (
          <form
            onSubmit={handleLogin}
            className="max-w-md mx-auto rounded-3xl bg-white border border-ajasipo-line p-8 space-y-5"
          >
            <div className="w-11 h-11 rounded-2xl bg-ajasipo-ink text-ajasipo-cream flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-[26px] font-semibold">{c.loginTitle}</h1>
              <p className="text-[14px] text-ajasipo-stone mt-1">{c.loginDesc}</p>
            </div>
            {authError && (
              <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-[13px] text-red-800">{authError}</p>
            )}
            <div>
              <label htmlFor="adm-email" className="block text-[13px] font-semibold mb-1">
                {c.emailLabel}
              </label>
              <input
                id="adm-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-ajasipo-line-strong px-3.5 py-2.5 text-[14.5px]"
              />
            </div>
            <div>
              <label htmlFor="adm-pass" className="block text-[13px] font-semibold mb-1">
                {c.passwordLabel}
              </label>
              <input
                id="adm-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-ajasipo-line-strong px-3.5 py-2.5 text-[14.5px]"
              />
            </div>
            <button
              type="submit"
              disabled={authLoading}
              className="w-full h-11 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[14px] font-medium hover:bg-ajasipo-cobalt transition-colors"
            >
              {authLoading ? c.signingIn : c.signInBtn}
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ajasipo-cobalt font-semibold">
                  {c.badge}
                </p>
                <h1 className="font-display text-[32px] font-semibold tracking-[-0.03em] mt-1">{c.title}</h1>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => loadData(session.access_token)}
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-ajasipo-line-strong bg-white text-[13px] font-medium"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  {c.refresh}
                </button>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-ajasipo-ink text-ajasipo-cream text-[13px] font-medium"
                >
                  <Download className="w-3.5 h-3.5" />
                  {c.exportCsv}
                </button>
              </div>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                [c.stats.total, rows.length],
                [c.stats.newCount, rows.filter((r) => r.status === 'new').length],
                [c.stats.reviewing, rows.filter((r) => r.status === 'reviewing').length],
                [c.stats.qualified, rows.filter((r) => r.status === 'qualified').length],
                [c.stats.assamese, rows.filter((r) => r.language === 'as').length],
              ].map(([label, count]) => (
                <div key={String(label)} className="rounded-2xl bg-white border border-ajasipo-line p-4">
                  <p className="text-[12px] text-ajasipo-muted">{label}</p>
                  <p className="font-display text-[26px] font-semibold mt-1 tnum">{count}</p>
                </div>
              ))}
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap gap-2.5">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-ajasipo-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={c.searchPlaceholder}
                  className="w-full pl-9 pr-3.5 h-10 rounded-xl bg-white border border-ajasipo-line text-[13.5px]"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-10 px-3 rounded-xl bg-white border border-ajasipo-line text-[13.5px]"
              >
                <option value="all">{c.filterStatusAll}</option>
                {Object.entries(c.statuses).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              <select
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
                className="h-10 px-3 rounded-xl bg-white border border-ajasipo-line text-[13.5px]"
              >
                <option value="all">{c.filterIndustryAll}</option>
                {industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
              <select
                value={langFilter}
                onChange={(e) => setLangFilter(e.target.value)}
                className="h-10 px-3 rounded-xl bg-white border border-ajasipo-line text-[13.5px]"
              >
                <option value="all">{c.filterLangAll}</option>
                <option value="en">EN</option>
                <option value="as">অসমীয়া</option>
              </select>
            </div>

            {/* Table */}
            <div className="rounded-2xl bg-white border border-ajasipo-line overflow-x-auto">
              {filtered.length === 0 ? (
                <div className="py-16 text-center px-6">
                  <p className="font-semibold text-ajasipo-ink">{c.emptyTitle}</p>
                  <p className="text-[14px] text-ajasipo-stone mt-1">{c.emptyDesc}</p>
                </div>
              ) : (
                <table className="w-full text-left text-[13px] min-w-[920px]">
                  <thead className="border-b border-ajasipo-line bg-ajasipo-paper text-[11.5px] font-mono uppercase tracking-wider text-ajasipo-muted">
                    <tr>
                      <th className="px-4 py-3">{c.cols.id}</th>
                      <th className="px-4 py-3">{c.cols.business}</th>
                      <th className="px-4 py-3">{c.cols.industry}</th>
                      <th className="px-4 py-3">{c.cols.contact}</th>
                      <th className="px-4 py-3">{c.cols.timeline}</th>
                      <th className="px-4 py-3">{c.cols.budget}</th>
                      <th className="px-4 py-3">{c.cols.lang}</th>
                      <th className="px-4 py-3">{c.cols.status}</th>
                      <th className="px-4 py-3">{c.cols.date}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ajasipo-line">
                    {filtered.map((r) => (
                      <tr
                        key={r.id}
                        onClick={() => openDrawer(r)}
                        className="hover:bg-ajasipo-cream cursor-pointer transition-colors"
                      >
                        <td className="px-4 py-3 font-mono text-[12px] text-ajasipo-cobalt font-medium">
                          {r.submission_code}
                        </td>
                        <td className="px-4 py-3 font-semibold text-ajasipo-ink">{r.business_name}</td>
                        <td className="px-4 py-3 text-ajasipo-stone">{r.industry}</td>
                        <td className="px-4 py-3">
                          <div className="text-ajasipo-ink">{r.full_name}</div>
                          <div className="text-[11.5px] text-ajasipo-muted">{r.email}</div>
                        </td>
                        <td className="px-4 py-3 text-ajasipo-stone">{r.timeline ?? '—'}</td>
                        <td className="px-4 py-3 text-ajasipo-stone">{r.budget_range || r.budget_status || '—'}</td>
                        <td className="px-4 py-3 font-mono text-[11.5px] uppercase">{r.language}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[11.5px] font-medium border ${
                              statusTone[r.status]
                            }`}
                          >
                            {c.statuses[r.status] ?? r.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[12px] text-ajasipo-muted whitespace-nowrap">
                          {new Date(r.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Inquiry Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-[1px]">
          <div className="w-full max-w-xl bg-white h-full overflow-y-auto shadow-2xl p-6 space-y-6 animate-slide-in-right">
            <div className="flex items-start justify-between gap-4 border-b border-ajasipo-line pb-4">
              <div>
                <p className="font-mono text-[12px] font-semibold text-ajasipo-cobalt">
                  {selected.submission_code}
                </p>
                <h2 className="font-display text-[24px] font-semibold mt-0.5">{selected.business_name}</h2>
                <p className="text-[13px] text-ajasipo-stone">
                  {selected.full_name} · {selected.email} {selected.phone ? `· ${selected.phone}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={c.drawer.close}
                className="w-8 h-8 rounded-full border border-ajasipo-line flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[12.5px] font-semibold mb-1.5">{c.drawer.statusLabel}</label>
                <select
                  value={draftStatus}
                  onChange={(e) => setDraftStatus(e.target.value as InquiryStatus)}
                  className="w-full h-10 px-3 rounded-xl border border-ajasipo-line-strong text-[14px]"
                >
                  {Object.entries(c.statuses).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[12.5px] font-semibold mb-1.5">{c.drawer.notesLabel}</label>
                <textarea
                  rows={3}
                  value={draftNotes}
                  onChange={(e) => setDraftNotes(e.target.value)}
                  placeholder={c.drawer.notesPlaceholder}
                  className="w-full p-3 rounded-xl border border-ajasipo-line-strong text-[14px]"
                />
              </div>

              <button
                type="button"
                onClick={handleSaveDrawer}
                disabled={saving}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-ajasipo-cobalt text-white text-[13.5px] font-medium"
              >
                {savedFlag ? <Check className="w-4 h-4" /> : null}
                {saving ? c.drawer.saving : savedFlag ? c.drawer.saved : c.drawer.saveBtn}
              </button>
            </div>

            {(loadingAudio || voiceNotes.length > 0) && (
              <div className="pt-4 border-t border-ajasipo-line space-y-2.5">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ajasipo-teal font-semibold">
                  <Volume2 className="w-3.5 h-3.5" />
                  Voice Recordings ({voiceNotes.length})
                </p>
                {loadingAudio ? (
                  <p className="text-[12.5px] text-ajasipo-muted">Loading audio…</p>
                ) : (
                  <div className="space-y-2.5">
                    {voiceNotes.map((note) => (
                      <div key={note.id} className="p-3 rounded-xl bg-ajasipo-teal-soft/50 border border-ajasipo-teal-border space-y-2">
                        <div className="flex items-center justify-between text-[11.5px] font-mono text-ajasipo-stone">
                          <span>{note.language.toUpperCase()} · {note.duration_sec}s</span>
                          <span>{Math.round(note.file_size_bytes / 1024)} KB</span>
                        </div>
                        {note.signedUrl ? (
                          <audio controls src={note.signedUrl} className="w-full h-9" preload="metadata" />
                        ) : (
                          <p className="text-[12px] text-red-700">Could not generate playback URL.</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="pt-4 border-t border-ajasipo-line space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ajasipo-muted">
                {c.drawer.rawAnswers}
              </p>
              <dl className="space-y-2 text-[13px]">
                {Object.entries(selected.answers ?? {})
                  .filter(([, v]) => (Array.isArray(v) ? v.length > 0 : Boolean(v)))
                  .map(([k, v]) => (
                    <div key={k} className="p-2.5 rounded-lg bg-ajasipo-paper">
                      <dt className="font-mono text-[11px] text-ajasipo-muted">{k}</dt>
                      <dd className="text-ajasipo-ink mt-0.5 break-words">
                        {Array.isArray(v) ? v.join(', ') : String(v)}
                      </dd>
                    </div>
                  ))}
              </dl>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
