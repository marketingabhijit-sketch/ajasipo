import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { KaryoProvider, useKaryo } from './store/useKaryoStore';
import { DesktopShell } from './components/layout/DesktopShell';
import { MobileShell } from './components/layout/MobileShell';
import { CommandPalette } from './components/layout/CommandPalette';
import { InboxDrawer } from './components/layout/InboxDrawer';
import { ToastStack } from './components/ui';
import { LoginOnboarding } from './views/LoginOnboarding';
import { OwnerDashboard } from './views/OwnerDashboard';
import { ProjectsList } from './views/ProjectsList';
import { ProjectDetails } from './views/ProjectDetails';
import { VendorManagement } from './views/VendorManagement';
import { ProcurementView } from './views/ProcurementView';
import { DispatchTracker } from './views/DispatchTracker';
import { DocumentsView } from './views/DocumentsView';
import { FinanceLedgerView } from './views/FinanceLedgerView';
import { ReportsView } from './views/ReportsView';
import { NotificationsWhatsAppView } from './views/NotificationsWhatsAppView';
import { TeamSettingsView } from './views/TeamSettingsView';
import { KaryoIntroVideo } from './components/intro/KaryoIntroVideo';
import { SupervisorHome } from './views/mobile/SupervisorHome';
import { SmartDeliveryConfirm } from './views/mobile/SmartDeliveryConfirm';
import { SupervisorDeliveries } from './views/mobile/SupervisorDeliveries';
import { SupervisorUploads } from './views/mobile/SupervisorUploads';
import { SupervisorUpdates } from './views/mobile/SupervisorUpdates';
import { AjasipoSite } from './ajasipo/AjasipoSite';
import { LanguageProvider } from './ajasipo/i18n/LanguageContext';
import { DiscoverySurvey } from './ajasipo/survey/DiscoverySurvey';
import { AdminDashboard } from './ajasipo/admin/AdminDashboard';
import { BrandSystemShowcase } from './ajasipo/design/BrandSystemShowcase';

type AppRoute = 'studio' | 'start' | 'admin' | 'brand' | 'karyo';

const resolveRoute = (): AppRoute => {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('app') === 'karyo' || params.get('intro') === '1') return 'karyo';
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    if (path === '/start' || path.startsWith('/start/')) return 'start';
    if (path === '/admin' || path.startsWith('/admin/')) return 'admin';
    if (path === '/brand' || path.startsWith('/brand/')) return 'brand';
    return 'studio';
  } catch {
    return 'studio';
  }
};

const getInitialIntroFlag = () => {
  try {
    return new URLSearchParams(window.location.search).get('intro') === '1';
  } catch {
    return false;
  }
};

