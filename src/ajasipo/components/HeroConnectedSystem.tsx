import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { AJASIPO_MOTION } from '../design/tokens';

interface ZonePin {
  id: string;
  num: string;
  x: number;
  y: number;
  labelEn: string;
  labelAs: string;
  descEn: string;
  descAs: string;
}

const ZONE_PINS: ZonePin[] = [
  {
    id: 'intake',
    num: '01',
    x: 118,
    y: 162,
    labelEn: 'Orders & Intake',
    labelAs: 'অৰ্ডাৰ আৰু ইনটেক',
    descEn: 'Replace scattered chat orders with structured requests.',
    descAs: 'হোৱাটছএপৰ বিচ্ছিন্ন অৰ্ডাৰবোৰ সুসংগঠিত কৰক।',
  },
  {
    id: 'ops',
    num: '02',
    x: 242,
    y: 108,
    labelEn: 'Workflows & Approvals',
    labelAs: 'কৰ্মপ্ৰবাহ আৰু অনুমোদন',
    descEn: 'Clear handoffs and fast approvals without phone chasing.',
    descAs: 'ফোন ফ’ল’-আপ নোহোৱাকৈ দ্ৰুত অনুমোদন আৰু সমন্বয়।',
  },
  {
    id: 'hub',
    num: '03',
    x: 262,
    y: 222,
    labelEn: 'Unified Core System',
    labelAs: 'সংযুক্ত মূল প্ৰণালী',
    descEn: 'One tailored system shaped around how your team works.',
    descAs: 'আপোনাৰ দলৰ কামৰ ধৰণ অনুযায়ী নিৰ্মিত এটা মূল প্ৰণালী।',
  },
  {
    id: 'stock',
    num: '04',
    x: 392,
    y: 168,
    labelEn: 'Inventory & Logistics',
    labelAs: 'ষ্টক আৰু লজিষ্টিক্স',
    descEn: 'Track movement, dispatches, and delivery proof live.',
    descAs: 'ষ্টক, প্ৰেৰণ আৰু ডেলিভাৰীৰ প্ৰমাণ সঠিকভাৱে ট্ৰেক কৰক।',
  },
  {
    id: 'finance',
    num: '05',
    x: 318,
    y: 304,
    labelEn: 'Finance & Visibility',
    labelAs: 'বিত্তীয় স্বচ্ছতা',
    descEn: 'See status, commitments, and bottlenecks in real time.',
    descAs: 'পৰিশোধ, খৰচ আৰু প্ৰকৃত অৱস্থা তৎক্ষণাত চাওক।',
  },
];

/**
 * HeroConnectedSystem (v2 — Architectural Isometric Business Campus)
 * Inspired by clean isometric operations architecture & interactive hotspot telemetry:
 * - Monochrome limestone/white modular isometric buildings on a warm drafting platform
 * - Deep Mineral Teal (#0E5A58) signal corridors unifying disconnected operational zones
 * - Interactive clickable hotspot pins with bilingual EN/অসমীয়া detail cards
 * - Desktop gentle 3D tilt, mobile static-safe SVG fallback, zero heavy WebGL payload
 */
