import React from 'react';
import { cn } from '../lib/cn';

/**
 * AJASIPO Brand Symbol v2
 * Architectural converging paths around one Deep Mineral Teal Signal Node:
 * disconnected business processes resolving into a unified, purpose-built system.
 * Engineered to stay crisp from 16px favicon up to full-scale hero compositions.
 */
export const AjasipoMark: React.FC<{
  size?: number;
  variant?: 'dark' | 'light' | 'outline';
  /** @deprecated Prefer variant="light" */
  inverted?: boolean;
  className?: string;
}> = ({ size = 32, variant, inverted = false, className }) => {
  const mode = variant ?? (inverted ? 'light' : 'dark');

  const bgFill = mode === 'dark' ? '#111214' : mode === 'light' ? '#F6F4EF' : 'transparent';
  const strokeColor = mode === 'dark' ? '#F6F4EF' : '#111214';
  const outerStroke = mode === 'outline' ? '#111214' : 'none';
  const nodeFill = mode === 'dark' ? '#167A77' : '#0E5A58';
  const coreFill = mode === 'dark' ? '#F6F4EF' : '#FFFFFF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="AJASIPO Symbol"
      className={cn('shrink-0', className)}
    >
      <rect
        x={mode === 'outline' ? '1' : '0'}
        y={mode === 'outline' ? '1' : '0'}
        width={mode === 'outline' ? '38' : '40'}
        height={mode === 'outline' ? '38' : '40'}
        rx="11"
        fill={bgFill}
        stroke={outerStroke}
        strokeWidth={mode === 'outline' ? '1.8' : undefined}
      />
      <path
        d="M11 29.5L18.2 10.5H21.8L29 29.5"
        stroke={strokeColor}
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 23.2H16.8M23.2 23.2H26.5"
        stroke={strokeColor}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="20" cy="23.2" r="3.5" fill={nodeFill} />
      <circle cx="20" cy="23.2" r="1.45" fill={coreFill} />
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
  const wordSize = size === 'sm' ? 'text-[13.5px]' : size === 'lg' ? 'text-[22px]' : 'text-[15.5px]';

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <AjasipoMark size={iconSize} variant={inverted ? 'light' : 'dark'} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-bold tracking-[0.14em]',
            wordSize,
            inverted ? 'text-ajasipo-cream' : 'text-ajasipo-ink'
          )}
        >
          AJASIPO
        </span>
        {showTag && (
          <span
            className={cn(
              'font-mono text-[9.5px] tracking-[0.09em] mt-1 whitespace-nowrap',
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
