import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export type TransformationPhase = 0 | 1 | 2 | 3;

const PHASES = {
  en: [
    { id: 0 as TransformationPhase, code: '01', label: 'Fragmented' },
    { id: 1 as TransformationPhase, code: '02', label: 'Scanning' },
    { id: 2 as TransformationPhase, code: '03', label: 'Connecting' },
    { id: 3 as TransformationPhase, code: '04', label: 'Live System' },
  ],
  as: [
    { id: 0 as TransformationPhase, code: '০১', label: 'বিচ্ছিন্ন' },
    { id: 1 as TransformationPhase, code: '০২', label: 'বিশ্লেষণ' },
    { id: 2 as TransformationPhase, code: '০৩', label: 'সংযোগ' },
    { id: 3 as TransformationPhase, code: '০৪', label: 'জীৱন্ত প্ৰণালী' },
  ],
} as const;

interface NodeItem {
  // Normalized positions (0..1)
  cx: number;
  cy: number;
  gx: number;
  gy: number;
  // Chaos visual attributes
  cRot: number;
  cW: number;
  cH: number;
  // Grid/Tier grouping (0 = intake left, 1 = core ring, 2 = output right)
  tier: 0 | 1 | 2;
  seed: number;
  speed: number;
  // Local transition factor (0 = chaos, 1 = connected)
  t: number;
}

interface LinkItem {
  from: number;
  to: number;
  pulseOffset: number;
  pulseSpeed: number;
}

const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp(t), 3);

const seededRand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

