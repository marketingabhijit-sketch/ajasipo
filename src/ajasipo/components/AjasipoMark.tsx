import React from 'react';
import { cn } from '../lib/cn';

/**
 * AJASIPO Brand Mark — Calm Executive Slate-Navy Identity
 */
export const AjasipoMark: React.FC<{
  size?: number;
  variant?: 'dark' | 'light' | 'outline';
  inverted?: boolean;
  className?: string;
}> = ({ size = 32, variant, inverted = false, className }) => {
  const mode = variant ?? (inverted ? 'light' : 'dark');
  const bg =
    mode === 'light'
      ? '#FFFFFF'
      : mode === 'outline'
      ? 'transparent'
      : '#161F2E';
  const strokeColor = mode === 'light' || mode === 'outline' ? '#161F2E' : '#FFFFFF';
  const border = mode === 'outline' ? '#161F2E' : mode === 'light' ? '#DCE3EC' : 'none';
  const dot = mode === 'light' ? '#2B4C7E' : '#6FA0D8';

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
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill={bg}
        stroke={border}
        strokeWidth="1.5"
      />
      <path
        d="M12 27.6L18.4 11.8H21.6L28 27.6"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="22.8" r="2.8" fill={dot} />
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
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 40 : 32;
  const wordSize = size === 'sm' ? 'text-[16px]' : size === 'lg' ? 'text-[23px]' : 'text-[18px]';

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)} translate="no">
      <AjasipoMark size={iconSize} variant={inverted ? 'light' : 'dark'} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-sans font-semibold tracking-[-0.02em]',
            wordSize,
            inverted ? 'text-white' : 'text-[#161F2E]'
          )}
        >
          ajasipo<span className={inverted ? 'text-[#8CB3E2]' : 'text-[#2B4C7E]'}>.</span>
        </span>
        {showTag && (
          <span
            className={cn(
              'font-mono text-[8.5px] tracking-[0.09em] mt-0.5 whitespace-nowrap uppercase',
              inverted ? 'text-slate-300' : 'text-[#64748B]'
            )}
          >
            {tag}
          </span>
        )}
      </span>
    </span>
  );
};
