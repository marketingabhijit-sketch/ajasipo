import React, { useState } from 'react';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { StudioProduct } from '../data';

export const ProductShowcase: React.FC<{
  product: StudioProduct;
  onLaunchDemo: (openIntro?: boolean) => void;
}> = ({ product, onLaunchDemo }) => {
  const [activeMediaId, setActiveMediaId] = useState(product.media[0]?.id ?? '');
  const activeMedia = product.media.find((m) => m.id === activeMediaId) ?? product.media[0];

  return (
    <article className="space-y-8">
      {/* Compact Product Header + Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-ajasipo-line pt-10">
        <div className="lg:col-span-7 space-y-3 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-ajasipo-cobalt uppercase">
              {product.badge}
            </span>
            <span className="text-ajasipo-line-strong">·</span>
            <span className="text-[12px] font-medium text-ajasipo-stone">{product.category}</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="font-display text-[44px] sm:text-[56px] font-bold tracking-[-0.04em] leading-none text-ajasipo-ink">
              {product.name}
            </h3>
            <p className="font-display text-[19px] sm:text-[21px] font-medium text-ajasipo-ink/75">
              {product.tagline}
            </p>
          </div>

          <p className="text-[16px] leading-[1.6] text-ajasipo-stone max-w-[58ch]">
            {product.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {product.capabilities.map((cap) => (
              <span
                key={cap}
                className="px-3 py-1 rounded-full bg-white border border-ajasipo-line text-[12.5px] font-medium text-ajasipo-ink/85"
              >
                {cap}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col lg:items-end gap-3 min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onLaunchDemo(false)}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-ajasipo-cobalt text-white text-[14px] font-medium hover:bg-ajasipo-cobalt-dark transition-colors"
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
          <p className="font-mono text-[11px] text-ajasipo-muted">
            {product.status}
          </p>
        </div>
      </div>

      {/* Large Interactive Showcase Stage */}
      <div className="rounded-3xl bg-ajasipo-paper border border-ajasipo-line p-4 sm:p-6 lg:p-8 space-y-5">
        {/* Selectable View Tabs + Dynamic Caption */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-ajasipo-line">
          <div className="flex items-center gap-1.5 flex-wrap" role="tablist" aria-label={`${product.name} views`}>
            {product.media.map((m) => {
              const active = m.id === activeMedia.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveMediaId(m.id)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors border ${
                    active
                      ? 'bg-ajasipo-ink text-ajasipo-cream border-ajasipo-ink'
                      : 'bg-white text-ajasipo-stone border-ajasipo-line hover:border-ajasipo-ink/40 hover:text-ajasipo-ink'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <div className="md:text-right max-w-md">
            <p className="text-[13.5px] font-semibold text-ajasipo-ink">{activeMedia.title}</p>
            <p className="text-[13px] text-ajasipo-stone leading-snug mt-0.5">{activeMedia.caption}</p>
          </div>
        </div>

        {/* Visual Frame */}
        <div className="min-h-[300px] sm:min-h-[440px] lg:min-h-[540px] flex items-center justify-center">
          {activeMedia.frame === 'desktop' ? (
            <div className="w-full max-w-[1080px] rounded-2xl overflow-hidden border border-ajasipo-line-strong/80 bg-white shadow-[0_28px_70px_rgba(18,19,22,0.12)]">
              <div className="h-8 bg-neutral-100 border-b border-ajasipo-line px-3.5 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                <span className="ml-3 font-mono text-[10.5px] text-ajasipo-muted truncate">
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
            <div className="max-w-[270px] sm:max-w-[300px] w-full rounded-[28px] overflow-hidden border-[6px] border-ajasipo-ink bg-white shadow-[0_32px_70px_rgba(18,19,22,0.18)]">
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
      </div>
    </article>
  );
};
