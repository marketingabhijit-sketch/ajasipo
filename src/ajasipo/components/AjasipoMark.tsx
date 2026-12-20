import React from 'react';

/**
 * AJASIPO geometric studio emblem — abstract architectural A / interconnected prism
 * Minimalist, experimental, zero generic IT clichés.
 */
export const AjasipoMark: React.FC<{ size?: number; inverted?: boolean }> = ({ size = 28, inverted = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="AJASIPO Mark"
    className="shrink-0"
  >
    <rect
      x="1.5"
      y="1.5"
      width="33"
      height="33"
      rx="9"
      fill={inverted ? '#FAF9F6' : '#121316'}
    />
    <path
      d="M11 26L18 9.5L25 26"
      stroke={inverted ? '#121316' : '#FAF9F6'}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="18" cy="20.5" r="2.75" fill="#1F4BFF" />
    <path
      d="M13.8 20.5H15.25M20.75 20.5H22.2"
      stroke={inverted ? '#121316' : '#FAF9F6'}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const AjasipoWordmark: React.FC<{ inverted?: boolean; showTag?: boolean }> = ({
  inverted = false,
  showTag = false,
}) => (
  <span className="inline-flex items-center gap-2.5">
    <AjasipoMark size={28} inverted={inverted} />
    <span className="flex flex-col leading-none">
      <span
        className={`font-display text-[15px] font-bold tracking-[0.14em] ${
          inverted ? 'text-ajasipo-cream' : 'text-ajasipo-ink'
        }`}
      >
        AJASIPO
      </span>
      {showTag && (
        <span
          className={`text-[10px] font-mono tracking-[0.06em] mt-1 ${
            inverted ? 'text-neutral-400' : 'text-ajasipo-muted'
          }`}
        >
          INNOVATION STUDIO
        </span>
      )}
    </span>
  </span>
);
