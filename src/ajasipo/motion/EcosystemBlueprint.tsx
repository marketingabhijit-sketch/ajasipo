import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { AJASIPO_MOTION } from '../design/tokens';
import { cn } from '../lib/cn';

export type EcosystemStage = 'disconnected' | 'understanding' | 'connected' | 'intelligent';

interface EcosystemNode {
  id: 'intake' | 'approvals' | 'core' | 'logistics' | 'visibility';
  num: string;
  labelEn: string;
  labelAs: string;
  noteEn: Record<EcosystemStage, string>;
  noteAs: Record<EcosystemStage, string>;
}

const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'intake',
    num: '01',
    labelEn: 'Orders & Intake',
    labelAs: 'অৰ্ডাৰ আৰু ইনটেক',
    noteEn: {
      disconnected: 'Arrives across chat threads, calls, and loose notes.',
      understanding: 'Entry points and repeat manual inputs mapped clearly.',
      connected: 'Structured requests flow directly into one queue.',
      intelligent: 'Intake stays tagged, traceable, and ready for action.',
    },
    noteAs: {
      disconnected: 'মেছেজ, ফোন আৰু বিচ্ছিন্ন টোকাত অৰ্ডাৰ আহে।',
      understanding: 'ইনটেকৰ পথ আৰু মেনুৱেল পুনৰাবৃত্তি চিনাক্ত কৰা হয়।',
      connected: 'সুসংগঠিত অনুৰোধবোৰ এটা স্পষ্ট কিউলৈ আহে।',
      intelligent: 'তথ্য টেগ কৰা থাকে আৰু তৎক্ষণাত কামৰ বাবে সাজু।',
    },
  },
  {
    id: 'approvals',
    num: '02',
    labelEn: 'Workflows & Approvals',
    labelAs: 'কৰ্মপ্ৰবাহ আৰু অনুমোদন',
    noteEn: {
      disconnected: 'Decisions stall while teams chase confirmations manually.',
      understanding: 'Handoff delays and duplicate checks are isolated.',
      connected: 'Clear approval steps link people without side chains.',
      intelligent: 'Status stays visible with fewer manual follow-ups.',
    },
    noteAs: {
      disconnected: 'হাতে হাতে অনুমোদন বিচাৰোঁতে সিদ্ধান্তত পলম হয়।',
      understanding: 'হাত-সলোৱাৰ বাধা আৰু দুবাৰ কৰা কাম চিনাক্ত হয়।',
      connected: 'স্পষ্ট অনুমোদন ধাপে দলক সহজে সংযুক্ত কৰে।',
      intelligent: 'কম ফ’ল’-আপতে কামৰ অৱস্থা স্পষ্ট দেখা যায়।',
    },
  },
  {
    id: 'core',
    num: '03',
    labelEn: 'Operations Core',
    labelAs: 'সংযুক্ত মূল প্ৰণালী',
    noteEn: {
      disconnected: 'No shared source linking tools or daily records.',
      understanding: 'Core business model defined around how teams work.',
      connected: 'One practical backbone connects existing workflows.',
      intelligent: 'Quiet operational clarity across the whole business.',
    },
    noteAs: {
      disconnected: 'সঁজুলি আৰু দৈনন্দিন ৰেকৰ্ড সংযোগ কৰা মূল ব্যৱস্থা নাই।',
      understanding: 'দলৰ কামৰ ধৰণ অনুযায়ী মূল গঠন নিৰ্ধাৰণ হয়।',
      connected: 'এটা ব্যৱহাৰিক প্ৰণালীয়ে কৰ্মপ্ৰবাহ সংযোগ কৰে।',
      intelligent: 'সমগ্ৰ ব্যৱসায়ত স্পষ্ট আৰু নিৰ্ভৰযোগ্য দৃশ্যমানতা।',
    },
  },
  {
    id: 'logistics',
    num: '04',
    labelEn: 'Execution & Stock',
    labelAs: 'প্ৰয়োগ আৰু ষ্টক',
    noteEn: {
      disconnected: 'Separate spreadsheets fall out of sync with reality.',
      understanding: 'Tracking gaps between dispatch and confirmation found.',
      connected: 'Live handoffs keep office and field records aligned.',
      intelligent: 'Verified updates surface exceptions early.',
    },
    noteAs: {
      disconnected: 'বেলেগ এক্সেল শ্বিটবোৰ বাস্তৱৰ লগত নিমিলে।',
      understanding: 'প্ৰেৰণ আৰু নিশ্চিতকৰণৰ মাজৰ ব্যৱধান ধৰা পৰে।',
      connected: 'অফিচ আৰু ফিল্ডৰ তথ্য একেলগে মিলাই ৰখা হয়।',
      intelligent: 'যাচাইকৃত আপডেটে অমিল আগতীয়াকৈ দেখুৱায়।',
    },
  },
  {
    id: 'visibility',
    num: '05',
    labelEn: 'Visibility & Records',
    labelAs: 'দৃশ্যমানতা আৰু ৰেকৰ্ড',
    noteEn: {
      disconnected: 'Reporting requires late manual copy-pasting.',
      understanding: 'Key owner questions mapped to source records.',
      connected: 'Unified records replace scattered summary sheets.',
      intelligent: 'Clear, current view of pending work and priorities.',
    },
    noteAs: {
      disconnected: 'ৰিপ’ৰ্টৰ বাবে হাতে হাতে তথ্য মিলাবলগীয়া হয়।',
      understanding: 'গুৰুত্বপূৰ্ণ প্ৰশ্নবোৰ মূল ৰেকৰ্ডৰ লগত সংযোগ হয়।',
      connected: 'একক ৰেকৰ্ডে বিচ্ছিন্ন শ্বিটবোৰৰ ঠাই লয়।',
      intelligent: 'বাকী কাম আৰু অগ্ৰাধিকাৰৰ স্পষ্ট বৰ্তমান ছবি।',
    },
  },
];

