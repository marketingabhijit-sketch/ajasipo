import React from 'react';
import { cn } from '../lib/cn';

/** Consistent max-width editorial layout container */
export const StudioContainer: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => (
  <div
    className={cn('w-full max-w-[1240px] mx-auto px-5 sm:px-8', className)}
    {...props}
  />
);

/** Restrained monospace eyebrow paired with a quiet signal dot */
export const StudioSectionEyebrow: React.FC<{
  index?: string;
  label: string;
  inverted?: boolean;
  className?: string;
}> = ({ index, label, inverted = false, className }) => (
  <div
    className={cn(
      'inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em]',
      inverted ? 'text-[#8CB3E2]' : 'text-[#2B4C7E]',
      className
    )}
  >
    <span
      className={cn(
        'w-1.5 h-1.5 rounded-full shrink-0',
        inverted ? 'bg-[#8CB3E2]' : 'bg-[#2A6F5B]'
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
      'bg-[#2B4C7E] text-white border border-transparent hover:bg-[#1F3A63]',
    accent:
      'bg-[#2A6F5B] text-white border border-transparent hover:bg-[#1E5445]',
    secondary:
      'bg-white text-[#161F2E] border border-[#DCE3EC] hover:bg-[#EBF0F5] hover:border-[#C5D0DF]',
    ghost:
      'bg-transparent text-[#4A5568] border border-transparent hover:text-[#161F2E] hover:bg-[#EBF0F5]',
    inverted:
      'bg-white text-[#141D2E] border border-transparent hover:bg-[#EBF0F5]',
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
        'inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4C7E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6F9]',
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
    neutral: 'bg-[#EBF0F5] text-[#4A5568] border-[#DCE3EC]',
    teal: 'bg-[#EBF0F7] text-[#2B4C7E] border-[#C5D0DF]',
    terracotta: 'bg-[#FAEEEA] text-[#B8533A] border-[#E7C9C0]',
    emerald: 'bg-[#E8F3EF] text-[#2A6F5B] border-[#BBD8CF]',
    dark: 'bg-white/10 text-slate-100 border-white/20',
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

/** Clean hairline-bordered architectural card */
export const StudioCard: React.FC<
  React.HTMLAttributes<HTMLDivElement> & {
    tone?: 'surface' | 'canvas' | 'paper' | 'dark';
    interactive?: boolean;
  }
> = ({ tone = 'surface', interactive = false, className, ...props }) => {
  const tones = {
    surface: 'bg-white border-[#DCE3EC] text-[#161F2E]',
    canvas: 'bg-[#F4F6F9] border-[#DCE3EC] text-[#161F2E]',
    paper: 'bg-[#EBF0F5] border-[#DCE3EC] text-[#161F2E]',
    dark: 'bg-[#141D2E] border-[#1E2B42] text-white',
  };

  return (
    <div
      className={cn(
        'rounded-2xl border p-6 transition-all duration-200',
        tones[tone],
        interactive &&
          (tone === 'dark'
            ? 'hover:border-[#8CB3E2]/50'
            : 'hover:border-[#C5D0DF] hover:shadow-[0_12px_32px_rgba(22,31,46,0.06)]'),
        className
      )}
      {...props}
    />
  );
};
