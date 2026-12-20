import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Download,
  Volume2,
  VolumeX,
  Copy,
  Check,
  X,
  Film,
  Loader2,
} from 'lucide-react';

interface SceneDef {
  id: number;
  label: string;
  start: number; // seconds
  end: number;   // seconds
  narration: string;
}

const TOTAL_DURATION = 74;
const W = 1280;
const H = 720;

const SCENES: SceneDef[] = [
  {
    id: 1,
    label: 'Intro',
    start: 0,
    end: 9,
    narration:
      'Meet KARYO — Business Operations Software built around how real companies run. Clear numbers, disciplined procurement, and effortless field updates.',
  },
  {
    id: 2,
    label: 'Problem',
    start: 9,
    end: 19,
    narration:
      'Every day, growing businesses lose money in the gaps: scattered WhatsApp chats, paper challans, missed shortages, and budgets confused with cash paid.',
  },
  {
    id: 3,
    label: 'Control',
    start: 19,
    end: 31,
    narration:
      'KARYO separates Approved Budget, PO Commitments, Verified Expenses, and Actual Payments — so owners see the exact truth in five seconds and approve orders in one click.',
  },
  {
    id: 4,
    label: 'Modules',
    start: 31,
    end: 43,
    narration:
      'One connected platform: multi-line Purchase Orders with budget guardrails, live dispatch tracking, GST-ready vendors, a searchable document vault, and instant CSV reports.',
  },
  {
    id: 5,
    label: '3-Way Match',
    start: 43,
    end: 54,
    narration:
      'When forty-two bags arrive short on a challan, three-way match catches it automatically, issues a Debit Note before payment, and keeps your Tally-aligned ledger spotless.',
  },
  {
    id: 6,
    label: 'Field App',
    start: 54,
    end: 65,
    narration:
      'In the field, supervisors confirm deliveries in under thirty seconds — with camera-first challan capture, voice notes, full Assamese language support, and automatic offline sync.',
  },
  {
    id: 7,
    label: 'WhatsApp & CTA',
    start: 65,
    end: 74,
    narration:
      'Wake up to an 8 AM WhatsApp brief and close the day with verified numbers. KARYO — Technology Built Around Business.',
  },
];

// Easing helpers
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const prog = (t: number, start: number, dur: number) => clamp((t - start) / dur, 0, 1);
const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
const easeOutExpo = (x: number) => (x === 1 ? 1 : 1 - Math.pow(2, -10 * x));

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawKMark(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, inverted = false) {
  const s = size / 32;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  roundRect(ctx, 0, 0, 32, 32, 8);
  ctx.fillStyle = inverted ? '#FFFFFF' : '#0F172A';
  ctx.fill();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 3.2;
  ctx.strokeStyle = inverted ? '#0F172A' : '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(10.5, 8.5);
  ctx.lineTo(10.5, 23.5);
  ctx.stroke();
  ctx.strokeStyle = inverted ? '#2553EB' : '#60A5FA';
  ctx.beginPath();
  ctx.moveTo(21.5, 8.5);
  ctx.lineTo(13.5, 16);
  ctx.lineTo(21.5, 23.5);
  ctx.stroke();
  ctx.restore();
}

function drawBadge(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  bg: string,
  fg: string,
  border?: string
) {
  ctx.save();
  ctx.font = '600 13px Inter, sans-serif';
  const tw = ctx.measureText(text).width;
  const pw = tw + 24;
  roundRect(ctx, x, y, pw, 28, 14);
  ctx.fillStyle = bg;
  ctx.fill();
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.fillStyle = fg;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(text, x + 12, y + 14.5);
  ctx.restore();
  return pw;
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  lineH: number,
  align: CanvasTextAlign = 'left'
) {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  ctx.textAlign = align;
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineH));
  return lines.length;
}

