import React, { useState } from 'react';

/**
 * Experimental Hero Digital Composition:
 * Abstract 3D-perspective orbital planes, interconnected system signal paths,
 * and floating architectural interface fragments with gentle mouse parallax.
 */
export const HeroComposition: React.FC = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 14, y: ny * 14 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      aria-hidden="true"
      className="relative w-full aspect-square max-w-[540px] mx-auto select-none"
      style={{ perspective: '1100px' }}
    >
      {/* Subtle architectural radial field */}
      <div
        className="absolute inset-4 rounded-full opacity-75 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 42% 38%, rgba(31, 75, 255, 0.22), rgba(31, 75, 255, 0.04) 48%, transparent 72%)',
        }}
      />

      {/* Precision SVG Node Network */}
      <svg
        viewBox="0 0 500 500"
        className="absolute inset-0 w-full h-full pointer-events-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="250" cy="250" r="206" stroke="#D8D5CD" strokeWidth="1" strokeDasharray="3 7" />
        <circle cx="250" cy="250" r="142" stroke="#E4E2DC" strokeWidth="1" />
        <line x1="250" y1="26" x2="250" y2="474" stroke="#E4E2DC" strokeWidth="1" />
        <line x1="26" y1="250" x2="474" y2="250" stroke="#E4E2DC" strokeWidth="1" />

        {/* Interconnected cobalt signal paths */}
        <path
          d="M110 148 Q 200 175 250 250 T 396 346"
          stroke="#1F4BFF"
          strokeWidth="1.6"
          className="ajasipo-pulse-line"
        />
        <path
          d="M386 130 Q 308 190 250 250 T 122 362"
          stroke="#121316"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          className="ajasipo-pulse-line"
        />
        {/* Anchor nodes */}
        <circle cx="110" cy="148" r="5" fill="#1F4BFF" />
        <circle cx="386" cy="130" r="4" fill="#121316" />
        <circle cx="396" cy="346" r="5" fill="#1F4BFF" />
        <circle cx="122" cy="362" r="4" fill="#121316" />
      </svg>

      {/* 3D Orbital Planes */}
      <div
        className="absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${-tilt.y * 0.45}deg) rotateY(${tilt.x * 0.45}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="absolute w-[74%] h-[74%] rounded-full border border-ajasipo-ink/20 ajasipo-orbit-slow" />
        <div className="absolute w-[58%] h-[58%] rounded-full border border-ajasipo-cobalt/45 ajasipo-orbit-rev" />

        {/* Central Sculptural Prism Core */}
        <div
          className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-[28px] bg-ajasipo-ink shadow-[0_32px_70px_rgba(18,19,22,0.22)] flex flex-col items-center justify-center text-ajasipo-cream border border-white/10"
          style={{
            transform: `translateZ(42px) rotate(-10deg) translate(${tilt.x * 0.4}px, ${tilt.y * 0.4}px)`,
          }}
        >
          <div
            className="absolute inset-0 rounded-[28px] opacity-80"
            style={{
              background:
                'linear-gradient(135deg, rgba(31,75,255,0.45) 0%, rgba(18,19,22,0) 56%, rgba(255,255,255,0.08) 100%)',
            }}
          />
          <span className="relative z-10 font-mono text-[10px] tracking-[0.22em] text-blue-300 uppercase">
            System
          </span>
          <span className="relative z-10 font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.03em] mt-1">
            0 → 1
          </span>
          <div className="relative z-10 mt-2.5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-ajasipo-cobalt" />
            <span className="w-6 h-[1.5px] bg-white/40" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
          </div>
        </div>
      </div>

      {/* Floating Interface Fragment 1: Requirement Node */}
      <div
        className="absolute top-[11%] left-[2%] sm:left-[4%] ajasipo-float-a bg-white/95 backdrop-blur border border-ajasipo-line rounded-xl px-3.5 py-2.5 shadow-[0_12px_32px_rgba(18,19,22,0.08)]"
        style={{ transform: `translate(${-tilt.x * 0.55}px, ${-tilt.y * 0.55}px)` }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-ajasipo-cobalt" />
          <span className="font-mono text-[10px] text-ajasipo-muted uppercase tracking-wider">Input · 01</span>
        </div>
        <p className="text-[12px] font-semibold text-ajasipo-ink mt-1">Business Requirement</p>
        <div className="flex items-center gap-1 mt-1.5">
          <span className="h-1 w-9 rounded-full bg-ajasipo-ink/15" />
          <span className="h-1 w-5 rounded-full bg-ajasipo-cobalt/60" />
        </div>
      </div>

      {/* Floating Interface Fragment 2: Intelligence / Logic Node */}
      <div
        className="hidden sm:block absolute top-[14%] right-[3%] ajasipo-float-b bg-ajasipo-ink text-ajasipo-cream border border-white/10 rounded-xl px-3.5 py-2.5 shadow-[0_14px_34px_rgba(18,19,22,0.18)]"
        style={{ transform: `translate(${tilt.x * 0.5}px, ${-tilt.y * 0.45}px)` }}
      >
        <div className="font-mono text-[10px] text-blue-300 tracking-wider uppercase">Logic · AI</div>
        <p className="text-[12px] font-medium mt-1">Workflow Architecture</p>
        <div className="flex items-end gap-1 mt-2 h-4">
          <span className="w-1.5 h-2 rounded-[2px] bg-white/30" />
          <span className="w-1.5 h-3 rounded-[2px] bg-white/45" />
          <span className="w-1.5 h-4 rounded-[2px] bg-ajasipo-cobalt" />
          <span className="w-1.5 h-2.5 rounded-[2px] bg-white/55" />
          <span className="w-1.5 h-3.5 rounded-[2px] bg-blue-300" />
        </div>
      </div>

      {/* Floating Interface Fragment 3: Live Output Node */}
      <div
        className="absolute bottom-[12%] right-[1%] sm:right-[4%] ajasipo-float-a bg-white/95 backdrop-blur border border-ajasipo-line rounded-xl px-3.5 py-2.5 shadow-[0_12px_32px_rgba(18,19,22,0.08)]"
        style={{ transform: `translate(${tilt.x * 0.6}px, ${tilt.y * 0.5}px)` }}
      >
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[10px] text-ajasipo-cobalt font-semibold uppercase tracking-wider">Product · Out</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        </div>
        <p className="text-[12px] font-semibold text-ajasipo-ink mt-1">KARYO Operations</p>
        <p className="text-[10px] text-ajasipo-stone font-mono mt-0.5">Featured Studio Product</p>
      </div>

      {/* Minimal Coordinates Tag */}
      <div className="absolute bottom-[14%] left-[4%] font-mono text-[10px] text-ajasipo-muted tracking-[0.08em]">
        LAB // SYSTEM-GRAPH
      </div>
    </div>
  );
};
