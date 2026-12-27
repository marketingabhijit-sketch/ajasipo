import React, { Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AjasipoSite } from './ajasipo/AjasipoSite';
import { LanguageProvider } from './ajasipo/i18n/LanguageContext';

const DiscoverySurvey = React.lazy(() =>
  import('./ajasipo/survey/DiscoverySurvey').then((m) => ({ default: m.DiscoverySurvey }))
);
const AdminDashboard = React.lazy(() =>
  import('./ajasipo/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const BrandSystemShowcase = React.lazy(() =>
  import('./ajasipo/design/BrandSystemShowcase').then((m) => ({ default: m.BrandSystemShowcase }))
);
const KaryoLazyApp = React.lazy(() =>
  import('./KaryoLazyApp').then((m) => ({ default: m.KaryoLazyApp }))
);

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

const RouteFallback: React.FC = () => (
  <div className="min-h-screen w-full bg-[#F4F6F9] text-[#4A5568] flex items-center justify-center">
    <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.14em] text-[#4A5568]">
      <span className="w-2 h-2 rounded-full bg-[#2B4C7E] animate-pulse" />
      <span>Loading ajasipo…</span>
    </div>
  </div>
);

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
      <Suspense fallback={<RouteFallback />}>
        <KaryoLazyApp initialIntro={openIntroOnEnter} />
      </Suspense>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <Suspense fallback={<RouteFallback />}>
          {appRoute === 'studio' && (
            <AjasipoSite
              onOpenKaryo={handleOpenKaryo}
              onOpenSurvey={() => navigateTo('/start', 'start')}
              onOpenBrand={() => navigateTo('/brand', 'brand')}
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
        </Suspense>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