function renderFrame(ctx: CanvasRenderingContext2D, t: number, showCaptions: boolean) {
  ctx.clearRect(0, 0, W, H);

  // Determine current scene
  const active = SCENES.find((s) => t >= s.start && t < s.end) ?? SCENES[SCENES.length - 1];
  const lt = t - active.start;
  const dur = active.end - active.start;
  const fadeIn = easeOutCubic(prog(lt, 0, 0.55));
  const fadeOut = 1 - easeOutCubic(prog(lt, dur - 0.45, 0.45));
  const alpha = clamp(Math.min(fadeIn, active.id === 7 ? 1 : fadeOut), 0, 1);

  // Dark stage for Scenes 1 & 7, crisp architectural light stage for Scenes 2-6
  const isDark = active.id === 1 || active.id === 7;
  ctx.fillStyle = isDark ? '#0F172A' : '#F7F8FA';
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural grid texture
  ctx.save();
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.035)' : 'rgba(15,23,42,0.035)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx < W; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H);
    ctx.stroke();
  }
  for (let gy = 0; gy < H; gy += 64) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }
  ctx.restore();

  // Persistent tiny brand watermark on light scenes
  if (!isDark) {
    drawKMark(ctx, 48, 34, 24, false);
    ctx.save();
    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillStyle = '#0F172A';
    ctx.textBaseline = 'middle';
    ctx.fillText('KARYO', 80, 46);
    ctx.font = '500 12px Inter, sans-serif';
    ctx.fillStyle = '#64748B';
    ctx.textAlign = 'right';
    ctx.fillText(`0${active.id} / 07 · ${active.label.toUpperCase()}`, W - 48, 46);
    ctx.restore();
  }

  ctx.save();
  ctx.globalAlpha = alpha;

  // ── SCENE 1: OPENING BRAND HOOK ──
  if (active.id === 1) {
    // Subtle cobalt ambient glow
    const grad = ctx.createRadialGradient(W / 2, H / 2 - 40, 20, W / 2, H / 2 - 40, 420);
    grad.addColorStop(0, 'rgba(37,83,235,0.28)');
    grad.addColorStop(1, 'rgba(15,23,42,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const kScale = easeOutExpo(prog(lt, 0.2, 0.9));
    ctx.save();
    ctx.translate(W / 2, 232);
    ctx.scale(0.75 + 0.25 * kScale, 0.75 + 0.25 * kScale);
    drawKMark(ctx, -40, -40, 80, true);
    ctx.restore();

    const textIn = easeOutCubic(prog(lt, 0.7, 0.8));
    ctx.save();
    ctx.globalAlpha = alpha * textIn;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 72px Inter, sans-serif';
    ctx.fillText('KARYO', W / 2, 360 + (1 - textIn) * 20);

    ctx.fillStyle = '#93C5FD';
    ctx.font = '500 26px Inter, sans-serif';
    ctx.fillText('Technology Built Around Business.', W / 2, 415 + (1 - textIn) * 16);

    const subIn = easeOutCubic(prog(lt, 1.5, 0.8));
    ctx.globalAlpha = alpha * subIn;
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 18px Inter, sans-serif';
    ctx.fillText('Business Operations SaaS · Projects · Procurement · Finance · Field App', W / 2, 466);

    const pillW = 240;
    roundRect(ctx, W / 2 - pillW / 2, 504, pillW, 34, 17);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.stroke();
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '500 13px Inter, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('KARYO Technologies · v1.0', W / 2, 521);
    ctx.restore();
  }

  // ── SCENE 2: THE REAL PROBLEM ──
  if (active.id === 2) {
    ctx.fillStyle = '#991B1B';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WHY GROWING BUSINESSES LOSE MONEY', W / 2, 118);

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 44px Inter, sans-serif';
    ctx.fillText('Hidden leaks slow down every project.', W / 2, 168);

    const pains = [
      { title: 'WhatsApp & Paper Slips', desc: 'Challans and POs buried in chat threads with zero audit trail.', tag: 'Lost Records' },
      { title: 'Confused Financial Numbers', desc: 'Budgets, PO commitments, bills & cash paid merged together.', tag: 'Blind Spend' },
      { title: 'Shortages Paid in Full', desc: '42 bags arrive short — accounts pays the full invoice by mistake.', tag: 'Cash Leakage' },
      { title: '7-Step Field Forms', desc: 'Non-technical supervisors abandon clunky, English-only apps.', tag: 'Low Adoption' },
    ];

    pains.forEach((p, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = 140 + col * 520;
      const cy = 225 + row * 165;
      const pIn = easeOutCubic(prog(lt, 0.5 + idx * 0.45, 0.65));
      ctx.save();
      ctx.globalAlpha = alpha * pIn;
      const offsetY = (1 - pIn) * 24;
      roundRect(ctx, cx, cy + offsetY, 480, 140, 16);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#FECACA';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Red accent bar
      roundRect(ctx, cx, cy + offsetY + 20, 5, 100, 3);
      ctx.fillStyle = '#DC2626';
      ctx.fill();

      drawBadge(ctx, p.tag, cx + 26, cy + offsetY + 20, '#FEF2F2', '#991B1B', '#FECACA');
      ctx.textAlign = 'left';
      ctx.fillStyle = '#111827';
      ctx.font = '600 20px Inter, sans-serif';
      ctx.fillText(p.title, cx + 26, cy + offsetY + 76);

      ctx.fillStyle = '#4B5563';
      ctx.font = '400 14.5px Inter, sans-serif';
      drawWrappedText(ctx, p.desc, cx + 26, cy + offsetY + 104, 428, 20, 'left');
      ctx.restore();
    });

    const punchIn = easeOutCubic(prog(lt, 5.2, 0.8));
    if (punchIn > 0) {
      ctx.save();
      ctx.globalAlpha = alpha * punchIn;
      roundRect(ctx, 350, 566, 580, 48, 24);
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 17px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('KARYO closes every gap — from budget to bank transfer.', W / 2, 590);
      ctx.restore();
    }
  }

  // ── SCENE 3: UNIFIED FINANCIAL COMMAND ──
  if (active.id === 3) {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#2553EB';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillText('BENEFIT 01 · EXECUTIVE CONTROL', 72, 114);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 40px Inter, sans-serif';
    ctx.fillText('Know the exact truth in 5 seconds.', 72, 162);
    ctx.fillStyle = '#4B5563';
    ctx.font = '400 17px Inter, sans-serif';
    ctx.fillText('Never confuse approved budget, PO commitments, verified bills, and cash paid.', 72, 196);

    // Unified 4-pillar container
    const cardIn = easeOutCubic(prog(lt, 0.5, 0.8));
    ctx.save();
    ctx.globalAlpha = alpha * cardIn;
    roundRect(ctx, 72, 232, 1136, 178, 16);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const pillars = [
      { label: 'Approved Budget', val: 19.35, color: '#CBD5E1', fg: '#0F172A', sub: '6 active projects' },
      { label: 'PO Committed', val: 14.42, color: '#3B82F6', fg: '#1E40AF', sub: '74.5% of budget' },
      { label: 'Verified Expenses', val: 12.21, color: '#0F172A', fg: '#0F172A', sub: '3-way matched' },
      { label: 'Paid Out (Settled)', val: 6.19, color: '#059669', fg: '#065F46', sub: '50.6% of verified' },
    ];
    const countP = easeOutCubic(prog(lt, 0.9, 2.2));
    pillars.forEach((pl, i) => {
      const px = 72 + i * 284;
      if (i > 0) {
        ctx.strokeStyle = '#E5E7EB';
        ctx.beginPath();
        ctx.moveTo(px, 232);
        ctx.lineTo(px, 370);
        ctx.stroke();
      }
      roundRect(ctx, px + 26, 260, 12, 12, 3);
      ctx.fillStyle = pl.color;
      ctx.fill();
      ctx.fillStyle = '#4B5563';
      ctx.font = '500 14px Inter, sans-serif';
      ctx.fillText(pl.label, px + 46, 271);

      ctx.fillStyle = pl.fg;
      ctx.font = '700 34px Inter, sans-serif';
      ctx.fillText(`₹${(pl.val * countP).toFixed(2)} Cr`, px + 26, 318);

      ctx.fillStyle = '#64748B';
      ctx.font = '400 13px Inter, sans-serif';
      ctx.fillText(pl.sub, px + 26, 346);
    });

    // Bottom continuous ribbon
    roundRect(ctx, 72, 370, 1136, 40, 0);
    ctx.fillStyle = '#F8F9FB';
    ctx.fill();
    ctx.strokeStyle = '#E5E7EB';
    ctx.beginPath();
    ctx.moveTo(72, 370);
    ctx.lineTo(1208, 370);
    ctx.stroke();

    const bx = 98;
    const bw = 1084 * countP;
    roundRect(ctx, bx, 384, 1084, 12, 6);
    ctx.fillStyle = '#CBD5E1';
    ctx.fill();
    if (bw > 0) {
      roundRect(ctx, bx, 384, bw * 0.745, 12, 6);
      ctx.fillStyle = '#3B82F6';
      ctx.fill();
      roundRect(ctx, bx, 384, bw * 0.631, 12, 6);
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      roundRect(ctx, bx, 384, bw * 0.32, 12, 6);
      ctx.fillStyle = '#059669';
      ctx.fill();
    }
    ctx.restore();

    // Bottom 2 cards: Live Health Bars + 1-Click Approval
    const lowerIn = easeOutCubic(prog(lt, 3.2, 0.8));
    ctx.save();
    ctx.globalAlpha = alpha * lowerIn;
    roundRect(ctx, 72, 434, 680, 174, 16);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E5E7EB';
    ctx.stroke();
    ctx.fillStyle = '#0F172A';
    ctx.font = '600 15px Inter, sans-serif';
    ctx.fillText('Live Project Financial Health', 98, 466);
    const projs = [
      { n: 'NH-27 Flyover Widening · Guwahati', p: 0.78, c: '#059669' },
      { n: 'Jorhat Medical College Annexe', p: 0.71, c: '#2553EB' },
      { n: 'Dibrugarh Riverfront Embankment', p: 0.86, c: '#D97706' },
    ];
    projs.forEach((pr, idx) => {
      const py = 496 + idx * 34;
      ctx.fillStyle = '#374151';
      ctx.font = '500 13px Inter, sans-serif';
      ctx.fillText(pr.n, 98, py);
      roundRect(ctx, 410, py - 9, 310, 10, 5);
      ctx.fillStyle = '#E5E7EB';
      ctx.fill();
      roundRect(ctx, 410, py - 9, 310 * pr.p * easeOutCubic(prog(lt, 3.5 + idx * 0.25, 1.0)), 10, 5);
      ctx.fillStyle = pr.c;
      ctx.fill();
    });

    // Right approval card
    roundRect(ctx, 776, 434, 432, 174, 16);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E5E7EB';
    ctx.stroke();
    drawBadge(ctx, 'NEEDS ACTION', 802, 456, '#FEF2F2', '#991B1B', '#FECACA');
    ctx.fillStyle = '#111827';
    ctx.font = '600 16px Inter, sans-serif';
    ctx.fillText('PO-2026-0429 awaiting approval', 802, 514);
    ctx.fillStyle = '#4B5563';
    ctx.font = '400 13.5px Inter, sans-serif';
    ctx.fillText('Dibrugarh · Brahmaputra Aggregates · ₹14,80,500', 802, 538);

    const approved = lt > 7.2;
    roundRect(ctx, 802, 554, 180, 36, 8);
    ctx.fillStyle = approved ? '#059669' : '#0F172A';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(approved ? '✓ Approved & Committed' : 'Approve PO in 1 Click', 892, 577);
    ctx.restore();
  }

  // ── SCENE 4: CONTENTS & CORE MODULES ──
  if (active.id === 4) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#2553EB';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillText('PLATFORM CONTENTS · ALL-IN-ONE SUITE', W / 2, 114);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 40px Inter, sans-serif';
    ctx.fillText('Everything your team needs in one workspace.', W / 2, 162);

    const mods = [
      { code: '01', title: 'Projects & 7-Tab Workspace', desc: 'Cost-head budgets, POs, dispatches, bills, vendors, docs & audit feed strictly scoped per site.', badge: 'Zero Stubs' },
      { code: '02', title: 'Vendors & Rate Cards', desc: 'GSTIN/PAN/MSME profiles, bank details, TDS defaults & locked approved unit pricing.', badge: 'Tax Ready' },
      { code: '03', title: 'Multi-Line PO Builder', desc: 'Rate-card quick-add, live GST calculation & automatic uncommitted budget guardrails.', badge: 'Rule Engine' },
      { code: '04', title: 'Dispatch & Live Timeline', desc: '6-stage shipment pipeline with timestamps, checkpoint history & 1-tap Call/WhatsApp driver.', badge: 'Real-Time' },
      { code: '05', title: 'Documents & Challan Vault', desc: 'Searchable archive with zoomable previews linked to Project, PO & Dispatch IDs.', badge: 'Searchable' },
      { code: '06', title: 'Tally Finance & Reports', desc: 'Payables aging, 3-way match, Debit Notes, UTR proofs & 1-click GST Register CSV exports.', badge: 'CA Friendly' },
    ];

    mods.forEach((m, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const mx = 72 + col * 388;
      const my = 216 + row * 196;
      const mIn = easeOutCubic(prog(lt, 0.4 + i * 0.3, 0.6));
      ctx.save();
      ctx.globalAlpha = alpha * mIn;
      const oy = (1 - mIn) * 20;
      roundRect(ctx, mx, my + oy, 360, 172, 16);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#E5E7EB';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillStyle = '#2553EB';
      ctx.fillText(m.code, mx + 24, my + oy + 34);
      drawBadge(ctx, m.badge, mx + 236, my + oy + 18, '#F8F9FB', '#4B5563', '#E5E7EB');

      ctx.fillStyle = '#0F172A';
      ctx.font = '600 18px Inter, sans-serif';
      ctx.fillText(m.title, mx + 24, my + oy + 78);

      ctx.fillStyle = '#4B5563';
      ctx.font = '400 13.5px Inter, sans-serif';
      drawWrappedText(ctx, m.desc, mx + 24, my + oy + 106, 312, 20, 'left');
      ctx.restore();
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#64748B';
    ctx.font = '500 13px Inter, sans-serif';
    ctx.fillText('Plus:  ⌘K Command Palette  ·  4-Role RBAC  ·  Industry Templates (Infra / Trading / Manufacturing / Logistics)', W / 2, 622);
  }

  // ── SCENE 5: 3-WAY MATCH & DEBIT NOTE (SOLVING REAL SHORTAGES) ──
  if (active.id === 5) {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#059669';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillText('HOW IT SOLVES REAL PROBLEMS', 72, 114);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 40px Inter, sans-serif';
    ctx.fillText('Stop paying for materials you never received.', 72, 162);

    // 3-Way Match Boxes
    const boxes = [
      { k: '1. PO ORDERED', v: '400 Bags', sub: 'PO-2026-0412 · Dalmia Cement', bg: '#FFFFFF', br: '#E5E7EB', fg: '#0F172A' },
      { k: '2. GRN / CHALLAN RECEIVED', v: '358 Bags', sub: 'Challan #CH-884 · −42 Short!', bg: '#FEF2F2', br: '#FECACA', fg: '#991B1B' },
      { k: '3. VENDOR TAX INVOICE', v: '400 Bags', sub: 'INV-2026-884 · ₹1,99,680', bg: '#FFFFFF', br: '#E5E7EB', fg: '#0F172A' },
    ];
    boxes.forEach((b, i) => {
      const bx = 72 + i * 392;
      const bIn = easeOutCubic(prog(lt, 0.4 + i * 0.45, 0.65));
      ctx.save();
      ctx.globalAlpha = alpha * bIn;
      roundRect(ctx, bx, 210, 352, 148, 16);
      ctx.fillStyle = b.bg;
      ctx.fill();
      ctx.strokeStyle = b.br;
      ctx.lineWidth = i === 1 ? 2 : 1.5;
      ctx.stroke();

      ctx.fillStyle = i === 1 ? '#991B1B' : '#64748B';
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillText(b.k, bx + 26, 248);

      ctx.fillStyle = b.fg;
      ctx.font = '700 38px Inter, sans-serif';
      ctx.fillText(b.v, bx + 26, 298);

      ctx.fillStyle = i === 1 ? '#B91C1C' : '#4B5563';
      ctx.font = '500 13px Inter, sans-serif';
      ctx.fillText(b.sub, bx + 26, 330);
      ctx.restore();

      if (i < 2) {
        ctx.save();
        ctx.globalAlpha = alpha * bIn;
        ctx.fillStyle = '#94A3B8';
        ctx.font = '700 24px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('↔', bx + 372, 290);
        ctx.restore();
      }
    });

    // Resolution Row: Debit Note -> Tally Ledger
    const resIn = easeOutCubic(prog(lt, 3.2, 0.8));
    ctx.save();
    ctx.globalAlpha = alpha * resIn;
    roundRect(ctx, 72, 396, 548, 184, 16);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    drawBadge(ctx, 'AUTO-FLAGGED DISCREPANCY', 100, 422, '#FEF2F2', '#991B1B');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 26px Inter, sans-serif';
    ctx.fillText('Issue Debit Note: −₹20,966', 100, 486);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 14.5px Inter, sans-serif';
    drawWrappedText(ctx, 'Directly deducts 42 missing cement bags (incl. GST) before payment is released.', 100, 518, 490, 22, 'left');

    roundRect(ctx, 648, 396, 560, 184, 16);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#0F172A';
    ctx.font = '600 16px Inter, sans-serif';
    ctx.fillText('Tally-Aligned Creditor Ledger', 676, 434);
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillStyle = '#111827';
    ctx.fillText('Cr (+)  INV-2026-884         +₹1,99,680', 676, 476);
    ctx.fillStyle = '#D97706';
    ctx.fillText('Dr (−)  DN-2026-012 (Short)   −₹20,966', 676, 508);
    ctx.fillStyle = '#059669';
    ctx.fillText('Dr (−)  NEFT + TDS + Proof   −₹1,78,714', 676, 540);
    ctx.strokeStyle = '#E5E7EB';
    ctx.beginPath();
    ctx.moveTo(676, 554);
    ctx.lineTo(1180, 554);
    ctx.stroke();
    ctx.fillStyle = '#065F46';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillText('Balance Settled: ₹0  ·  WhatsApp Receipt Generated', 676, 570);
    ctx.restore();
  }

  // ── SCENE 6: SITE SUPERVISOR MOBILE APP (<30s, OFFLINE, ASSAMESE) ──
  if (active.id === 6) {
    // Left copy
    ctx.textAlign = 'left';
    ctx.fillStyle = '#2553EB';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillText('BUILT FOR THE FIELD · 390px MOBILE APP', 72, 128);
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 40px Inter, sans-serif';
    drawWrappedText(ctx, 'Confirm deliveries in under 30 seconds.', 72, 178, 600, 48, 'left');

    const perks = [
      { t: '1-Screen Smart Confirm', d: 'Replaces clunky 7-step wizards with pre-filled site, PO & vehicle.' },
      { t: '100% English & অসমীয়া Parity', d: 'Toggle seamlessly — every label, button & toast translates live.' },
      { t: 'Camera-First + Voice Notes', d: 'Multi-photo challan & weighbridge capture plus voice remarks.' },
      { t: 'Offline-Ready Sync Queue', d: 'Works on patchy highway 3G/4G; auto-syncs when signal returns.' },
    ];
    perks.forEach((pk, i) => {
      const pi = easeOutCubic(prog(lt, 0.5 + i * 0.4, 0.6));
      ctx.save();
      ctx.globalAlpha = alpha * pi;
      const py = 278 + i * 82;
      roundRect(ctx, 72, py, 32, 32, 8);
      ctx.fillStyle = '#EFF4FF';
      ctx.fill();
      ctx.fillStyle = '#2553EB';
      ctx.font = '700 14px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✓', 88, py + 21);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#111827';
      ctx.font = '600 17px Inter, sans-serif';
      ctx.fillText(pk.t, 120, py + 15);
      ctx.fillStyle = '#4B5563';
      ctx.font = '400 14px Inter, sans-serif';
      ctx.fillText(pk.d, 120, py + 38);
      ctx.restore();
    });

    // Right: Crisp animated phone mockup
    const isAs = lt > 4.2 && lt < 8.4;
    const isSynced = lt > 8.4;
    const phX = 830;
    const phY = 92;
    const phIn = easeOutExpo(prog(lt, 0.3, 0.9));
    ctx.save();
    ctx.globalAlpha = alpha * phIn;
    ctx.translate(0, (1 - phIn) * 32);

    // Outer frame
    roundRect(ctx, phX, phY, 320, 520, 36);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    roundRect(ctx, phX + 10, phY + 10, 300, 500, 28);
    ctx.fillStyle = '#F7F8FA';
    ctx.fill();

    // Top bar
    roundRect(ctx, phX + 10, phY + 10, 300, 48, 28);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    drawKMark(ctx, phX + 24, phY + 22, 24, false);
    ctx.fillStyle = '#0F172A';
    ctx.font = '600 12px Inter, sans-serif';
    ctx.fillText('NH-27 Flyover', phX + 56, phY + 38);
    drawBadge(ctx, isAs ? 'অসমীয়া' : 'EN', phX + 228, phY + 20, '#0F172A', '#FFFFFF');

    // Sync Banner
    roundRect(ctx, phX + 20, phY + 66, 280, 28, 8);
    ctx.fillStyle = isSynced ? '#ECFDF5' : '#FFFBEB';
    ctx.fill();
    ctx.fillStyle = isSynced ? '#065F46' : '#92400E';
    ctx.font = '600 11px Inter, "Noto Sans Bengali", sans-serif';
    ctx.fillText(
      isSynced ? '● Synced to Owner Dashboard' : '● Offline Queue · 1 receipt waiting',
      phX + 34,
      phY + 84
    );

    // Hero truck card
    roundRect(ctx, phX + 20, phY + 108, 280, 178, 16);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.fillStyle = '#FCD34D';
    ctx.font = '600 11px Inter, "Noto Sans Bengali", sans-serif';
    ctx.fillText(isAs ? 'গেটত উপস্থিত' : 'ARRIVING AT GATE', phX + 38, phY + 134);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 16px Inter, sans-serif';
    ctx.fillText('18.00 MT Fe-550D TMT', phX + 38, phY + 162);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 12px "JetBrains Mono", monospace';
    ctx.fillText('AS-01-GC-4821 · PO-2026-0421', phX + 38, phY + 186);

    roundRect(ctx, phX + 38, phY + 216, 244, 44, 12);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.fillStyle = '#0F172A';
    ctx.font = '600 13px Inter, "Noto Sans Bengali", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isAs ? '✓ ডেলিভাৰী নিশ্চিত কৰক' : '✓ Confirm Delivery', phX + 160, phY + 243);

    // Mini variance box
    ctx.textAlign = 'left';
    roundRect(ctx, phX + 20, phY + 300, 280, 62, 14);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E5E7EB';
    ctx.stroke();
    ctx.fillStyle = '#059669';
    ctx.font = '600 12px Inter, sans-serif';
    ctx.fillText('Variance: Exact Match (18.00 MT)', phX + 36, phY + 328);
    ctx.fillStyle = '#64748B';
    ctx.font = '400 11px Inter, sans-serif';
    ctx.fillText('Also supports Shortage (−) & Over-Delivery (+)', phX + 36, phY + 347);

    // Mini photo slots
    ['Challan', 'Weigh', 'Material'].forEach((lbl, idx) => {
      const sx = phX + 20 + idx * 96;
      roundRect(ctx, sx, phY + 374, 88, 66, 12);
      ctx.fillStyle = '#EFF4FF';
      ctx.fill();
      ctx.strokeStyle = '#93C5FD';
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#1E40AF';
      ctx.font = '600 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(lbl, sx + 44, phY + 412);
    });

    // Safe bottom tab bar
    roundRect(ctx, phX + 10, phY + 458, 300, 52, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E5E7EB';
    ctx.beginPath();
    ctx.moveTo(phX + 10, phY + 458);
    ctx.lineTo(phX + 310, phY + 458);
    ctx.stroke();
    ['Home', 'Deliveries', 'Uploads', 'Updates'].forEach((tb, idx) => {
      ctx.fillStyle = idx === 0 ? '#2553EB' : '#64748B';
      ctx.font = '600 10.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(tb, phX + 47 + idx * 75, phY + 488);
    });
    ctx.restore();
  }

  // ── SCENE 7: WHATSAPP DIGEST & OUTRO ──
  if (active.id === 7) {
    const grad = ctx.createRadialGradient(W / 2, 260, 20, W / 2, 260, 480);
    grad.addColorStop(0, 'rgba(5,150,105,0.22)');
    grad.addColorStop(1, 'rgba(15,23,42,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Show dual digest cards in first 4.2s, then bold closing lockup
    const showOutro = lt > 4.0;
    if (!showOutro) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#6EE7B7';
      ctx.font = '600 13px Inter, sans-serif';
      ctx.fillText('AUTOMATED WHATSAPP EXECUTIVE DIGEST', W / 2, 146);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 40px Inter, sans-serif';
      ctx.fillText('Stay informed without opening a spreadsheet.', W / 2, 198);

      const cards = [
        { title: '08:00 AM · Morning Brief', lines: ['• 2 POs awaiting approval', '• 3 shipments arriving today', '• Overdue payables: ₹5,98,080', '• আজি ২ টা PO অনুমোদন বাকী আছে।'] },
        { title: '08:00 PM · Evening Recap', lines: ['• Verified spend (FY): ₹4.69 Cr', '• Settled outflows: ₹2.91 Cr', '• Shortage alert: #CH-884 (−42)', '• মুঠ পৰীক্ষিত ব্যয়: ₹4.69 Cr'] },
      ];
      cards.forEach((c, idx) => {
        const cx = 190 + idx * 468;
        const ci = easeOutCubic(prog(lt, 0.4 + idx * 0.35, 0.7));
        ctx.save();
        ctx.globalAlpha = alpha * ci;
        roundRect(ctx, cx, 260, 432, 232, 18);
        ctx.fillStyle = '#ECFDF5';
        ctx.fill();
        ctx.strokeStyle = '#6EE7B7';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.textAlign = 'left';
        ctx.fillStyle = '#065F46';
        ctx.font = '700 17px Inter, sans-serif';
        ctx.fillText(c.title, cx + 30, 304);
        c.lines.forEach((ln, li) => {
          ctx.fillStyle = li === 3 ? '#065F46' : '#111827';
          ctx.font = li === 3 ? '500 14px "Noto Sans Bengali", sans-serif' : '500 15px Inter, sans-serif';
          ctx.fillText(ln, cx + 30, 352 + li * 34);
        });
        ctx.restore();
      });
    } else {
      const oi = easeOutCubic(prog(lt, 4.0, 0.8));
      ctx.save();
      ctx.globalAlpha = oi;
      ctx.translate(W / 2, 238);
      drawKMark(ctx, -38, -38, 76, true);
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = oi;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 62px Inter, sans-serif';
      ctx.fillText('KARYO', W / 2, 358);
      ctx.fillStyle = '#93C5FD';
      ctx.font = '500 24px Inter, sans-serif';
      ctx.fillText('Technology Built Around Business.', W / 2, 408);
      ctx.fillStyle = '#CBD5E1';
      ctx.font = '400 16px Inter, sans-serif';
      ctx.fillText('Owner  ·  Administrator  ·  Accountant  ·  Site Supervisor', W / 2, 464);
      ctx.fillStyle = '#64748B';
      ctx.font = '500 13px Inter, sans-serif';
      ctx.fillText('KARYO Technologies  ·  Explore the live prototype right here', W / 2, 514);
      ctx.restore();
    }
  }

  ctx.restore();

  // Burned-in Subtitle Bar (clean, legible in exported WebM!)
  if (showCaptions) {
    ctx.save();
    roundRect(ctx, 130, H - 72, W - 260, 48, 12);
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.88)';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '500 15px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawWrappedText(ctx, active.narration, W / 2, H - 55, W - 310, 18, 'center');
    ctx.restore();
  }
}