export const HeroConnectedSystem: React.FC = () => {
  const { lang } = useLanguage();
  const [isUnified, setIsUnified] = useState(true);
  const [activePin, setActivePin] = useState<string>('hub');
  const [isTouch, setIsTouch] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 22 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
    // Start brief disconnected -> unified animation on desktop entry
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsUnified(false);
      const t = window.setTimeout(() => setIsUnified(true), 600);
      return () => window.clearTimeout(t);
    }
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const selected = ZONE_PINS.find((p) => p.id === activePin) ?? ZONE_PINS[2];

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative w-full max-w-[560px] mx-auto select-none"
      style={{ perspective: isTouch ? undefined : '1200px' }}
    >
      {/* Subtle Mineral Teal ambient elevation shadow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-10 bottom-6 top-16 rounded-full blur-3xl pointer-events-none opacity-65"
        style={{
          background:
            'radial-gradient(ellipse at 50% 58%, rgba(14, 90, 88, 0.19), rgba(14, 90, 88, 0.03) 56%, transparent 78%)',
        }}
      />

      <motion.div
        style={isTouch ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative rounded-3xl border border-ajasipo-line bg-gradient-to-b from-white via-[#FAF9F6] to-[#F1EEE7] p-4 sm:p-5 shadow-editorial overflow-hidden"
      >
        {/* Top architectural status bar */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-ajasipo-line/80">
          <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ajasipo-muted">
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
                isUnified ? 'bg-ajasipo-teal' : 'bg-ajasipo-terracotta'
              }`}
            />
            {isUnified
              ? lang === 'as'
                ? 'সংযুক্ত ব্যৱসায়িক প্ৰণালী'
                : 'Connected Operations Map'
              : lang === 'as'
              ? 'বিচ্ছিন্ন প্ৰক্ৰিয়াসমূহ'
              : 'Disconnected Friction'}
          </span>
          <button
            type="button"
            onClick={() => setIsUnified((u) => !u)}
            className="px-2.5 py-1 rounded-full bg-white border border-ajasipo-line hover:border-ajasipo-teal font-mono text-[10px] uppercase tracking-[0.08em] text-ajasipo-teal transition-colors"
          >
            {isUnified ? 'Before' : 'Connect →'}
          </button>
        </div>

        {/* Crisp Architectural Isometric SVG World */}
        <svg
          viewBox="0 0 520 390"
          className="w-full h-auto block mt-1"
          fill="none"
          role="img"
          aria-label="Interactive isometric map of connected business operations"
        >
          <defs>
            <linearGradient id="slabTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#ECE9E1" />
            </linearGradient>
            <linearGradient id="slabEdgeL" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#DCD7CC" />
              <stop offset="100%" stopColor="#C9C3B6" />
            </linearGradient>
            <linearGradient id="slabEdgeR" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#CEC9BD" />
              <stop offset="100%" stopColor="#B8B2A4" />
            </linearGradient>
            <linearGradient id="tealTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#167A77" />
              <stop offset="100%" stopColor="#0E5A58" />
            </linearGradient>
          </defs>

          {/* Ground soft shadow */}
          <ellipse cx="260" cy="336" rx="196" ry="34" fill="#111214" fillOpacity="0.06" />

          {/* Main floating isometric architectural base slab */}
          <g>
            {/* Left skirt */}
            <polygon points="48,224 260,334 260,350 48,240" fill="url(#slabEdgeL)" />
            {/* Right skirt */}
            <polygon points="472,224 260,334 260,350 472,240" fill="url(#slabEdgeR)" />
            {/* Top deck */}
            <polygon
              points="260,114 472,224 260,334 48,224"
              fill="url(#slabTop)"
              stroke="#D8D3C8"
              strokeWidth="1"
            />
            {/* Isometric drafting grid lines on deck */}
            {[0.25, 0.5, 0.75].map((t) => (
              <g key={t} opacity="0.55">
                <line
                  x1={260 - 212 * t}
                  y1={114 + 110 * t}
                  x2={472 - 212 * t}
                  y2={224 + 110 * t}
                  stroke="#DDD9D0"
                  strokeWidth="1"
                />
                <line
                  x1={260 + 212 * t}
                  y1={114 + 110 * t}
                  x2={48 + 212 * t}
                  y2={224 + 110 * t}
                  stroke="#DDD9D0"
                  strokeWidth="1"
                />
              </g>
            ))}
          </g>

          {/* Connected Teal Signal Roads / Corridors on deck */}
          <g>
            {[
              'M 134 202 L 260 266',
              'M 256 150 L 260 266',
              'M 384 204 L 260 266',
              'M 260 266 L 318 296',
            ].map((d, i) => (
              <motion.path
                key={i}
                d={d}
                animate={{
                  stroke: isUnified ? '#0E5A58' : '#C85A32',
                  strokeOpacity: isUnified ? 0.9 : 0.42,
                  strokeDashoffset: isUnified ? 0 : 12,
                }}
                strokeWidth={isUnified ? 4.5 : 2.5}
                strokeLinecap="round"
                strokeDasharray={isUnified ? '1 0' : '6 8'}
                transition={{ duration: 0.75, ease: AJASIPO_MOTION.ease }}
              />
            ))}
          </g>

          {/* ── Back Building: Approvals & Ops (Monochrome clean block) ── */}
          <g>
            <polygon points="212,130 256,108 300,130 256,152" fill="#FFFFFF" stroke="#D5D0C5" strokeWidth="1" />
            <polygon points="212,130 256,152 256,184 212,162" fill="#E6E3DC" />
            <polygon points="300,130 256,152 256,184 300,162" fill="#D5D0C5" />
            {/* Tiny teal rooftop bar */}
            <polygon points="242,126 256,119 270,126 256,133" fill={isUnified ? '#0E5A58' : '#C85A32'} opacity="0.85" />
          </g>

          {/* ── Left Module: Orders & Intake Desk ── */}
          <motion.g
            animate={{ y: isUnified ? 0 : -10, x: isUnified ? 0 : -8 }}
            transition={{ duration: 0.7, ease: AJASIPO_MOTION.ease }}
          >
            <polygon points="82,190 128,166 174,190 128,214" fill="#FFFFFF" stroke="#D5D0C5" strokeWidth="1" />
            <polygon points="82,190 128,214 128,242 82,218" fill="#EAE7E0" />
            <polygon points="174,190 128,214 128,242 174,218" fill="#D8D3C8" />
            {/* Window strip */}
            <line x1="92" y1="208" x2="118" y2="222" stroke="#0E5A58" strokeOpacity={isUnified ? 0.65 : 0.2} strokeWidth="2.5" strokeLinecap="round" />
          </motion.g>

          {/* ── Right Module: Inventory / Logistics Rack ── */}
          <motion.g
            animate={{ y: isUnified ? 0 : -10, x: isUnified ? 0 : 8 }}
            transition={{ duration: 0.7, ease: AJASIPO_MOTION.ease }}
          >
            <polygon points="348,192 396,168 442,192 394,216" fill="#FFFFFF" stroke="#D5D0C5" strokeWidth="1" />
            <polygon points="348,192 394,216 394,252 348,228" fill="#EAE7E0" />
            <polygon points="442,192 394,216 394,252 442,228" fill="#D5D0C5" />
            {/* Stacked modular shelves lines */}
            <line x1="358" y1="208" x2="384" y2="222" stroke="#0E5A58" strokeOpacity="0.4" strokeWidth="2" />
            <line x1="358" y1="218" x2="384" y2="232" stroke="#0E5A58" strokeOpacity="0.65" strokeWidth="2" />
            <line x1="406" y1="222" x2="432" y2="208" stroke="#111214" strokeOpacity="0.18" strokeWidth="2" />
          </motion.g>

          {/* ── Centerpiece Tower: Unified AJASIPO System Core (Obsidian + Mineral Teal) ── */}
          <motion.g
            animate={{ y: isUnified ? 0 : 4 }}
            transition={{ duration: 0.75, ease: AJASIPO_MOTION.ease }}
          >
            <polygon points="212,232 260,206 308,232 260,258" fill="url(#tealTop)" />
            <polygon points="212,232 260,258 260,304 212,278" fill="#181A1F" />
            <polygon points="308,232 260,258 260,304 308,278" fill="#111214" />
            {/* Abstract A prism emblem etched cleanly on top face */}
            <path
              d="M248 238L260 220L272 238"
              stroke="#F6F4EF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="260" cy="233" r="3" fill="#F6F4EF" />
          </motion.g>

          {/* ── Foreground Block: Visibility / Finance Terminal ── */}
          <g>
            <polygon points="282,298 318,280 354,298 318,316" fill="#FFFFFF" stroke="#0E5A58" strokeOpacity={isUnified ? 0.55 : 0.2} strokeWidth="1.2" />
            <polygon points="282,298 318,316 318,334 282,316" fill="#E6F1F0" />
            <polygon points="354,298 318,316 318,334 354,316" fill="#C9E0DE" />
          </g>

          {/* Animated data pulse beads traveling along unified tracks */}
          {isUnified &&
            [
              { cx: 196, cy: 234, d: 0 },
              { cx: 320, cy: 235, d: 0.5 },
              { cx: 258, cy: 196, d: 1.0 },
            ].map((b, idx) => (
              <motion.circle
                key={idx}
                cx={b.cx}
                cy={b.cy}
                r="4"
                fill="#FFFFFF"
                stroke="#0E5A58"
                strokeWidth="2"
                animate={{ scale: [0.8, 1.25, 0.8], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2.2, delay: b.d, repeat: Infinity }}
              />
            ))}

          {/* Interactive Hotspot Pins (Multiway-inspired) */}
          {ZONE_PINS.map((pin) => {
            const active = pin.id === activePin;
            return (
              <g
                key={pin.id}
                onClick={() => setActivePin(pin.id)}
                onMouseEnter={() => setActivePin(pin.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={lang === 'as' ? pin.labelAs : pin.labelEn}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActivePin(pin.id);
                }}
              >
                {active && (
                  <motion.circle
                    cx={pin.x}
                    cy={pin.y}
                    r="18"
                    fill="#0E5A58"
                    initial={{ scale: 0.7, opacity: 0.35 }}
                    animate={{ scale: 1.28, opacity: 0 }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                  />
                )}
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={active ? 12 : 10}
                  fill={active ? '#0E5A58' : '#FFFFFF'}
                  stroke="#0E5A58"
                  strokeWidth="2"
                />
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={active ? 3.5 : 3}
                  fill={active ? '#FFFFFF' : '#0E5A58'}
                />
              </g>
            );
          })}
        </svg>

        {/* Live Selected Zone Telemetry Strip (clean, grounded business copy) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id + lang}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: AJASIPO_MOTION.ease }}
            className="mt-2 rounded-2xl bg-white border border-ajasipo-line px-4 py-3 flex items-start justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-semibold text-ajasipo-teal">
                  ZONE {selected.num}
                </span>
                <span className="text-[13px] font-semibold text-ajasipo-ink truncate">
                  {lang === 'as' ? selected.labelAs : selected.labelEn}
                </span>
              </div>
              <p className="text-[12.5px] text-ajasipo-stone mt-0.5 leading-snug">
                {lang === 'as' ? selected.descAs : selected.descEn}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0 pt-0.5">
              {ZONE_PINS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-label={`Select zone ${p.num}`}
                  onClick={() => setActivePin(p.id)}
                  className={`h-1.5 rounded-full transition-all ${
                    p.id === activePin ? 'w-4 bg-ajasipo-teal' : 'w-1.5 bg-ajasipo-line-strong hover:bg-ajasipo-teal/60'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
