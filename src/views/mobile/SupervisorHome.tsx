import React from 'react';
import {
  Truck,
  Camera,
  AlertTriangle,
  ClipboardEdit,
  Phone,
  CheckCircle2,
  MessageCircle,
  Clock,
} from 'lucide-react';
import { useKaryo } from '../../store/useKaryoStore';
import { useT } from '../../i18n/translations';
import { Badge } from '../../components/ui';

export const SupervisorHome: React.FC = () => {
  const {
    language,
    activeUser,
    activeMobileProjectId,
    projects,
    vendors,
    purchaseOrders,
    dispatches,
    tasks,
    siteLogs,
    toggleTask,
    openDeliveryConfirm,
    setMobileTab,
    pushToast,
  } = useKaryo();
  const t = useT(language);

  const site = projects.find((p) => p.id === activeMobileProjectId) ?? projects[0];
  const siteDispatches = dispatches.filter(
    (d) => d.projectId === site.id && ['Arrived at Site', 'In Transit', 'Dispatched'].includes(d.stage)
  );
  const heroDispatch = siteDispatches.find((d) => d.stage === 'Arrived at Site') ?? siteDispatches[0] ?? null;
  const siteTasks = tasks.filter((tk) => tk.projectId === site.id || !tk.projectId);
  const remainingTasks = siteTasks.filter((tk) => !tk.done).length;
  const recentLogs = siteLogs.slice(0, 3);
  const isAs = language === 'as';

  return (
    <div className="p-4 space-y-5 pb-6">
      {/* Calm Greeting (Replaces 3 stacked bars!) */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className={`text-[12px] text-karyo-ink-muted ${isAs ? 'font-assamese' : ''}`}>
            {activeUser.name} · {activeUser.title}
          </p>
          <h2 className="text-[17px] font-semibold text-karyo-ink leading-tight mt-0.5">{site.name}</h2>
        </div>
        <Badge tone="success" dot>{site.status}</Badge>
      </div>

      {/* HERO: Primary Arriving Truck Action Card */}
      {heroDispatch && (
        <section className="bg-karyo-obsidian text-white rounded-2xl p-4 space-y-3.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-300 ${isAs ? 'font-assamese' : ''}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                {heroDispatch.stage === 'Arrived at Site' ? t('mobArrivingNow') : heroDispatch.stage}
              </span>
              <h3 className="text-[16px] font-semibold mt-1 leading-snug">{heroDispatch.materialSummary}</h3>
              <p className="text-[12px] text-slate-300 mt-0.5">
                {vendors.find((v) => v.id === heroDispatch.vendorId)?.name} ·{' '}
                <span className="font-mono">{purchaseOrders.find((p) => p.id === heroDispatch.poId)?.poNumber}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 bg-white/10 rounded-xl p-2.5 text-[12px]">
            <div>
              <p className="text-slate-300 text-[10px] uppercase tracking-wider">{t('mobVehicleLabel')}</p>
              <p className="font-mono font-semibold mt-0.5">{heroDispatch.vehicleNumber}</p>
            </div>
            <div>
              <p className="text-slate-300 text-[10px] uppercase tracking-wider">{t('mobDriverLabel')}</p>
              <p className="font-medium mt-0.5 truncate">{heroDispatch.driverName}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openDeliveryConfirm(heroDispatch.id)}
              className={`flex-1 h-12 rounded-xl bg-white text-karyo-obsidian font-semibold text-[14px] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform ${isAs ? 'font-assamese' : ''}`}
            >
              <CheckCircle2 className="w-4 h-4 text-status-success" />
              {t('mobConfirmDelivery')}
            </button>
            <a
              href={`tel:${heroDispatch.driverPhone}`}
              aria-label={t('mobCall')}
              className="w-12 h-12 rounded-xl bg-white/15 text-white flex items-center justify-center shrink-0"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              type="button"
              aria-label={t('mobWhatsApp')}
              onClick={() => pushToast({ title: `WhatsApp opened for ${heroDispatch.driverName}.`, type: 'success' })}
              className="w-12 h-12 rounded-xl bg-status-success text-white flex items-center justify-center shrink-0"
            >
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </section>
      )}

      {/* 2×2 Tactile Quick Action Grid (Every button actually works!) */}
      <section className="space-y-2.5">
        <h3 className={`text-[13px] font-semibold text-karyo-ink ${isAs ? 'font-assamese' : ''}`}>{t('mobQuickActions')}</h3>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { icon: Truck, label: t('mobActDelivery'), sub: t('mobActDeliverySub'), tone: 'bg-karyo-accent-tint text-karyo-accent', action: () => openDeliveryConfirm('pick') },
            { icon: Camera, label: t('mobActChallan'), sub: t('mobActChallanSub'), tone: 'bg-status-success-tint text-status-success-text', action: () => setMobileTab('uploads') },
            { icon: AlertTriangle, label: t('mobActIssue'), sub: t('mobActIssueSub'), tone: 'bg-status-warning-tint text-status-warning-text', action: () => setMobileTab('updates') },
            { icon: ClipboardEdit, label: t('mobActLog'), sub: t('mobActLogSub'), tone: 'bg-karyo-surface-muted text-karyo-ink', action: () => setMobileTab('updates') },
          ].map((a) => (
            <button
              key={a.label}
              type="button"
              onClick={a.action}
              className="min-h-[96px] p-3.5 rounded-2xl bg-white border border-karyo-border hover:border-karyo-border-strong text-left flex flex-col justify-between active:scale-[0.98] transition-all"
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${a.tone}`}>
                <a.icon className="w-5 h-5" />
              </div>
              <div className="mt-2">
                <p className={`text-[13px] font-semibold text-karyo-ink leading-tight ${isAs ? 'font-assamese' : ''}`}>{a.label}</p>
                <p className={`text-[11px] text-karyo-ink-muted mt-0.5 leading-tight ${isAs ? 'font-assamese' : ''}`}>{a.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Pending Site Tasks (Synced with real confirm state!) */}
      <section className="bg-white border border-karyo-border rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className={`text-[14px] font-semibold text-karyo-ink ${isAs ? 'font-assamese' : ''}`}>{t('mobPendingTasks')}</h3>
          <span className={`text-[12px] text-karyo-ink-muted tnum ${isAs ? 'font-assamese' : ''}`}>
            {remainingTasks} {t('mobRemaining')}
          </span>
        </div>
        <div className="divide-y divide-karyo-border">
          {siteTasks.map((tk) => (
            <label key={tk.id} className="py-2.5 flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={tk.done}
                onChange={() => toggleTask(tk.id)}
                className="mt-0.5 w-5 h-5 rounded border-karyo-border-strong text-karyo-accent focus:ring-karyo-accent"
              />
              <div className="flex-1 min-w-0">
                <p className={`text-[13px] leading-snug ${tk.done ? 'line-through text-karyo-ink-muted' : 'text-karyo-ink font-medium'} ${isAs ? 'font-assamese' : ''}`}>
                  {isAs ? tk.titleAs : tk.title}
                </p>
                <p className={`text-[11px] mt-0.5 flex items-center gap-1 ${tk.urgent && !tk.done ? 'text-status-warning-text font-medium' : 'text-karyo-ink-muted'}`}>
                  <Clock className="w-3 h-3" /> {tk.dueText}
                </p>
              </div>
            </label>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="bg-white border border-karyo-border rounded-2xl p-4 space-y-3">
        <h3 className={`text-[14px] font-semibold text-karyo-ink ${isAs ? 'font-assamese' : ''}`}>{t('mobRecentActivity')}</h3>
        <div className="space-y-2.5">
          {recentLogs.map((l) => (
            <div key={l.id} className="flex items-start gap-2.5 text-[12px]">
              <span className={`mt-1 w-2 h-2 rounded-full shrink-0 ${l.syncState === 'queued' ? 'bg-status-warning' : 'bg-status-success'}`} />
              <div className="min-w-0 flex-1">
                <p className="text-karyo-ink font-medium leading-snug">{l.summary}</p>
                <p className="text-karyo-ink-muted mt-0.5">
                  {l.time} · {l.category} {l.syncState === 'queued' ? '· Queued Offline' : ''}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
