import React, { useState } from 'react';
import { Send, Sun, Moon, MessageCircle, CheckCircle2 } from 'lucide-react';
import { useKaryo } from '../store/useKaryoStore';
import { formatINR } from '../lib/format';
import { Badge, Button, inputCls, labelCls } from '../components/ui';

export const NotificationsWhatsAppView: React.FC = () => {
  const {
    settings,
    updateSettings,
    notifications,
    getPortfolioFinancials,
    pushToast,
    markNotificationRead,
    navigate,
  } = useKaryo();
  const [previewSlot, setPreviewSlot] = useState<'morning' | 'evening'>('morning');

  const pf = getPortfolioFinancials();
  const wa = settings.whatsapp;

  const updateWA = (patch: Partial<typeof wa>) => {
    updateSettings({ whatsapp: { ...wa, ...patch } });
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-karyo-ink">Notifications & WhatsApp Digest</h2>
          <p className="text-[13px] text-karyo-ink-secondary mt-0.5">
            Configure dual 8:00 AM Morning Brief & 8:00 PM Evening Summary executive digests and real-time alert rules.
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => pushToast({ title: `Test ${previewSlot === 'morning' ? '08:00 AM' : '08:00 PM'} WhatsApp Digest sent to ${wa.recipients[0]?.name}.`, type: 'success' })}
        >
          <Send className="w-4 h-4" /> Send Test Digest
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Controls (7 cols) */}
        <div className="xl:col-span-7 space-y-5">
          <section className="bg-white border border-karyo-border rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[15px] font-semibold text-karyo-ink">Dual-Slot Executive Digest</h3>
                <p className="text-[12px] text-karyo-ink-muted">Morning action brief + Evening reconciliation recap</p>
              </div>
              <Badge tone="success" dot>Active</Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-lg border border-karyo-border bg-karyo-canvas space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-karyo-ink">
                    <Sun className="w-4 h-4 text-status-warning" /> Morning Brief
                  </span>
                  <input
                    type="checkbox"
                    checked={wa.morningDigestEnabled}
                    onChange={(e) => updateWA({ morningDigestEnabled: e.target.checked })}
                    className="w-4 h-4 rounded text-karyo-accent"
                  />
                </div>
                <input
                  type="time"
                  value={wa.morningDigestTime}
                  onChange={(e) => updateWA({ morningDigestTime: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="p-3.5 rounded-lg border border-karyo-border bg-karyo-canvas space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-karyo-ink">
                    <Moon className="w-4 h-4 text-karyo-accent" /> Evening Recap
                  </span>
                  <input
                    type="checkbox"
                    checked={wa.eveningDigestEnabled}
                    onChange={(e) => updateWA({ eveningDigestEnabled: e.target.checked })}
                    className="w-4 h-4 rounded text-karyo-accent"
                  />
                </div>
                <input
                  type="time"
                  value={wa.eveningDigestTime}
                  onChange={(e) => updateWA({ eveningDigestTime: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Digest Language</label>
              <select
                value={wa.digestLanguage}
                onChange={(e) => updateWA({ digestLanguage: e.target.value as 'bilingual' | 'en' | 'as' })}
                className={`${inputCls} max-w-xs`}
              >
                <option value="bilingual">Bilingual (English + অসমীয়া)</option>
                <option value="en">English Only</option>
                <option value="as">Assamese (অসমীয়া) Only</option>
              </select>
            </div>

            <div>
              <p className="text-[12px] font-semibold text-karyo-ink-secondary mb-2">WhatsApp Recipients</p>
              <div className="divide-y divide-karyo-border border border-karyo-border rounded-lg">
                {wa.recipients.map((r) => (
                  <div key={r.id} className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-[13px]">
                    <div>
                      <p className="font-medium text-karyo-ink">{r.name} · <span className="text-karyo-ink-muted font-normal">{r.role}</span></p>
                      <p className="text-[11px] font-mono text-karyo-ink-muted">{r.phone}</p>
                    </div>
                    <Badge tone="neutral">{r.scope}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white border border-karyo-border rounded-xl p-5 space-y-3">
            <h3 className="text-[15px] font-semibold text-karyo-ink">Real-Time Alert Triggers</h3>
            {[
              { key: 'challanVarianceEnabled' as const, title: `Challan Quantity Variance (> ${wa.alerts.challanVariancePct}%)`, desc: 'Alert immediately when supervisor flags shortage or damage.' },
              { key: 'paymentDueEnabled' as const, title: `Vendor Payment Due in ${wa.alerts.paymentDueHours} Hours`, desc: 'Notify Accountant and Owner before GST credit terms expire.' },
              { key: 'budgetCapEnabled' as const, title: `Project Commitment > ${wa.alerts.budgetCapPct}% of Budget`, desc: 'Warn leadership before uncommitted headroom runs low.' },
              { key: 'approvalAlertEnabled' as const, title: `PO Awaiting Approval (> ${formatINR(settings.approvalThreshold)})`, desc: 'Send instant 1-tap approval reminder to Owner.' },
            ].map((rule) => (
              <label key={rule.key} className="flex items-start justify-between gap-3 py-2 border-b border-karyo-border last:border-0 cursor-pointer">
                <div>
                  <p className="text-[13px] font-medium text-karyo-ink">{rule.title}</p>
                  <p className="text-[12px] text-karyo-ink-muted">{rule.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={wa.alerts[rule.key]}
                  onChange={(e) => updateWA({ alerts: { ...wa.alerts, [rule.key]: e.target.checked } })}
                  className="mt-1 w-4 h-4 rounded text-karyo-accent"
                />
              </label>
            ))}
          </section>
        </div>

        {/* Live WhatsApp Preview + Recent Feed (5 cols) */}
        <div className="xl:col-span-5 space-y-5">
          <section className="bg-white border border-karyo-border rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-karyo-ink">
                <MessageCircle className="w-4 h-4 text-status-success" /> Live Digest Preview
              </span>
              <div className="inline-flex p-0.5 rounded-lg bg-karyo-canvas border border-karyo-border text-[11px]">
                <button type="button" onClick={() => setPreviewSlot('morning')} className={`px-2 py-1 rounded-[5px] font-medium ${previewSlot === 'morning' ? 'bg-white text-karyo-ink border border-karyo-border' : 'text-karyo-ink-secondary'}`}>08:00 AM</button>
                <button type="button" onClick={() => setPreviewSlot('evening')} className={`px-2 py-1 rounded-[5px] font-medium ${previewSlot === 'evening' ? 'bg-white text-karyo-ink border border-karyo-border' : 'text-karyo-ink-secondary'}`}>08:00 PM</button>
              </div>
            </div>

            <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-4 text-[13px] space-y-2 text-karyo-ink">
              <p className="font-semibold">
                KARYO {previewSlot === 'morning' ? 'Morning Brief' : 'Evening Recap'} · {settings.companyName}
              </p>
              <p className="text-[11px] text-karyo-ink-secondary">
                19 Dec 2026 · {previewSlot === 'morning' ? `${wa.morningDigestTime} IST` : `${wa.eveningDigestTime} IST`}
              </p>
              {previewSlot === 'morning' ? (
                <ul className="space-y-1 text-[12px] tnum">
                  <li>• Pending PO Approvals: <strong>{pf.pendingPOs.length} orders</strong></li>
                  <li>• Expected Deliveries Today: <strong>{pf.inTransitCount} active shipments</strong></li>
                  <li className="text-status-danger-text">• Overdue Payables: <strong>{formatINR(pf.overdueAmount)}</strong> ({pf.overdueCount} bills)</li>
                  <li className="text-status-warning-text">• Open Discrepancies: <strong>{pf.discrepancyCount} flagged bill</strong></li>
                </ul>
              ) : (
                <ul className="space-y-1 text-[12px] tnum">
                  <li>• Verified Expenses (FY): <strong>{formatINR(pf.verified)}</strong></li>
                  <li>• Total Settled Outflows: <strong>{formatINR(pf.paidGross)}</strong></li>
                  <li>• Remaining Uncommitted: <strong>{formatINR(pf.uncommitted)}</strong></li>
                  <li className="text-status-warning-text">• Shortage Watch: Challan #CH-884 (−42 bags)</li>
                </ul>
              )}
              {wa.digestLanguage !== 'en' && (
                <p className="pt-2 border-t border-[#A7F3D0] font-assamese text-[12px] text-status-success-text">
                  {previewSlot === 'morning'
                    ? `আজি ${pf.pendingPOs.length} টা PO অনুমোদন বাকী আৰু ${pf.inTransitCount} খন গাড়ী পথত আছে।`
                    : `মুঠ পৰীক্ষিত ব্যয়: ${formatINR(pf.verified)} · বাকী থকা দেনা: ${formatINR(pf.outstandingPayables)}।`}
                </p>
              )}
            </div>
          </section>

          <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-karyo-border">
              <h3 className="text-[14px] font-semibold text-karyo-ink">Recent Alerts</h3>
            </div>
            <div className="divide-y divide-karyo-border">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => { markNotificationRead(n.id); navigate(n.route, { entityId: n.entityId }); }}
                  className="w-full px-5 py-3 text-left hover:bg-karyo-canvas/60 flex items-start justify-between gap-2"
                >
                  <div>
                    <p className="text-[13px] font-medium text-karyo-ink">{n.title}</p>
                    <p className="text-[12px] text-karyo-ink-muted">{n.detail}</p>
                  </div>
                  {n.read ? <CheckCircle2 className="w-4 h-4 text-status-success shrink-0 mt-0.5" /> : <span className="text-[11px] text-karyo-ink-muted shrink-0">{n.timestamp}</span>}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
