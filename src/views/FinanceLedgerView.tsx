import React, { useMemo, useState, useEffect } from 'react';
import {
  CreditCard,
  Download,
  AlertTriangle,
  CheckCircle2,
  Paperclip,
  Share2,
  FileMinus2,
  Scale,
} from 'lucide-react';
import { useKaryo } from '../store/useKaryoStore';
import { downloadCSV, formatINR, formatINRCompact } from '../lib/format';
import { Badge, Button, EmptyState, Modal, inputCls, labelCls } from '../components/ui';
import { Payment } from '../types';

type FinTab = 'aging' | 'match' | 'ledger' | 'projects';

export const FinanceLedgerView: React.FC<{ forcePayModal?: boolean; onModalClosed?: () => void }> = ({
  forcePayModal = false,
  onModalClosed,
}) => {
  const {
    vendors,
    projects,
    invoices,
    debitNotes,
    payments,
    dispatches,
    selectedEntityId,
    getPortfolioFinancials,
    getInvoiceBalance,
    getVendorFinancials,
    getProjectFinancials,
    verifyInvoice,
    issueDebitNote,
    recordPayment,
    pushToast,
  } = useKaryo();

  const [tab, setTab] = useState<FinTab>(() => {
    if (selectedEntityId && invoices.some((i) => i.id === selectedEntityId && i.matchStatus !== 'Verified')) return 'match';
    return 'ledger';
  });
  const [ledgerVendorId, setLedgerVendorId] = useState<string>(() => {
    if (selectedEntityId && vendors.some((v) => v.id === selectedEntityId)) return selectedEntityId;
    return vendors[0].id;
  });

  // Payment Modal State (Full 8-step flow!)
  const [payOpen, setPayOpen] = useState(forcePayModal);
  const [payVendorId, setPayVendorId] = useState(vendors[0].id);
  const [payInvoiceId, setPayInvoiceId] = useState(invoices.find((i) => i.matchStatus === 'Verified')?.id ?? invoices[0].id);
  const [grossAmt, setGrossAmt] = useState('500000');
  const [tdsAmt, setTdsAmt] = useState('500');
  const [retAmt, setRetAmt] = useState('0');
  const [payMethod, setPayMethod] = useState<Payment['method']>('NEFT / RTGS');
  const [utr, setUtr] = useState('');
  const [proofName, setProofName] = useState('');
  const [receiptPayment, setReceiptPayment] = useState<Payment | null>(null);

  // Debit Note Modal State
  const [dnInvoiceId, setDnInvoiceId] = useState<string | null>(null);
  const [dnAmount, setDnAmount] = useState('19328');
  const [dnReason, setDnReason] = useState('Shortage of 42 bags OPC 53 cement per signed Challan #CH-884.');

  useEffect(() => {
    if (forcePayModal) setPayOpen(true);
  }, [forcePayModal]);

  useEffect(() => {
    if (!selectedEntityId) return;
    if (vendors.some((v) => v.id === selectedEntityId)) {
      setLedgerVendorId(selectedEntityId);
      setTab('ledger');
    } else if (invoices.some((i) => i.id === selectedEntityId && i.matchStatus !== 'Verified')) {
      setTab('match');
    }
  }, [selectedEntityId, vendors, invoices]);

  const pf = getPortfolioFinancials();
  const matchQueue = invoices.filter((i) => i.matchStatus !== 'Verified');

  // Compute Tally-Aligned Creditor Ledger for selected vendor
  // CREDIT (+) increases payable (Purchase Bills) · DEBIT (−) reduces payable (Payments & Debit Notes)
  const activeVendor = vendors.find((v) => v.id === ledgerVendorId) ?? vendors[0];
  const ledgerRows = useMemo(() => {
    const vInvs = invoices.filter((i) => i.vendorId === activeVendor.id).map((inv) => ({
      id: `l-${inv.id}`,
      date: inv.issueDate,
      title: `Purchase Invoice ${inv.invoiceNumber}`,
      sub: `${projects.find((p) => p.id === inv.projectId)?.name ?? ''} · ${inv.matchStatus}`,
      debit: 0,
      credit: inv.totalAmount,
      tone: 'neutral' as const,
    }));
    const vDNs = debitNotes.filter((d) => d.vendorId === activeVendor.id).map((dn) => ({
      id: `l-${dn.id}`,
      date: dn.date,
      title: `Debit Note ${dn.noteNumber}`,
      sub: dn.reason,
      debit: dn.amount,
      credit: 0,
      tone: 'warning' as const,
    }));
    const vPays = payments.filter((p) => p.vendorId === activeVendor.id).map((p) => ({
      id: `l-${p.id}`,
      date: p.date,
      title: `${p.method} · ${p.utr}`,
      sub: `Net Paid ${formatINR(p.netPaid)}${p.tdsDeducted > 0 ? ` · TDS ${formatINR(p.tdsDeducted)}` : ''}${p.retentionHeld > 0 ? ` · Ret. ${formatINR(p.retentionHeld)}` : ''}`,
      debit: p.grossApplied,
      credit: 0,
      tone: 'success' as const,
    }));
    const sorted = [...vInvs, ...vDNs, ...vPays].sort((a, b) => a.date.localeCompare(b.date));
    let running = activeVendor.openingBalance;
    return [
      { id: 'opening', date: '01 Dec 2026', title: 'Opening Payable Balance', sub: 'Carried forward from Nov 2026', debit: 0, credit: 0, balance: running, tone: 'neutral' as const },
      ...sorted.map((r) => {
        running = running + r.credit - r.debit;
        return { ...r, balance: running };
      }),
    ];
  }, [activeVendor, invoices, debitNotes, payments, projects]);

  const exportLedger = () => {
    downloadCSV(
      `${activeVendor.name.replace(/\s+/g, '_')}_Ledger.csv`,
      ['Date', 'Particulars', 'Detail', 'Debit (Paid / DN −)', 'Credit (Bill Added +)', 'Running Payable (₹)'],
      ledgerRows.map((r) => [r.date, r.title, r.sub, r.debit, r.credit, r.balance])
    );
    pushToast({ title: 'Vendor ledger exported as CSV.', type: 'success' });
  };

  // Strictly allow ONLY 3-way verified invoices with open balance to be paid!
  const payVendorInvoices = invoices.filter(
    (i) => i.vendorId === payVendorId && i.matchStatus === 'Verified' && getInvoiceBalance(i.id).balance > 0
  );
  const netBankOutflow = Math.max(0, (Number(grossAmt) || 0) - (Number(tdsAmt) || 0) - (Number(retAmt) || 0));

  const closePayModal = () => {
    setPayOpen(false);
    setReceiptPayment(null);
    onModalClosed?.();
  };

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = recordPayment({
      vendorId: payVendorId,
      invoiceId: payInvoiceId,
      grossApplied: Number(grossAmt) || 0,
      tdsDeducted: Number(tdsAmt) || 0,
      retentionHeld: Number(retAmt) || 0,
      method: payMethod,
      utr: utr || `UTR-${Date.now().toString().slice(-8)}`,
      proofName: proofName || undefined,
    });
    setReceiptPayment(created);
  };

  // Aging buckets
  const aging = useMemo(() => {
    let overdue = 0;
    let d0_15 = 0;
    let d16_30 = 0;
    for (const inv of invoices) {
      const b = getInvoiceBalance(inv.id);
      if (b.balance <= 0) continue;
      if (b.isOverdue) overdue += b.balance;
      else if (inv.dueDate <= '2027-01-03') d0_15 += b.balance;
      else d16_30 += b.balance;
    }
    return { overdue, d0_15, d16_30 };
  }, [invoices, getInvoiceBalance]);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-karyo-ink">Finance, 3-Way Match & Vendor Ledger</h2>
          <p className="text-[13px] text-karyo-ink-secondary mt-0.5">
            Tally-aligned creditor accounting: Bills = Credit (+ Payable) · Payments & Debit Notes = Debit (− Payable).
          </p>
        </div>
        <Button variant="primary" onClick={() => setPayOpen(true)}>
          <CreditCard className="w-4 h-4" />
          Record Payment
        </Button>
      </div>

      {/* Unified Payables Strip */}
      <div className="bg-white border border-karyo-border rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-karyo-border">
        <div className="p-4">
          <p className="text-[12px] font-medium text-karyo-ink-secondary">Outstanding Payables</p>
          <p className="text-[22px] font-semibold text-karyo-ink tnum mt-1">{formatINR(pf.outstandingPayables)}</p>
          <p className="text-[11px] text-karyo-ink-muted mt-0.5">Verified & pending bills</p>
        </div>
        <div className="p-4">
          <p className="text-[12px] font-medium text-karyo-ink-secondary">Overdue Payables</p>
          <p className="text-[22px] font-semibold text-status-danger-text tnum mt-1">{formatINR(pf.overdueAmount)}</p>
          <p className="text-[11px] text-karyo-ink-muted mt-0.5">{pf.overdueCount} past credit terms</p>
        </div>
        <div className="p-4">
          <p className="text-[12px] font-medium text-karyo-ink-secondary">Due Next 7 Days</p>
          <p className="text-[22px] font-semibold text-status-warning-text tnum mt-1">{formatINR(pf.upcomingAmount)}</p>
          <p className="text-[11px] text-karyo-ink-muted mt-0.5">{pf.upcomingCount} scheduled bills</p>
        </div>
        <div className="p-4">
          <p className="text-[12px] font-medium text-karyo-ink-secondary">Payments Settled (Gross)</p>
          <p className="text-[22px] font-semibold text-status-success-text tnum mt-1">{formatINR(pf.paidGross)}</p>
          <p className="text-[11px] text-karyo-ink-muted mt-0.5">Net bank outflow: {formatINRCompact(pf.paidNet)}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-karyo-border overflow-x-auto">
        {[
          { id: 'ledger' as const, label: 'Vendor Ledger' },
          { id: 'match' as const, label: `3-Way Match Queue (${matchQueue.length})` },
          { id: 'aging' as const, label: 'Payables Aging' },
          { id: 'projects' as const, label: 'Project Expenses' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-2.5 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap ${
              tab === t.id ? 'border-karyo-accent text-karyo-ink' : 'border-transparent text-karyo-ink-secondary hover:text-karyo-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB: VENDOR LEDGER (Tally-Aligned Creditor Format!) */}
      {tab === 'ledger' && (
        <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-karyo-border flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h3 className="text-[15px] font-semibold text-karyo-ink">Vendor Ledger: {activeVendor.name}</h3>
              <p className="text-[12px] font-mono text-karyo-ink-muted mt-0.5">
                GSTIN: {activeVendor.gstin} · Opening: {formatINR(activeVendor.openingBalance)} · Closing: {formatINR(getVendorFinancials(activeVendor.id).closingBalance)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select value={ledgerVendorId} onChange={(e) => setLedgerVendorId(e.target.value)} className={`${inputCls} w-auto`}>
                {vendors.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} ({formatINR(getVendorFinancials(v.id).closingBalance)})
                  </option>
                ))}
              </select>
              <Button variant="secondary" size="sm" onClick={exportLedger}>
                <Download className="w-3.5 h-3.5" /> CSV
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead className="bg-karyo-rail border-b border-karyo-border text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                <tr>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-4 py-3">Particulars & Reference</th>
                  <th className="px-4 py-3 text-right">
                    Debit <span className="font-normal normal-case">(Paid / DN −)</span>
                  </th>
                  <th className="px-4 py-3 text-right">
                    Credit <span className="font-normal normal-case">(Bill Added +)</span>
                  </th>
                  <th className="px-5 py-3 text-right">Running Payable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-karyo-border text-[13px] tnum">
                {ledgerRows.map((r) => (
                  <tr key={r.id} className="hover:bg-karyo-canvas/60">
                    <td className="px-5 py-3.5 text-[12px] text-karyo-ink-secondary whitespace-nowrap">{r.date}</td>
                    <td className="px-4 py-3.5">
                      <p className={`font-medium ${r.tone === 'success' ? 'text-status-success-text' : r.tone === 'warning' ? 'text-status-warning-text' : 'text-karyo-ink'}`}>
                        {r.title}
                      </p>
                      <p className="text-[12px] text-karyo-ink-muted">{r.sub}</p>
                    </td>
                    <td className="px-4 py-3.5 text-right text-status-success-text font-medium whitespace-nowrap">
                      {r.debit > 0 ? formatINR(r.debit) : '—'}
                    </td>
                    <td className="px-4 py-3.5 text-right text-karyo-ink font-medium whitespace-nowrap">
                      {r.credit > 0 ? formatINR(r.credit) : '—'}
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-karyo-ink whitespace-nowrap">
                      {formatINR(r.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB: 3-WAY MATCH QUEUE (PO ↔ GRN ↔ Invoice + Debit Note Resolution!) */}
      {tab === 'match' && (
        <div className="space-y-4">
          {matchQueue.length === 0 ? (
            <div className="bg-white border border-karyo-border rounded-xl">
              <EmptyState icon={<CheckCircle2 className="w-5 h-5 text-status-success" />} title="All invoices 3-way matched" description="No pending discrepancies or unverified bills remain in the queue." />
            </div>
          ) : (
            matchQueue.map((inv) => {
              const v = vendors.find((x) => x.id === inv.vendorId);
              const p = projects.find((x) => x.id === inv.projectId);
              const dsp = dispatches.find((d) => d.id === inv.dispatchId);
              const isDisc = inv.matchStatus === 'Discrepancy';
              return (
                <section key={inv.id} className="bg-white border border-karyo-border rounded-xl p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <Scale className="w-4 h-4 text-karyo-ink-muted" />
                        <span className="font-mono text-[14px] font-semibold text-karyo-ink">{inv.invoiceNumber}</span>
                        <Badge tone={isDisc ? 'danger' : 'warning'}>{inv.matchStatus}</Badge>
                      </div>
                      <p className="text-[12px] text-karyo-ink-secondary mt-0.5">{v?.name} · {p?.name} · Due {inv.dueDate}</p>
                    </div>
                    <p className="text-[18px] font-semibold text-karyo-ink tnum">{formatINR(inv.totalAmount)}</p>
                  </div>

                  {/* Side-by-side 3-Way Match Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[12px]">
                    <div className="p-3 rounded-lg bg-karyo-canvas border border-karyo-border">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-karyo-ink-muted">1. PO Ordered</p>
                      <p className="text-[15px] font-semibold text-karyo-ink tnum mt-1">{inv.billedQty} {inv.unit}</p>
                    </div>
                    <div className={`p-3 rounded-lg border ${isDisc ? 'bg-status-danger-tint border-status-danger-border' : 'bg-karyo-canvas border-karyo-border'}`}>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-karyo-ink-muted">2. GRN / Challan Received</p>
                      <p className={`text-[15px] font-semibold tnum mt-1 ${isDisc ? 'text-status-danger-text' : 'text-karyo-ink'}`}>
                        {inv.receivedQty} {inv.unit} {dsp?.challanNumber ? `(${dsp.challanNumber})` : ''}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-karyo-canvas border border-karyo-border">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-karyo-ink-muted">3. Vendor Tax Invoice</p>
                      <p className="text-[15px] font-semibold text-karyo-ink tnum mt-1">{inv.billedQty} {inv.unit} · {formatINR(inv.totalAmount)}</p>
                    </div>
                  </div>

                  {inv.discrepancyNote && (
                    <div className="p-3 rounded-lg bg-status-danger-tint border border-status-danger-border flex items-start gap-2 text-[12px] text-status-danger-text">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{inv.discrepancyNote}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-2">
                    {isDisc && (
                      <Button variant="secondary" size="sm" onClick={() => setDnInvoiceId(inv.id)}>
                        <FileMinus2 className="w-3.5 h-3.5" /> Raise Debit Note & Verify
                      </Button>
                    )}
                    <Button variant="primary" size="sm" onClick={() => verifyInvoice(inv.id)}>
                      <CheckCircle2 className="w-3.5 h-3.5" /> {isDisc ? 'Override & Verify Full Bill' : 'Approve 3-Way Match'}
                    </Button>
                  </div>
                </section>
              );
            })
          )}
        </div>
      )}

      {/* TAB: AGING */}
      {tab === 'aging' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-white border border-karyo-border rounded-xl p-4">
              <p className="text-[12px] font-medium text-status-danger-text">Overdue (Past Terms)</p>
              <p className="text-[22px] font-semibold text-karyo-ink tnum mt-1">{formatINR(aging.overdue)}</p>
            </div>
            <div className="bg-white border border-karyo-border rounded-xl p-4">
              <p className="text-[12px] font-medium text-status-warning-text">Due in 0–15 Days</p>
              <p className="text-[22px] font-semibold text-karyo-ink tnum mt-1">{formatINR(aging.d0_15)}</p>
            </div>
            <div className="bg-white border border-karyo-border rounded-xl p-4">
              <p className="text-[12px] font-medium text-karyo-ink-secondary">Due in 16–30 Days</p>
              <p className="text-[22px] font-semibold text-karyo-ink tnum mt-1">{formatINR(aging.d16_30)}</p>
            </div>
          </div>

          <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-karyo-rail border-b border-karyo-border text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                <tr>
                  <th className="px-5 py-3">Vendor</th>
                  <th className="px-4 py-3 text-right">Opening</th>
                  <th className="px-4 py-3 text-right">Billed (Cr)</th>
                  <th className="px-4 py-3 text-right">Paid / DN (Dr)</th>
                  <th className="px-5 py-3 text-right">Closing Payable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-karyo-border text-[13px] tnum">
                {vendors.map((v) => {
                  const vf = getVendorFinancials(v.id);
                  return (
                    <tr key={v.id} onClick={() => { setLedgerVendorId(v.id); setTab('ledger'); }} className="hover:bg-karyo-canvas/60 cursor-pointer">
                      <td className="px-5 py-3.5 font-medium text-karyo-ink">{v.name}</td>
                      <td className="px-4 py-3.5 text-right text-karyo-ink-secondary">{formatINR(vf.opening)}</td>
                      <td className="px-4 py-3.5 text-right">{formatINR(vf.totalBilled)}</td>
                      <td className="px-4 py-3.5 text-right text-status-success-text">{formatINR(vf.totalPaidGross + vf.debitNotes)}</td>
                      <td className="px-5 py-3.5 text-right font-semibold">{formatINR(vf.closingBalance)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        </div>
      )}

      {/* TAB: PROJECT EXPENSES */}
      {tab === 'projects' && (
        <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-karyo-rail border-b border-karyo-border text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
              <tr>
                <th className="px-5 py-3">Project</th>
                <th className="px-4 py-3 text-right">Committed (PO)</th>
                <th className="px-4 py-3 text-right">Verified Expenses</th>
                <th className="px-4 py-3 text-right">Paid Out</th>
                <th className="px-5 py-3 text-right">Open Payable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-karyo-border text-[13px] tnum">
              {projects.map((p) => {
                const f = getProjectFinancials(p.id);
                return (
                  <tr key={p.id} className="hover:bg-karyo-canvas/60">
                    <td className="px-5 py-3.5 font-medium text-karyo-ink">{p.name}</td>
                    <td className="px-4 py-3.5 text-right text-karyo-accent-text">{formatINR(f.committed)}</td>
                    <td className="px-4 py-3.5 text-right">{formatINR(f.verified)}</td>
                    <td className="px-4 py-3.5 text-right text-status-success-text">{formatINR(f.paidGross)}</td>
                    <td className="px-5 py-3.5 text-right font-semibold">{formatINR(f.payableBalance)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}

      {/* DEBIT NOTE MODAL */}
      <Modal open={Boolean(dnInvoiceId)} onClose={() => setDnInvoiceId(null)} title="Issue Debit Note" subtitle="Deduct verified shortage/damage value directly from vendor payable.">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!dnInvoiceId) return;
            issueDebitNote({ invoiceId: dnInvoiceId, amount: Number(dnAmount) || 0, reason: dnReason });
            setDnInvoiceId(null);
          }}
          className="space-y-4"
        >
          <div>
            <label className={labelCls}>Deduction Amount (₹ incl. GST)</label>
            <input required type="number" min={1} value={dnAmount} onChange={(e) => setDnAmount(e.target.value)} className={`${inputCls} tnum`} />
          </div>
          <div>
            <label className={labelCls}>Reason / Challan Evidence</label>
            <textarea rows={3} value={dnReason} onChange={(e) => setDnReason(e.target.value)} className={`${inputCls} h-auto py-2`} />
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-karyo-border">
            <Button type="button" variant="secondary" onClick={() => setDnInvoiceId(null)}>Cancel</Button>
            <Button type="submit" variant="primary">Issue Debit Note & Verify Bill</Button>
          </div>
        </form>
      </Modal>

      {/* COMPLETE 8-STEP RECORD PAYMENT MODAL (TDS + Retention + Proof Upload + Receipt Preview!) */}
      <Modal
        open={payOpen}
        onClose={closePayModal}
        title={receiptPayment ? `Receipt Generated · ${receiptPayment.paymentNumber}` : 'Record Vendor Payment'}
        subtitle={receiptPayment ? 'Saved to ledger and ready to share via WhatsApp.' : 'Full or partial settlement with TDS, retention, UTR, and proof upload.'}
      >
        {receiptPayment ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-status-success-tint border border-status-success-border flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-status-success shrink-0" />
              <div>
                <p className="text-[14px] font-semibold text-status-success-text">Payment Recorded & Ledger Updated</p>
                <p className="text-[12px] text-status-success-text/80 font-mono">{receiptPayment.utr} · {receiptPayment.method}</p>
              </div>
            </div>
            <div className="border border-karyo-border rounded-lg divide-y divide-karyo-border text-[13px] tnum">
              <div className="px-4 py-2.5 flex justify-between"><span className="text-karyo-ink-secondary">Gross Applied to Bill</span><span className="font-semibold">{formatINR(receiptPayment.grossApplied)}</span></div>
              <div className="px-4 py-2.5 flex justify-between"><span className="text-karyo-ink-secondary">TDS Deducted</span><span>−{formatINR(receiptPayment.tdsDeducted)}</span></div>
              <div className="px-4 py-2.5 flex justify-between"><span className="text-karyo-ink-secondary">Retention Held</span><span>−{formatINR(receiptPayment.retentionHeld)}</span></div>
              <div className="px-4 py-2.5 flex justify-between bg-karyo-rail font-semibold"><span>Net Bank Outflow</span><span className="text-status-success-text">{formatINR(receiptPayment.netPaid)}</span></div>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <Button variant="secondary" className="flex-1" onClick={() => pushToast({ title: `Receipt ${receiptPayment.paymentNumber} shared via WhatsApp.`, type: 'success' })}>
                <Share2 className="w-4 h-4" /> Send via WhatsApp
              </Button>
              <Button variant="primary" className="flex-1" onClick={closePayModal}>Done</Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePaySubmit} className="space-y-3.5">
            <div>
              <label className={labelCls}>1. Select Vendor</label>
              <select
                value={payVendorId}
                onChange={(e) => {
                  const id = e.target.value;
                  setPayVendorId(id);
                  const firstInv = invoices.find((i) => i.vendorId === id && i.matchStatus === 'Verified' && getInvoiceBalance(i.id).balance > 0);
                  setPayInvoiceId(firstInv?.id ?? '');
                }}
                className={inputCls}
              >
                {vendors.map((v) => (
                  <option key={v.id} value={v.id}>{v.name} (Bal: {formatINR(getVendorFinancials(v.id).closingBalance)})</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>2. Select Verified Bill</label>
              <select value={payInvoiceId} onChange={(e) => setPayInvoiceId(e.target.value)} className={inputCls} disabled={payVendorInvoices.length === 0}>
                {payVendorInvoices.length === 0 ? (
                  <option value="">No 3-way verified unpaid bills for this vendor</option>
                ) : (
                  payVendorInvoices.map((inv) => (
                    <option key={inv.id} value={inv.id}>{inv.invoiceNumber} — Bal {formatINR(getInvoiceBalance(inv.id).balance)}</option>
                  ))
                )}
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className={labelCls}>3. Gross Applied (₹)</label>
                <input required type="number" min={1} value={grossAmt} onChange={(e) => setGrossAmt(e.target.value)} className={`${inputCls} tnum`} />
              </div>
              <div>
                <label className={labelCls}>TDS Deducted</label>
                <input type="number" min={0} value={tdsAmt} onChange={(e) => setTdsAmt(e.target.value)} className={`${inputCls} tnum`} />
              </div>
              <div>
                <label className={labelCls}>Retention Held</label>
                <input type="number" min={0} value={retAmt} onChange={(e) => setRetAmt(e.target.value)} className={`${inputCls} tnum`} />
              </div>
            </div>
            <div className="px-3.5 py-2 rounded-lg bg-karyo-canvas border border-karyo-border flex items-center justify-between text-[12px] tnum">
              <span className="text-karyo-ink-secondary">Net Bank Transfer Outflow</span>
              <span className="font-semibold text-[14px] text-karyo-ink">{formatINR(netBankOutflow)}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>4. Payment Method</label>
                <select value={payMethod} onChange={(e) => setPayMethod(e.target.value as Payment['method'])} className={inputCls}>
                  <option>NEFT / RTGS</option>
                  <option>IMPS / UPI</option>
                  <option>Cheque</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>5. UTR / Transaction Ref *</label>
                <input required value={utr} onChange={(e) => setUtr(e.target.value)} placeholder="e.g. UTR-41982904" className={`${inputCls} font-mono`} />
              </div>
            </div>
            <div>
              <label className={labelCls}>6. Upload Payment Proof (Bank Advice / Screenshot)</label>
              <label className="flex items-center gap-2 h-9 px-3 rounded-[8px] border border-dashed border-karyo-border-strong bg-karyo-canvas text-[12px] text-karyo-ink-secondary cursor-pointer hover:border-karyo-accent">
                <Paperclip className="w-3.5 h-3.5" />
                <span className="truncate">{proofName || 'Attach bank receipt PDF / JPG…'}</span>
                <input type="file" className="hidden" onChange={(e) => setProofName(e.target.files?.[0]?.name ?? '')} />
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-karyo-border">
              <Button type="button" variant="secondary" onClick={closePayModal}>Cancel</Button>
              <Button type="submit" variant="primary" disabled={payVendorInvoices.length === 0 || !payInvoiceId}>Record & Generate Receipt</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
