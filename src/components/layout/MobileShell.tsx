import React, { useState } from 'react';
import {
  Home,
  Truck,
  Camera,
  ClipboardEdit,
  MapPin,
  ChevronDown,
  Monitor,
  Wifi,
  WifiOff,
  Check,
} from 'lucide-react';
import { useKaryo } from '../../store/useKaryoStore';
import { useT } from '../../i18n/translations';
import { MobileTab } from '../../types';
import { KaryoMark, OfflineBanner } from '../ui';

export const MobileShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    mobileTab,
    setMobileTab,
    language,
    setLanguage,
    projects,
    activeMobileProjectId,
    setActiveMobileProjectId,
    isOffline,
    setIsOffline,
    syncOfflineQueue,
    dispatches,
    documents,
    siteLogs,
    setActiveRole,
  } = useKaryo();
  const t = useT(language);
  const [sitePickerOpen, setSitePickerOpen] = useState(false);

  const activeProject = projects.find((p) => p.id === activeMobileProjectId) ?? projects[0];
  const queuedCount =
    dispatches.filter((d) => d.syncState === 'queued').length +
    documents.filter((d) => d.syncState === 'queued').length +
    siteLogs.filter((l) => l.syncState === 'queued').length;

  const tabs: { id: MobileTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: 'home', label: t('mobTabHome'), icon: Home },
    {
      id: 'deliveries',
      label: t('mobTabDeliveries'),
      icon: Truck,
      badge: dispatches.filter((d) => d.stage === 'Arrived at Site' || d.stage === 'In Transit').length || undefined,
    },
    { id: 'uploads', label: t('mobTabUploads'), icon: Camera },
    { id: 'updates', label: t('mobTabUpdates'), icon: ClipboardEdit },
  ];

  return (
    <div className="min-h-screen bg-slate-200/70 flex flex-col items-center justify-start sm:py-6">
      {/* Helpful Desktop Preview Switch Bar */}
      <div className="hidden sm:flex items-center justify-between w-full max-w-[402px] mb-3 px-1 text-[12px] text-karyo-ink-secondary">
        <span className="font-medium">KARYO Field App · 390px Preview</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOffline(!isOffline)}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[11px] font-medium transition-colors ${
              isOffline
                ? 'bg-status-warning-tint border-status-warning-border text-status-warning-text'
                : 'bg-white border-karyo-border text-karyo-ink-secondary hover:text-karyo-ink'
            }`}
          >
            {isOffline ? <WifiOff className="w-3 h-3" /> : <Wifi className="w-3 h-3" />}
            {isOffline ? 'Offline' : 'Simulate Offline'}
          </button>
          <button
            type="button"
            onClick={() => setActiveRole('owner')}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white border border-karyo-border text-[11px] font-medium text-karyo-ink hover:bg-karyo-canvas"
          >
            <Monitor className="w-3 h-3" />
            Desktop
          </button>
        </div>
      </div>

      {/* True Non-Clipping Flex Column Mobile Viewport Frame */}
      <div className="w-full sm:w-[390px] h-dvh sm:h-[812px] bg-karyo-canvas flex flex-col overflow-hidden sm:rounded-[28px] sm:border-[6px] sm:border-karyo-obsidian sm:shadow-modal relative">
        {/* Minimal Persistent Header (56px — replaces 3-bar stacked Stitch header!) */}
        <header className="shrink-0 h-14 bg-white border-b border-karyo-border px-3.5 flex items-center justify-between gap-2 pt-safe z-20">
          <div className="flex items-center gap-2 min-w-0">
            <KaryoMark size={26} />
            <div className="relative min-w-0">
              <button
                type="button"
                onClick={() => setSitePickerOpen((o) => !o)}
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-karyo-canvas border border-karyo-border text-left max-w-[178px]"
              >
                <MapPin className="w-3 h-3 text-karyo-accent shrink-0" />
                <span className="text-[12px] font-semibold text-karyo-ink truncate">
                  {activeProject.name.split(' ')[0]} {activeProject.name.split(' ')[1]}
                </span>
                <ChevronDown className="w-3 h-3 text-karyo-ink-muted shrink-0" />
              </button>
              {sitePickerOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setSitePickerOpen(false)} />
                  <div className="absolute left-0 top-[calc(100%+6px)] z-40 w-64 bg-white border border-karyo-border rounded-xl shadow-popover p-1.5">
                    {projects.slice(0, 4).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setActiveMobileProjectId(p.id);
                          setSitePickerOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left hover:bg-karyo-surface-muted"
                      >
                        <div className="min-w-0 pr-2">
                          <p className="text-[12px] font-semibold text-karyo-ink truncate">{p.name}</p>
                          <p className="text-[11px] text-karyo-ink-muted truncate">{p.district}</p>
                        </div>
                        {p.id === activeMobileProjectId && <Check className="w-3.5 h-3.5 text-karyo-accent shrink-0" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center p-0.5 rounded-lg bg-karyo-canvas border border-karyo-border shrink-0"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 rounded-[6px] text-[11px] font-semibold transition-colors ${
                language === 'en' ? 'bg-karyo-obsidian text-white' : 'text-karyo-ink-secondary'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('as')}
              className={`px-2 py-1 rounded-[6px] text-[11px] font-assamese font-semibold transition-colors ${
                language === 'as' ? 'bg-karyo-obsidian text-white' : 'text-karyo-ink-secondary'
              }`}
            >
              অসমীয়া
            </button>
          </div>
        </header>

        {/* Honest Offline / Sync Queue Banner */}
        <OfflineBanner
          offline={isOffline}
          queuedCount={queuedCount}
          onSync={syncOfflineQueue}
          offlineLabel={t('mobOffline')}
          queuedSuffix={t('mobQueuedSuffix')}
          syncLabel={t('mobSyncNow')}
        />

        {/* Scrollable Content — flex-1 prevents bottom nav from EVER overlapping cards! */}
        <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>

        {/* Fixed Safe-Area Bottom Navigation (4 crisp tabs in thumb zone) */}
        <nav
          aria-label="Field App Navigation"
          className="shrink-0 bg-white border-t border-karyo-border pb-safe z-20"
        >
          <div className="grid grid-cols-4 h-16">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = mobileTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMobileTab(tab.id)}
                  className={`relative flex flex-col items-center justify-center gap-0.5 transition-colors ${
                    active ? 'text-karyo-accent' : 'text-karyo-ink-muted hover:text-karyo-ink'
                  }`}
                >
                  <div className="relative">
                    <Icon className="w-5 h-5" />
                    {tab.badge && (
                      <span className="absolute -top-1 -right-2 min-w-[14px] h-[14px] px-1 rounded-full bg-status-warning text-white text-[9px] font-bold flex items-center justify-center tnum">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className={`text-[11px] font-medium leading-tight ${language === 'as' ? 'font-assamese' : ''}`}>
                    {tab.label}
                  </span>
                  {active && <span className="absolute top-0 inset-x-5 h-[2px] rounded-full bg-karyo-accent" />}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
};
