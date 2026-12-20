import React from 'react';
import { X, CheckCircle2, AlertTriangle, Info, AlertCircle, WifiOff, RefreshCw } from 'lucide-react';
import { ToastMessage } from '../../types';

/** Neutral, geometric KARYO monogram — zero construction imagery */
export const KaryoMark: React.FC<{ size?: number; inverted?: boolean }> = ({ size = 28, inverted = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="KARYO Logo"
    className="shrink-0"
  >
    <rect width="32" height="32" rx="8" fill={inverted ? '#FFFFFF' : '#0F172A'} />
    <path
      d="M10.5 8.5V23.5"
      stroke={inverted ? '#0F172A' : '#FFFFFF'}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M21.5 8.5L13.5 16L21.5 23.5"
      stroke={inverted ? '#2553EB' : '#60A5FA'}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const KaryoWordmark: React.FC<{ size?: 'sm' | 'md' | 'lg'; subtitle?: string; inverted?: boolean }> = ({
  size = 'md',
  subtitle,
  inverted = false,
}) => {
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 34 : 28;
  const textSize = size === 'sm' ? 'text-[14px]' : size === 'lg' ? 'text-[20px]' : 'text-[15px]';
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <KaryoMark size={iconSize} inverted={inverted} />
      <div className="min-w-0">
        <div className={`${textSize} font-semibold tracking-[0.06em] leading-none ${inverted ? 'text-white' : 'text-karyo-ink'}`}>
          KARYO
        </div>
        {subtitle && (
          <div className={`text-[11px] font-medium mt-0.5 truncate leading-none ${inverted ? 'text-slate-300' : 'text-karyo-ink-muted'}`}>
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};

export type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'obsidian';

const badgeStyles: Record<BadgeTone, string> = {
  neutral: 'bg-karyo-surface-muted text-karyo-ink-secondary border-karyo-border',
  success: 'bg-status-success-tint text-status-success-text border-status-success-border',
  warning: 'bg-status-warning-tint text-status-warning-text border-status-warning-border',
  danger: 'bg-status-danger-tint text-status-danger-text border-status-danger-border',
  info: 'bg-status-info-tint text-status-info-text border-status-info-border',
  obsidian: 'bg-karyo-obsidian text-white border-karyo-obsidian',
};

export const Badge: React.FC<{
  tone?: BadgeTone;
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}> = ({ tone = 'neutral', dot = false, children, className = '' }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[12px] font-medium leading-4 whitespace-nowrap ${badgeStyles[tone]} ${className}`}
  >
    {dot && (
      <span
        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
          tone === 'success'
            ? 'bg-status-success'
            : tone === 'warning'
            ? 'bg-status-warning'
            : tone === 'danger'
            ? 'bg-status-danger'
            : tone === 'info'
            ? 'bg-status-info'
            : tone === 'obsidian'
            ? 'bg-white'
            : 'bg-karyo-ink-muted'
        }`}
      />
    )}
    {children}
  </span>
);

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
  }