const KaryoAppInner: React.FC<{ initialIntro?: boolean }> = ({ initialIntro = false }) => {
  const {
    isAuthenticated,
    isMobilePreview,
    route,
    mobileTab,
    confirmingDispatchId,
    quickModal,
    setQuickModal,
    navigate,
    toasts,
    dismissToast,
  } = useKaryo();

  const [introOpen, setIntroOpen] = React.useState(initialIntro || getInitialIntroFlag());

  React.useEffect(() => {
    const handler = () => setIntroOpen(true);
    window.addEventListener('karyo:open-intro', handler);
    return () => window.removeEventListener('karyo:open-intro', handler);
  }, []);

  React.useEffect(() => {
    if (quickModal === 'new-po') navigate('procurement');
    if (quickModal === 'new-project') navigate('projects');
    if (quickModal === 'record-payment') navigate('finance');
    if (quickModal === 'upload-doc') navigate('documents');
  }, [quickModal, navigate]);

  if (!isAuthenticated) {
    return (
      <>
        <LoginOnboarding />
        {introOpen && <KaryoIntroVideo onClose={() => setIntroOpen(false)} />}
        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  if (isMobilePreview) {
    return (
      <>
        {confirmingDispatchId ? (
          <SmartDeliveryConfirm />
        ) : (
          <MobileShell>
            {mobileTab === 'home' && <SupervisorHome />}
            {mobileTab === 'deliveries' && <SupervisorDeliveries />}
            {mobileTab === 'uploads' && <SupervisorUploads />}
            {mobileTab === 'updates' && <SupervisorUpdates />}
          </MobileShell>
        )}
        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <>
      <DesktopShell>
        {route === 'overview' && <OwnerDashboard />}
        {route === 'projects' && (
          <ProjectsList forceCreateModal={quickModal === 'new-project'} onModalClosed={() => setQuickModal(null)} />
        )}
        {route === 'project-detail' && <ProjectDetails />}
        {route === 'vendors' && <VendorManagement />}
        {route === 'procurement' && (
          <ProcurementView forceCreateModal={quickModal === 'new-po'} onModalClosed={() => setQuickModal(null)} />
        )}
        {route === 'dispatch' && <DispatchTracker />}
        {route === 'finance' && (
          <FinanceLedgerView forcePayModal={quickModal === 'record-payment'} onModalClosed={() => setQuickModal(null)} />
        )}
        {route === 'documents' && (
          <DocumentsView forceUploadModal={quickModal === 'upload-doc'} onModalClosed={() => setQuickModal(null)} />
        )}
        {route === 'reports' && <ReportsView />}
        {route === 'notifications' && <NotificationsWhatsAppView />}
        {route === 'settings' && <TeamSettingsView />}
      </DesktopShell>
      <CommandPalette />
      <InboxDrawer />
      {introOpen && <KaryoIntroVideo onClose={() => setIntroOpen(false)} />}
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </>
  );
};

export function App() {
  const [appRoute, setAppRoute] = useState<AppRoute>(resolveRoute);
  const [openIntroOnEnter, setOpenIntroOnEnter] = useState(getInitialIntroFlag);

  const preserveLangSearch = (extraParams?: Record<string, string>) => {
    const params = new URLSearchParams();
    try {
      const current = new URLSearchParams(window.location.search).get('lang');
      if (current === 'en' || current === 'as') params.set('lang', current);
    } catch {
      // ignore
    }
    if (extraParams) {
      Object.entries(extraParams).forEach(([k, v]) => params.set(k, v));
    }
    const qs = params.toString();
    return qs ? `?${qs}` : '';
  };

  const navigateTo = (path: string, nextRoute: AppRoute, extraParams?: Record<string, string>) => {
    const target = `${path}${preserveLangSearch(extraParams)}`;
    window.history.pushState({}, '', target);
    setAppRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    const onPopState = () => {
      setAppRoute(resolveRoute());
      setOpenIntroOnEnter(getInitialIntroFlag());
    };
    const onOpenStudio = () => {
      setOpenIntroOnEnter(false);
      navigateTo('/', 'studio');
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('ajasipo:open-studio', onOpenStudio);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('ajasipo:open-studio', onOpenStudio);
    };
  }, []);

  const handleOpenKaryo = (openIntro = false) => {
    setOpenIntroOnEnter(openIntro);
    navigateTo('/', 'karyo', openIntro ? { app: 'karyo', intro: '1' } : { app: 'karyo' });
  };

  if (appRoute === 'karyo') {
    return (
      <KaryoProvider>
        <KaryoAppInner initialIntro={openIntroOnEnter} />
      </KaryoProvider>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        {appRoute === 'studio' && (
          <AjasipoSite
            onOpenKaryo={handleOpenKaryo}
            onOpenSurvey={() => navigateTo('/start', 'start')}
          />
        )}
        {appRoute === 'start' && (
          <DiscoverySurvey onGoHome={() => navigateTo('/', 'studio')} />
        )}
        {appRoute === 'admin' && (
          <AdminDashboard
            onGoHome={() => navigateTo('/', 'studio')}
            onOpenSurvey={() => navigateTo('/start', 'start')}
          />
        )}
        {appRoute === 'brand' && (
          <BrandSystemShowcase onGoHome={() => navigateTo('/', 'studio')} />
        )}
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