const STAGE_ACCENT: Record<EcosystemStage, string> = {
  disconnected: '#C85A32',
  understanding: '#4E5056',
  connected: '#0E5A58',
  intelligent: '#157A57',
};

const NODE_OFFSETS: Record<
  EcosystemStage,
  {
    intake: { x: number; y: number };
    approvals: { x: number; y: number };
    logistics: { x: number; y: number };
    core: { x: number; y: number };
    visibility: { x: number; y: number };
  }
> = {
  disconnected: {
    intake: { x: -24, y: -18 },
    approvals: { x: 10, y: -22 },
    logistics: { x: 26, y: -14 },
    core: { x: 0, y: 10 },
    visibility: { x: 16, y: 18 },
  },
  understanding: {
    intake: { x: -12, y: -8 },
    approvals: { x: 0, y: -10 },
    logistics: { x: 12, y: -8 },
    core: { x: 0, y: 4 },
    visibility: { x: 6, y: 8 },
  },
  connected: {
    intake: { x: 0, y: 0 },
    approvals: { x: 0, y: 0 },
    logistics: { x: 0, y: 0 },
    core: { x: 0, y: 0 },
    visibility: { x: 0, y: 0 },
  },
  intelligent: {
    intake: { x: 0, y: -3 },
    approvals: { x: 0, y: -3 },
    logistics: { x: 0, y: -3 },
    core: { x: 0, y: -6 },
    visibility: { x: 0, y: -4 },
  },
};

interface EcosystemBlueprintProps {
  stage: EcosystemStage;
  interactive?: boolean;
  showTelemetry?: boolean;
  tilt?: boolean;
  className?: string;
}

/**
 * EcosystemBlueprint — distinctive architectural isometric business ecosystem.
 * Pure SVG + Motion transforms (no WebGL bundle weight, no AI orb/neon clichés).
 * Morphs cleanly across all four storytelling stages with full reduced-motion support.
 */
