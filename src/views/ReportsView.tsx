import React from 'react';
import { Download, BarChart3, FileSpreadsheet, Receipt, Wallet } from 'lucide-react';
import { useKaryo } from '../store/useKaryoStore';
import { downloadCSV, formatINR } from '../lib/format';
import { Button } from '../components/ui';

export const ReportsView: React.FC = () => {
  const { projects, vendors, invoices, getProjectFinancials, getVendorFinancials, pushToast } = useKaryo();

  const reports = [
    {
      title: 'Project Budget vs Actual Summary',
      desc: 'Approved budgets, PO commitments, verified expenses, paid amounts, and uncommitted headroom across all active projects.',
      icon: BarChart3,
      meta: `${projects.length} projects · Reconciled live`,
      onExport: () => {
        downloadCSV(
          'KARYO_Project_Budget_Summary.csv',
          ['Project', 'District', 'Client', 'Approved Budget', 'Committed (PO)', 'Verified Exp', 'Paid Out', 'Uncommitted'],
          projects.map((p) => {
            const f = getProjectFinancials(p.id);
            return [p.name, p.district, p.client, f.budget, f.committed, f.verified, f.paidGross, f.uncommitted];
          })
        );
        pushToast({ title: 'Project summary CSV exported.', type: 'success' });
      },
    },
    {
      title: 'GST Purchase Register',
      desc: 'Vendor GSTIN, invoice date, taxable subtotal, GST tax amount, total invoice value, and 3-way match status for GSTR-2B filing.',
      icon: Receipt,
      meta: `${invoices.length} invoices · Ready for CA`,
      onExport: () => {
        downloadCSV(
          'KARYO_GST_Purchase_Register.csv',
          ['Invoice #', 'Vendor', 'GSTIN', 'Date', 'Subtotal', 'GST', 'Total', 'Match Status'],
          invoices.map((i) => {
            const v = vendors.find((x) => x.id === i.vendorId);
            return [i.invoiceNumber, v?.name ?? '', v?.gstin ?? '', i.issueDate, i.subtotal, i.gstAmount, i.totalAmount, i.matchStatus];
          })
        );
        pushToast({ title: 'GST Purchase Register exported.', type: 'success' });
      },
    },
    {
      title: 'Vendor Statement & Payable Pack',
      desc: 'Opening balance, cumulative billed (Cr), payments & debit notes (Dr), and closing balances for every active supplier.',
      icon: Wallet,
      meta: `${vendors.length} vendors · Tally-aligned`,
      onExport: () => {
        downloadCSV(
          'KARYO_Vendor_Payables.csv',
          ['Vendor', 'Category', 'GSTIN', 'Opening', 'Billed (Cr)', 'Paid (Dr)', 'Debit Notes (Dr)', 'Closing Payable'],
          vendors.map((v) => {
            const f = getVendorFinancials(v.id);
            return [v.name, v.category, v.gstin, f.opening, f.totalBilled, f.totalPaidGross, f.debitNotes, f.closingBalance];
          })
        );
        pushToast({ title: 'Vendor payable statement exported.', type: 'success' });
      },
    },
    {
      title: 'Tally XML / Accounting Bridge',
      desc: 'Export verified vouchers formatted for smooth import into Tally Prime or Zoho Books.',
      icon: FileSpreadsheet,
      meta: 'CSV preview ready · API soon',
      onExport: () => {
        pushToast({ title: 'Tally Prime integration is configured for Phase 5.', type: 'info' });
      },
    },
  ];

  const totalGst = invoices.filter((i) => i.matchStatus === 'Verified').reduce((s, i) => s + i.gstAmount, 0);

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-karyo-ink">Reports & Exports</h2>
        <p className="text-[13px] text-karyo-ink-secondary mt-0.5">
          One-click accounting packs derived directly from verified workspace records.
        </p>
      </div>

      <div className="bg-white border border-karyo-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[12px] font-medium text-karyo-ink-secondary">Verified Input Tax Credit (GST) Eligible</p>
          <p className="text-[26px] font-semibold text-karyo-ink tnum mt-0.5">{formatINR(totalGst)}</p>
        </div>
        <span className="text-[12px] text-karyo-ink-muted">Excludes invoices with open shortage flags</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((r) => (
          <section key={r.title} className="bg-white border border-karyo-border rounded-xl p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-karyo-canvas border border-karyo-border flex items-center justify-center text-karyo-obsidian shrink-0">
                <r.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-karyo-ink">{r.title}</h3>
                <p className="text-[13px] text-karyo-ink-secondary mt-1">{r.desc}</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-karyo-border">
              <span className="text-[12px] text-karyo-ink-muted">{r.meta}</span>
              <Button variant="secondary" size="sm" onClick={r.onExport}>
                <Download className="w-3.5 h-3.5" /> Export
              </Button>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
