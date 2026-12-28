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
const KaryoProductPage = React.lazy(() =>
  import('./ajasipo/pages/KaryoProductPage').then((m) => ({ default: m.KaryoProductPage }))
);

type AppRoute = 'studio' | 'start' | 'admin' | 'brand' | 'karyo' | 'product-karyo' | 'not-found';

const resolveRoute = (): AppRoute => {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('app') === 'karyo' || params.get('intro') === '1') return 'karyo';
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    if (path === '/') return 'studio';
    if (path === '/start' || path.startsWith('/start/')) return 'start';
    if (path === '/admin' || path.startsWith('/admin/')) return 'admin';
    if (path === '/brand' || path.startsWith('/brand/')) return 'brand';
    if (path === '/products/karyo' || path === '/karyo') return 'product-karyo';
    return 'not-found';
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
              onOpenKaryoPage={() => navigateTo('/products/karyo', 'product-karyo')}
              onOpenSurvey={(mode) =>
                navigateTo('/start', 'start', mode === 'audio' ? { mode: 'audio' } : undefined)
              }
              onOpenBrand={() => navigateTo('/brand', 'brand')}
            />
          )}
          {appRoute === 'product-karyo' && (
            <KaryoProductPage
              onGoHome={() => navigateTo('/', 'studio')}
              onOpenPrototype={handleOpenKaryo}
              onOpenDiscovery={(mode) =>
                navigateTo(
                  '/start',
                  'start',
                  mode === 'audio'
                    ? { mode: 'audio', product: 'karyo' }
                    : { product: 'karyo' }
                )
              }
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
          {appRoute === 'not-found' && (
            <div className="min-h-screen w-full bg-[#F4F6F9] text-[#161F2E] flex items-center justify-center px-6">
              <div className="max-w-md w-full rounded-2xl bg-white border border-[#DCE3EC] p-8 text-center space-y-4">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#2B4C7E]">
                  404
                </p>
                <h1 className="text-[26px] font-semibold tracking-[-0.02em]">Page not found</h1>
                <p className="text-[15px] text-[#4A5568]">
                  This link does not match a page on ajasipo.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('/', 'studio')}
                    className="h-10 px-5 rounded-full bg-[#2B4C7E] text-white text-[14px] font-semibold hover:bg-[#1F3A63]"
                  >
                    Back to home
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('/products/karyo', 'product-karyo')}
                    className="h-10 px-5 rounded-full border border-[#DCE3EC] bg-white text-[#161F2E] text-[14px] font-medium hover:border-[#2B4C7E]"
                  >
                    View KARYO
                  </button>
                </div>
              </div>
            </div>
          )}
        </Suspense>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