export const EcosystemBlueprint: React.FC<EcosystemBlueprintProps> = ({
  stage,
  interactive = true,
  showTelemetry = true,
  tilt = true,
  className,
}) => {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeNode, setActiveNode] = useState<EcosystemNode['id']>('core');
  const [isCoarse, setIsCoarse] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, AJASIPO_MOTION.springTilt);
  const smoothY = useSpring(mouseY, AJASIPO_MOTION.springTilt);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsCoarse(window.matchMedia('(pointer: coarse)').matches);
    }
  }, []);

  const canTilt = tilt && !isCoarse && !prefersReduced;
  const isUnified = stage === 'connected' || stage === 'intelligent';
  const isIntelligent = stage === 'intelligent';
  const isUnderstanding = stage === 'understanding';
  const accent = STAGE_ACCENT[stage];
  const off = NODE_OFFSETS[stage];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const selected = ECOSYSTEM_NODES.find((n) => n.id === activeNode) ?? ECOSYSTEM_NODES[2];

  const connectors = [
    { d: 'M 140 202 L 260 264', id: 'c1' },
    { d: 'M 260 152 L 260 264', id: 'c2' },
    { d: 'M 382 204 L 260 264', id: 'c3' },
    { d: 'M 260 264 L 324 298', id: 'c4' },
  ];

  const pins: Array<{ id: EcosystemNode['id']; x: number; y: number }> = [
    { id: 'intake', x: 128 + off.intake.x, y: 170 + off.intake.y },
    { id: 'approvals', x: 256 + off.approvals.x, y: 112 + off.approvals.y },
    { id: 'core', x: 260 + off.core.x, y: 214 + off.core.y },
    { id: 'logistics', x: 392 + off.logistics.x, y: 172 + off.logistics.y },
    { id: 'visibility', x: 320 + off.visibility.x, y: 298 + off.visibility.y },
  ];

  const dur = prefersReduced ? 0 : 0.7;

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn('relative w-full select-none', className)}
      style={{ perspective: canTilt ? '1200px' : undefined }}
    >
      <motion.div
        style={canTilt ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className="w-full"
      >
        <svg
          viewBox="0 0 520 392"
          className="w-full h-auto block"
          fill="none"
          role="img"
          aria-label={`Business ecosystem diagram — ${stage}`}
        >
          <defs>
            <linearGradient id="ecoSlabTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#ECE9E1" />
            </linearGradient>
            <linearGradient id="ecoSlabL" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#DCD7CC" />
              <stop offset="100%" stopColor="#C8C2B4" />
            </linearGradient>
            <linearGradient id="ecoSlabR" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#CFCAC0" />
              <stop offset="100%" stopColor="#B8B2A4" />
            </linearGradient>
            <linearGradient id="ecoCoreTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isIntelligent ? '#157A57' : '#167A77'} />
              <stop offset="100%" stopColor={isIntelligent ? '#0E5A58' : '#094342'} />
            </linearGradient>
          </defs>

          {/* Ground contact shadow */}
          <ellipse cx="260" cy="342" rx="194" ry="30" fill="#111214" fillOpacity="0.065" />

          {/* Architectural isometric platform slab */}
          <polygon points="48,226 260,336 260,352 48,242" fill="url(#ecoSlabL)" />
          <polygon points="472,226 260,336 260,352 472,242" fill="url(#ecoSlabR)" />
          <polygon
            points="260,116 472,226 260,336 48,226"
            fill="url(#ecoSlabTop)"
            stroke="#D6D1C6"
            strokeWidth="1"
          />

          {/* Isometric drafting grid */}
          {[0.25, 0.5, 0.75].map((t) => (
            <g key={t} opacity={isUnderstanding ? 0.9 : 0.5}>
              <line
                x1={260 - 212 * t}
                y1={116 + 110 * t}
                x2={472 - 212 * t}
                y2={226 + 110 * t}
                stroke={isUnderstanding ? '#0E5A58' : '#DDD9D0'}
                strokeOpacity={isUnderstanding ? 0.22 : 1}
                strokeWidth="1"
              />
              <line
                x1={260 + 212 * t}
                y1={116 + 110 * t}
                x2={48 + 212 * t}
                y2={226 + 110 * t}
                stroke={isUnderstanding ? '#0E5A58' : '#DDD9D0'}
                strokeOpacity={isUnderstanding ? 0.22 : 1}
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Stage 02: Blueprint inspection reticle rings */}
          <motion.g
            animate={{
              opacity: isUnderstanding ? 1 : 0,
              scale: isUnderstanding ? 1 : 0.92,
            }}
            transition={{ duration: dur, ease: AJASIPO_MOTION.ease }}
            style={{ transformOrigin: '260px 226px' }}
          >
            <ellipse
              cx="260"
              cy="226"
              rx="156"
              ry="78"
              stroke="#0E5A58"
              strokeOpacity="0.45"
              strokeWidth="1.25"
              strokeDasharray="6 6"
            />
            <ellipse
              cx="260"
              cy="226"
              rx="92"
              ry="46"
              stroke="#C85A32"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="4 5"
            />
          </motion.g>

          {/* Workflow connector pathways on deck */}
          <g>
            {connectors.map((c, idx) => (
              <motion.path
                key={c.id}
                d={c.d}
                strokeLinecap="round"
                initial={false}
                animate={{
                  pathLength: stage === 'disconnected' ? 0.52 : stage === 'understanding' ? 0.76 : 1,
                  stroke:
                    stage === 'disconnected'
                      ? '#C85A32'
                      : stage === 'understanding'
                      ? '#6E7077'
                      : isIntelligent
                      ? '#157A57'
                      : '#0E5A58',
                  strokeOpacity: stage === 'disconnected' ? 0.5 : isUnified ? 0.9 : 0.65,
                  strokeWidth: isUnified ? 4.2 : 2.2,
                }}
                strokeDasharray={isUnified ? '1 0' : '6 7'}
                transition={{ duration: dur, delay: idx * 0.05, ease: AJASIPO_MOTION.ease }}
              />
            ))}
          </g>

          {/* Back Module: Workflows & Approvals */}
          <motion.g
            initial={false}
            animate={{ x: off.approvals.x, y: off.approvals.y }}
            transition={{ duration: dur, ease: AJASIPO_MOTION.ease }}
          >
            <polygon points="214,132 256,110 298,132 256,154" fill="#FFFFFF" stroke="#D2CDC1" strokeWidth="1" />
            <polygon points="214,132 256,154 256,184 214,162" fill="#E6E2DA" />
            <polygon points="298,132 256,154 256,184 298,162" fill="#D5D0C4" />
            <polygon
              points="242,128 256,121 270,128 256,135"
              fill={accent}
              opacity={stage === 'disconnected' ? 0.65 : 0.9}
            />
          </motion.g>

          {/* Left Module: Orders & Intake */}
          <motion.g
            initial={false}
            animate={{ x: off.intake.x, y: off.intake.y }}
            transition={{ duration: dur, ease: AJASIPO_MOTION.ease }}
          >
            <polygon points="82,190 128,166 174,190 128,214" fill="#FFFFFF" stroke="#D2CDC1" strokeWidth="1" />
            <polygon points="82,190 128,214 128,242 82,218" fill="#EAE6DE" />
            <polygon points="174,190 128,214 128,242 174,218" fill="#D8D3C8" />
            <line
              x1="94"
              y1="208"
              x2="118"
              y2="220"
              stroke={accent}
              strokeOpacity={isUnified ? 0.78 : 0.4}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Right Module: Execution & Stock */}
          <motion.g
            initial={false}
            animate={{ x: off.logistics.x, y: off.logistics.y }}
            transition={{ duration: dur, ease: AJASIPO_MOTION.ease }}
          >
            <polygon points="348,192 394,168 440,192 394,216" fill="#FFFFFF" stroke="#D2CDC1" strokeWidth="1" />
            <polygon points="348,192 394,216 394,250 348,226" fill="#EAE6DE" />
            <polygon points="440,192 394,216 394,250 440,226" fill="#D4CFC3" />
            <line x1="360" y1="209" x2="384" y2="221" stroke={accent} strokeOpacity="0.45" strokeWidth="2" />
            <line x1="360" y1="219" x2="384" y2="231" stroke={accent} strokeOpacity="0.82" strokeWidth="2" />
          </motion.g>

          {/* Centerpiece Tower: Operations Core */}
          <motion.g
            initial={false}
            animate={{ x: off.core.x, y: off.core.y, opacity: stage === 'disconnected' ? 0.72 : 1 }}
            transition={{ duration: dur, ease: AJASIPO_MOTION.ease }}
          >
            <polygon points="212,232 260,206 308,232 260,258" fill="url(#ecoCoreTop)" />
            <polygon points="212,232 260,258 260,302 212,276" fill="#1B1D20" />
            <polygon points="308,232 260,258 260,302 308,276" fill="#111214" />
            <path
              d="M248 238L260 220L272 238"
              stroke="#F6F4EF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="260" cy="233" r="3" fill="#F6F4EF" />
          </motion.g>

          {/* Foreground Module: Visibility & Records */}
          <motion.g
            initial={false}
            animate={{ x: off.visibility.x, y: off.visibility.y }}
            transition={{ duration: dur, ease: AJASIPO_MOTION.ease }}
          >
            <polygon
              points="284,298 320,280 356,298 320,316"
              fill="#FFFFFF"
              stroke={isUnified ? '#0E5A58' : '#C5C0B5'}
              strokeOpacity={isUnified ? 0.65 : 0.8}
              strokeWidth="1.2"
            />
            <polygon points="284,298 320,316 320,332 284,314" fill={isIntelligent ? '#EAF6F1' : '#E6F1F0'} />
            <polygon points="356,298 320,316 320,332 356,314" fill={isIntelligent ? '#B8E1D0' : '#C4DCD9'} />
          </motion.g>

          {/* Floating Architectural Application Panel (Stage 04 — Intelligent) */}
          <motion.g
            initial={false}
            animate={{
              opacity: isIntelligent ? 1 : 0,
              y: isIntelligent ? 0 : 14,
            }}
            transition={{ duration: dur, ease: AJASIPO_MOTION.ease }}
          >
            <rect
              x="166"
              y="34"
              width="188"
              height="44"
              rx="10"
              fill="#FFFFFF"
              stroke="#B8E1D0"
              strokeWidth="1.2"
            />
            <circle cx="184" cy="56" r="4.5" fill="#157A57" />
            <text
              x="196"
              y="52"
              fill="#111214"
              fontSize="10"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              {lang === 'as' ? 'কৰ্মপ্ৰবাহ সংযুক্ত' : 'WORKFLOW ALIGNED'}
            </text>
            <rect x="196" y="59" width="44" height="4" rx="2" fill="#0E5A58" fillOpacity="0.85" />
            <rect x="246" y="59" width="44" height="4" rx="2" fill="#157A57" fillOpacity="0.7" />
            <rect x="296" y="59" width="40" height="4" rx="2" fill="#B8E1D0" />
            <line x1="260" y1="78" x2="260" y2="108" stroke="#157A57" strokeOpacity="0.45" strokeDasharray="3 4" />
          </motion.g>

          {/* Stage 03/04: Calm connector signal dots (disabled for reduced motion) */}
          {isUnified && !prefersReduced && (
            <>
              {[
                { cx: 198, cy: 232, d: 0 },
                { cx: 322, cy: 234, d: 0.45 },
                { cx: 260, cy: 198, d: 0.9 },
              ].map((dot, idx) => (
                <motion.circle
                  key={idx}
                  cx={dot.cx}
                  cy={dot.cy}
                  r="3.8"
                  fill="#FFFFFF"
                  stroke={isIntelligent ? '#157A57' : '#0E5A58'}
                  strokeWidth="2"
                  animate={{ opacity: [0.55, 1, 0.55], scale: [0.9, 1.2, 0.9] }}
                  transition={{ duration: 2.6, delay: dot.d, repeat: Infinity }}
                />
              ))}
            </>
          )}

          {/* Interactive architectural hotspot pins */}
          {interactive &&
            pins.map((pin) => {
              const meta = ECOSYSTEM_NODES.find((n) => n.id === pin.id)!;
              const isSelected = activeNode === pin.id;
              return (
                <g
                  key={pin.id}
                  onClick={() => setActiveNode(pin.id)}
                  onMouseEnter={() => setActiveNode(pin.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={lang === 'as' ? meta.labelAs : meta.labelEn}
                  className="cursor-pointer focus:outline-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveNode(pin.id);
                    }
                  }}
                >
                  {isSelected && !prefersReduced && (
                    <motion.circle
                      cx={pin.x}
                      cy={pin.y}
                      r="17"
                      fill={accent}
                      initial={{ scale: 0.72, opacity: 0.28 }}
                      animate={{ scale: 1.25, opacity: 0 }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                    />
                  )}
                  <motion.circle
                    initial={false}
                    animate={{ cx: pin.x, cy: pin.y }}
                    transition={{ duration: dur, ease: AJASIPO_MOTION.ease }}
                    r={isSelected ? 10.5 : 8.5}
                    fill={isSelected ? accent : '#FFFFFF'}
                    stroke={accent}
                    strokeWidth="2"
                  />
                  <motion.circle
                    initial={false}
                    animate={{ cx: pin.x, cy: pin.y }}
                    transition={{ duration: dur, ease: AJASIPO_MOTION.ease }}
                    r="3"
                    fill={isSelected ? '#FFFFFF' : accent}
                  />
                </g>
              );
            })}
        </svg>
      </motion.div>

      {/* Quiet contextual node caption strip */}
      {showTelemetry && interactive && (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selected.id}-${stage}-${lang}`}
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.24, ease: AJASIPO_MOTION.ease }}
            className="mt-2 rounded-2xl bg-white border border-ajasipo-line px-4 py-3 flex items-start justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-semibold tracking-[0.08em]" style={{ color: accent }}>
                  {selected.num}
                </span>
                <span className="text-[13px] font-semibold text-ajasipo-ink truncate">
                  {lang === 'as' ? selected.labelAs : selected.labelEn}
                </span>
              </div>
              <p className="text-[12.5px] text-ajasipo-stone mt-0.5 leading-snug">
                {lang === 'as' ? selected.noteAs[stage] : selected.noteEn[stage]}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0 pt-1">
              {ECOSYSTEM_NODES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  aria-label={lang === 'as' ? n.labelAs : n.labelEn}
                  onClick={() => setActiveNode(n.id)}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300',
                    n.id === activeNode
                      ? 'w-4 bg-ajasipo-teal'
                      : 'w-1.5 bg-ajasipo-line-strong hover:bg-ajasipo-teal/55'
                  )}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};
