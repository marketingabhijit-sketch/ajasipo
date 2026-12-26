import React from 'react';
import { motion } from 'motion/react';
import { AJASIPO_MOTION } from '../design/tokens';

/** Meaningful, domain-grounded inline visual diagrams for the 4 capabilities */
export const CapabilityVisual: React.FC<{ id: 'consulting' | 'workflow' | 'custom' | 'ai' }> = ({
  id,
}) => {
  if (id === 'consulting') {
    return (
      <div className="rounded-xl bg-ajasipo-cream border border-ajasipo-line p-4 flex items-center justify-between gap-2 overflow-hidden">
        {[
          { label: 'Audit', bar: 'w-8 bg-ajasipo-line-strong' },
          { label: 'Map', bar: 'w-11 bg-ajasipo-terracotta/70' },
          { label: 'Bottleneck', bar: 'w-14 bg-ajasipo-teal' },
          { label: 'Roadmap', bar: 'w-16 bg-ajasipo-ink' },
        ].map((step, i) => (
          <div key={step.label} className="flex items-center gap-2 min-w-0">
            <div className="flex flex-col gap-1.5">
              <span className={`h-2 rounded-full ${step.bar}`} />
              <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-ajasipo-stone whitespace-nowrap">
                {step.label}
              </span>
            </div>
            {i < 3 && <span className="text-ajasipo-muted text-[11px] shrink-0">→</span>}
          </div>
        ))}
      </div>
    );
  }

  if (id === 'workflow') {
    return (
      <div className="rounded-xl bg-ajasipo-cream border border-ajasipo-line p-4 space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9.5px] text-ajasipo-terracotta w-12 shrink-0">BEFORE</span>
          <div className="flex items-center gap-1.5 flex-1">
            <span className="h-2 w-6 rounded-full bg-ajasipo-terracotta/40" />
            <span className="h-2 w-3 rounded-full bg-ajasipo-line-strong" />
            <span className="h-2 w-8 rounded-full bg-ajasipo-terracotta/50" />
            <span className="h-2 w-4 rounded-full bg-ajasipo-line-strong" />
            <span className="h-2 w-6 rounded-full bg-ajasipo-terracotta/35" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9.5px] text-ajasipo-teal font-semibold w-12 shrink-0">AFTER</span>
          <div className="h-2 flex-1 bg-ajasipo-teal/15 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '25%' }}
              whileInView={{ width: '88%' }}
              viewport={AJASIPO_MOTION.viewport}
              transition={{ duration: 0.9, ease: AJASIPO_MOTION.ease }}
              className="h-full rounded-full bg-ajasipo-teal"
            />
          </div>
        </div>
      </div>
    );
  }

  if (id === 'custom') {
    return (
      <div className="rounded-xl bg-ajasipo-cream border border-ajasipo-line p-3.5 grid grid-cols-3 gap-2">
        <div className="col-span-2 h-11 rounded-lg bg-white border border-ajasipo-line p-2 flex flex-col justify-between">
          <span className="h-1.5 w-14 rounded-full bg-ajasipo-ink/75" />
          <span className="h-1.5 w-20 rounded-full bg-ajasipo-teal/40" />
        </div>
        <div className="h-11 rounded-lg bg-ajasipo-ink p-2 flex flex-col justify-between">
          <span className="h-1.5 w-6 rounded-full bg-[#56A8A4]" />
          <span className="h-1.5 w-8 rounded-full bg-white/40" />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-ajasipo-cream border border-ajasipo-line p-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-1.5">
        {[12, 22, 16, 26, 14, 20].map((h, i) => (
          <motion.span
            key={i}
            animate={{ scaleY: [0.65, 1, 0.72] }}
            transition={{ duration: 1.8, delay: i * 0.14, repeat: Infinity, repeatType: 'reverse' }}
            style={{ height: h }}
            className="w-1.5 rounded-full bg-ajasipo-teal/80 origin-center"
          />
        ))}
      </div>
      <span className="text-ajasipo-muted font-mono text-[11px]">→</span>
      <div className="flex-1 min-w-[160px] rounded-lg bg-white border border-ajasipo-line px-3 py-2 flex items-center justify-between">
        <span className="font-mono text-[10px] text-ajasipo-ink">Structured Brief</span>
        <span className="px-1.5 py-0.5 rounded bg-ajasipo-teal-soft text-ajasipo-teal font-mono text-[9px] font-semibold">
          REVIEWED
        </span>
      </div>
    </div>
  );
};
