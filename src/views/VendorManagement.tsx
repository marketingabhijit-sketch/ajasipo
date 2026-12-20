import React, { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Building2,
  Phone,
  Mail,
  Landmark,
  ArrowRight,
  Pencil,
} from 'lucide-react';
import { useKaryo } from '../store/useKaryoStore';
import { formatINR } from '../lib/format';
import { Badge, Button, Drawer, EmptyState, inputCls, labelCls } from '../components/ui';
import { Vendor, VendorCategory } from '../types';

const CATEGORIES: ('All' | VendorCategory)[] = [
  'All',
  'Materials',
  'Transportation',
  'Labour',
  'Equipment',
  'Subcontractors',
  'Other services',
];

export const VendorManagement: React.FC = () => {
  const {
    vendors,
    invoices,
    payments,
    selectedEntityId,
    getVendorFinancials,
    addVendor,
    updateVendor,
    navigate,
  } = useKaryo();
  const [cat, setCat] = useState<'All' | VendorCategory>('All');
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState<string>(selectedEntityId && vendors.some((v) => v.id === selectedEntityId) ? selectedEntityId : vendors[0]?.id ?? '');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editing, setEditing] = useState<Vendor | null>(null);

  const [form, setForm] = useState({
    name: '',
    category: 'Labour' as VendorCategory,
    contactPerson: '',
    phone: '+91 ',
    email: '',
    gstin: '',
    pan: '',
    address: '',
    paymentTerms: 'Net 15 Days',
    creditDays: '15',
    tdsRate: '1',
    bankName: '',
    accountMasked: '',
    ifsc: '',
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vendors.filter((v) => {
      if (cat !== 'All' && v.category !== cat) return false;
      if (q && !`${v.name} ${v.contactPerson} ${v.gstin} ${v.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [vendors, cat, search]);

  const selectedVendor = filtered.find((v) => v.id === activeId) ?? filtered[0] ?? null;

  const openAdd = (presetCat?: VendorCategory) => {
    setEditing(null);
    setForm({
      name: '',
      category: presetCat ?? (cat === 'All' ? 'Materials' : cat),
      contactPerson: '',
      phone: '+91 ',
      email: '',
      gstin: '',
      pan: '',
      address: '',
      paymentTerms: 'Net 15 Days',
      creditDays: '15',
      tdsRate: '1',
      bankName: '',
      accountMasked: '',
      ifsc: '',
    });
    setDrawerOpen(true);
  };

  const openEdit = (v: Vendor) => {
    setEditing(v);
    setForm({
      name: v.name,
      category: v.category,
      contactPerson: v.contactPerson,
      phone: v.phone,
      email: v.email,
      gstin: v.gstin,
      pan: v.pan,
      address: v.address,
      paymentTerms: v.paymentTerms,
      creditDays: String(v.creditDays),
      tdsRate: String(v.tdsRate),
      bankName: v.bankName,
      accountMasked: v.accountMasked,
      ifsc: v.ifsc,
    });
    setDrawerOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateVendor(editing.id, {
        ...form,
        creditDays: Number(form.creditDays) || 0,
        tdsRate: Number(form.tdsRate) || 0,
      });
    } else {
      const created = addVendor({
        ...form,
        creditDays: Number(form.creditDays) || 0,
        tdsRate: Number(form.tdsRate) || 0,
        openingBalance: 0,
        rateCard: [],
      });
      setActiveId(created.id);
      setCat('All');
    }
    setDrawerOpen(false);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-karyo-ink">Vendors & Suppliers</h2>
          <p className="text-[13px] text-karyo-ink-secondary mt-0.5">
            {vendors.length} GSTIN-verified partners, approved rate cards, TDS profiles, and live payable balances.
          </p>
        </div>
        <Button variant="primary" onClick={() => openAdd()}>
          <Plus className="w-4 h-4" />
          Add Vendor
        </Button>
      </div>

      {/* Category Filter Chips + Real Search (Fixes wrong count & missing Dalmia!) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {CATEGORIES.map((c) => {
            const count = c === 'All' ? vendors.length : vendors.filter((v) => v.category === c).length;
            const active = cat === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 rounded-full text-[12px] font-medium border transition-colors ${
                  active
                    ? 'bg-karyo-obsidian text-white border-karyo-obsidian'
                    : 'bg-white text-karyo-ink-secondary border-karyo-border hover:text-karyo-ink hover:border-karyo-border-strong'
                }`}
              >
                {c} <span className={active ? 'text-slate-300' : 'text-karyo-ink-muted'}>({count})</span>
              </button>
            );
          })}
        </div>
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-karyo-ink-muted absolute left-3 top-2.5" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search vendor or GSTIN…"
            className={`${inputCls} pl-9`}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-karyo-border rounded-xl">
          <EmptyState
            icon={<Building2 className="w-5 h-5" />}
            title={cat === 'All' ? 'No vendors match your search' : `No ${cat} vendors yet`}
            description="Add a supplier with GSTIN, bank account, TDS rate, and approved rate card to issue purchase orders."
            action={
              <Button variant="primary" size="sm" onClick={() => openAdd(cat === 'All' ? 'Materials' : cat)}>
                <Plus className="w-3.5 h-3.5" />
                Add {cat === 'All' ? 'Vendor' : `${cat} Vendor`}
              </Button>
            }
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          {/* Directory Table (7 cols) */}
          <section className="xl:col-span-7 bg-white border border-karyo-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-karyo-rail border-b border-karyo-border text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                  <tr>
                    <th className="px-5 py-3">Vendor</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3 text-right">Total Billed</th>
                    <th className="px-5 py-3 text-right">Closing Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-karyo-border text-[13px]">
                  {filtered.map((v) => {
                    const vf = getVendorFinancials(v.id);
                    const isSelected = selectedVendor?.id === v.id;
                    return (
                      <tr
                        key={v.id}
                        onClick={() => setActiveId(v.id)}
                        className={`cursor-pointer transition-colors ${isSelected ? 'bg-karyo-accent-tint/50' : 'hover:bg-karyo-canvas/70'}`}
                      >
                        <td className="px-5 py-3.5">
                          <p className="font-semibold text-karyo-ink">{v.name}</p>
                          <p className="text-[12px] text-karyo-ink-muted">
                            {v.contactPerson} · <span className="font-mono text-[11px]">{v.gstin}</span>
                          </p>
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <Badge tone="neutral">{v.category}</Badge>
                        </td>
                        <td className="px-4 py-3.5 text-right tnum text-karyo-ink-secondary whitespace-nowrap">
                          {formatINR(vf.totalBilled)}
                        </td>
                        <td className="px-5 py-3.5 text-right tnum font-semibold whitespace-nowrap">
                          <span className={vf.closingBalance > 0 ? 'text-karyo-ink' : 'text-status-success-text'}>
                            {formatINR(vf.closingBalance)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Master-Detail Inspector (5 cols) */}
          {selectedVendor && (() => {
            const vf = getVendorFinancials(selectedVendor.id);
            const vInvs = invoices.filter((i) => i.vendorId === selectedVendor.id);
            const vPays = payments.filter((p) => p.vendorId === selectedVendor.id);
            return (
              <section className="xl:col-span-5 bg-white border border-karyo-border rounded-xl p-5 space-y-5 h-fit">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-[17px] font-semibold text-karyo-ink">{selectedVendor.name}</h3>
                      <Badge tone="success">{selectedVendor.paymentTerms}</Badge>
                    </div>
                    <p className="text-[12px] font-mono text-karyo-ink-muted mt-0.5">
                      GSTIN: {selectedVendor.gstin} · PAN: {selectedVendor.pan}
                    </p>
                  </div>
                  <Button variant="secondary" size="sm" onClick={() => openEdit(selectedVendor)}>
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-[12px] bg-karyo-canvas border border-karyo-border rounded-lg p-3.5">
                  <div>
                    <p className="text-karyo-ink-muted">Contact</p>
                    <p className="font-medium text-karyo-ink mt-0.5">{selectedVendor.contactPerson}</p>
                    <a href={`tel:${selectedVendor.phone}`} className="inline-flex items-center gap-1 text-karyo-accent mt-0.5 tnum hover:underline">
                      <Phone className="w-3 h-3" /> {selectedVendor.phone}
                    </a>
                  </div>
                  <div>
                    <p className="text-karyo-ink-muted">Email & TDS</p>
                    <p className="font-medium text-karyo-ink mt-0.5 truncate flex items-center gap-1">
                      <Mail className="w-3 h-3 text-karyo-ink-muted shrink-0" /> {selectedVendor.email || '—'}
                    </p>
                    <p className="text-karyo-ink-secondary mt-0.5 tnum">Default TDS: {selectedVendor.tdsRate}%</p>
                  </div>
                  <div className="col-span-2 pt-2 border-t border-karyo-border flex items-start gap-2">
                    <Landmark className="w-3.5 h-3.5 text-karyo-ink-muted shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-karyo-ink">{selectedVendor.bankName || 'Bank details pending'}</p>
                      <p className="font-mono text-[11px] text-karyo-ink-muted">
                        {selectedVendor.accountMasked} {selectedVendor.ifsc ? `· IFSC: ${selectedVendor.ifsc}` : ''}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-[12px] font-semibold uppercase tracking-wider text-karyo-ink-muted mb-2">
                    Approved Rate Card
                  </h4>
                  {selectedVendor.rateCard.length === 0 ? (
                    <p className="text-[12px] text-karyo-ink-muted bg-karyo-canvas rounded-lg px-3 py-2.5 border border-karyo-border">
                      No locked rate card items yet. Rates can be entered directly on purchase orders.
                    </p>
                  ) : (
                    <div className="border border-karyo-border rounded-lg divide-y divide-karyo-border text-[13px]">
                      {selectedVendor.rateCard.map((rc) => (
                        <div key={rc.id} className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                          <div>
                            <p className="font-medium text-karyo-ink">{rc.itemName}</p>
                            <p className="text-[11px] text-karyo-ink-muted">GST {rc.gstRate}%</p>
                          </div>
                          <span className="font-semibold text-karyo-ink tnum whitespace-nowrap">
                            {formatINR(rc.rate)} / {rc.unit}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-[12px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                      Recent Activity ({vInvs.length + vPays.length})
                    </h4>
                    <button
                      type="button"
                      onClick={() => navigate('finance', { entityId: selectedVendor.id })}
                      className="inline-flex items-center gap-1 text-[12px] font-medium text-karyo-accent hover:underline"
                    >
                      Open Full Ledger
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="space-y-2 text-[13px]">
                    {vInvs.slice(0, 2).map((inv) => (
                      <div key={inv.id} className="flex items-center justify-between py-1.5 border-b border-karyo-border">
                        <div>
                          <p className="font-mono text-[12px] text-karyo-ink">{inv.invoiceNumber}</p>
                          <p className="text-[11px] text-karyo-ink-muted">{inv.issueDate} · {inv.matchStatus}</p>
                        </div>
                        <span className="font-medium text-karyo-ink tnum">+{formatINR(inv.totalAmount)}</span>
                      </div>
                    ))}
                    {vPays.slice(0, 2).map((pay) => (
                      <div key={pay.id} className="flex items-center justify-between py-1.5 border-b border-karyo-border last:border-0">
                        <div>
                          <p className="font-mono text-[12px] text-status-success-text">{pay.utr}</p>
                          <p className="text-[11px] text-karyo-ink-muted">{pay.date} · {pay.method}</p>
                        </div>
                        <span className="font-medium text-status-success-text tnum">−{formatINR(pay.grossApplied)}</span>
                      </div>
                    ))}
                    <div className="pt-2 flex items-center justify-between text-[13px] font-semibold">
                      <span className="text-karyo-ink-secondary">Closing Payable Balance</span>
                      <span className="tnum text-karyo-ink">{formatINR(vf.closingBalance)}</span>
                    </div>
                  </div>
                </div>
              </section>
            );
          })()}
        </div>
      )}

      {/* Add / Edit Vendor Slide-Over Drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={editing ? `Edit ${editing.name}` : 'Add Vendor / Supplier'}
        subtitle="Include tax & bank details for 3-way match and NEFT/RTGS settlement."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className={labelCls}>Company Name *</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} placeholder="e.g., Barak Valley Labour Contractors" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as VendorCategory })} className={inputCls}>
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Contact Person *</label>
              <input required value={form.contactPerson} onChange={(e) => setForm({ ...form, contactPerson: e.target.value })} className={inputCls} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Mobile *</label>
              <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={`${inputCls} tnum`} />
            </div>
            <div>
              <label className={labelCls}>Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>GSTIN *</label>
              <input required value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value.toUpperCase() })} maxLength={15} placeholder="18ABCDE1234F1Z5" className={`${inputCls} font-mono`} />
            </div>
            <div>
              <label className={labelCls}>PAN</label>
              <input value={form.pan} onChange={(e) => setForm({ ...form, pan: e.target.value.toUpperCase() })} maxLength={10} placeholder="ABCDE1234F" className={`${inputCls} font-mono`} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Payment Terms</label>
              <select
                value={form.paymentTerms}
                onChange={(e) => setForm({ ...form, paymentTerms: e.target.value })}
                className={inputCls}
              >
                <option>Due on Delivery</option>
                <option>Net 7 Days</option>
                <option>Net 10 Days</option>
                <option>Net 15 Days</option>
                <option>Net 30 Days</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Default TDS Rate (%)</label>
              <input type="number" step="0.1" value={form.tdsRate} onChange={(e) => setForm({ ...form, tdsRate: e.target.value })} className={`${inputCls} tnum`} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Registered Address</label>
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={inputCls} />
          </div>
          <div className="pt-2 border-t border-karyo-border space-y-3">
            <p className="text-[12px] font-semibold text-karyo-ink">Bank Account (NEFT / RTGS)</p>
            <div>
              <label className={labelCls}>Bank & Branch</label>
              <input value={form.bankName} onChange={(e) => setForm({ ...form, bankName: e.target.value })} className={inputCls} placeholder="e.g., HDFC Bank, Dispur" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Account No.</label>
                <input value={form.accountMasked} onChange={(e) => setForm({ ...form, accountMasked: e.target.value })} className={`${inputCls} font-mono`} />
              </div>
              <div>
                <label className={labelCls}>IFSC Code</label>
                <input value={form.ifsc} onChange={(e) => setForm({ ...form, ifsc: e.target.value.toUpperCase() })} className={`${inputCls} font-mono`} />
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-karyo-border">
            <Button type="button" variant="secondary" onClick={() => setDrawerOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">{editing ? 'Save Changes' : 'Add Vendor'}</Button>
          </div>
        </form>
      </Drawer>
    </div>
  );
};
