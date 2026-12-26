import React from 'react';
import { cn } from '../lib/cn';

/**
 * AJASIPO Brand Mark — Monograph Identity
 * Two converging architectural strokes resolving around a single Signal Vermilion node:
 * fragmented workflows shaped into a calm, working system.
 */
export const AjasipoMark: React.FC<{
  size?: number;
  variant?: 'dark' | 'light' | 'outline';
  /** @deprecated Prefer variant="light" */
  inverted?: boolean;
  className?: string;
}> = ({ size = 32, variant, inverted = false, className }) => {
  const mode = variant ?? (inverted ? 'light' : 'dark');

  const bgFill = mode === 'dark' ? '#141413' : mode === 'light' ? '#F4F1EA' : 'transparent';
  const strokeColor = mode === 'dark' ? '#F4F1EA' : '#141413';
  const outerStroke = mode === 'outline' ? '#141413' : 'none';
  const nodeFill = '#C8431F';
  const coreFill = '#F4F1EA';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('shrink-0', className)}
    >
      <rect
        x={mode === 'outline' ? '1' : '0'}
        y={mode === 'outline' ? '1' : '0'}
        width={mode === 'outline' ? '38' : '40'}
        height={mode === 'outline' ? '38' : '40'}
        rx="10"
        fill={bgFill}
        stroke={outerStroke}
        strokeWidth={mode === 'outline' ? '1.8' : undefined}
      />
      <path
        d="M11 29.5L18.2 10.5H21.8L29 29.5"
        stroke={strokeColor}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 23.2H16.8M23.2 23.2H26.5"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="23.2" r="3.4" fill={nodeFill} />
      <circle cx="20" cy="23.2" r="1.4" fill={coreFill} />
    </svg>
  );
};

export const AjasipoWordmark: React.FC<{
  inverted?: boolean;
  showTag?: boolean;
  tag?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({
  inverted = false,
  showTag = false,
  tag = 'BUSINESS TECHNOLOGY STUDIO',
  size = 'md',
  className,
}) => {
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 40 : 30;
  const wordSize = size === 'sm' ? 'text-[13px]' : size === 'lg' ? 'text-[22px]' : 'text-[15px]';

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)} translate="no">
      <AjasipoMark size={iconSize} variant={inverted ? 'light' : 'dark'} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-bold tracking-[0.16em]',
            wordSize,
            inverted ? 'text-ajasipo-cream' : 'text-ajasipo-ink'
          )}
        >
          AJASIPO
        </span>
        {showTag && (
          <span
            className={cn(
              'font-mono text-[9px] tracking-[0.09em] mt-1 whitespace-nowrap',
              inverted ? 'text-neutral-400' : 'text-ajasipo-muted'
            )}
          >
            {tag}
          </span>
        )}
      </span>
    </span>
  );
};
