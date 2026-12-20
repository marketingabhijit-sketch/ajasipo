import React, { useState, useEffect } from 'react';
import {
  Phone,
  MessageCircle,
  Truck,
  CheckCircle2,
  AlertTriangle,
  Upload,
  Smartphone,
} from 'lucide-react';
import { useKaryo } from '../store/useKaryoStore';
import { DispatchStage } from '../types';
import { Badge, Button, EmptyState, inputCls, labelCls } from '../components/ui';

const STAGES: DispatchStage[] = ['Scheduled', 'Dispatched', 'In Transit', 'Arrived at Site', 'Delivered', 'Verified'];

export const DispatchTracker: React.FC = () => {
  const {
    dispatches,
    projects,
    vendors,
    purchaseOrders,
    selectedEntityId,
    advanceDispatchStage,
    openDeliveryConfirm,
    setActiveRole,
    pushToast,
    navigate,
  } = useKaryo();

  const [stageFilter, setStageFilter] = useState<'all' | DispatchStage>('all');
  const [activeId, setActiveId] = useState<string>(selectedEntityId && dispatches.some((d) => d.id === selectedEntityId) ? selectedEntityId : dispatches[0]?.id ?? '');
  const [verifyQty, setVerifyQty] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (selectedEntityId && dispatches.some((d) => d.id === selectedEntityId)) {
      setActiveId(selectedEntityId);
    }
  }, [selectedEntityId, dispatches]);

  const filtered = stageFilter === 'all' ? dispatches : dispatches.filter((d) => d.stage === stageFilter);
  const selected = dispatches.find((d) => d.id === activeId) ?? filtered[0] ?? null;

  useEffect(() => {
    if (selected) {
      setVerifyQty(String(selected.receivedQty ?? selected.dispatchedQty));
      setNote('');
    }
  }, [selected?.id]);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-karyo-ink">Dispatch & Receiving Tracker</h2>
          <p className="text-[13px] text-karyo-ink-secondary mt-0.5">
            Track shipments from supplier gate to verified GRN with full audit timeline.
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={() => {
            setActiveRole('supervisor');
            openDeliveryConfirm('pick');
          }}
        >
          <Smartphone className="w-4 h-4" />
          Field Confirm Mode
        </Button>
      </div>

      {/* Clean Compact Pipeline Filter Strip (Replaces 6 giant duplicate KPI boxes!) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setStageFilter('all')}
          className={`px-3 py-1.5 rounded-full text-[12px] font-medium border whitespace-nowrap ${
            stageFilter === 'all' ? 'bg-karyo-obsidian text-white border-karyo-obsidian' : 'bg-white text-karyo-ink-secondary border-karyo-border'
          }`}
        >
          All ({dispatches.length})
        </button>
        {STAGES.map((st) => {
          const count = dispatches.filter((d) => d.stage === st).length;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStageFilter(st)}
              className={`px-3 py-1.5 rounded-full text-[12px] font-medium border whitespace-nowrap ${
                stageFilter === st ? 'bg-karyo-obsidian text-white border-karyo-obsidian' : 'bg-white text-karyo-ink-secondary border-karyo-border hover:text-karyo-ink'
              }`}
            >
              {st} <span className={stageFilter === st ? 'text-slate-300' : 'text-karyo-ink-muted'}>({count})</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-karyo-border rounded-xl">
          <EmptyState
            icon={<Truck className="w-5 h-5" />}
            title={`No shipments in "${stageFilter}"`}
            description="Shipments automatically move through stages as drivers dispatch and supervisors confirm arrival."
            action={<Button variant="secondary" size="sm" onClick={() => setStageFilter('all')}>Show all shipments</Button>}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          {/* Shipment List (7 cols) */}
          <section className="xl:col-span-7 bg-white border border-karyo-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-karyo-rail border-b border-karyo-border text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                  <tr>
                    <th className="px-5 py-3">Vehicle & PO</th>
                    <th className="px-4 py-3">Material & Site</th>
                    <th className="px-4 py-3">ETA / Arrival</th>
                    <th className="px-5 py-3 text-right">Stage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-karyo-border text-[13px]">
                  {filtered.map((d) => {
                    const po = purchaseOrders.find((x) => x.id === d.poId);
                    const p = projects.find((x) => x.id === d.projectId);
                    const active = selected?.id === d.id;
                    const tone = d.stage === 'Verified' ? 'success' : d.stage === 'Arrived at Site' ? 'info' : d.delayedNote ? 'danger' : 'warning';
                    return (
                      <tr
                        key={d.id}
                        onClick={() => setActiveId(d.id)}
                        className={`cursor-pointer transition-colors ${active ? 'bg-karyo-accent-tint/50' : 'hover:bg-karyo-canvas/70'}`}
                      >
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <p className="font-mono text-[12px] font-semibold text-karyo-ink">{d.vehicleNumber}</p>
                          <p className="font-mono text-[11px] text-karyo-ink-muted">{po?.poNumber}</p>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="font-medium text-karyo-ink">{d.materialSummary}</p>
                          <p className="text-[12px] text-karyo-ink-muted">{p?.name}</p>
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <span className={`text-[12px] ${d.delayedNote ? 'text-status-danger-text font-medium' : 'text-karyo-ink-secondary'}`}>
                            {d.eta}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                          <Badge tone={tone}>{d.stage}</Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Inspector Drawer Panel (5 cols) */}
          {selected && (() => {
            const p = projects.find((x) => x.id === selected.projectId);
            const v = vendors.find((x) => x.id === selected.vendorId);
            const stageIdx = STAGES.indexOf(selected.stage);
            return (
              <section className="xl:col-span-5 bg-white border border-karyo-border rounded-xl p-5 space-y-5 h-fit">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[16px] font-semibold text-karyo-ink">{selected.vehicleNumber}</p>
                    <p className="text-[12px] text-karyo-ink-secondary mt-0.5">{p?.name} · {v?.name}</p>
                  </div>
                  <Badge tone={selected.stage === 'Verified' ? 'success' : selected.delayedNote ? 'danger' : 'info'}>{selected.stage}</Badge>
                </div>

                {selected.delayedNote && (
                  <div className="p-3 rounded-lg bg-status-danger-tint border border-status-danger-border flex items-start gap-2 text-[12px] text-status-danger-text">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{selected.delayedNote}</span>
                  </div>
                )}

                {/* Driver Card */}
                <div className="bg-karyo-canvas border border-karyo-border rounded-lg p-3.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-karyo-ink-muted">{selected.vehicleType}</p>
                    <p className="text-[13px] font-semibold text-karyo-ink">{selected.driverName}</p>
                    <p className="text-[12px] font-mono text-karyo-ink-secondary">{selected.driverPhone}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a href={`tel:${selected.driverPhone}`} className="inline-flex items-center gap-1 h-8 px-2.5 rounded-md bg-white border border-karyo-border text-[12px] font-medium text-karyo-ink hover:bg-karyo-surface-muted">
                      <Phone className="w-3.5 h-3.5" /> Call
                    </a>
                    <button
                      type="button"
                      onClick={() => pushToast({ title: `WhatsApp chat opened with ${selected.driverName}.`, type: 'success' })}
                      className="inline-flex items-center gap-1 h-8 px-2.5 rounded-md bg-status-success text-white text-[12px] font-medium hover:bg-emerald-700"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                    </button>
                  </div>
                </div>

                {/* 6-Stage Progress Bar */}
                <div>
                  <div className="grid grid-cols-6 gap-1 mb-1.5">
                    {STAGES.map((st, idx) => (
                      <div key={st} className={`h-1.5 rounded-full ${idx <= stageIdx ? 'bg-karyo-accent' : 'bg-karyo-border'}`} />
                    ))}
                  </div>
                  <div className="grid grid-cols-6 text-[10px] text-karyo-ink-muted text-center">
                    <span>Sched</span><span>Disp</span><span>Transit</span><span>Arrived</span><span>Deliv</span><span>Verif</span>
                  </div>
                </div>

                {/* Real Checkpoint Timeline */}
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted mb-3">
                    Shipment Timeline
                  </h4>
                  <div className="space-y-3 border-l-2 border-karyo-border pl-4 ml-1">
                    {selected.events.map((ev) => (
                      <div key={ev.id} className="relative text-[12px]">
                        <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-karyo-accent ring-4 ring-white" />
                        <p className="font-semibold text-karyo-ink">{ev.stage} <span className="font-normal text-karyo-ink-muted">· {ev.timestamp}</span></p>
                        <p className="text-karyo-ink-secondary">{ev.note}</p>
                        <p className="text-[11px] text-karyo-ink-muted">By {ev.actor}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inline Verification Action */}
                {selected.stage !== 'Verified' ? (
                  <div className="pt-4 border-t border-karyo-border space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Dispatched ({selected.unit})</label>
                        <input value={selected.dispatchedQty} readOnly className={`${inputCls} bg-karyo-canvas tnum`} />
                      </div>
                      <div>
                        <label className={labelCls}>Received ({selected.unit})</label>
                        <input value={verifyQty} onChange={(e) => setVerifyQty(e.target.value)} type="number" className={`${inputCls} tnum`} />
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Verification / Status Note</label>
                      <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Optional remark or shortage note…" className={inputCls} />
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="secondary" className="flex-1" onClick={() => navigate('documents')}>
                        <Upload className="w-3.5 h-3.5" /> Challan
                      </Button>
                      <Button
                        variant="primary"
                        className="flex-1"
                        onClick={() => advanceDispatchStage(selected.id, 'Verified', note || `Verified ${verifyQty} ${selected.unit} at office.`)}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Verify Receipt
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-status-success-tint border border-status-success-border flex items-center justify-between text-[12px] text-status-success-text">
                    <span className="font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Verified · {selected.grnNumber ?? 'GRN Complete'}
                    </span>
                    <button type="button" onClick={() => navigate('finance')} className="underline font-semibold">
                      3-Way Match
                    </button>
                  </div>
                )}
              </section>
            );
          })()}
        </div>
      )}
    </div>
  );
};