export const KaryoIntroVideo: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(true);
  const [time, setTime] = useState(0);
  const [voiceOn, setVoiceOn] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [exportPct, setExportPct] = useState(0);
  const [exportBytes, setExportBytes] = useState(0);
  const [exportDoneInfo, setExportDoneInfo] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const exportTimerRef = useRef<number | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const exportCancelledRef = useRef(false);

  const timeRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const lastSpokenSceneRef = useRef<number>(0);

  const currentScene = SCENES.find((s) => time >= s.start && time < s.end) ?? SCENES[SCENES.length - 1];

  const speakScene = useCallback((scene: SceneDef) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(scene.narration);
    utter.rate = 1.0;
    utter.pitch = 1.0;
    window.speechSynthesis.speak(utter);
  }, []);

  // Main animation loop
  useEffect(() => {
    if (exporting) return;
    let raf = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now;
      const dt = (now - lastFrameRef.current) / 1000;
      lastFrameRef.current = now;

      if (playing) {
        let next = timeRef.current + Math.min(dt, 0.1);
        if (next >= TOTAL_DURATION) {
          next = TOTAL_DURATION;
          setPlaying(false);
        }
        timeRef.current = next;
        setTime(next);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) renderFrame(ctx, timeRef.current, captionsOn);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      lastFrameRef.current = null;
    };
  }, [playing, captionsOn, exporting]);

  // Synchronize optional Web Speech voiceover
  useEffect(() => {
    if (!voiceOn || !playing || exporting) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }
    if (lastSpokenSceneRef.current !== currentScene.id) {
      lastSpokenSceneRef.current = currentScene.id;
      speakScene(currentScene);
    }
  }, [voiceOn, playing, exporting, currentScene, speakScene]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const seek = (sec: number) => {
    const clamped = clamp(sec, 0, TOTAL_DURATION);
    timeRef.current = clamped;
    setTime(clamped);
    lastSpokenSceneRef.current = 0;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) renderFrame(ctx, clamped, captionsOn);
    }
  };

  const replay = () => {
    lastSpokenSceneRef.current = 0;
    seek(0);
    setPlaying(true);
  };

  const toggleVoice = () => {
    const next = !voiceOn;
    setVoiceOn(next);
    if (next && playing) {
      lastSpokenSceneRef.current = currentScene.id;
      speakScene(currentScene);
    }
  };

  const copyScript = () => {
    const text = SCENES.map(
      (s) => `[${s.start}s–${s.end}s] ${s.label}\n${s.narration}`
    ).join('\n\n');
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Rock-solid full-length video export (supports native MP4 or VP8 WebM with 200ms chunk flushing)
  const cancelExport = useCallback(() => {
    exportCancelledRef.current = true;
    if (exportTimerRef.current !== null) {
      window.clearInterval(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try { recorderRef.current.stop(); } catch {}
    }
    setExporting(false);
    setExportPct(0);
    setExportBytes(0);
  }, []);

  useEffect(() => {
    return () => {
      if (exportTimerRef.current !== null) window.clearInterval(exportTimerRef.current);
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        try { recorderRef.current.stop(); } catch {}
      }
    };
  }, []);

  const exportFullVideo = () => {
    const canvas = canvasRef.current;
    if (!canvas || typeof MediaRecorder === 'undefined') {
      setExportError('Video recording is not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    exportCancelledRef.current = false;
    setExportError(null);
    setExportDoneInfo(null);
    setPlaying(false);
    setExporting(true);
    setExportPct(0);
    setExportBytes(0);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setExporting(false);
      return;
    }

    // Draw frame 0 BEFORE starting the stream so MediaRecorder immediately locks the right canvas size
    renderFrame(ctx, 0, true);

    const FPS = 30;
    const captureFn = canvas.captureStream ? canvas.captureStream.bind(canvas) : null;
    if (!captureFn) {
      setExportError('Canvas captureStream is unavailable in this browser.');
      setExporting(false);
      return;
    }

    // Prefer manual frame push (captureStream(0)) when requestFrame exists; otherwise steady 30fps stream
    const stream = captureFn(FPS);
    const vTrack = stream.getVideoTracks()[0] as (MediaStreamTrack & { requestFrame?: () => void }) | undefined;

    // Pick the most reliable multi-frame codec (avoid flaky GPU VP9 single-frame bug on Windows!)
    const candidates = [
      { mime: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4' },
      { mime: 'video/mp4', ext: 'mp4' },
      { mime: 'video/webm;codecs=vp8', ext: 'webm' },
      { mime: 'video/webm', ext: 'webm' },
    ];
    const chosen = candidates.find((c) => MediaRecorder.isTypeSupported(c.mime)) ?? { mime: '', ext: 'webm' };

    let recorder: MediaRecorder;
    try {
      recorder = new MediaRecorder(stream, {
        ...(chosen.mime ? { mimeType: chosen.mime } : {}),
        videoBitsPerSecond: 3_500_000,
      });
    } catch {
      recorder = new MediaRecorder(stream);
    }
    recorderRef.current = recorder;

    const chunks: Blob[] = [];
    let totalBytes = 0;

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        chunks.push(e.data);
        totalBytes += e.data.size;
      }
    };

    recorder.onstop = () => {
      stream.getTracks().forEach((tr) => tr.stop());
      recorderRef.current = null;
      if (exportCancelledRef.current) return;

      const blobType = chosen.mime || recorder.mimeType || 'video/webm';
      const blob = new Blob(chunks, { type: blobType });
      if (blob.size < 50_000) {
        setExportError(
          'Browser captured only a tiny file. Please keep this tab visible in Chrome/Edge and try again.'
        );
        setExporting(false);
        return;
      }

      const fileName = `KARYO_Product_Intro_74s_720p.${chosen.ext}`;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 5000);

      const mb = (blob.size / (1024 * 1024)).toFixed(1);
      setExportDoneInfo(`Downloaded ${fileName} (${mb} MB · 1:14 full video)`);
      setExporting(false);
      setExportPct(100);
    };

    // Start WITH a 250ms timeslice so every chunk flushes continuously into memory!
    recorder.start(250);

    const frameIntervalMs = 1000 / FPS;
    const startWall = performance.now();
    let lastUiUpdate = 0;

    exportTimerRef.current = window.setInterval(() => {
      if (exportCancelledRef.current) return;
      const elapsed = (performance.now() - startWall) / 1000;
      const cur = Math.min(elapsed, TOTAL_DURATION);

      // Paint full 1280x720 frame every tick
      renderFrame(ctx, cur, true);
      if (vTrack?.requestFrame) {
        try { vTrack.requestFrame(); } catch {}
      }

      // Throttle React state updates to ~4x/sec so recording stays silky smooth!
      const now = performance.now();
      if (now - lastUiUpdate > 250 || cur >= TOTAL_DURATION) {
        lastUiUpdate = now;
        timeRef.current = cur;
        setTime(cur);
        setExportPct(Math.round((cur / TOTAL_DURATION) * 100));
        setExportBytes(totalBytes);
      }

      if (elapsed >= TOTAL_DURATION) {
        if (exportTimerRef.current !== null) {
          window.clearInterval(exportTimerRef.current);
          exportTimerRef.current = null;
        }
        // Flush final trailing frames before stopping MediaRecorder
        try { recorder.requestData(); } catch {}
        window.setTimeout(() => {
          if (recorder.state !== 'inactive') recorder.stop();
        }, 450);
      }
    }, frameIntervalMs);
  };

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec < 10 ? '0' : ''}${sec}`;
  };

  return (
    <div className="fixed inset-0 z-[70] bg-[#0B1120]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-[1100px] space-y-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 text-white">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <Film className="w-4 h-4 text-blue-400" />
            </span>
            <div>
              <h1 className="text-[15px] font-semibold leading-tight">KARYO — Product Intro Video (1:14)</h1>
              <p className="text-[12px] text-slate-400">Use · Benefits · Features · How It Solves Real Problems</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyScript}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-white/10 hover:bg-white/15 text-[12px] font-medium transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Script Copied' : 'Copy Voiceover Script'}
            </button>
            <button
              type="button"
              disabled={exporting}
              onClick={exportFullVideo}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-karyo-accent hover:bg-karyo-accent-hover disabled:opacity-60 text-[12px] font-semibold transition-colors"
            >
              {exporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
              {exporting ? `Recording ${exportPct}% (${fmt(time)} / 1:14)` : 'Download Full Video'}
            </button>
            {exporting && (
              <button
                type="button"
                onClick={cancelExport}
                className="h-8 px-2.5 rounded-lg bg-red-600/80 hover:bg-red-600 text-[12px] font-medium"
              >
                Cancel
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close intro video"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 16:9 HD Canvas Video Stage */}
        <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-karyo-obsidian shadow-2xl">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            onClick={() => !exporting && setPlaying((p) => !p)}
            className="w-full h-auto block cursor-pointer aspect-video"
          />
          {exporting && (
            <div className="absolute top-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-600 text-white text-[12px] font-semibold shadow-lg">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              Recording {fmt(time)} / 1:14 ({exportPct}%) · {(exportBytes / (1024 * 1024)).toFixed(1)} MB · Keep tab visible
            </div>
          )}
          {exportDoneInfo && !exporting && (
            <div className="absolute top-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-600 text-white text-[12px] font-semibold shadow-lg">
              <Check className="w-3.5 h-3.5" />
              {exportDoneInfo}
            </div>
          )}
          {exportError && !exporting && (
            <div className="absolute top-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-600 text-white text-[12px] font-semibold shadow-lg">
              {exportError}
            </div>
          )}
        </div>

        {/* Scrubber + Controls */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 space-y-3 text-white">
          {/* Chapter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {SCENES.map((s) => {
              const active = s.id === currentScene.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  disabled={exporting}
                  onClick={() => seek(s.start)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                    active ? 'bg-blue-500 text-white' : 'bg-white/10 text-slate-300 hover:bg-white/15'
                  }`}
                >
                  {s.id}. {s.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={exporting}
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause' : 'Play'}
              className="w-9 h-9 rounded-lg bg-white text-karyo-obsidian flex items-center justify-center hover:bg-slate-100 shrink-0"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <button
              type="button"
              disabled={exporting}
              onClick={replay}
              aria-label="Replay"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <input
              type="range"
              min={0}
              max={TOTAL_DURATION}
              step={0.1}
              value={time}
              disabled={exporting}
              onChange={(e) => seek(Number(e.target.value))}
              className="flex-1 accent-blue-500 cursor-pointer"
            />
            <span className="font-mono text-[12px] text-slate-300 w-20 text-right shrink-0">
              {fmt(time)} / {fmt(TOTAL_DURATION)}
            </span>

            <button
              type="button"
              onClick={toggleVoice}
              title="Toggle browser voiceover narration"
              className={`h-9 px-2.5 rounded-lg flex items-center gap-1.5 text-[12px] font-medium shrink-0 ${
                voiceOn ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40' : 'bg-white/10 text-slate-300 hover:bg-white/15'
              }`}
            >
              {voiceOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden sm:inline">{voiceOn ? 'Voice On' : 'Voice Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => setCaptionsOn((c) => !c)}
              className={`h-9 px-2.5 rounded-lg text-[12px] font-medium shrink-0 ${
                captionsOn ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-400'
              }`}
            >
              CC
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
