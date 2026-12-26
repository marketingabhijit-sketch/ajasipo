import React, { Component, ErrorInfo, ReactNode, Suspense, useEffect, useState } from 'react';
import { CinematicHeroStage } from '../motion';

const LazySpline = React.lazy(() => import('@splinetool/react-spline'));

const SPLINE_SCENE_URL = (import.meta.env.VITE_SPLINE_HERO_URL as string | undefined)?.trim() ?? '';

class SplineErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('Spline scene failed to load, showing SVG fallback:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Progressive 3D Hero Frame:
 * - Always renders CinematicHeroStage SVG immediately on mobile, reduced-motion,
 *   while loading, when VITE_SPLINE_HERO_URL is unset, or if WebGL/CORS fails.
 * - On desktop (fine pointer, >= 1024px) with VITE_SPLINE_HERO_URL set, lazy-loads
 *   @splinetool/react-spline so initial bundle & LCP remain lightweight.
 */
export const SplineHeroFrame: React.FC = () => {
  const [enableSpline, setEnableSpline] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    if (!SPLINE_SCENE_URL) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isDesktop && isFinePointer && !prefersReduced) {
      setEnableSpline(true);
    }
  }, []);

  if (!enableSpline || !SPLINE_SCENE_URL) {
    return <CinematicHeroStage />;
  }

  return (
    <div className="relative w-full aspect-[4/3] min-h-[380px] rounded-2xl overflow-hidden border border-ajasipo-line bg-ajasipo-cream/60">
      <SplineErrorBoundary fallback={<CinematicHeroStage />}>
        <Suspense fallback={<CinematicHeroStage />}>
          {!sceneReady && (
            <div className="absolute inset-0 z-10 pointer-events-none">
              <CinematicHeroStage />
            </div>
          )}
          <div
            className={`w-full h-full transition-opacity duration-500 ${
              sceneReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <LazySpline
              scene={SPLINE_SCENE_URL}
              onLoad={() => setSceneReady(true)}
            />
          </div>
        </Suspense>
      </SplineErrorBoundary>
    </div>
  );
};
