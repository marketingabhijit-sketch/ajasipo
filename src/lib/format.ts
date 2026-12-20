import { POLineItem } from '../types';

/** Format INR in exact Indian numbering system: ₹1,42,50,000 */
export function formatINR(amount: number, showDecimals = false): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const abs = Math.abs(safe);
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: showDecimals ? 2 : 0,
    minimumFractionDigits: showDecimals ? 2 : 0,
  }).format(abs);
  return `${safe < 0 ? '−' : ''}₹${formatted}`;
}

/** Compact INR for tight spaces: ₹1.93 Cr, ₹42.5L, ₹8.4k */
export function formatINRCompact(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const abs = Math.abs(safe);
  const sign = safe < 0 ? '−' : '';
  if (abs >= 1_00_00_000) {
    return `${sign}₹${(abs / 1_00_00_000).toFixed(2)} Cr`;
  }
  if (abs >= 1_00_000) {
    const val = abs / 1_00_000;
    return `${sign}₹${val >= 10 ? val.toFixed(1) : val.toFixed(2)} L`;
  }
  if (abs >= 1_000) {
    return `${sign}₹${(abs / 1_000).toFixed(1)}k`;
  }
  return `${sign}₹${Math.round(abs)}`;
}

export function calcPOTotals(lines: POLineItem[]) {
  const subtotal = lines.reduce((sum, l) => sum + l.qty * l.rate, 0);
  const gst = lines.reduce((sum, l) => sum + l.qty * l.rate * (l.gstRate / 100), 0);
  return { subtotal: Math.round(subtotal), gst: Math.round(gst), total: Math.round(subtotal + gst) };
}

export function calcVariance(ordered: number, received: number) {
  const diff = Number((received - ordered).toFixed(2));
  if (Math.abs(diff) < 0.001) {
    return { status: 'match' as const, diff: 0, label: 'Exact Match' };
  }
  if (diff < 0) {
    return { status: 'shortage' as const, diff, label: `${diff.toFixed(2)} Shortage` };
  }
  return { status: 'excess' as const, diff, label: `+${diff.toFixed(2)} Over-Delivery` };
}

export function daysBetween(fromDate: string, toDate: string): number {
  const a = new Date(fromDate).getTime();
  const b = new Date(toDate).getTime();
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

export function downloadCSV(filename: string, headers: string[], rows: (string | number)[][]) {
  const escape = (v: string | number) => {
    const s = String(v ?? '');
    return s.includes(',') || s.includes('"') || s.includes('\n') ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [headers.map(escape).join(','), ...rows.map((r) => r.map(escape).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function pct(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.min(100, Math.round((part / whole) * 1000) / 10);
}
