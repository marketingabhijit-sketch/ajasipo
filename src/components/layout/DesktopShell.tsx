import React, { useState } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Building2,
  ClipboardList,
  Truck,
  Wallet,
  Files,
  BarChart3,
  Bell,
  Settings,
  Search,
  Plus,
  ChevronDown,
  PanelLeftClose,
  PanelLeftOpen,
  Smartphone,
  LogOut,
  Check,
  Inbox,
  FileUp,
  CreditCard,
  FolderPlus,
  PlayCircle,
} from 'lucide-react';
import { useKaryo } from '../../store/useKaryoStore';
import { useT } from '../../i18n/translations';
import { DesktopRoute, UserRole } from '../../types';
import { KaryoMark, KaryoWordmark, Button } from '../ui';

interface NavGroup {
  labelKey: 'grpWorkspace' | 'grpOperations' | 'grpFinance' | 'grpSystem';
  items: { id: DesktopRoute; labelKey: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[];
}

export const DesktopShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    route,
    navigate,
    language,
    setLanguage,
    settings,
    activeUser,
    activeRole,
    setActiveRole,
    logout,
    setCommandPaletteOpen,
    setInboxOpen,
    notifications,
    getPortfolioFinancials,
    setQuickModal,
  } = useKaryo();
  const t = useT(language);
  const [collapsed, setCollapsed] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [wsOpen, setWsOpen] = useState(false);

  const pf = getPortfolioFinancials();
  const unreadCount = notifications.filter((n) => !n.read).length;

  const groups: NavGroup[] = [
    {
      labelKey: 'grpWorkspace',
      items: [
        { id: 'overview', labelKey: 'navOverview', icon: LayoutDashboard },
        { id: 'projects', labelKey: 'navProjects', icon: FolderKanban },
      ],
    },
    {
      labelKey: 'grpOperations',
      items: [
        { id: 'vendors', labelKey: 'navVendors', icon: Building2 },
        { id: 'procurement', labelKey: 'navProcurement', icon: ClipboardList, badge: pf.pendingPOs.length || undefined },
        { id: 'dispatch', labelKey: 'navDispatch', icon: Truck, badge: pf.inTransitCount || undefined },
      ],
    },
    {
      labelKey: 'grpFinance',
      items: [
        { id: 'finance', labelKey: 'navFinance', icon: Wallet, badge: pf.overdueCount + pf.discrepancyCount || undefined },
        { id: 'documents', labelKey: 'navDocuments', icon: Files },
        { id: 'reports', labelKey: 'navReports', icon: BarChart3 },
      ],
    },
    {
      labelKey: 'grpSystem',
      items: [
        { id: 'notifications', labelKey: 'navNotifications', icon: Bell },
        { id: 'settings', labelKey: 'navSettings', icon: Settings },
      ],
    },
  ];

  const routeTitle: Record<DesktopRoute, string> = {
    overview: t('navOverview'),
    projects: t('navProjects'),
    'project-detail': `${t('navProjects')} / Workspace`,
    vendors: t('navVendors'),
    procurement: t('navProcurement'),
    dispatch: t('navDispatch'),
    finance: t('navFinance'),
    documents: t('navDocuments'),
    reports: t('navReports'),
    notifications: 'Notifications & WhatsApp Digest',
    settings: t('navSettings'),
  };

  const roles: { id: UserRole; label: string; desc: string }[] = [
    { id: 'owner', label: 'Owner', desc: 'Executive overview & approvals' },
    { id: 'admin', label: 'Administrator', desc: 'Ops, team & workflow rules' },
    { id: 'accountant', label: 'Accountant', desc: '3-way match, ledger & payouts' },
    { id: 'supervisor', label: 'Site Supervisor', desc: 'Opens 390px Field App' },
  ];

  const isActive = (id: DesktopRoute) => route === id || (id === 'projects' && route === 'project-detail');

  return (
    <div className="min-h-screen flex bg-karyo-canvas text-karyo-ink">
      {/* Light Architectural Left Navigation Rail */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 bg-karyo-rail border-r border-karyo-border sticky top-0 h-screen transition-[width] duration-200 ${
          collapsed ? 'w-[68px]' : 'w-[240px]'
        }`}
      >
        {/* Brand + Workspace Switcher */}
        <div className="h-14 px-3.5 border-b border-karyo-border flex items-center justify-between gap-2">
          {collapsed ? (
            <button type="button" onClick={() => navigate('overview')} className="mx-auto">
              <KaryoMark size={28} />
            </button>
          ) : (
            <button type="button" onClick={() => navigate('overview')} className="text-left min-w-0">
              <KaryoWordmark size="md" subtitle={t('suiteName')} />
            </button>
          )}
          {!collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse sidebar"
              className="w-7 h-7 rounded-md flex items-center justify-center text-karyo-ink-muted hover:text-karyo-ink hover:bg-karyo-surface-muted shrink-0"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Workspace Switcher Dropdown (Tenant separated from KARYO brand!) */}
        {!collapsed && (
          <div className="px-3 pt-3 relative">
            <button
              type="button"
              onClick={() => setWsOpen((o) => !o)}
              className="w-full px-2.5 py-2 rounded-lg bg-white border border-karyo-border hover:border-karyo-border-strong flex items-center justify-between gap-2 text-left transition-colors"
            >
              <div className="min-w-0">
                <p className="text-[12px] font-semibold text-karyo-ink truncate">{settings.companyName}</p>
                <p className="text-[10px] font-mono text-karyo-ink-muted truncate">{settings.gstin}</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-karyo-ink-muted shrink-0" />
            </button>
            {wsOpen && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setWsOpen(false)} />
                <div className="absolute left-3 right-3 top-[calc(100%+4px)] z-30 bg-white border border-karyo-border rounded-lg shadow-popover p-1.5 text-[12px]">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                    Workspaces
                  </div>
                  <div className="flex items-center justify-between px-2 py-1.5 rounded-md bg-karyo-accent-tint/60 text-karyo-ink font-medium">
                    <span className="truncate">{settings.companyName}</span>
                    <Check className="w-3.5 h-3.5 text-karyo-accent shrink-0" />
                  </div>
                  <div className="mt-1 pt-1 border-t border-karyo-border px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                    KARYO Suite
                  </div>
                  <div className="px-2 py-1.5 text-karyo-ink flex items-center justify-between">
                    <span>KARYO Operations</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-status-success-tint text-status-success-text font-medium">Active</span>
                  </div>
                  <div className="px-2 py-1.5 text-karyo-ink-muted flex items-center justify-between">
                    <span>KARYO People</span>
                    <span className="text-[10px]">Soon</span>
                  </div>
                  <div className="px-2 py-1.5 text-karyo-ink-muted flex items-center justify-between">
                    <span>KARYO Inventory</span>
                    <span className="text-[10px]">Soon</span>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Quick Inbox Row */}
        <div className="px-3 pt-3">
          <button
            type="button"
            onClick={() => setInboxOpen(true)}
            className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[13px] font-medium text-karyo-ink-secondary hover:text-karyo-ink hover:bg-white border border-transparent hover:border-karyo-border transition-colors ${
              collapsed ? 'justify-center px-0' : ''
            }`}
            title={t('navInbox')}
          >
            <Inbox className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="flex-1 text-left">{t('navInbox')}</span>}
            {!collapsed && unreadCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-status-danger-tint text-status-danger-text text-[11px] font-semibold leading-none tnum">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* Grouped Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-4" aria-label="Primary">
          {groups.map((grp) => (
            <div key={grp.labelKey}>
              {!collapsed && (
                <div className="px-2.5 mb-1 text-[11px] font-medium text-karyo-ink-muted">
                  {t(grp.labelKey)}
                </div>
              )}
              <div className="space-y-0.5">
                {grp.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      title={collapsed ? t(item.labelKey as keyof typeof t) : undefined}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[13px] transition-colors relative ${
                        collapsed ? 'justify-center px-0' : ''
                      } ${
                        active
                          ? 'bg-white text-karyo-ink font-semibold border border-karyo-border shadow-[0_1px_2px_rgba(15,23,42,0.04)]'
                          : 'text-karyo-ink-secondary font-medium hover:text-karyo-ink hover:bg-karyo-surface-muted/80 border border-transparent'
                      }`}
                    >
                      {active && !collapsed && (
                        <span className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-karyo-accent" />
                      )}
                      <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-karyo-accent' : 'text-karyo-ink-muted'}`} />
                      {!collapsed && <span className="flex-1 text-left truncate">{t(item.labelKey as never)}</span>}
                      {!collapsed && item.badge && (
                        <span className="px-1.5 py-0.5 rounded bg-karyo-surface-muted text-karyo-ink-secondary text-[11px] font-medium leading-none tnum">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer: Field App Switch + Expand Toggle */}
        <div className="p-3 border-t border-karyo-border space-y-1.5">
          <button
            type="button"
            onClick={() => setActiveRole('supervisor')}
            className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12px] font-medium text-karyo-accent-text bg-karyo-accent-tint hover:bg-blue-100/70 transition-colors ${
              collapsed ? 'justify-center px-0' : ''
            }`}
            title="Preview Site Supervisor Field App"
          >
            <Smartphone className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="truncate">Supervisor Field App</span>}
          </button>
          {collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              aria-label="Expand sidebar"
              className="w-full h-8 rounded-lg flex items-center justify-center text-karyo-ink-muted hover:text-karyo-ink hover:bg-karyo-surface-muted"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          )}
          {!collapsed && (
            <p className="px-2 pt-1 text-[10px] text-karyo-ink-muted">KARYO Technologies · v1.0</p>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky 56px Top Bar */}
        <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur border-b border-karyo-border px-4 lg:px-6 flex items-center justify-between gap-3">
          {/* Left: Breadcrumb / Mobile brand */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="lg:hidden">
              <KaryoMark size={26} />
            </div>
            <h1 className="text-[14px] font-semibold text-karyo-ink truncate">{routeTitle[route]}</h1>
            <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full bg-karyo-surface-muted border border-karyo-border text-[11px] font-medium text-karyo-ink-secondary capitalize">
              {activeRole} view
            </span>
          </div>

          {/* Right: Cmd+K Search, Quick Create, Language, Inbox, Profile */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('karyo:open-intro'))}
              className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-karyo-accent-tint border border-karyo-accent/20 text-[12px] font-medium text-karyo-accent-text hover:bg-blue-100/70 transition-colors"
              title="Watch KARYO 1-minute intro video"
            >
              <PlayCircle className="w-3.5 h-3.5" />
              Watch Intro
            </button>

            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden md:flex items-center gap-2 h-8 w-56 lg:w-64 px-2.5 rounded-lg bg-karyo-canvas border border-karyo-border hover:border-karyo-border-strong text-[12px] text-karyo-ink-muted transition-colors"
            >
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span className="flex-1 text-left truncate">{t('searchPlaceholder')}</span>
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white border border-karyo-border rounded">
                ⌘K
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              aria-label="Search"
              className="md:hidden w-8 h-8 rounded-lg border border-karyo-border flex items-center justify-center text-karyo-ink-secondary"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Single Consolidated + Quick Create Menu */}
            <div className="relative">
              <Button variant="primary" size="sm" onClick={() => setCreateOpen((o) => !o)}>
                <Plus className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t('quickCreate')}</span>
              </Button>
              {createOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setCreateOpen(false)} />
                  <div className="absolute right-0 top-[calc(100%+6px)] z-40 w-52 bg-white border border-karyo-border rounded-lg shadow-popover p-1.5">
                    {[
                      { label: 'New Purchase Order', icon: ClipboardList, modal: 'new-po' as const },
                      { label: 'Record Payment', icon: CreditCard, modal: 'record-payment' as const },
                      { label: 'New Project', icon: FolderPlus, modal: 'new-project' as const },
                      { label: 'Upload Document', icon: FileUp, modal: 'upload-doc' as const },
                    ].map((a) => (
                      <button
                        key={a.modal}
                        type="button"
                        onClick={() => {
                          setCreateOpen(false);
                          setQuickModal(a.modal);
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[13px] text-karyo-ink hover:bg-karyo-surface-muted transition-colors"
                      >
                        <a.icon className="w-4 h-4 text-karyo-ink-muted" />
                        {a.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Bilingual EN / অসমীয়া Toggle */}
            <div
              role="group"
              aria-label="Language toggle"
              className="hidden sm:inline-flex items-center p-0.5 rounded-lg bg-karyo-canvas border border-karyo-border"
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-[6px] text-[11px] font-medium transition-colors ${
                  language === 'en' ? 'bg-white text-karyo-ink border border-karyo-border' : 'text-karyo-ink-secondary hover:text-karyo-ink'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('as')}
                className={`px-2 py-1 rounded-[6px] text-[11px] font-assamese font-medium transition-colors ${
                  language === 'as' ? 'bg-white text-karyo-ink border border-karyo-border' : 'text-karyo-ink-secondary hover:text-karyo-ink'
                }`}
              >
                অসমীয়া
              </button>
            </div>

            {/* Notification Bell → Live Inbox Slide-over (NOT Settings!) */}
            <button
              type="button"
              onClick={() => setInboxOpen(true)}
              aria-label="Open Approvals and Notifications Inbox"
              className="relative w-8 h-8 rounded-lg border border-karyo-border bg-white hover:bg-karyo-canvas flex items-center justify-center text-karyo-ink-secondary transition-colors"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-status-danger text-white text-[10px] font-semibold flex items-center justify-center tnum">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* User Profile + Live Role Preview Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((o) => !o)}
                className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-karyo-surface-muted transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-karyo-obsidian text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
                  {activeUser.initials}
                </span>
                <span className="hidden xl:block text-left leading-tight">
                  <span className="block text-[12px] font-semibold text-karyo-ink">{activeUser.name}</span>
                  <span className="block text-[11px] text-karyo-ink-muted">{activeUser.title}</span>
                </span>
                <ChevronDown className="hidden xl:block w-3.5 h-3.5 text-karyo-ink-muted" />
              </button>
              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setProfileOpen(false)} />
                  <div className="absolute right-0 top-[calc(100%+6px)] z-40 w-64 bg-white border border-karyo-border rounded-xl shadow-popover p-2">
                    <div className="px-2.5 py-2 border-b border-karyo-border mb-1">
                      <p className="text-[13px] font-semibold text-karyo-ink">{activeUser.name}</p>
                      <p className="text-[12px] text-karyo-ink-muted">{activeUser.email}</p>
                    </div>
                    <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                      {t('switchRole')}
                    </div>
                    {roles.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          setActiveRole(r.id);
                          setProfileOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left hover:bg-karyo-surface-muted transition-colors"
                      >
                        <div>
                          <p className="text-[12px] font-medium text-karyo-ink">{r.label}</p>
                          <p className="text-[11px] text-karyo-ink-muted">{r.desc}</p>
                        </div>
                        {activeRole === r.id && <Check className="w-3.5 h-3.5 text-karyo-accent shrink-0" />}
                      </button>
                    ))}
                    <div className="border-t border-karyo-border mt-1 pt-1 space-y-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          window.dispatchEvent(new Event('ajasipo:open-studio'));
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium text-karyo-ink-secondary hover:bg-karyo-surface-muted transition-colors"
                      >
                        <PanelLeftClose className="w-3.5 h-3.5" />
                        Back to AJASIPO Studio
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium text-status-danger-text hover:bg-status-danger-tint transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        {t('signOut')}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 lg:px-6 py-5">{children}</main>
      </div>
    </div>
  );
};
