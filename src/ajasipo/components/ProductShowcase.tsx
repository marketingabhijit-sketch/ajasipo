import React, { useState } from 'react';
import { ArrowUpRight, PlayCircle, Check } from 'lucide-react';
import { StudioProduct } from '../data';

export const ProductShowcase: React.FC<{
  product: StudioProduct;
  onLaunchDemo: (openIntro?: boolean) => void;
}> = ({ product, onLaunchDemo }) => {
  const [activeMediaId, setActiveMediaId] = useState(product.media[0]?.id ?? '');
  const activeMedia = product.media.find((m) => m.id === activeMediaId) ?? product.media[0];

  return (
    <article className="border-t border-b border-ajasipo-line py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Case-Study Editorial Narrative */}
        <div className="lg:col-span-5 space-y-6 min-w-0">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-ajasipo-cobalt uppercase">
                {product.badge}
              </span>
              <span className="text-ajasipo-line-strong">·</span>
              <span className="font-mono text-[11px] text-ajasipo-muted uppercase">
                {product.status}
              </span>
            </div>

            <div className="flex items-baseline gap-3 flex-wrap">
              <h3 className="font-display text-[44px] sm:text-[52px] font-bold tracking-[-0.04em] leading-none text-ajasipo-ink">
                {product.name}
              </h3>
              <span className="text-[12px] font-medium px-2.5 py-1 rounded-full border border-ajasipo-line bg-white text-ajasipo-stone">
                {product.category}
              </span>
            </div>

            <p className="font-display text-[19px] font-medium text-ajasipo-ink/85">
              {product.tagline}
            </p>
          </div>

          <p className="text-[15.5px] leading-[1.65] text-ajasipo-stone">
            {product.description}
          </p>

          <p className="text-[14px] leading-[1.6] text-ajasipo-ink/80 pl-4 border-l-2 border-ajasipo-cobalt">
            {product.problemSolved}
          </p>

          <div>
            <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-ajasipo-muted mb-3">
              Key Capabilities
            </p>
            <ul className="space-y-2.5">
              {product.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-ajasipo-ink/90">
                  <Check className="w-4 h-4 text-ajasipo-cobalt shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onLaunchDemo(false)}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-ajasipo-cobalt text-white text-[14px] font-medium hover:bg-ajasipo-cobalt-dark transition-colors"
            >
              {product.demoLabel}
              <ArrowUpRight className="w-4 h-4" />
            </button>
            {product.secondaryLabel && (
              <button
                type="button"
                onClick={() => onLaunchDemo(true)}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-ajasipo-line-strong bg-white text-ajasipo-ink text-[14px] font-medium hover:border-ajasipo-ink transition-colors"
              >
                <PlayCircle className="w-4 h-4 text-ajasipo-cobalt" />
                {product.secondaryLabel}
              </button>
            )}
          </div>

          <p className="text-[12px] leading-[1.55] text-ajasipo-muted pt-1">
            {product.disclaimer}
          </p>
        </div>

        {/* Right Interactive Real Screenshot Gallery */}
        <div className="lg:col-span-7 space-y-4 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap" role="tablist" aria-label={`${product.name} screenshots`}>
            {product.media.map((m) => {
              const active = m.id === activeMedia.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveMediaId(m.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors border ${
                    active
                      ? 'bg-ajasipo-ink text-ajasipo-cream border-ajasipo-ink'
                      : 'bg-transparent text-ajasipo-stone border-ajasipo-line hover:border-ajasipo-ink/40 hover:text-ajasipo-ink'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <div className="relative rounded-2xl bg-ajasipo-paper border border-ajasipo-line p-3 sm:p-5 min-h-[280px] sm:min-h-[400px] flex items-center justify-center overflow-hidden">
            {activeMedia.frame === 'desktop' ? (
              <div className="w-full rounded-xl overflow-hidden border border-ajasipo-line-strong/80 bg-white shadow-[0_24px_60px_rgba(18,19,22,0.12)]">
                <div className="h-7 bg-neutral-100 border-b border-ajasipo-line px-3 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                  <span className="ml-3 font-mono text-[10px] text-ajasipo-muted truncate">
                    karyo · {activeMedia.label.toLowerCase()}
                  </span>
                </div>
                <img
                  key={activeMedia.id}
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  loading="lazy"
                  className="w-full h-auto block animate-fade-in"
                />
              </div>
            ) : (
              <div className="max-w-[260px] sm:max-w-[285px] w-full rounded-[26px] overflow-hidden border-[5px] border-ajasipo-ink bg-white shadow-[0_28px_60px_rgba(18,19,22,0.18)]">
                <img
                  key={activeMedia.id}
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  loading="lazy"
                  className="w-full h-auto block animate-fade-in"
                />
              </div>
            )}
          </div>

          <div className="flex items-start justify-between gap-4 px-1">
            <p className="text-[13px] text-ajasipo-stone leading-relaxed max-w-xl">
              {activeMedia.caption}
            </p>
            <span className="font-mono text-[11px] text-ajasipo-muted shrink-0">
              REAL CAPTURE · V1.1
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
