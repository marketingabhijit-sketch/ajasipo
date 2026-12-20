import React, { useMemo, useState, useEffect } from 'react';
import {
  Search,
  Plus,
  Trash2,
  Download,
  Share2,
  CheckCircle2,
  AlertTriangle,
  ClipboardList,
  Paperclip,
} from 'lucide-react';
import { useKaryo } from '../store/useKaryoStore';
import { calcPOTotals, formatINR, formatINRCompact } from '../lib/format';
import { Badge, Button, Drawer, EmptyState, Modal, inputCls, labelCls } from '../components/ui';
import { POLineItem, PurchaseOrder } from '../types';

export const ProcurementView: React.FC<{ forceCreateModal?: boolean; onModalClosed?: () => void }> = ({
  forceCreateModal = false,
  onModalClosed,
}) => {
  const {
    purchaseOrders,
    projects,
    vendors,
    dispatches,
    invoices,
    selectedEntityId,
    approvePO,
    rejectPO,
    createPO,
    getProjectFinancials,
    pushToast,
    navigate,
    settings,
  } = useKaryo();

  const [statusTab, setStatusTab] = useState<'all' | PurchaseOrder['approvalStatus']>('all');
  const [search, setSearch] = useState('');
  const [detailId, setDetailId] = useState<string | null>(selectedEntityId);
  const [createOpen, setCreateOpen] = useState(forceCreateModal);

  useEffect(() => {
    if (forceCreateModal) setCreateOpen(true);
  }, [forceCreateModal]);

  useEffect(() => {
    if (selectedEntityId && purchaseOrders.some((p) => p.id === selectedEntityId)) {
      setDetailId(selectedEntityId);
    }
  }, [selectedEntityId, purchaseOrders]);

  // Multi-Line PO Builder State
  const [projectId, setProjectId] = useState(projects[0].id);
  const [vendorId, setVendorId] = useState(vendors[0].id);
  const [deliveryDate, setDeliveryDate] = useState('2026-12-28');
  const [deliveryLocation, setDeliveryLocation] = useState(projects[0].location);
  const [milestones, setMilestones] = useState('100% within 15 days of verified challan');
  const [terms, setTerms] = useState('Mill test certificate & weighbridge slip required.');
  const [attachment, setAttachment] = useState('');
  const [lines, setLines] = useState<POLineItem[]>([
    {
      id: 'nl-1',
      description: vendors[0].rateCard[0]?.itemName ?? '',
      costHeadId: projects[0].costHeads[0]?.id ?? '',
      qty: 10,
      unit: vendors[0].rateCard[0]?.unit ?? 'MT',
      rate: vendors[0].rateCard[0]?.rate ?? 64500,
      gstRate: vendors[0].rateCard[0]?.gstRate ?? 18,
    },
  ]);

  const activeVendor = vendors.find((v) => v.id === vendorId) ?? vendors[0];
  const activeProject = projects.find((p) => p.id === projectId) ?? projects[0];
  const activeProjFin = getProjectFinancials(projectId);
  const liveTotals = calcPOTotals(lines);
  const overBudget = liveTotals.total > activeProjFin.uncommitted;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return purchaseOrders.filter((po) => {
      if (statusTab !== 'all' && po.approvalStatus !== statusTab) return false;
      const v = vendors.find((x) => x.id === po.vendorId)?.name ?? '';
      const p = projects.find((x) => x.id === po.projectId)?.name ?? '';
      if (q && !`${po.poNumber} ${v} ${p} ${po.lines.map((l) => l.description).join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [purchaseOrders, statusTab, search, vendors, projects]);

  const selectedPO = purchaseOrders.find((p) => p.id === detailId) ?? null;

  const closeCreate = () => {
    setCreateOpen(false);
    onModalClosed?.();
  };

  const addLine = () => {
    setLines((prev) => [
      ...prev,
      { id: `nl-${Date.now()}`, description: '', costHeadId: activeProject.costHeads[0]?.id ?? '', qty: 1, unit: 'MT', rate: 0, gstRate: 18 },
    ]);
  };

  const submitPO = (status: 'Draft' | 'Pending Approval') => {
    const needsApproval = liveTotals.total > settings.approvalThreshold;
    createPO({
      projectId,
      vendorId,
      orderDate: '2026-12-19',
      expectedDeliveryDate: deliveryDate,
      deliveryLocation,
      paymentMilestones: milestones,
      terms,
      attachmentName: attachment || undefined,
      lines: lines.filter((l) => l.description.trim() && l.qty > 0),
      approvalStatus: status === 'Draft' ? 'Draft' : needsApproval ? 'Pending Approval' : 'Approved',
    });
    closeCreate();
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-karyo-ink">Procurement & Purchase Orders</h2>
          <p className="text-[13px] text-karyo-ink-secondary mt-0.5">
            Multi-line POs with live GST, budget-headroom guardrails, approval threshold ({formatINRCompact(settings.approvalThreshold)}), and WhatsApp sharing.
          </p>
        </div>
        <Button variant="primary" onClick={() => setCreateOpen(true)}>
          <Plus className="w-4 h-4" />
          Create Purchase Order
        </Button>
      </div>

      {/* Status Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="inline-flex p-0.5 rounded-lg bg-white border border-karyo-border overflow-x-auto">
          {(['all', 'Pending Approval', 'Approved', 'Draft', 'Rejected'] as const).map((st) => {
            const count = st === 'all' ? purchaseOrders.length : purchaseOrders.filter((p) => p.approvalStatus === st).length;
            const active = statusTab === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusTab(st)}
                className={`px-3 py-1.5 rounded-[6px] text-[12px] font-medium whitespace-nowrap transition-colors ${
                  active ? 'bg-karyo-obsidian text-white' : 'text-karyo-ink-secondary hover:text-karyo-ink'
                }`}
              >
                {st === 'all' ? 'All' : st} <span className={active ? 'text-slate-300' : 'text-karyo-ink-muted'}>({count})</span>
              </button>
            );
          })}
        </div>
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-karyo-ink-muted absolute left-3 top-2.5" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search PO #, vendor, item…" className={`${inputCls} pl-9`} />
        </div>
      </div>

      {/* PO Table */}
      <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            icon={<ClipboardList className="w-5 h-5" />}
            title="No purchase orders found"
            description="Adjust filters or create a new multi-line purchase order."
            action={<Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>Create PO</Button>}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[860px]">
              <thead className="bg-karyo-rail border-b border-karyo-border text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                <tr>
                  <th className="px-5 py-3">PO # & Date</th>
                  <th className="px-4 py-3">Project & Vendor</th>
                  <th className="px-4 py-3 text-right">Amount (incl. GST)</th>
                  <th className="px-4 py-3">Approval</th>
                  <th className="px-4 py-3">Delivery</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-karyo-border text-[13px]">
                {filtered.map((po) => {
                  const p = projects.find((x) => x.id === po.projectId);
                  const v = vendors.find((x) => x.id === po.vendorId);
                  const tot = calcPOTotals(po.lines).total;
                  const linkedDsp = dispatches.find((d) => d.poId === po.id);
                  return (
                    <tr
                      key={po.id}
                      onClick={() => setDetailId(po.id)}
                      className="hover:bg-karyo-canvas/70 cursor-pointer transition-colors"
                    >
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <p className="font-mono text-[12px] font-semibold text-karyo-ink">{po.poNumber}</p>
                        <p className="text-[12px] text-karyo-ink-muted tnum">{po.orderDate}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-medium text-karyo-ink">{p?.name}</p>
                        <p className="text-[12px] text-karyo-ink-muted truncate max-w-md">
                          {v?.name} · {po.lines.length} line{po.lines.length > 1 ? 's' : ''} ({po.lines[0]?.description})
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold tnum text-karyo-ink whitespace-nowrap">
                        {formatINR(tot)}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <Badge tone={po.approvalStatus === 'Approved' ? 'success' : po.approvalStatus === 'Pending Approval' ? 'warning' : po.approvalStatus === 'Rejected' ? 'danger' : 'neutral'}>
                          {po.approvalStatus}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <Badge tone={linkedDsp?.stage === 'Verified' ? 'success' : linkedDsp ? 'info' : 'neutral'}>
                          {linkedDsp?.stage ?? 'Not Dispatched'}
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        {po.approvalStatus === 'Pending Approval' ? (
                          <Button variant="primary" size="sm" onClick={() => approvePO(po.id)}>Approve</Button>
                        ) : (
                          <Button variant="ghost" size="sm" onClick={() => setDetailId(po.id)}>View</Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* PO Detail Slide-Over Drawer (Previously missing!) */}
      <Drawer
        open={Boolean(selectedPO)}
        onClose={() => setDetailId(null)}
        title={selectedPO?.poNumber ?? ''}
        subtitle={selectedPO ? `${projects.find((p) => p.id === selectedPO.projectId)?.name} · Rev ${selectedPO.revision}` : ''}
        width="max-w-xl"
      >
        {selectedPO && (() => {
          const v = vendors.find((x) => x.id === selectedPO.vendorId);
          const tot = calcPOTotals(selectedPO.lines);
          const linkedDsps = dispatches.filter((d) => d.poId === selectedPO.id);
          const linkedInvs = invoices.filter((i) => i.poId === selectedPO.id);
          return (
            <div className="space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <Badge tone={selectedPO.approvalStatus === 'Approved' ? 'success' : selectedPO.approvalStatus === 'Pending Approval' ? 'warning' : 'neutral'} dot>
                  {selectedPO.approvalStatus}
                </Badge>
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" onClick={() => pushToast({ title: `${selectedPO.poNumber} shared to ${v?.name} via WhatsApp.`, type: 'success' })}>
                    <Share2 className="w-3.5 h-3.5" /> WhatsApp
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => pushToast({ title: `Downloading ${selectedPO.poNumber}.pdf`, type: 'info' })}>
                    <Download className="w-3.5 h-3.5" /> PDF
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[13px] bg-karyo-canvas border border-karyo-border rounded-lg p-3.5">
                <div>
                  <p className="text-[11px] text-karyo-ink-muted">Vendor</p>
                  <p className="font-semibold text-karyo-ink">{v?.name}</p>
                  <p className="text-[11px] font-mono text-karyo-ink-muted">{v?.gstin}</p>
                </div>
                <div>
                  <p className="text-[11px] text-karyo-ink-muted">Expected Delivery</p>
                  <p className="font-medium text-karyo-ink tnum">{selectedPO.expectedDeliveryDate}</p>
                  <p className="text-[11px] text-karyo-ink-muted truncate">{selectedPO.deliveryLocation}</p>
                </div>
              </div>

              {/* Line items */}
              <div className="border border-karyo-border rounded-lg overflow-hidden">
                <table className="w-full text-left text-[12px]">
                  <thead className="bg-karyo-rail border-b border-karyo-border text-karyo-ink-muted uppercase">
                    <tr>
                      <th className="px-3 py-2">Description</th>
                      <th className="px-3 py-2 text-right">Qty</th>
                      <th className="px-3 py-2 text-right">Rate</th>
                      <th className="px-3 py-2 text-right">GST</th>
                      <th className="px-3 py-2 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-karyo-border">
                    {selectedPO.lines.map((l) => (
                      <tr key={l.id}>
                        <td className="px-3 py-2.5 font-medium text-karyo-ink">{l.description}</td>
                        <td className="px-3 py-2.5 text-right tnum">{l.qty} {l.unit}</td>
                        <td className="px-3 py-2.5 text-right tnum">{formatINR(l.rate)}</td>
                        <td className="px-3 py-2.5 text-right tnum">{l.gstRate}%</td>
                        <td className="px-3 py-2.5 text-right tnum font-semibold">{formatINR(l.qty * l.rate)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="bg-karyo-rail border-t border-karyo-border px-3 py-2.5 space-y-1 text-[12px] tnum">
                  <div className="flex justify-between text-karyo-ink-secondary"><span>Subtotal</span><span>{formatINR(tot.subtotal)}</span></div>
                  <div className="flex justify-between text-karyo-ink-secondary"><span>GST Total</span><span>{formatINR(tot.gst)}</span></div>
                  <div className="flex justify-between text-[14px] font-semibold text-karyo-ink pt-1 border-t border-karyo-border"><span>Grand Total</span><span>{formatINR(tot.total)}</span></div>
                </div>
              </div>

              <div className="text-[12px] space-y-1 text-karyo-ink-secondary">
                <p><strong className="text-karyo-ink">Milestones:</strong> {selectedPO.paymentMilestones}</p>
                <p><strong className="text-karyo-ink">Terms:</strong> {selectedPO.terms}</p>
                {selectedPO.approvedBy && <p className="text-status-success-text flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Approved by {selectedPO.approvedBy} ({selectedPO.approvedAt})</p>}
              </div>

              {/* Linked Dispatches & Invoices */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-karyo-border">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted mb-2">Dispatches ({linkedDsps.length})</p>
                  {linkedDsps.length === 0 ? <p className="text-[12px] text-karyo-ink-muted">None scheduled yet.</p> : linkedDsps.map((d) => (
                    <button key={d.id} type="button" onClick={() => { setDetailId(null); navigate('dispatch', { entityId: d.id }); }} className="w-full text-left p-2 rounded-lg border border-karyo-border hover:bg-karyo-canvas text-[12px]">
                      <p className="font-mono font-medium text-karyo-ink">{d.vehicleNumber}</p>
                      <p className="text-karyo-ink-muted">{d.stage}</p>
                    </button>
                  ))}
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted mb-2">Invoices ({linkedInvs.length})</p>
                  {linkedInvs.length === 0 ? <p className="text-[12px] text-karyo-ink-muted">No bill received yet.</p> : linkedInvs.map((inv) => (
                    <button key={inv.id} type="button" onClick={() => { setDetailId(null); navigate('finance', { entityId: inv.id }); }} className="w-full text-left p-2 rounded-lg border border-karyo-border hover:bg-karyo-canvas text-[12px]">
                      <p className="font-mono font-medium text-karyo-ink">{inv.invoiceNumber}</p>
                      <p className="text-karyo-ink-muted">{inv.matchStatus}</p>
                    </button>
                  ))}
                </div>
              </div>

              {selectedPO.approvalStatus === 'Pending Approval' && (
                <div className="flex items-center gap-2 pt-3 border-t border-karyo-border">
                  <Button variant="primary" className="flex-1" onClick={() => approvePO(selectedPO.id)}>Approve & Commit Budget</Button>
                  <Button variant="secondary" onClick={() => rejectPO(selectedPO.id)}>Return for Revision</Button>
                </div>
              )}
            </div>
          );
        })()}
      </Drawer>

      {/* Multi-Line PO Builder Modal (Fixes Stitch's 1-line modal + live GST + Budget Warning!) */}
      <Modal
        open={createOpen}
        onClose={closeCreate}
        title="Create Purchase Order"
        subtitle="Add multiple items, auto-fill from approved vendor rate cards, and check project headroom live."
        maxWidth="max-w-3xl"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Project / Site</label>
              <select
                value={projectId}
                onChange={(e) => {
                  const id = e.target.value;
                  setProjectId(id);
                  const p = projects.find((x) => x.id === id);
                  if (p) setDeliveryLocation(p.location);
                }}
                className={inputCls}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} ({formatINRCompact(getProjectFinancials(p.id).uncommitted)} free)</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Vendor / Supplier</label>
              <select
                value={vendorId}
                onChange={(e) => {
                  const id = e.target.value;
                  setVendorId(id);
                  const v = vendors.find((x) => x.id === id);
                  if (v?.rateCard[0]) {
                    setLines([{ id: 'nl-1', description: v.rateCard[0].itemName, costHeadId: activeProject.costHeads[0]?.id ?? '', qty: 10, unit: v.rateCard[0].unit, rate: v.rateCard[0].rate, gstRate: v.rateCard[0].gstRate }]);
                  }
                }}
                className={inputCls}
              >
                {vendors.map((v) => (
                  <option key={v.id} value={v.id}>{v.name} ({v.category})</option>
                ))}
              </select>
            </div>
          </div>

          {activeVendor.rateCard.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap text-[11px]">
              <span className="text-karyo-ink-muted font-medium">Quick-add from rate card:</span>
              {activeVendor.rateCard.map((rc) => (
                <button
                  key={rc.id}
                  type="button"
                  onClick={() =>
                    setLines((prev) => [
                      ...prev,
                      { id: `nl-${Date.now()}`, description: rc.itemName, costHeadId: activeProject.costHeads[0]?.id ?? '', qty: 1, unit: rc.unit, rate: rc.rate, gstRate: rc.gstRate },
                    ])
                  }
                  className="px-2 py-1 rounded-full bg-karyo-accent-tint text-karyo-accent-text hover:bg-blue-100 font-medium"
                >
                  + {rc.itemName} ({formatINR(rc.rate)}/{rc.unit})
                </button>
              ))}
            </div>
          )}

          {/* Multi-Line Items Grid */}
          <div className="border border-karyo-border rounded-lg overflow-hidden">
            <div className="bg-karyo-rail px-3 py-2 border-b border-karyo-border flex items-center justify-between">
              <span className="text-[12px] font-semibold text-karyo-ink">Line Items ({lines.length})</span>
              <button type="button" onClick={addLine} className="text-[12px] font-medium text-karyo-accent hover:underline">+ Add Row</button>
            </div>
            <div className="divide-y divide-karyo-border p-2 space-y-2">
              {lines.map((l, idx) => (
                <div key={l.id} className="grid grid-cols-12 gap-2 items-center pt-2 first:pt-0">
                  <input
                    value={l.description}
                    onChange={(e) => setLines(lines.map((x) => (x.id === l.id ? { ...x, description: e.target.value } : x)))}
                    placeholder="Item / service description"
                    className={`${inputCls} col-span-12 sm:col-span-4`}
                  />
                  <input
                    type="number"
                    min={1}
                    value={l.qty}
                    onChange={(e) => setLines(lines.map((x) => (x.id === l.id ? { ...x, qty: Number(e.target.value) } : x)))}
                    className={`${inputCls} col-span-3 sm:col-span-2 tnum`}
                    placeholder="Qty"
                  />
                  <select
                    value={l.unit}
                    onChange={(e) => setLines(lines.map((x) => (x.id === l.id ? { ...x, unit: e.target.value } : x)))}
                    className={`${inputCls} col-span-3 sm:col-span-2`}
                  >
                    {['MT', 'Bags', 'Drum', 'Hrs', 'Days', 'Trip', 'Cum', 'Nos'].map((u) => <option key={u}>{u}</option>)}
                  </select>
                  <input
                    type="number"
                    min={0}
                    value={l.rate}
                    onChange={(e) => setLines(lines.map((x) => (x.id === l.id ? { ...x, rate: Number(e.target.value) } : x)))}
                    className={`${inputCls} col-span-3 sm:col-span-2 tnum`}
                    placeholder="Rate ₹"
                  />
                  <select
                    value={l.gstRate}
                    onChange={(e) => setLines(lines.map((x) => (x.id === l.id ? { ...x, gstRate: Number(e.target.value) } : x)))}
                    className={`${inputCls} col-span-2 sm:col-span-1 px-1.5`}
                  >
                    {[0, 5, 12, 18, 28].map((g) => <option key={g} value={g}>{g}%</option>)}
                  </select>
                  <button
                    type="button"
                    disabled={lines.length === 1}
                    onClick={() => setLines(lines.filter((x) => x.id !== l.id))}
                    aria-label={`Remove line ${idx + 1}`}
                    className="col-span-1 h-9 flex items-center justify-center text-karyo-ink-muted hover:text-status-danger disabled:opacity-30"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="bg-karyo-canvas border-t border-karyo-border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] tnum">
              <div className="flex items-center gap-4 text-karyo-ink-secondary">
                <span>Subtotal: <strong className="text-karyo-ink">{formatINR(liveTotals.subtotal)}</strong></span>
                <span>GST: <strong className="text-karyo-ink">{formatINR(liveTotals.gst)}</strong></span>
              </div>
              <div className="text-[15px] font-semibold text-karyo-ink">
                Grand Total: {formatINR(liveTotals.total)}
              </div>
            </div>
          </div>

          {/* Live Budget Guardrail Warning! */}
          {overBudget ? (
            <div className="p-3 rounded-lg bg-status-danger-tint border border-status-danger-border flex items-start gap-2 text-[12px] text-status-danger-text">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                This PO ({formatINR(liveTotals.total)}) exceeds <strong>{activeProject.name}</strong>'s uncommitted headroom ({formatINR(activeProjFin.uncommitted)}). Owner override required.
              </span>
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-status-success-tint border border-status-success-border flex items-center gap-2 text-[12px] text-status-success-text">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Within budget headroom ({formatINR(activeProjFin.uncommitted - liveTotals.total)} uncommitted remaining after this PO).
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Delivery Location</label>
              <input value={deliveryLocation} onChange={(e) => setDeliveryLocation(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Expected Delivery Date</label>
              <input type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Payment Milestones</label>
              <input value={milestones} onChange={(e) => setMilestones(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Attachment (Spec / Quotation PDF)</label>
              <label className="flex items-center gap-2 h-9 px-3 rounded-[8px] border border-dashed border-karyo-border-strong bg-karyo-canvas text-[12px] text-karyo-ink-secondary cursor-pointer hover:border-karyo-accent">
                <Paperclip className="w-3.5 h-3.5" />
                <span className="truncate">{attachment || 'Attach PDF or image…'}</span>
                <input type="file" className="hidden" onChange={(e) => setAttachment(e.target.files?.[0]?.name ?? '')} />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-3 border-t border-karyo-border">
            <Button variant="secondary" onClick={() => submitPO('Draft')}>Save Draft</Button>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={closeCreate}>Cancel</Button>
              <Button variant="primary" onClick={() => submitPO('Pending Approval')}>
                {liveTotals.total > settings.approvalThreshold ? 'Submit for Owner Approval' : 'Issue PO'}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};
