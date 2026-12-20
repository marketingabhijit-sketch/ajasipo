import React, { useState } from 'react';
import { Phone, CheckCircle2, Truck } from 'lucide-react';
import { useKaryo } from '../../store/useKaryoStore';
import { useT } from '../../i18n/translations';
import { Badge, EmptyState } from '../../components/ui';

export const SupervisorDeliveries: React.FC = () => {
  const { dispatches, vendors, projects, activeMobileProjectId, openDeliveryConfirm, language } = useKaryo();
  const t = useT(language);
  const [filter, setFilter] = useState<'active' | 'done'>('active');
  const isAs = language === 'as';

  const list = dispatches.filter((d) => {
    const isActive = ['Scheduled', 'Dispatched', 'In Transit', 'Arrived at Site'].includes(d.stage);
    return filter === 'active' ? isActive : !isActive;
  });

  return (
    <div className="p-4 space-y-4 pb-6">
      <div className="flex items-center justify-between">
        <h2 className={`text-[17px] font-semibold text-karyo-ink ${isAs ? 'font-assamese' : ''}`}>{t('mobTodayDeliveries')}</h2>
        <div className="inline-flex p-0.5 rounded-lg bg-white border border-karyo-border text-[12px]">
          <button type="button" onClick={() => setFilter('active')} className={`px-3 py-1 rounded-[6px] font-medium ${filter === 'active' ? 'bg-karyo-obsidian text-white' : 'text-karyo-ink-secondary'}`}>Active</button>
          <button type="button" onClick={() => setFilter('done')} className={`px-3 py-1 rounded-[6px] font-medium ${filter === 'done' ? 'bg-karyo-obsidian text-white' : 'text-karyo-ink-secondary'}`}>Completed</button>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="bg-white border border-karyo-border rounded-2xl">
          <EmptyState icon={<Truck className="w-5 h-5" />} title={t('mobNoDeliveries')} description={projects.find((p) => p.id === activeMobileProjectId)?.name ?? ''} />
        </div>
      ) : (
        <div className="space-y-3">
          {list.map((d) => {
            const v = vendors.find((x) => x.id === d.vendorId);
            const p = projects.find((x) => x.id === d.projectId);
            return (
              <article key={d.id} className="bg-white border border-karyo-border rounded-2xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[12px] font-semibold text-karyo-ink">{d.vehicleNumber}</span>
                    <h3 className="text-[14px] font-semibold text-karyo-ink mt-0.5">{d.materialSummary}</h3>
                    <p className="text-[12px] text-karyo-ink-muted">{v?.name} · {p?.name}</p>
                  </div>
                  <Badge tone={d.stage === 'Verified' || d.stage === 'Delivered' ? 'success' : d.stage === 'Arrived at Site' ? 'info' : 'warning'}>{d.stage}</Badge>
                </div>
                {filter === 'active' ? (
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => openDeliveryConfirm(d.id)} className={`flex-1 h-11 rounded-xl bg-karyo-obsidian text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 ${isAs ? 'font-assamese' : ''}`}>
                      <CheckCircle2 className="w-4 h-4" /> {t('mobConfirmDelivery')}
                    </button>
                    <a href={`tel:${d.driverPhone}`} aria-label={t('mobCall')} className="w-11 h-11 rounded-xl border border-karyo-border flex items-center justify-center text-karyo-ink">
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>
                ) : (
                  <p className="text-[12px] text-status-success-text font-medium tnum">
                    Received {d.receivedQty}/{d.dispatchedQty} {d.unit} · {d.grnNumber} {d.syncState === 'queued' ? '(Queued Offline)' : ''}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