function buildScene(): { nodes: NodeItem[]; links: LinkItem[]; coreIdx: number } {
  const nodes: NodeItem[] = [];

  // Tier 0: Left-mid intake modules (6 nodes)
  for (let i = 0; i < 6; i++) {
    const r = seededRand(i + 11);
    const r2 = seededRand(i + 31);
    nodes.push({
      cx: 0.08 + r * 0.42,
      cy: 0.14 + r2 * 0.72,
      gx: 0.46 + (i % 2) * 0.06,
      gy: 0.2 + Math.floor(i / 2) * 0.28 + (i % 2 === 0 ? 0 : 0.04),
      cRot: (r - 0.5) * 0.65,
      cW: 34 + r2 * 22,
      cH: 20 + r * 14,
      tier: 0,
      seed: i * 1.7 + 0.3,
      speed: 0.6 + r * 0.7,
      t: 0,
    });
  }

  // Tier 1: Central architectural core + orbital nodes (10 nodes; index 6 is exact core hub)
  const coreIdx = nodes.length;
  nodes.push({
    cx: 0.62,
    cy: 0.48,
    gx: 0.68,
    gy: 0.48,
    cRot: 0,
    cW: 64,
    cH: 64,
    tier: 1,
    seed: 0.1,
    speed: 0.5,
    t: 0,
  });

  for (let i = 0; i < 9; i++) {
    const angle = (i / 9) * Math.PI * 2;
    const r = seededRand(i + 71);
    const r2 = seededRand(i + 97);
    nodes.push({
      cx: 0.32 + r * 0.62,
      cy: 0.12 + r2 * 0.76,
      gx: 0.68 + Math.cos(angle) * 0.115,
      gy: 0.48 + Math.sin(angle) * 0.24,
      cRot: (r - 0.5) * 0.8,
      cW: 26 + r * 18,
      cH: 18 + r2 * 12,
      tier: 1,
      seed: i * 2.1 + 4.2,
      speed: 0.5 + r * 0.8,
      t: 0,
    });
  }

  // Tier 2: Right output / live analytics modules (8 nodes)
  for (let i = 0; i < 8; i++) {
    const r = seededRand(i + 131);
    const r2 = seededRand(i + 163);
    nodes.push({
      cx: 0.52 + r * 0.44,
      cy: 0.1 + r2 * 0.8,
      gx: 0.87 + (i % 2) * 0.06,
      gy: 0.18 + Math.floor(i / 2) * 0.2 + (i % 2 === 0 ? 0 : 0.03),
      cRot: (r - 0.5) * 0.55,
      cW: 32 + r2 * 20,
      cH: 18 + r * 12,
      tier: 2,
      seed: i * 1.4 + 9.1,
      speed: 0.55 + r2 * 0.75,
      t: 0,
    });
  }

  // Background ambient scattered particles / micro-documents across LEFT too so full width feels alive
  for (let i = 0; i < 12; i++) {
    const r = seededRand(i + 211);
    const r2 = seededRand(i + 241);
    nodes.push({
      cx: 0.03 + r * 0.44,
      cy: 0.08 + r2 * 0.84,
      gx: 0.06 + r * 0.36,
      gy: 0.14 + r2 * 0.72,
      cRot: (r - 0.5) * 0.9,
      cW: 16 + r * 12,
      cH: 12 + r2 * 8,
      tier: 0,
      seed: i * 3.1 + 12,
      speed: 0.4 + r * 0.6,
      t: 0,
    });
  }

  // Build crisp network links
  const links: LinkItem[] = [];
  // Connect Tier 0 primary intake (0..5) -> core ring
  for (let i = 0; i < 6; i++) {
    links.push({
      from: i,
      to: coreIdx + 1 + ((i * 2) % 9),
      pulseOffset: seededRand(i + 301),
      pulseSpeed: 0.28 + seededRand(i + 311) * 0.22,
    });
    links.push({
      from: i,
      to: coreIdx,
      pulseOffset: seededRand(i + 331),
      pulseSpeed: 0.22 + seededRand(i + 341) * 0.2,
    });
  }
  // Connect ring nodes -> core and neighbor ring
  for (let i = 0; i < 9; i++) {
    const ringNode = coreIdx + 1 + i;
    const nextRing = coreIdx + 1 + ((i + 1) % 9);
    links.push({
      from: ringNode,
      to: coreIdx,
      pulseOffset: seededRand(i + 401),
      pulseSpeed: 0.35 + seededRand(i + 411) * 0.18,
    });
    links.push({
      from: ringNode,
      to: nextRing,
      pulseOffset: seededRand(i + 431),
      pulseSpeed: 0.18 + seededRand(i + 441) * 0.15,
    });
  }
  // Connect core / ring -> Tier 2 output (16..23)
  for (let i = 0; i < 8; i++) {
    const outIdx = 16 + i;
    links.push({
      from: coreIdx + 1 + (i % 9),
      to: outIdx,
      pulseOffset: seededRand(i + 501),
      pulseSpeed: 0.3 + seededRand(i + 511) * 0.22,
    });
    if (i % 2 === 0) {
      links.push({
        from: coreIdx,
        to: outIdx,
        pulseOffset: seededRand(i + 531),
        pulseSpeed: 0.25 + seededRand(i + 541) * 0.2,
      });
    }
  }
  // Faint ambient mesh links across left side (indices 24..35 -> intake 0..5)
  for (let i = 0; i < 10; i++) {
    links.push({
      from: 24 + i,
      to: i % 6,
      pulseOffset: seededRand(i + 601),
      pulseSpeed: 0.16 + seededRand(i + 611) * 0.14,
    });
  }

  return { nodes, links, coreIdx };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function quadPoint(
  p0x: number,
  p0y: number,
  cpx: number,
  cpy: number,
  p1x: number,
  p1y: number,
  t: number
): [number, number] {
  const mt = 1 - t;
  return [
    mt * mt * p0x + 2 * mt * t * cpx + t * t * p1x,
    mt * mt * p0y + 2 * mt * t * cpy + t * t * p1y,
  ];
}

export const HeroTechCanvas: React.FC = () => {
  const { lang } = useLanguage();
  const phaseCopy = PHASES[lang];

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activePhase, setActivePhase] = useState<TransformationPhase>(0);
  const [manualTarget, setManualTarget] = useState<TransformationPhase | null>(null);
  const manualTargetRef = useRef<TransformationPhase | null>(null);
  const pointerRef = useRef({ x: 0.68, y: 0.48, tx: 0.68, ty: 0.48 });

  useEffect(() => {
    manualTargetRef.current = manualTarget;
  }, [manualTarget]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { nodes, links, coreIdx } = buildScene();

    let width = container.clientWidth || 1440;
    let height = container.clientHeight || 680;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 680;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Pause when hero scrolls out of view
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const handleMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerRef.current.tx = clamp((e.clientX - rect.left) / rect.width);
      pointerRef.current.ty = clamp((e.clientY - rect.top) / rect.height);
    };
    container.addEventListener('pointermove', handleMove, { passive: true });

    // Cycle duration: 13s seamless loop (0..2.5s Fragmented, 2.5..5.8s Scan, 5.8..8.8s Connect, 8.8..13s Live System)
    const CYCLE_MS = 13500;
    let simTime = prefersReduced ? 10500 : 1200; // Start slightly into motion so frame 1 is rich
    let lastTs = performance.now();
    let rafId = 0;
    let lastPhaseShown: TransformationPhase = 0;
    let scanX = prefersReduced ? 1.4 : -0.15;

    const renderFrame = (now: number) => {
      const dt = Math.min(50, now - lastTs);
      lastTs = now;

      if (!isVisible && !prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      if (!prefersReduced) {
        if (manualTargetRef.current === null) {
          simTime = (simTime + dt) % CYCLE_MS;
        } else {
          const targetMs = [1200, 4200, 7400, 11200][manualTargetRef.current];
          simTime += (targetMs - simTime) * Math.min(1, dt * 0.008);
        }
      }

      const sec = now * 0.001;
      const pNorm = simTime / CYCLE_MS;

      // Determine phase & global transformation ratio
      let phase: TransformationPhase = 0;
      let targetGlobal = 0;
      if (pNorm < 0.19) {
        phase = 0;
        targetGlobal = 0.0;
        scanX = lerp(scanX, -0.12, 0.08);
      } else if (pNorm < 0.44) {
        phase = 1;
        const local = (pNorm - 0.19) / 0.25;
        targetGlobal = local * 0.55;
        scanX = lerp(-0.08, 1.08, easeOutCubic(local));
      } else if (pNorm < 0.67) {
        phase = 2;
        const local = (pNorm - 0.44) / 0.23;
        targetGlobal = 0.55 + local * 0.45;
        scanX = lerp(scanX, 1.18, 0.06);
      } else {
        phase = 3;
        targetGlobal = 1.0;
        scanX = 1.25;
      }

      if (phase !== lastPhaseShown) {
        lastPhaseShown = phase;
        setActivePhase(phase);
      }

      // Smooth pointer parallax
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.05;
      pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * 0.05;
      const parX = (pointerRef.current.x - 0.5) * 26;
      const parY = (pointerRef.current.y - 0.5) * 18;

      const isMobile = width < 768;

      // ─── 1. Obsidian Deep Tech Backdrop + Volumetric Lighting ───
      ctx.fillStyle = '#070B0C';
      ctx.fillRect(0, 0, width, height);

      // Large atmospheric mineral-teal glow anchored right-center
      const coreGlowX = isMobile ? width * 0.5 : width * 0.68 + parX * 0.4;
      const coreGlowY = isMobile ? height * 0.68 : height * 0.48 + parY * 0.4;
      const glowRadius = Math.max(width, height) * 0.62;
      const tealGrad = ctx.createRadialGradient(coreGlowX, coreGlowY, 20, coreGlowX, coreGlowY, glowRadius);
      const glowIntensity = lerp(0.18, 0.42, targetGlobal);
      tealGrad.addColorStop(0, `rgba(22, 138, 134, ${glowIntensity})`);
      tealGrad.addColorStop(0.45, `rgba(14, 90, 88, ${glowIntensity * 0.5})`);
      tealGrad.addColorStop(1, 'rgba(7, 11, 12, 0)');
      ctx.fillStyle = tealGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle warm terracotta tension glow during fragmented phase
      if (targetGlobal < 0.8) {
        const amberAlpha = (1 - targetGlobal) * 0.16;
        const amberGrad = ctx.createRadialGradient(
          width * 0.25,
          height * 0.35,
          10,
          width * 0.25,
          height * 0.35,
          width * 0.5
        );
        amberGrad.addColorStop(0, `rgba(208, 96, 52, ${amberAlpha})`);
        amberGrad.addColorStop(1, 'rgba(7, 11, 12, 0)');
        ctx.fillStyle = amberGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // ─── 2. Architectural Perspective Grid (Full Width Depth Floor) ───
      ctx.save();
      const gridAlpha = lerp(0.055, 0.14, targetGlobal);
      ctx.strokeStyle = `rgba(94, 234, 212, ${gridAlpha})`;
      ctx.lineWidth = 1;
      const horizonY = height * 0.28 + parY * 0.25;
      const vanishX = width * 0.68 + parX * 0.3;

      // Perspective horizontal lines
      for (let i = 1; i <= 11; i++) {
        const p = Math.pow(i / 11, 1.85);
        const y = lerp(horizonY, height + 20, p);
        ctx.globalAlpha = 0.25 + p * 0.75;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      // Perspective radiating rays
      for (let i = -9; i <= 9; i++) {
        const bx = vanishX + i * (width * 0.14);
        ctx.globalAlpha = Math.max(0.08, 0.6 - Math.abs(i) * 0.055);
        ctx.beginPath();
        ctx.moveTo(vanishX + i * 26, horizonY);
        ctx.lineTo(bx, height + 30);
        ctx.stroke();
      }
      ctx.restore();

      // ─── 3. Compute Current Node Screen Positions ───
      const coords: Array<{ x: number; y: number; t: number }> = [];
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        // Wave-triggered transformation as the teal scanline sweeps across the hero
        let desiredT = targetGlobal;
        if (phase === 1) {
          desiredT = scanX > n.cx ? clamp((scanX - n.cx) * 3.8 + 0.18, 0, 0.92) : 0;
        } else if (phase === 2) {
          desiredT = clamp(0.45 + (pNorm - 0.44) / 0.23 * 0.55);
        } else if (phase === 3) {
          desiredT = 1;
        } else {
          desiredT = 0;
        }
        n.t += (desiredT - n.t) * (prefersReduced ? 1 : 0.09);

        const jitterAmp = (1 - n.t) * 14;
        const jx = Math.sin(sec * n.speed + n.seed) * jitterAmp;
        const jy = Math.cos(sec * n.speed * 0.8 + n.seed * 1.3) * jitterAmp * 0.75;

        const targetGx = isMobile ? lerp(0.14, 0.86, (n.gx - 0.42) / 0.54) : n.gx;
        const targetGy = isMobile ? lerp(0.56, 0.92, n.gy) : n.gy;

        // Subtle orbital drift around core once connected
        let orbitX = 0;
        let orbitY = 0;
        if (n.tier === 1 && i !== coreIdx) {
          orbitX = Math.cos(sec * 0.22 + n.seed) * 10 * n.t;
          orbitY = Math.sin(sec * 0.22 + n.seed) * 7 * n.t;
        } else if (n.tier === 2) {
          orbitY = Math.sin(sec * 0.6 + n.seed) * 5 * n.t;
        }

        const nx = lerp(n.cx, clamp(targetGx, 0.05, 0.95), easeOutCubic(n.t)) * width + jx + orbitX + parX * (n.tier === 1 ? 0.8 : 0.45);
        const ny = lerp(n.cy, clamp(targetGy, 0.1, 0.92), easeOutCubic(n.t)) * height + jy + orbitY + parY * (n.tier === 1 ? 0.8 : 0.45);
        coords.push({ x: nx, y: ny, t: n.t });
      }

      // ─── 4. Links & Flowing Fiber-Optic Data Pulses ───
      for (let i = 0; i < links.length; i++) {
        const l = links[i];
        const a = coords[l.from];
        const b = coords[l.to];
        const linkT = (a.t + b.t) * 0.5;
        const isAmbient = l.from >= 24;

        const midX = (a.x + b.x) * 0.5;
        const curveY = (a.y + b.y) * 0.5 - Math.sin(i * 1.1) * lerp(48, 22, linkT);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(midX, curveY, b.x, b.y);

        if (linkT < 0.35) {
          ctx.setLineDash([4, 8]);
          ctx.strokeStyle = `rgba(224, 107, 62, ${isAmbient ? 0.12 : 0.26})`;
          ctx.lineWidth = 1;
        } else {
          ctx.setLineDash([]);
          const alpha = isAmbient
            ? lerp(0.08, 0.18, linkT)
            : lerp(0.18, 0.52, linkT);
          ctx.strokeStyle = `rgba(79, 209, 197, ${alpha})`;
          ctx.lineWidth = isAmbient ? 0.9 : 1.35;
        }
        ctx.stroke();

        // Flowing luminous data packet once transformed
        if (linkT > 0.45 && !prefersReduced) {
          const u = (sec * l.pulseSpeed + l.pulseOffset) % 1;
          const [px, py] = quadPoint(a.x, a.y, midX, curveY, b.x, b.y, u);
          const packetAlpha = Math.sin(u * Math.PI) * linkT * (isAmbient ? 0.5 : 0.95);

          ctx.fillStyle = `rgba(153, 246, 228, ${packetAlpha})`;
          ctx.beginPath();
          ctx.arc(px, py, isAmbient ? 1.8 : 2.6, 0, Math.PI * 2);
          ctx.fill();

          const trailGrad = ctx.createRadialGradient(px, py, 0, px, py, isAmbient ? 6 : 11);
          trailGrad.addColorStop(0, `rgba(94, 234, 212, ${packetAlpha * 0.55})`);
          trailGrad.addColorStop(1, 'rgba(94, 234, 212, 0)');
          ctx.fillStyle = trailGrad;
          ctx.beginPath();
          ctx.arc(px, py, isAmbient ? 6 : 11, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // ─── 5. Central 3D Layered Architectural Core (Isometric Glass Stack) ───
      const core = coords[coreIdx];
      const coreT = easeOutCubic(core.t);
      if (coreT > 0.08) {
        ctx.save();
        ctx.translate(core.x, core.y);

        // Outer calibration rings (tilted elliptical orbits)
        for (let r = 0; r < 2; r++) {
          ctx.save();
          ctx.rotate(sec * (r === 0 ? 0.14 : -0.1) + r * 0.9);
          ctx.scale(1, r === 0 ? 0.42 : 0.52);
          ctx.beginPath();
          ctx.arc(0, 0, (r === 0 ? 118 : 158) * lerp(0.7, 1, coreT), 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(94, 234, 212, ${coreT * (r === 0 ? 0.28 : 0.14)})`;
          ctx.lineWidth = r === 0 ? 1.25 : 1;
          ctx.setLineDash(r === 0 ? [8, 12] : [2, 8]);
          ctx.stroke();
          ctx.restore();
        }

        // 3 stacked isometric glass plates floating gracefully
        for (let layer = 0; layer < 3; layer++) {
          const ly = (1 - layer) * 18 * coreT + Math.sin(sec * 1.4 + layer * 0.9) * 3.5;
          const sz = (layer === 1 ? 66 : 56) * lerp(0.65, 1, coreT);
          ctx.save();
          ctx.translate(0, ly);
          ctx.scale(1, 0.54);
          ctx.rotate(Math.PI / 4 + Math.sin(sec * 0.35) * 0.06);

          drawRoundedRect(ctx, -sz / 2, -sz / 2, sz, sz, 10);
          const plateFill =
            layer === 2
              ? `rgba(79, 209, 197, ${0.22 * coreT})`
              : layer === 1
                ? `rgba(14, 90, 88, ${0.55 * coreT})`
                : `rgba(11, 28, 30, ${0.65 * coreT})`;
          ctx.fillStyle = plateFill;
          ctx.fill();
          ctx.strokeStyle = `rgba(153, 246, 228, ${0.55 * coreT})`;
          ctx.lineWidth = layer === 2 ? 1.5 : 1;
          ctx.stroke();
          ctx.restore();
        }

        // Glowing core heart dot
        const pulse = 1 + Math.sin(sec * 2.8) * 0.22;
        const heart = ctx.createRadialGradient(0, -18 * coreT, 0, 0, -18 * coreT, 34 * pulse);
        heart.addColorStop(0, `rgba(204, 251, 241, ${0.95 * coreT})`);
        heart.addColorStop(0.35, `rgba(45, 212, 191, ${0.5 * coreT})`);
        heart.addColorStop(1, 'rgba(45, 212, 191, 0)');
        ctx.fillStyle = heart;
        ctx.beginPath();
        ctx.arc(0, -18 * coreT, 34 * pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // ─── 6. Render Nodes (Chaotic Amber Cards -> Crisp Teal Glass Modules) ───
      for (let i = 0; i < nodes.length; i++) {
        if (i === coreIdx) continue;
        const n = nodes[i];
        const pos = coords[i];
        const isAmbient = i >= 24;
        const nt = easeOutCubic(n.t);

        const w = lerp(n.cW, isAmbient ? 10 : n.tier === 1 ? 24 : 36, nt);
        const h = lerp(n.cH, isAmbient ? 10 : n.tier === 1 ? 18 : 22, nt);
        const rot = lerp(n.cRot, 0, nt);

        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.rotate(rot);

        drawRoundedRect(ctx, -w / 2, -h / 2, w, h, lerp(3, 6, nt));

        // Interpolate terracotta (#E06B3E) -> luminous mineral teal (#2DD4BF)
        const rC = Math.round(lerp(224, 45, nt));
        const gC = Math.round(lerp(107, 212, nt));
        const bC = Math.round(lerp(62, 191, nt));

        const fillAlpha = isAmbient
          ? lerp(0.12, 0.14, nt)
          : lerp(0.14, 0.22, nt);
        const strokeAlpha = isAmbient
          ? lerp(0.28, 0.34, nt)
          : lerp(0.55, 0.72, nt);

        ctx.fillStyle = `rgba(${rC}, ${gC}, ${bC}, ${fillAlpha})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${rC}, ${gC}, ${bC}, ${strokeAlpha})`;
        ctx.lineWidth = isAmbient ? 0.85 : 1.15;
        ctx.stroke();

        // Micro interior geometric bars (pure tech iconography, zero text!)
        if (!isAmbient && w > 22) {
          ctx.fillStyle = `rgba(${rC}, ${gC}, ${bC}, ${lerp(0.45, 0.82, nt)})`;
          ctx.fillRect(-w / 2 + 5, -h / 2 + 5, w * 0.48, 2.2);
          ctx.fillStyle = `rgba(246, 244, 239, ${lerp(0.18, 0.38, nt)})`;
          ctx.fillRect(-w / 2 + 5, -h / 2 + 10, w * 0.68, 1.8);
          if (h > 20) {
            ctx.fillRect(-w / 2 + 5, -h / 2 + 14.5, w * 0.38, 1.8);
          }
        }

        // Small status pin dot
        ctx.beginPath();
        ctx.arc(w / 2 - (isAmbient ? w / 2 : 6), -h / 2 + (isAmbient ? h / 2 : 6), isAmbient ? 1.8 : 2.1, 0, Math.PI * 2);
        ctx.fillStyle = nt > 0.5 ? '#99F6E4' : '#FDBA74';
        ctx.fill();

        ctx.restore();
      }

      // ─── 7. Full-Height Luminous Transformation Scan Wave ───
      if (scanX > -0.05 && scanX < 1.06 && !prefersReduced) {
        const sx = scanX * width;
        const beamGrad = ctx.createLinearGradient(sx - 90, 0, sx + 12, 0);
        beamGrad.addColorStop(0, 'rgba(45, 212, 191, 0)');
        beamGrad.addColorStop(0.85, 'rgba(45, 212, 191, 0.24)');
        beamGrad.addColorStop(1, 'rgba(204, 251, 241, 0.68)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(sx - 90, 0, 102, height);

        ctx.strokeStyle = 'rgba(153, 246, 228, 0.9)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, height);
        ctx.stroke();
      }

      // ─── 8. Soft Readability Vignette Only Directly Behind Left Text ───
      const textScrim = ctx.createLinearGradient(0, 0, width * (isMobile ? 0.95 : 0.62), 0);
      textScrim.addColorStop(0, 'rgba(7, 11, 12, 0.78)');
      textScrim.addColorStop(0.55, 'rgba(7, 11, 12, 0.42)');
      textScrim.addColorStop(1, 'rgba(7, 11, 12, 0)');
      ctx.fillStyle = textScrim;
      ctx.fillRect(0, 0, width, height);

      // Subtle bottom fade anchor
      const bottomFade = ctx.createLinearGradient(0, height - 110, 0, height);
      bottomFade.addColorStop(0, 'rgba(7, 11, 12, 0)');
      bottomFade.addColorStop(1, 'rgba(7, 11, 12, 0.55)');
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, height - 110, width, 110);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener('pointermove', handleMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden bg-[#070B0C]"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block w-full h-full"
      />

      {/* Sleek transformation stage switcher along bottom edge */}
      <div className="absolute bottom-5 left-0 right-0 z-20 flex justify-center sm:justify-end px-5 sm:px-8 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-1 p-1 rounded-full bg-[#0C1416]/80 backdrop-blur-md border border-white/12 shadow-lg">
          {phaseCopy.map((p) => {
            const active = activePhase === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setManualTarget((cur) => (cur === p.id ? null : p.id))}
                title={manualTarget === p.id ? 'Click to resume auto loop' : `Jump to ${p.label}`}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full font-mono text-[10.5px] uppercase tracking-[0.06em] transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#2DD4BF]/20 text-[#99F6E4] border border-[#2DD4BF]/45'
                    : 'text-white/55 border border-transparent hover:text-white/90'
                }`}
              >
                <span className={active ? 'w-1.5 h-1.5 rounded-full bg-[#5EEAD4]' : 'hidden sm:inline opacity-60'}>
                  {active ? '' : p.code}
                </span>
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
