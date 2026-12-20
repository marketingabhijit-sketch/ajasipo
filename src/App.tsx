import React, { useEffect, useState } from 'react';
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

const getInitialKaryoFlag = () => {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('app') === 'karyo' || params.get('intro') === '1';
  } catch {
    return false;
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

  // Route quick-create modals from top bar to their module cleanly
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
  const [showKaryo, setShowKaryo] = useState(getInitialKaryoFlag);
  const [openIntroOnEnter, setOpenIntroOnEnter] = useState(getInitialIntroFlag);

  useEffect(() => {
    const onPopState = () => {
      setShowKaryo(getInitialKaryoFlag());
      setOpenIntroOnEnter(getInitialIntroFlag());
    };
    const onOpenStudio = () => {
      setShowKaryo(false);
      setOpenIntroOnEnter(false);
      window.history.pushState({}, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('ajasipo:open-studio', onOpenStudio);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('ajasipo:open-studio', onOpenStudio);
    };
  }, []);

  const handleOpenKaryo = (openIntro = false) => {
    const query = openIntro ? '?app=karyo&intro=1' : '?app=karyo';
    window.history.pushState({}, '', `${window.location.pathname}${query}`);
    setOpenIntroOnEnter(openIntro);
    setShowKaryo(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (!showKaryo) {
    return <AjasipoSite onOpenKaryo={handleOpenKaryo} />;
  }

  return (
    <KaryoProvider>
      <KaryoAppInner initialIntro={openIntroOnEnter} />
    </KaryoProvider>
  );
}

export default App;
