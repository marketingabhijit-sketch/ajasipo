import React, { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  ClipboardList,
  Truck,
  Receipt,
  Building2,
  Files,
  History,
  LayoutGrid,
} from 'lucide-react';
import { useKaryo } from '../store/useKaryoStore';
import { calcPOTotals, formatINR, formatINRCompact, pct } from '../lib/format';
import { Badge, Button, EmptyState } from '../components/ui';

type TabId = 'overview' | 'pos' | 'dispatches' | 'expenses' | 'vendors' | 'documents' | 'activity';

export const ProjectDetails: React.FC = () => {
  const {
    selectedProjectId,
    projects,
    vendors,
    purchaseOrders,
    dispatches,
    invoices,
    documents,
    auditLog,
    getProjectFinancials,
    getInvoiceBalance,
    navigate,
    setQuickModal,
  } = useKaryo();
  const [tab, setTab] = useState<TabId>('overview');

  const proj = projects.find((p) => p.id === selectedProjectId) ?? projects[0];
  const fin = getProjectFinancials(proj.id);

  const projPOs = purchaseOrders.filter((po) => po.projectId === proj.id);
  const projDispatches = dispatches.filter((d) => d.projectId === proj.id);
  const projInvoices = invoices.filter((i) => i.projectId === proj.id);
  const projDocs = documents.filter((d) => d.projectId === proj.id);
  const linkedVendorIds = new Set([...projPOs.map((p) => p.vendorId), ...projInvoices.map((i) => i.vendorId)]);
  const projVendors = vendors.filter((v) => linkedVendorIds.has(v.id));

  const projectPayables = projInvoices
    .map((inv) => ({ inv, bal: getInvoiceBalance(inv.id) }))
    .filter(({ bal }) => bal.balance > 0);
  const totalProjectPayables = projectPayables.reduce((s, x) => s + x.bal.balance, 0);

  const tabs: { id: TabId; label: string; count?: number; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'pos', label: 'Purchase Orders', count: projPOs.length, icon: ClipboardList },
    { id: 'dispatches', label: 'Dispatches', count: projDispatches.length, icon: Truck },
    { id: 'expenses', label: 'Expenses', count: projInvoices.length, icon: Receipt },
    { id: 'vendors', label: 'Vendors', count: projVendors.length, icon: Building2 },
    { id: 'documents', label: 'Documents', count: projDocs.length, icon: Files },
    { id: 'activity', label: 'Activity', icon: History },
  ];

  const statusTone = proj.status === 'On Track' ? 'success' : proj.status === 'Budget Watch' ? 'warning' : 'danger';

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => navigate('projects')}
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-karyo-ink-secondary hover:text-karyo-ink w-fit"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          All Projects
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-karyo-ink">{proj.name}</h2>
              <Badge tone={statusTone} dot>{proj.status}</Badge>
            </div>
            <p className="text-[13px] text-karyo-ink-secondary mt-0.5">
              {proj.location} · Client: {proj.client} · PM: {proj.pmName} · <span className="font-mono text-[12px]">{proj.contractRef}</span>
            </p>
          </div>
          <Button variant="primary" onClick={() => setQuickModal('new-po')}>
            <Plus className="w-4 h-4" />
            Create Project PO
          </Button>
        </div>

        <div className="flex items-center gap-1 border-b border-karyo-border overflow-x-auto">
          {tabs.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2.5 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap ${
                  active ? 'border-karyo-accent text-karyo-ink' : 'border-transparent text-karyo-ink-secondary hover:text-karyo-ink'
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
                {item.label}
                {item.count !== undefined && (
                  <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-karyo-surface-muted text-karyo-ink-muted tnum">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'overview' && (
        <div className="space-y-5">
          <div className="bg-white border border-karyo-border rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-karyo-border">
            <div className="p-4">
              <p className="text-[12px] font-medium text-karyo-ink-secondary">Approved Budget</p>
              <p className="text-[22px] font-semibold text-karyo-ink tnum mt-1">{formatINR(fin.budget)}</p>
              <p className="text-[11px] text-karyo-ink-muted mt-0.5 font-mono">{proj.contractRef}</p>
            </div>
            <div className="p-4">
              <p className="text-[12px] font-medium text-karyo-ink-secondary">PO Commitments</p>
              <p className="text-[22px] font-semibold text-karyo-accent-text tnum mt-1">{formatINR(fin.committed)}</p>
              <p className="text-[11px] text-karyo-ink-muted mt-0.5 tnum">{pct(fin.committed, fin.budget)}% of budget</p>
            </div>
            <div className="p-4">
              <p className="text-[12px] font-medium text-karyo-ink-secondary">Verified Expenses</p>
              <p className="text-[22px] font-semibold text-karyo-ink tnum mt-1">{formatINR(fin.verified)}</p>
              <p className="text-[11px] text-karyo-ink-muted mt-0.5 tnum">{formatINRCompact(fin.paidGross)} paid out</p>
            </div>
            <div className="p-4">
              <p className="text-[12px] font-medium text-karyo-ink-secondary">Remaining Uncommitted</p>
              <p className="text-[22px] font-semibold text-status-success-text tnum mt-1">{formatINR(fin.uncommitted)}</p>
              <p className="text-[11px] text-karyo-ink-muted mt-0.5">Budget − Committed POs</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <section className="lg:col-span-7 bg-white border border-karyo-border rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[15px] font-semibold text-karyo-ink">Budget by Cost Head</h3>
                <span className="text-[12px] text-karyo-ink-muted">Target: {proj.targetDate}</span>
              </div>
              <div className="space-y-4">
                {proj.costHeads.map((ch) => {
                  const committedHead = projPOs
                    .filter((po) => po.approvalStatus === 'Approved')
                    .flatMap((po) => po.lines)
                    .filter((l) => l.costHeadId === ch.id)
                    .reduce((s, l) => s + l.qty * l.rate * (1 + l.gstRate / 100), 0);
                  const ratio = pct(committedHead, ch.allocated);
                  return (
                    <div key={ch.id}>
                      <div className="flex items-center justify-between text-[13px] mb-1.5">
                        <span className="font-medium text-karyo-ink">{ch.name}</span>
                        <span className="tnum text-karyo-ink-secondary">
                          <strong className="text-karyo-ink">{formatINRCompact(committedHead)}</strong> / {formatINRCompact(ch.allocated)} ({ratio}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-karyo-surface-muted overflow-hidden">
                        <div className="h-full rounded-full bg-karyo-accent" style={{ width: `${ratio}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="lg:col-span-5 bg-white border border-karyo-border rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-karyo-border flex items-center justify-between">
                <h3 className="text-[14px] font-semibold text-karyo-ink">Project-Scoped Payables</h3>
                <Badge tone={totalProjectPayables > 0 ? 'warning' : 'success'}>
                  {formatINRCompact(totalProjectPayables)} Due
                </Badge>
              </div>
              {projectPayables.length === 0 ? (
                <EmptyState icon={<Receipt className="w-5 h-5" />} title="No open payables" description="All verified bills for this project are settled." />
              ) : (
                <div className="divide-y divide-karyo-border">
                  {projectPayables.map(({ inv, bal }) => {
                    const v = vendors.find((x) => x.id === inv.vendorId);
                    return (
                      <button
                        key={inv.id}
                        type="button"
                        onClick={() => navigate('finance', { entityId: inv.id })}
                        className="w-full px-5 py-3.5 flex items-center justify-between gap-2 text-left hover:bg-karyo-canvas/60"
                      >
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-karyo-ink truncate">{v?.name}</p>
                          <p className={`text-[12px] ${bal.isOverdue ? 'text-status-danger-text font-medium' : 'text-karyo-ink-muted'}`}>
                            {inv.invoiceNumber} · {bal.isOverdue ? `Overdue ${bal.daysOverdue}d` : `Due ${inv.dueDate}`}
                          </p>
                        </div>
                        <span className="text-[13px] font-semibold text-karyo-ink tnum shrink-0">{formatINR(bal.balance)}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {tab === 'pos' && (
        <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
          {projPOs.length === 0 ? (
            <EmptyState icon={<ClipboardList className="w-5 h-5" />} title="No POs issued" description="Create the first purchase order for this project." action={<Button variant="primary" size="sm" onClick={() => setQuickModal('new-po')}>Create PO</Button>} />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-karyo-rail border-b border-karyo-border text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                  <tr>
                    <th className="px-5 py-3">PO #</th>
                    <th className="px-4 py-3">Vendor & Items</th>
                    <th className="px-4 py-3 text-right">Total (incl. GST)</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-karyo-border text-[13px]">
                  {projPOs.map((po) => {
                    const v = vendors.find((x) => x.id === po.vendorId);
                    return (
                      <tr key={po.id} className="hover:bg-karyo-canvas/60">
                        <td className="px-5 py-3.5 font-mono text-[12px] font-medium text-karyo-ink whitespace-nowrap">{po.poNumber}</td>
                        <td className="px-4 py-3.5">
                          <p className="font-medium text-karyo-ink">{v?.name}</p>
                          <p className="text-[12px] text-karyo-ink-muted">{po.lines.map((l) => `${l.qty} ${l.unit} ${l.description}`).join(', ')}</p>
                        </td>
                        <td className="px-4 py-3.5 text-right font-semibold tnum">{formatINR(calcPOTotals(po.lines).total)}</td>
                        <td className="px-4 py-3.5">
                          <Badge tone={po.approvalStatus === 'Approved' ? 'success' : po.approvalStatus === 'Pending Approval' ? 'warning' : 'neutral'}>
                            {po.approvalStatus}
                          </Badge>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Button variant="ghost" size="sm" onClick={() => navigate('procurement', { entityId: po.id })}>Inspect</Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {tab === 'dispatches' && (
        <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
          {projDispatches.length === 0 ? (
            <EmptyState icon={<Truck className="w-5 h-5" />} title="No dispatches linked" description="Shipments scheduled against this project's POs will appear here." />
          ) : (
            <div className="divide-y divide-karyo-border">
              {projDispatches.map((d) => (
                <div key={d.id} className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-karyo-canvas/60">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[12px] font-semibold text-karyo-ink">{d.vehicleNumber}</span>
                      <Badge tone={d.stage === 'Verified' ? 'success' : d.stage === 'Arrived at Site' ? 'info' : 'warning'}>{d.stage}</Badge>
                    </div>
                    <p className="text-[13px] font-medium text-karyo-ink mt-1">{d.materialSummary}</p>
                    <p className="text-[12px] text-karyo-ink-muted">Driver: {d.driverName} · {d.driverPhone} · {d.eta}</p>
                  </div>
                  <Button variant="secondary" size="sm" onClick={() => navigate('dispatch', { entityId: d.id })}>Track</Button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {tab === 'expenses' && (
        <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
          {projInvoices.length === 0 ? (
            <EmptyState icon={<Receipt className="w-5 h-5" />} title="No bills recorded yet" description="Invoices linked to this project's POs will appear here for 3-way match." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-karyo-rail border-b border-karyo-border text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                  <tr>
                    <th className="px-5 py-3">Invoice</th>
                    <th className="px-4 py-3">Vendor</th>
                    <th className="px-4 py-3 text-right">Amount</th>
                    <th className="px-4 py-3 text-right">Balance</th>
                    <th className="px-5 py-3">3-Way Match</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-karyo-border text-[13px]">
                  {projInvoices.map((inv) => {
                    const v = vendors.find((x) => x.id === inv.vendorId);
                    const bal = getInvoiceBalance(inv.id);
                    return (
                      <tr key={inv.id} onClick={() => navigate('finance', { entityId: inv.id })} className="hover:bg-karyo-canvas/60 cursor-pointer">
                        <td className="px-5 py-3.5 font-mono text-[12px] text-karyo-ink">{inv.invoiceNumber}</td>
                        <td className="px-4 py-3.5 font-medium text-karyo-ink">{v?.name}</td>
                        <td className="px-4 py-3.5 text-right tnum">{formatINR(inv.totalAmount)}</td>
                        <td className="px-4 py-3.5 text-right tnum font-semibold">{formatINR(bal.balance)}</td>
                        <td className="px-5 py-3.5">
                          <Badge tone={inv.matchStatus === 'Verified' ? 'success' : inv.matchStatus === 'Discrepancy' ? 'danger' : 'warning'}>{inv.matchStatus}</Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {tab === 'vendors' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projVendors.length === 0 ? (
            <div className="md:col-span-2 bg-white border border-karyo-border rounded-xl">
              <EmptyState icon={<Building2 className="w-5 h-5" />} title="No vendors engaged yet" description="Vendors appear automatically when POs or invoices are linked to this project." />
            </div>
          ) : (
            projVendors.map((v) => (
              <div key={v.id} className="bg-white border border-karyo-border rounded-xl p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[14px] font-semibold text-karyo-ink">{v.name}</p>
                  <p className="text-[12px] text-karyo-ink-muted">{v.category} · {v.contactPerson} · {v.phone}</p>
                  <p className="text-[11px] font-mono text-karyo-ink-muted mt-1">{v.gstin}</p>
                </div>
                <Button variant="secondary" size="sm" onClick={() => navigate('vendors', { entityId: v.id })}>Profile</Button>
              </div>
            ))
          )}
        </section>
      )}

      {tab === 'documents' && (
        <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
          {projDocs.length === 0 ? (
            <EmptyState icon={<Files className="w-5 h-5" />} title="No documents uploaded" description="Challans, invoices, POs, and receipts linked to this project live here." action={<Button variant="secondary" size="sm" onClick={() => setQuickModal('upload-doc')}>Upload Document</Button>} />
          ) : (
            <div className="divide-y divide-karyo-border">
              {projDocs.map((doc) => (
                <div key={doc.id} className="px-5 py-3.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[13px] font-semibold text-karyo-ink">{doc.title}</p>
                    <p className="text-[12px] text-karyo-ink-muted">{doc.type} · Uploaded by {doc.uploadedBy} · {doc.uploadedAt}</p>
                  </div>
                  <Badge tone={doc.status === 'Shortage Flag' ? 'danger' : doc.status === 'Verified' || doc.status === 'Settled' ? 'success' : 'warning'}>{doc.status}</Badge>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {tab === 'activity' && (() => {
        const matchTokens = [
          proj.name,
          proj.code,
          ...projPOs.map((p) => p.poNumber),
          ...projDispatches.map((d) => d.dispatchNumber),
          ...projDispatches.map((d) => d.vehicleNumber),
          ...projInvoices.map((i) => i.invoiceNumber),
          ...projDocs.map((d) => d.docNumber),
        ].filter(Boolean).map((t) => t.toLowerCase());
        const scopedAudit = auditLog.filter((a) =>
          matchTokens.some((tok) => `${a.entity} ${a.action}`.toLowerCase().includes(tok))
        );
        return (
          <section className="bg-white border border-karyo-border rounded-xl p-5">
            <h3 className="text-[14px] font-semibold text-karyo-ink mb-4">Project Audit & Activity Feed ({scopedAudit.length})</h3>
            {scopedAudit.length === 0 ? (
              <EmptyState icon={<History className="w-5 h-5" />} title="No activity recorded for this project yet" description="PO approvals, dispatches, challan verifications, and payments scoped to this project will appear here." />
            ) : (
              <div className="space-y-4 border-l-2 border-karyo-border pl-4 ml-1">
                {scopedAudit.map((a) => (
                  <div key={a.id} className="relative">
                    <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-karyo-accent ring-4 ring-white" />
                    <p className="text-[13px] font-medium text-karyo-ink">
                      {a.action} <span className="font-mono text-[12px] text-karyo-ink-secondary">· {a.entity}</span>
                    </p>
                    <p className="text-[12px] text-karyo-ink-muted">{a.actor} ({a.role}) · {a.timestamp}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })()}
    </div>
  );
};
