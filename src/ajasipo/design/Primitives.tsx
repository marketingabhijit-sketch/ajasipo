import React from 'react';
import { cn } from '../lib/cn';

/** Consistent max-width editorial layout container */
export const StudioContainer: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => (
  <div
    className={cn('w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10', className)}
    {...props}
  />
);

/** Restrained monospace eyebrow paired with a Mineral Teal signal dot */
export const StudioSectionEyebrow: React.FC<{
  index?: string;
  label: string;
  inverted?: boolean;
  className?: string;
}> = ({ index, label, inverted = false, className }) => (
  <div
    className={cn(
      'inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em]',
      inverted ? 'text-[#89C2BF]' : 'text-ajasipo-teal',
      className
    )}
  >
    <span
      className={cn(
        'w-1.5 h-1.5 rounded-full shrink-0',
        inverted ? 'bg-[#56A8A4]' : 'bg-ajasipo-teal'
      )}
    />
    {index && <span className="opacity-75">{index}</span>}
    {index && <span className="opacity-40">—</span>}
    <span>{label}</span>
  </div>
);

export type StudioButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'inverted';
export type StudioButtonSize = 'sm' | 'md' | 'lg';

export const StudioButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: StudioButtonVariant;
    size?: StudioButtonSize;
  }
> = ({ variant = 'primary', size = 'md', className, ...props }) => {
  const variants: Record<StudioButtonVariant, string> = {
    primary:
      'bg-ajasipo-ink text-ajasipo-cream border border-transparent hover:bg-ajasipo-teal',
    accent:
      'bg-ajasipo-teal text-white border border-transparent hover:bg-ajasipo-teal-dark',
    secondary:
      'bg-white text-ajasipo-ink border border-ajasipo-line-strong hover:border-ajasipo-ink',
    ghost:
      'bg-transparent text-ajasipo-stone border border-transparent hover:text-ajasipo-ink hover:bg-ajasipo-paper/70',
    inverted:
      'bg-ajasipo-cream text-ajasipo-ink border border-transparent hover:bg-ajasipo-teal-soft',
  };

  const sizes: Record<StudioButtonSize, string> = {
    sm: 'h-9 px-4 text-[13px] gap-1.5',
    md: 'h-11 px-5 text-[14px] gap-2',
    lg: 'h-12 px-6 text-[14.5px] gap-2',
  };

  return (
    <button
      {...props}
      className={cn(
        'inline-flex items-center justify-center rounded-full font-medium whitespace-nowrap transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ajasipo-teal focus-visible:ring-offset-2 focus-visible:ring-offset-ajasipo-cream',
        variants[variant],
        sizes[size],
        className
      )}
    />
  );
};

export const StudioBadge: React.FC<{
  tone?: 'neutral' | 'teal' | 'terracotta' | 'emerald' | 'dark';
  children: React.ReactNode;
  className?: string;
}> = ({ tone = 'neutral', children, className }) => {
  const tones = {
    neutral: 'bg-white text-ajasipo-stone border-ajasipo-line',
    teal: 'bg-ajasipo-teal-soft text-ajasipo-teal border-ajasipo-teal-border',
    terracotta: 'bg-ajasipo-terracotta-soft text-ajasipo-terracotta border-[#ECC5B7]',
    emerald: 'bg-ajasipo-emerald-soft text-ajasipo-emerald border-[#B8E1D0]',
    dark: 'bg-white/10 text-ajasipo-cream border-white/15',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11.5px] font-medium leading-none whitespace-nowrap',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
};

/** Architectural hairline-bordered card — avoids glassmorphism & heavy shadows */
export const StudioCard: React.FC<
  React.HTMLAttributes<HTMLDivElement> & {
    tone?: 'surface' | 'canvas' | 'paper' | 'dark';
    interactive?: boolean;
  }
> = ({ tone = 'surface', interactive = false, className, ...props }) => {
  const tones = {
    surface: 'bg-ajasipo-surface border-ajasipo-line text-ajasipo-ink',
    canvas: 'bg-ajasipo-cream border-ajasipo-line text-ajasipo-ink',
    paper: 'bg-ajasipo-paper border-ajasipo-line text-ajasipo-ink',
    dark: 'bg-ajasipo-ink-soft border-white/10 text-ajasipo-cream',
  };

  return (
    <div
      className={cn(
        'rounded-2xl border p-6 transition-all duration-300',
        tones[tone],
        interactive &&
          (tone === 'dark'
            ? 'hover:border-[#56A8A4]/60'
            : 'hover:border-ajasipo-teal/55 hover:-translate-y-0.5 hover:shadow-editorial'),
        className
      )}
      {...props}
    />
  );
};
