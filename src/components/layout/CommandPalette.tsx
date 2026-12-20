import React, { useMemo, useState, useEffect, useRef } from 'react';
import {
  Search,
  FolderKanban,
  Building2,
  ClipboardList,
  Truck,
  Receipt,
  Plus,
  Smartphone,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { useKaryo } from '../../store/useKaryoStore';
import { formatINRCompact, calcPOTotals } from '../../lib/format';

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    projects,
    vendors,
    purchaseOrders,
    dispatches,
    invoices,
    navigate,
    setQuickModal,
    setActiveRole,
  } = useKaryo();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [commandPaletteOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items: { id: string; group: string; title: string; subtitle: string; icon: React.ReactNode; onSelect: () => void }[] = [];

    // Quick actions
    const actions = [
      { id: 'act-po', title: 'Create Purchase Order', subtitle: 'Multi-line PO with live GST & budget check', icon: <Plus className="w-4 h-4" />, run: () => setQuickModal('new-po') },
      { id: 'act-proj', title: 'Create New Project', subtitle: 'Set budget & cost-head allocation', icon: <Plus className="w-4 h-4" />, run: () => setQuickModal('new-project') },
      { id: 'act-pay', title: 'Record Vendor Payment', subtitle: 'Partial/full settlement with TDS & UTR proof', icon: <Plus className="w-4 h-4" />, run: () => setQuickModal('record-payment') },
      { id: 'act-mob', title: 'Open Site Supervisor Field App', subtitle: 'Preview 390px mobile delivery confirmation', icon: <Smartphone className="w-4 h-4" />, run: () => setActiveRole('supervisor') },
    ];
    for (const a of actions) {
      if (!q || a.title.toLowerCase().includes(q) || a.subtitle.toLowerCase().includes(q)) {
        items.push({ id: a.id, group: 'Actions', title: a.title, subtitle: a.subtitle, icon: a.icon, onSelect: a.run });
      }
    }

    for (const p of projects) {
      if (!q || p.name.toLowerCase().includes(q) || p.district.toLowerCase().includes(q) || p.client.toLowerCase().includes(q)) {
        items.push({
          id: `p-${p.id}`,
          group: 'Projects',
          title: p.name,
          subtitle: `${p.district} · ${p.client} · ${formatINRCompact(p.approvedBudget)}`,
          icon: <FolderKanban className="w-4 h-4" />,
          onSelect: () => navigate('project-detail', { projectId: p.id }),
        });
      }
    }

    for (const v of vendors) {
      if (!q || v.name.toLowerCase().includes(q) || v.gstin.toLowerCase().includes(q) || v.category.toLowerCase().includes(q)) {
        items.push({
          id: `v-${v.id}`,
          group: 'Vendors',
          title: v.name,
          subtitle: `${v.category} · ${v.gstin}`,
          icon: <Building2 className="w-4 h-4" />,
          onSelect: () => navigate('vendors', { entityId: v.id }),
        });
      }
    }

    for (const po of purchaseOrders) {
      if (!q || po.poNumber.toLowerCase().includes(q) || po.lines.some((l) => l.description.toLowerCase().includes(q))) {
        items.push({
          id: `po-${po.id}`,
          group: 'Purchase Orders',
          title: po.poNumber,
          subtitle: `${po.approvalStatus} · ${formatINRCompact(calcPOTotals(po.lines).total)}`,
          icon: <ClipboardList className="w-4 h-4" />,
          onSelect: () => navigate('procurement', { entityId: po.id }),
        });
      }
    }

    for (const d of dispatches) {
      if (!q || d.vehicleNumber.toLowerCase().includes(q) || d.driverName.toLowerCase().includes(q) || d.materialSummary.toLowerCase().includes(q)) {
        items.push({
          id: `d-${d.id}`,
          group: 'Dispatches',
          title: `${d.vehicleNumber} · ${d.materialSummary}`,
          subtitle: `${d.stage} · Driver: ${d.driverName}`,
          icon: <Truck className="w-4 h-4" />,
          onSelect: () => navigate('dispatch', { entityId: d.id }),
        });
      }
    }

    for (const inv of invoices) {
      if (!q || inv.invoiceNumber.toLowerCase().includes(q)) {
        items.push({
          id: `inv-${inv.id}`,
          group: 'Invoices',
          title: inv.invoiceNumber,
          subtitle: `${inv.matchStatus} · ${formatINRCompact(inv.totalAmount)}`,
          icon: <Receipt className="w-4 h-4" />,
          onSelect: () => navigate('finance', { entityId: inv.id }),
        });
      }
    }

    return items.slice(0, 14);
  }, [query, projects, vendors, purchaseOrders, dispatches, invoices, navigate, setQuickModal, setActiveRole]);

  if (!commandPaletteOpen) return null;

  const grouped = results.reduce<Record<string, typeof results>>((acc, item) => {
    (acc[item.group] = acc[item.group] || []).push(item);
    return acc;
  }, {});

  return (
    <div className="fixed inset-0 z-[55] flex items-start justify-center pt-[12vh] px-4 bg-karyo-obsidian/40 backdrop-blur-[2px] animate-fade-in">
      <div className="fixed inset-0" onClick={() => setCommandPaletteOpen(false)} />
      <div className="relative z-10 w-full max-w-xl bg-white border border-karyo-border rounded-xl shadow-modal overflow-hidden animate-slide-up">
        <div className="flex items-center gap-2.5 px-4 h-12 border-b border-karyo-border">
          <Search className="w-4 h-4 text-karyo-ink-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, POs, vendors, vehicles, invoices, or run an action…"
            className="flex-1 bg-transparent text-[14px] text-karyo-ink placeholder:text-karyo-ink-muted focus:outline-none"
          />
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[11px] font-mono text-karyo-ink-muted bg-karyo-surface-muted border border-karyo-border rounded">
            ESC
          </kbd>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-[13px] text-karyo-ink-muted">
              No matches for “{query}”. Try a PO number, GSTIN, vehicle plate, or project name.
            </div>
          ) : (
            Object.entries(grouped).map(([group, list]) => (
              <div key={group} className="mb-2 last:mb-0">
                <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                  {group}
                </div>
                {list.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      item.onSelect();
                      setCommandPaletteOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left hover:bg-karyo-surface-muted transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-md bg-karyo-canvas border border-karyo-border flex items-center justify-center text-karyo-ink-secondary group-hover:text-karyo-accent shrink-0">
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-medium text-karyo-ink truncate">{item.title}</p>
                      <p className="text-[12px] text-karyo-ink-muted truncate">{item.subtitle}</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-karyo-ink-muted opacity-0 group-hover:opacity-100 shrink-0" />
                  </button>
                ))}
              </div>
            ))
          )}
        </div>
        <div className="px-4 py-2 border-t border-karyo-border bg-karyo-rail flex items-center justify-between text-[11px] text-karyo-ink-muted">
          <span className="flex items-center gap-1.5"><FileText className="w-3 h-3" /> KARYO Command Palette</span>
          <span>Click any item to jump directly</span>
        </div>
      </div>
    </div>
  );
};
