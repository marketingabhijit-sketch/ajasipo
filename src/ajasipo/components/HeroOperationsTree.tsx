import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { AJASIPO_MOTION } from '../design/tokens';

/**
 * HeroOperationsTree — Calm architectural branching tree & isometric graph
 * illustrating how AJASIPO fixes the root process first, aligns core operations,
 * and grows clear owner visibility. Pure lightweight SVG (instant paint, zero WebGL lag).
 */
export const HeroOperationsTree: React.FC = () => {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();

  const labels =
    lang === 'as'
      ? {
          caption: 'প্ৰক্ৰিয়া প্ৰথমে · তাৰ পাছত সঁজুলি',
          root: 'প্ৰক্ৰিয়াৰ শুধৰণি',
          rootSub: 'প্ৰথমে মূল কাম',
          b1: 'অৰ্ডাৰ',
          b2: 'বিলিং',
          b3: 'ছাইটৰ কাম',
          leaf1: 'স্পষ্ট হিচাপ',
          leaf2: 'কম ফোন কল',
          leaf3: 'সময়মতে ডেলিভাৰী',
          crown: 'ব্যৱসায়ৰ স্পষ্ট ছবি',
        }
      : {
          caption: 'Process first · Tools second',
          root: 'Fix the process',
          rootSub: 'Start at the root',
          b1: 'Orders',
          b2: 'Billing',
          b3: 'Site work',
          leaf1: 'Clean records',
          leaf2: 'Fewer calls',
          leaf3: 'On-time delivery',
          crown: 'Clear growth',
        };

  const branches = [
    { d: 'M 250 318 C 250 264, 112 268, 112 214', delay: 0.15, color: '#2B4C7E' },
    { d: 'M 250 318 L 250 214', delay: 0.25, color: '#2A6F5B' },
    { d: 'M 250 318 C 250 264, 388 268, 388 214', delay: 0.35, color: '#2B4C7E' },
    { d: 'M 112 174 C 112 134, 112 128, 112 108', delay: 0.45, color: '#2A6F5B' },
    { d: 'M 250 174 C 250 134, 250 128, 250 108', delay: 0.52, color: '#2A6F5B' },
    { d: 'M 388 174 C 388 134, 388 128, 388 108', delay: 0.58, color: '#2A6F5B' },
    { d: 'M 112 72 C 112 46, 200 44, 250 44', delay: 0.68, color: '#2B4C7E' },
    { d: 'M 388 72 C 388 46, 300 44, 250 44', delay: 0.72, color: '#2B4C7E' },
    { d: 'M 250 72 L 250 44', delay: 0.75, color: '#2A6F5B' },
  ];

  return (
    <div className="rounded-2xl bg-white border border-[#DCE3EC] p-4 sm:p-6">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EBF0F5]">
        <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#2B4C7E]">
          <span className="w-2 h-2 rounded-full bg-[#2A6F5B]" aria-hidden="true" />
          {labels.caption}
        </span>
        <span className="font-mono text-[11.5px] text-[#4A5568]">01 → 03</span>
      </div>

      <svg
        viewBox="0 0 500 390"
        className="w-full h-auto block mt-2"
        fill="none"
        role="img"
        aria-label={
          lang === 'as'
            ? 'প্ৰক্ৰিয়া শুধৰণিৰ পৰা অৰ্ডাৰ, বিলিং আৰু ছাইটৰ কাম সংযুক্ত হোৱা গছৰ দৰে চিত্ৰ'
            : 'Structured process tree connecting root process fixes to orders, billing, site work, and clear growth'
        }
      >
        <defs>
          <pattern id="treeDots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="#DCE3EC" />
          </pattern>
        </defs>

        {/* Subtle drafting dot backdrop */}
        <rect x="0" y="0" width="500" height="390" fill="url(#treeDots)" opacity="0.65" />

        {/* Architectural isometric ground planes (subtle 3D depth) */}
        <polygon
          points="250,378 430,334 250,290 70,334"
          fill="#EBF0F5"
          stroke="#DCE3EC"
          strokeWidth="1"
        />
        <polygon
          points="250,368 386,334 250,300 114,334"
          fill="#F4F6F9"
          stroke="#C5D0DF"
          strokeWidth="1"
        />

        {/* Branching connection paths */}
        {branches.map((br, i) => (
          <motion.path
            key={i}
            d={br.d}
            stroke={br.color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeOpacity="0.82"
            initial={prefersReduced ? false : { pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 0.65,
              delay: br.delay,
              ease: AJASIPO_MOTION.ease,
            }}
          />
        ))}

        {/* Animated subtle signal pulses along trunk -> branches */}
        {!prefersReduced &&
          [
            { cx: 112, cy: 194, c: '#2B4C7E', d: 0 },
            { cx: 250, cy: 194, c: '#2A6F5B', d: 0.6 },
            { cx: 388, cy: 194, c: '#2B4C7E', d: 1.2 },
          ].map((pt, i) => (
            <motion.circle
              key={i}
              cx={pt.cx}
              cy={pt.cy}
              fill={pt.c}
              initial={{ r: 10, opacity: 0.22 }}
              animate={{ r: [10, 26, 10], opacity: [0.2, 0.02, 0.2] }}
              transition={{ duration: 3.4, delay: pt.d, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}

        {/* Top Crown Node — Outcome */}
        <motion.g
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.72, ease: AJASIPO_MOTION.ease }}
        >
          <rect
            x="166"
            y="14"
            width="168"
            height="36"
            rx="18"
            fill="#141D2E"
          />
          <circle cx="188" cy="32" r="4" fill="#6FA0D8" />
          <text
            x="257"
            y="36.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13.5"
            fontWeight="600"
            fontFamily="Manrope, Noto Sans Assamese, system-ui, sans-serif"
          >
            {labels.crown}
          </text>
        </motion.g>

        {/* Upper Outcome Leaves */}
        {[
          { x: 112, text: labels.leaf1, delay: 0.56 },
          { x: 250, text: labels.leaf2, delay: 0.6 },
          { x: 388, text: labels.leaf3, delay: 0.64 },
        ].map((leaf) => (
          <motion.g
            key={leaf.text}
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: leaf.delay, ease: AJASIPO_MOTION.ease }}
          >
            <rect
              x={leaf.x - 62}
              y="72"
              width="124"
              height="36"
              rx="10"
              fill="#E8F3EF"
              stroke="#BBD8CF"
              strokeWidth="1.25"
            />
            <text
              x={leaf.x}
              y="94.5"
              textAnchor="middle"
              fill="#1E5445"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Manrope, Noto Sans Assamese, system-ui, sans-serif"
            >
              {leaf.text}
            </text>
          </motion.g>
        ))}

        {/* Middle Core Process Nodes */}
        {[
          { x: 112, text: labels.b1, stroke: '#2B4C7E', dot: '#2B4C7E', delay: 0.34 },
          { x: 250, text: labels.b2, stroke: '#2A6F5B', dot: '#2A6F5B', delay: 0.4 },
          { x: 388, text: labels.b3, stroke: '#2B4C7E', dot: '#2B4C7E', delay: 0.46 },
        ].map((node) => (
          <motion.g
            key={node.text}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: node.delay, ease: AJASIPO_MOTION.ease }}
          >
            <rect
              x={node.x - 56}
              y="174"
              width="112"
              height="40"
              rx="12"
              fill="#FFFFFF"
              stroke={node.stroke}
              strokeWidth="1.75"
            />
            <circle cx={node.x - 36} cy="194" r="3.5" fill={node.dot} />
            <text
              x={node.x + 8}
              y="198.5"
              textAnchor="middle"
              fill="#161F2E"
              fontSize="13.5"
              fontWeight="600"
              fontFamily="Manrope, Noto Sans Assamese, system-ui, sans-serif"
            >
              {node.text}
            </text>
          </motion.g>
        ))}

        {/* Root Foundation Node — Start Here */}
        <motion.g
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: AJASIPO_MOTION.ease }}
        >
          {/* Subtle 3D extrusion base */}
          <rect x="164" y="314" width="172" height="52" rx="14" fill="#1F3A63" />
          <rect x="164" y="308" width="172" height="50" rx="14" fill="#2B4C7E" />
          <text
            x="250"
            y="330"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14.5"
            fontWeight="600"
            fontFamily="Manrope, Noto Sans Assamese, system-ui, sans-serif"
          >
            {labels.root}
          </text>
          <text
            x="250"
            y="347"
            textAnchor="middle"
            fill="#D8E5F5"
            fontSize="11.5"
            fontWeight="500"
            fontFamily="Manrope, Noto Sans Assamese, system-ui, sans-serif"
          >
            {labels.rootSub}
          </text>
        </motion.g>
      </svg>
    </div>
  );
};
