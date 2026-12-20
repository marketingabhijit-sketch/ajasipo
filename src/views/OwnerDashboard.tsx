import React, { useState } from 'react';
import {
  ArrowRight,
  AlertTriangle,
  Clock,
  ClipboardCheck,
  Phone,
  CheckCircle2,
  Plus,
  Filter,
} from 'lucide-react';
import { useKaryo } from '../store/useKaryoStore';
import { useT } from '../i18n/translations';
import { formatINR, formatINRCompact, pct, calcPOTotals } from '../lib/format';
import { Badge, Button } from '../components/ui';

export const OwnerDashboard: React.FC = () => {
  const {
    language,
    projects,
    vendors,
    dispatches,
    invoices,
    payments,
    getPortfolioFinancials,
    getProjectFinancials,
    getInvoiceBalance,
    navigate,
    approvePO,
    setQuickModal,
    settings,
  } = useKaryo();
  const t = useT(language);
  const [activityTab, setActivityTab] = useState<'transactions' | 'dispatches'>('transactions');
  const [selectedProjFilter, setSelectedProjFilter] = useState<string>('all');

  const pf = getPortfolioFinancials();
  const filteredProjects = selectedProjFilter === 'all' ? projects : projects.filter((p) => p.id === selectedProjFilter);

  const visibleBudget = filteredProjects.reduce((s, p) => s + getProjectFinancials(p.id).budget, 0);
  const visibleCommitted = filteredProjects.reduce((s, p) => s + getProjectFinancials(p.id).committed, 0);
  const visibleVerified = filteredProjects.reduce((s, p) => s + getProjectFinancials(p.id).verified, 0);
  const visiblePaid = filteredProjects.reduce((s, p) => s + getProjectFinancials(p.id).paidGross, 0);
  const visibleUncommitted = Math.max(0, visibleBudget - visibleCommitted);

  const upcomingInvoices = invoices
    .map((inv) => ({ inv, bal: getInvoiceBalance(inv.id) }))
    .filter(({ inv, bal }) => bal.balance > 0 && inv.matchStatus === 'Verified')
    .sort((a, b) => a.inv.dueDate.localeCompare(b.inv.dueDate))
    .slice(0, 4);

  const delayedDispatch = dispatches.find((d) => Boolean(d.delayedNote));
  const shortageInvoice = invoices.find((i) => i.matchStatus === 'Discrepancy');

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-karyo-ink">{t('navOverview')}</h2>
            <Badge tone="neutral">
              {projects.length} Active Projects · {settings.financialYear}
            </Badge>
          </div>
          <p className="text-[13px] text-karyo-ink-secondary mt-0.5">
            Real-time financial control across {settings.companyName}. Every figure reconciled live.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="relative flex items-center">
            <Filter className="w-3.5 h-3.5 text-karyo-ink-muted absolute left-2.5 pointer-events-none" />
            <select
              value={selectedProjFilter}
              onChange={(e) => setSelectedProjFilter(e.target.value)}
              aria-label="Filter dashboard by project"
              className="h-9 pl-8 pr-7 rounded-[8px] bg-white border border-karyo-border text-[13px] font-medium text-karyo-ink focus:outline-none focus:border-karyo-accent"
            >
              <option value="all">All Projects ({projects.length})</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <Button variant="primary" size="md" onClick={() => setQuickModal('new-po')}>
            <Plus className="w-4 h-4" />
            New PO
          </Button>
        </div>
      </div>

      {/* Unified 4-Pillar Financial Equation Bar */}
      <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-karyo-border">
          {[
            {
              label: t('approvedBudget'),
              value: visibleBudget,
              sub: `${formatINRCompact(visibleUncommitted)} uncommitted headroom`,
              swatch: 'bg-finance-budget',
              accent: 'text-karyo-ink',
            },
            {
              label: t('poCommitted'),
              value: visibleCommitted,
              sub: `${pct(visibleCommitted, visibleBudget)}% of approved budget`,
              swatch: 'bg-finance-committed',
              accent: 'text-karyo-accent-text',
            },
            {
              label: t('verifiedExpenses'),
              value: visibleVerified,
              sub: `${pct(visibleVerified, visibleBudget)}% 3-way matched`,
              swatch: 'bg-finance-verified',
              accent: 'text-karyo-ink',
            },
            {
              label: t('paidOut'),
              value: visiblePaid,
              sub: `${pct(visiblePaid, visibleVerified)}% of verified settled`,
              swatch: 'bg-finance-paid',
              accent: 'text-status-success-text',
            },
          ].map((pillar) => (
            <div key={pillar.label} className="p-4 lg:p-5">
              <div className="flex items-center gap-2 text-[12px] font-medium text-karyo-ink-secondary">
                <span className={`w-2.5 h-2.5 rounded-[3px] shrink-0 ${pillar.swatch}`} />
                {pillar.label}
              </div>
              <p className={`text-[24px] lg:text-[26px] font-semibold tracking-[-0.025em] mt-2 tnum ${pillar.accent}`}>
                {formatINR(pillar.value)}
              </p>
              <p className="text-[12px] text-karyo-ink-muted mt-1 tnum">{pillar.sub}</p>
            </div>
          ))}
        </div>

        <div className="px-5 py-3 bg-karyo-rail border-t border-karyo-border flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-finance-budget/70 overflow-hidden flex">
            <div className="h-full bg-finance-paid transition-all duration-300" style={{ width: `${pct(visiblePaid, visibleBudget)}%` }} />
            <div className="h-full bg-finance-verified transition-all duration-300" style={{ width: `${pct(Math.max(0, visibleVerified - visiblePaid), visibleBudget)}%` }} />
            <div className="h-full bg-finance-committed transition-all duration-300" style={{ width: `${pct(Math.max(0, visibleCommitted - visibleVerified), visibleBudget)}%` }} />
          </div>
          <div className="flex items-center gap-4 text-[11px] font-medium text-karyo-ink-secondary shrink-0">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-finance-paid" />Paid</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-finance-verified" />Unpaid Verified</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-finance-committed" />Committed</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-finance-budget" />Uncommitted</span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => navigate('procurement')}
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white border border-karyo-border hover:border-karyo-border-strong text-left transition-colors"
        >
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-karyo-ink-secondary">{t('pendingApprovals')}</p>
            <p className="text-[16px] font-semibold text-karyo-ink tnum mt-0.5">
              {pf.pendingPOs.length} POs · {formatINRCompact(pf.pendingPOs.reduce((s, p) => s + calcPOTotals(p.lines).total, 0))}
            </p>
          </div>
          <Badge tone={pf.pendingPOs.length > 0 ? 'warning' : 'success'}>
            {pf.pendingPOs.length > 0 ? 'Review' : 'Clear'}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => navigate('finance')}
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white border border-karyo-border hover:border-karyo-border-strong text-left transition-colors"
        >
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-karyo-ink-secondary">{t('overduePayables')}</p>
            <p className="text-[16px] font-semibold text-status-danger-text tnum mt-0.5">
              {formatINR(pf.overdueAmount)}
            </p>
          </div>
          <Badge tone={pf.overdueCount > 0 ? 'danger' : 'success'}>
            {pf.overdueCount > 0 ? `${pf.overdueCount} Overdue` : 'None'}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => navigate('dispatch')}
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white border border-karyo-border hover:border-karyo-border-strong text-left transition-colors"
        >
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-karyo-ink-secondary">Active Shipments & Flags</p>
            <p className="text-[16px] font-semibold text-karyo-ink tnum mt-0.5">
              {pf.inTransitCount} Active · {pf.discrepancyCount} Discrepancy
            </p>
          </div>
          <Badge tone="info">Track</Badge>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-8 space-y-5">
          <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-karyo-border flex items-center justify-between gap-2">
              <div>
                <h3 className="text-[15px] font-semibold text-karyo-ink">Project Financial Health</h3>
                <p className="text-[12px] text-karyo-ink-muted">
                  All {filteredProjects.length} active projects · Paid / Verified / Committed vs. Budget
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('projects')}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-karyo-accent hover:underline"
              >
                All Projects
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="divide-y divide-karyo-border">
              {filteredProjects.map((proj) => {
                const fin = getProjectFinancials(proj.id);
                const statusTone =
                  proj.status === 'On Track' ? 'success' : proj.status === 'Budget Watch' ? 'warning' : 'danger';
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => navigate('project-detail', { projectId: proj.id })}
                    className="w-full px-5 py-3.5 text-left hover:bg-karyo-canvas/80 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[13px] font-semibold text-karyo-ink truncate">{proj.name}</span>
                        <span className="hidden sm:inline text-[12px] text-karyo-ink-muted truncate">· {proj.district}</span>
                        <Badge tone={statusTone} dot className="hidden md:inline-flex">
                          {proj.status}
                        </Badge>
                      </div>
                      <span className="text-[12px] font-medium text-karyo-ink-secondary tnum shrink-0">
                        <strong className="text-karyo-ink">{formatINRCompact(fin.committed)}</strong> / {formatINRCompact(fin.budget)} ({pct(fin.committed, fin.budget)}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-finance-budget/60 overflow-hidden flex">
                      <div className="h-full bg-finance-paid" style={{ width: `${pct(fin.paidGross, fin.budget)}%` }} />
                      <div className="h-full bg-finance-verified" style={{ width: `${pct(Math.max(0, fin.verified - fin.paidGross), fin.budget)}%` }} />
                      <div className="h-full bg-finance-committed" style={{ width: `${pct(Math.max(0, fin.committed - fin.verified), fin.budget)}%` }} />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
            <div className="px-5 py-3 border-b border-karyo-border flex items-center justify-between gap-3">
              <div className="inline-flex p-0.5 rounded-lg bg-karyo-canvas border border-karyo-border">
                <button
                  type="button"
                  onClick={() => setActivityTab('transactions')}
                  className={`px-3 py-1 rounded-[6px] text-[12px] font-medium transition-colors ${
                    activityTab === 'transactions' ? 'bg-white text-karyo-ink border border-karyo-border' : 'text-karyo-ink-secondary'
                  }`}
                >
                  Recent Transactions
                </button>
                <button
                  type="button"
                  onClick={() => setActivityTab('dispatches')}
                  className={`px-3 py-1 rounded-[6px] text-[12px] font-medium transition-colors ${
                    activityTab === 'dispatches' ? 'bg-white text-karyo-ink border border-karyo-border' : 'text-karyo-ink-secondary'
                  }`}
                >
                  Recent Dispatches
                </button>
              </div>
              <button
                type="button"
                onClick={() => navigate(activityTab === 'transactions' ? 'finance' : 'dispatch')}
                className="text-[12px] font-medium text-karyo-accent hover:underline"
              >
                View all
              </button>
            </div>

            {activityTab === 'transactions' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-karyo-rail border-b border-karyo-border text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                      <th className="px-5 py-2.5 whitespace-nowrap">Reference</th>
                      <th className="px-4 py-2.5">Vendor & Project</th>
                      <th className="px-4 py-2.5 text-right whitespace-nowrap">Amount</th>
                      <th className="px-5 py-2.5 text-right whitespace-nowrap">Type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-karyo-border text-[13px]">
                    {payments.slice(0, 3).map((pay) => {
                      const v = vendors.find((x) => x.id === pay.vendorId);
                      const p = projects.find((x) => x.id === pay.projectId);
                      return (
                        <tr key={pay.id} className="hover:bg-karyo-canvas/60">
                          <td className="px-5 py-3 font-mono text-[12px] text-karyo-ink whitespace-nowrap">{pay.utr}</td>
                          <td className="px-4 py-3">
                            <p className="font-medium text-karyo-ink">{v?.name}</p>
                            <p className="text-[12px] text-karyo-ink-muted">{p?.name} · {pay.date}</p>
                          </td>
                          <td className="px-4 py-3 text-right font-semibold text-karyo-ink tnum whitespace-nowrap">
                            {formatINR(pay.grossApplied)}
                          </td>
                          <td className="px-5 py-3 text-right whitespace-nowrap">
                            <Badge tone="success">Payment Made</Badge>
                          </td>
                        </tr>
                      );
                    })}
                    {invoices.slice(0, 2).map((inv) => {
                      const v = vendors.find((x) => x.id === inv.vendorId);
                      const p = projects.find((x) => x.id === inv.projectId);
                      return (
                        <tr key={inv.id} className="hover:bg-karyo-canvas/60">
                          <td className="px-5 py-3 font-mono text-[12px] text-karyo-ink whitespace-nowrap">{inv.invoiceNumber}</td>
                          <td className="px-4 py-3">
                            <p className="font-medium text-karyo-ink">{v?.name}</p>
                            <p className="text-[12px] text-karyo-ink-muted">{p?.name} · {inv.issueDate}</p>
                          </td>
                          <td className="px-4 py-3 text-right font-semibold text-karyo-ink tnum whitespace-nowrap">
                            {formatINR(inv.totalAmount)}
                          </td>
                          <td className="px-5 py-3 text-right whitespace-nowrap">
                            <Badge tone={inv.matchStatus === 'Verified' ? 'info' : 'warning'}>
                              {inv.matchStatus === 'Verified' ? 'Verified Bill' : inv.matchStatus}
                            </Badge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="divide-y divide-karyo-border">
                {dispatches.map((d) => {
                  const p = projects.find((x) => x.id === d.projectId);
                  const tone = d.stage === 'Verified' ? 'success' : d.stage === 'Arrived at Site' ? 'info' : 'warning';
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => navigate('dispatch', { entityId: d.id })}
                      className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-karyo-canvas/60"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[12px] font-medium text-karyo-ink">{d.vehicleNumber}</span>
                          <span className="text-[12px] text-karyo-ink-muted">· {d.materialSummary}</span>
                        </div>
                        <p className="text-[12px] text-karyo-ink-secondary mt-0.5 truncate">
                          {p?.name} · Driver: {d.driverName} · {d.eta}
                        </p>
                      </div>
                      <Badge tone={tone}>{d.stage}</Badge>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        <div className="xl:col-span-4 space-y-5">
          <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
            <div className="px-4 py-3.5 border-b border-karyo-border flex items-center justify-between">
              <h3 className="text-[14px] font-semibold text-karyo-ink">Needs Action</h3>
              <Badge tone="danger">
                {pf.pendingPOs.length + (shortageInvoice ? 1 : 0) + (delayedDispatch ? 1 : 0)} Open
              </Badge>
            </div>
            <div className="divide-y divide-karyo-border">
              {pf.pendingPOs.slice(0, 2).map((po) => {
                const p = projects.find((x) => x.id === po.projectId);
                return (
                  <div key={po.id} className="p-4 flex items-start gap-3">
                    <ClipboardCheck className="w-4 h-4 text-status-warning shrink-0 mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold text-karyo-ink">{po.poNumber} awaiting approval</p>
                      <p className="text-[12px] text-karyo-ink-secondary mt-0.5">
                        {p?.name} · <span className="tnum font-medium">{formatINR(calcPOTotals(po.lines).total)}</span>
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Button variant="primary" size="sm" onClick={() => approvePO(po.id)}>
                          Approve
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => navigate('procurement', { entityId: po.id })}>
                          Inspect
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {shortageInvoice && (
                <div className="p-4 flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-status-danger shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-karyo-ink">Challan #CH-884 Shortage</p>
                    <p className="text-[12px] text-karyo-ink-secondary mt-0.5">
                      Jorhat Medical · 42 bags cement short on {shortageInvoice.invoiceNumber}
                    </p>
                    <Button variant="secondary" size="sm" className="mt-2" onClick={() => navigate('finance', { entityId: shortageInvoice.id })}>
                      Review & Debit Note
                    </Button>
                  </div>
                </div>
              )}

              {delayedDispatch && (
                <div className="p-4 flex items-start gap-3">
                  <Clock className="w-4 h-4 text-status-warning shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-karyo-ink">{delayedDispatch.vehicleNumber} Delayed</p>
                    <p className="text-[12px] text-karyo-ink-secondary mt-0.5">{delayedDispatch.delayedNote}</p>
                    <a
                      href={`tel:${delayedDispatch.driverPhone}`}
                      className="inline-flex items-center gap-1.5 mt-2 text-[12px] font-medium text-karyo-accent hover:underline"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Call {delayedDispatch.driverName}
                    </a>
                  </div>
                </div>
              )}

              {pf.pendingPOs.length === 0 && !shortageInvoice && !delayedDispatch && (
                <div className="p-6 text-center text-[13px] text-karyo-ink-secondary flex flex-col items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-status-success" />
                  All approvals and discrepancies resolved!
                </div>
              )}
            </div>
          </section>

          <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
            <div className="px-4 py-3.5 border-b border-karyo-border flex items-center justify-between">
              <h3 className="text-[14px] font-semibold text-karyo-ink">Upcoming Cash Outflows</h3>
              <button type="button" onClick={() => navigate('finance')} className="text-[12px] font-medium text-karyo-accent hover:underline">
                Ledger
              </button>
            </div>
            <div className="divide-y divide-karyo-border">
              {upcomingInvoices.map(({ inv, bal }) => {
                const v = vendors.find((x) => x.id === inv.vendorId);
                return (
                  <div key={inv.id} className="px-4 py-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-karyo-ink truncate">{v?.name}</p>
                      <p className={`text-[11px] mt-0.5 tnum ${bal.isOverdue ? 'text-status-danger-text font-medium' : 'text-karyo-ink-muted'}`}>
                        {bal.isOverdue ? `Overdue ${bal.daysOverdue}d` : `Due ${inv.dueDate}`} · {inv.invoiceNumber}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[13px] font-semibold text-karyo-ink tnum">{formatINR(bal.balance)}</p>
                      <button type="button" onClick={() => setQuickModal('record-payment')} className="text-[11px] font-medium text-karyo-accent hover:underline">
                        Pay now
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