> = ({ variant = 'secondary', size = 'md', className = '', ...props }) => {
  const v = {
    primary: 'bg-karyo-obsidian text-white hover:bg-karyo-obsidian-hover border border-transparent',
    accent: 'bg-karyo-accent text-white hover:bg-karyo-accent-hover border border-transparent',
    secondary: 'bg-white text-karyo-ink border border-karyo-border hover:border-karyo-border-strong hover:bg-karyo-canvas',
    ghost: 'bg-transparent text-karyo-ink-secondary hover:text-karyo-ink hover:bg-karyo-surface-muted border border-transparent',
    danger: 'bg-status-danger text-white hover:bg-red-700 border border-transparent',
  }[variant];
  const s = {
    sm: 'h-8 px-2.5 text-[12px] gap-1.5 rounded-[6px]',
    md: 'h-9 px-3.5 text-[13px] gap-1.5 rounded-[8px]',
    lg: 'h-11 px-4 text-[14px] gap-2 rounded-[8px]',
  }[size];
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center font-medium transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${v} ${s} ${className}`}
    />
  );
};

export const EmptyState: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center text-center py-12 px-6">
    <div className="w-11 h-11 rounded-xl bg-karyo-surface-muted border border-karyo-border flex items-center justify-center text-karyo-ink-muted mb-3">
      {icon}
    </div>
    <h3 className="text-[14px] font-semibold text-karyo-ink">{title}</h3>
    <p className="text-[13px] text-karyo-ink-secondary mt-1 max-w-sm">{description}</p>
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidth?: string;
  children: React.ReactNode;
}> = ({ open, onClose, title, subtitle, maxWidth = 'max-w-xl', children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-karyo-obsidian/40 backdrop-blur-[2px] animate-fade-in">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        className={`relative z-10 w-full ${maxWidth} max-h-[90vh] bg-white border border-karyo-border rounded-xl shadow-modal flex flex-col overflow-hidden animate-slide-up`}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-karyo-border">
          <div>
            <h2 className="text-[16px] font-semibold text-karyo-ink">{title}</h2>
            {subtitle && <p className="text-[13px] text-karyo-ink-secondary mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-md flex items-center justify-center text-karyo-ink-muted hover:text-karyo-ink hover:bg-karyo-surface-muted transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-y-auto p-5 flex-1">{children}</div>
      </div>
    </div>
  );
};

export const Drawer: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  width?: string;
  headerExtra?: React.ReactNode;
  children: React.ReactNode;
}> = ({ open, onClose, title, subtitle, width = 'max-w-lg', headerExtra, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-karyo-obsidian/30 backdrop-blur-[1px] animate-fade-in">
      <div className="flex-1" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        className={`relative z-10 w-full ${width} h-full bg-white border-l border-karyo-border shadow-drawer flex flex-col animate-slide-in-right`}
      >
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-karyo-border">
          <div className="min-w-0">
            <h2 className="text-[16px] font-semibold text-karyo-ink truncate">{title}</h2>
            {subtitle && <p className="text-[13px] text-karyo-ink-secondary mt-0.5 truncate">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {headerExtra}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close panel"
              className="w-8 h-8 rounded-md flex items-center justify-center text-karyo-ink-muted hover:text-karyo-ink hover:bg-karyo-surface-muted"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="overflow-y-auto p-5 flex-1">{children}</div>
      </div>
    </div>
  );
};

export const ToastStack: React.FC<{
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((t) => {
        const Icon =
          t.type === 'success'
            ? CheckCircle2
            : t.type === 'warning'
            ? AlertTriangle
            : t.type === 'danger'
            ? AlertCircle
            : Info;
        const iconColor =
          t.type === 'success'
            ? 'text-emerald-400'
            : t.type === 'warning'
            ? 'text-amber-400'
            : t.type === 'danger'
            ? 'text-red-400'
            : 'text-blue-400';
        return (
          <div
            key={t.id}
            role="status"
            className="pointer-events-auto flex items-center gap-2.5 bg-karyo-obsidian text-white px-3.5 py-2.5 rounded-lg shadow-modal text-[13px] animate-slide-up"
          >
            <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} />
            <span className="flex-1">{t.title}</span>
            {t.actionLabel && t.onAction && (
              <button
                type="button"
                onClick={() => {
                  t.onAction?.();
                  onDismiss(t.id);
                }}
                className="text-blue-300 hover:text-white font-medium text-[12px] shrink-0"
              >
                {t.actionLabel}
              </button>
            )}
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              aria-label="Dismiss notification"
              className="text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export const OfflineBanner: React.FC<{
  offline: boolean;
  queuedCount: number;
  onSync: () => void;
  offlineLabel: string;
  queuedSuffix: string;
  syncLabel: string;
}> = ({ offline, queuedCount, onSync, offlineLabel, queuedSuffix, syncLabel }) => {
  if (!offline && queuedCount === 0) return null;
  return (
    <div className="px-3.5 py-2 bg-status-warning-tint border-b border-status-warning-border flex items-center justify-between gap-2 text-[12px] text-status-warning-text">
      <div className="flex items-center gap-2 min-w-0">
        <WifiOff className="w-3.5 h-3.5 shrink-0" />
        <span className="font-medium truncate">
          {queuedCount > 0 ? `${queuedCount} ${queuedSuffix}` : offlineLabel}
        </span>
      </div>
      <button
        type="button"
        onClick={onSync}
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-status-warning-border text-status-warning-text font-medium shrink-0"
      >
        <RefreshCw className="w-3 h-3" />
        {syncLabel}
      </button>
    </div>
  );
};

export const inputCls =
  'w-full h-9 px-3 rounded-[8px] bg-white border border-karyo-border text-[13px] text-karyo-ink placeholder:text-karyo-ink-muted focus:outline-none focus:border-karyo-accent focus:ring-2 focus:ring-karyo-accent/15 transition-colors';

export const labelCls = 'block text-[12px] font-medium text-karyo-ink-secondary mb-1';
