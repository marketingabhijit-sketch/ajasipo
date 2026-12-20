import React, { useState } from 'react';
import { UserPlus, ShieldCheck, Layers, History, Building2 } from 'lucide-react';
import { useKaryo } from '../store/useKaryoStore';
import { IndustryPreset, UserRole } from '../types';
import { Badge, Button, Modal, inputCls, labelCls } from '../components/ui';

export const TeamSettingsView: React.FC = () => {
  const { users, settings, updateSettings, setIndustryPreset, inviteUser, auditLog } = useKaryo();
  const [tab, setTab] = useState<'team' | 'company' | 'audit'>('team');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [invForm, setInvForm] = useState({ name: '', role: 'accountant' as UserRole, title: 'Junior Accountant', phone: '+91 ', email: '' });
  const [threshold, setThreshold] = useState(String(settings.approvalThreshold));

  const presets: { id: IndustryPreset; name: string; desc: string }[] = [
    { id: 'infrastructure', name: 'Infrastructure & Projects', desc: 'Uses Projects, Sites, BoQ Cost Heads, Challans & Weighbridge slips.' },
    { id: 'trading', name: 'Distribution & Trading', desc: 'Uses Branches, Warehouses, Dispatch Notes & Credit Aging.' },
    { id: 'manufacturing', name: 'Manufacturing', desc: 'Uses Plants, BOMs, GRNs & Vendor Rate Contracts.' },
    { id: 'logistics', name: 'Fleet & Logistics', desc: 'Uses Routes, Vehicles, Trips, LRs & Freight Ledgers.' },
  ];

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-karyo-ink">Team, Roles & Workspace Settings</h2>
          <p className="text-[13px] text-karyo-ink-secondary mt-0.5">
            RBAC permissions, approval thresholds, KARYO industry templates, and audit history.
          </p>
        </div>
        {tab === 'team' && (
          <Button variant="primary" onClick={() => setInviteOpen(true)}>
            <UserPlus className="w-4 h-4" /> Invite Member
          </Button>
        )}
      </div>

      <div className="flex items-center gap-1 border-b border-karyo-border">
        {[
          { id: 'team' as const, label: 'Team & RBAC', icon: ShieldCheck },
          { id: 'company' as const, label: 'Company & Template', icon: Building2 },
          { id: 'audit' as const, label: 'Audit Log', icon: History },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-[13px] font-medium border-b-2 transition-colors ${
              tab === t.id ? 'border-karyo-accent text-karyo-ink' : 'border-transparent text-karyo-ink-secondary hover:text-karyo-ink'
            }`}
          >
            <t.icon className="w-3.5 h-3.5" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'team' && (
        <div className="space-y-5">
          <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-karyo-rail border-b border-karyo-border text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                  <tr>
                    <th className="px-5 py-3">Member</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Scope</th>
                    <th className="px-5 py-3 text-right">Last Active</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-karyo-border text-[13px]">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-karyo-canvas/60">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-karyo-obsidian text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
                            {u.initials}
                          </span>
                          <div>
                            <p className="font-semibold text-karyo-ink">{u.name}</p>
                            <p className="text-[12px] text-karyo-ink-muted">{u.email} · {u.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge tone={u.role === 'owner' ? 'obsidian' : u.role === 'accountant' ? 'info' : u.role === 'supervisor' ? 'warning' : 'neutral'} className="capitalize">
                          {u.role}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5 text-karyo-ink-secondary">
                        {u.assignedProjectIds.length === 0 ? 'All Projects' : `${u.assignedProjectIds.length} assigned site(s)`}
                      </td>
                      <td className="px-5 py-3.5 text-right text-[12px] text-karyo-ink-muted">{u.lastActive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-white border border-karyo-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-md">
              <h3 className="text-[14px] font-semibold text-karyo-ink">PO Approval Threshold Rule</h3>
              <p className="text-[12px] text-karyo-ink-secondary mt-0.5">
                Purchase Orders exceeding this value automatically route to Owner Approval before issuing.
              </p>
            </div>
            <div className="flex items-end gap-2">
              <div>
                <label className={labelCls}>Threshold (₹)</label>
                <input type="number" value={threshold} onChange={(e) => setThreshold(e.target.value)} className={`${inputCls} w-40 tnum`} />
              </div>
              <Button variant="primary" onClick={() => updateSettings({ approvalThreshold: Number(threshold) || 50000 })}>
                Save Rule
              </Button>
            </div>
          </section>
        </div>
      )}

      {tab === 'company' && (
        <div className="space-y-5">
          <section className="bg-white border border-karyo-border rounded-xl p-5 space-y-4">
            <h3 className="text-[15px] font-semibold text-karyo-ink">Workspace Identity</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Company Legal Name</label>
                <input value={settings.companyName} onChange={(e) => updateSettings({ companyName: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>GSTIN</label>
                <input value={settings.gstin} onChange={(e) => updateSettings({ gstin: e.target.value.toUpperCase() })} className={`${inputCls} font-mono`} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Registered Office Address</label>
                <input value={settings.address} onChange={(e) => updateSettings({ address: e.target.value })} className={inputCls} />
              </div>
            </div>
          </section>

          <section className="bg-white border border-karyo-border rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-karyo-accent" />
              <h3 className="text-[15px] font-semibold text-karyo-ink">KARYO Industry Operations Template</h3>
            </div>
            <p className="text-[12px] text-karyo-ink-secondary">
              KARYO stays industry-neutral at the platform layer while tailoring field workflows per workspace.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {presets.map((pr) => (
                <button
                  key={pr.id}
                  type="button"
                  onClick={() => setIndustryPreset(pr.id)}
                  className={`p-4 rounded-xl border text-left transition-colors ${
                    settings.industryPreset === pr.id
                      ? 'border-karyo-accent bg-karyo-accent-tint/50'
                      : 'border-karyo-border hover:border-karyo-border-strong'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] font-semibold text-karyo-ink">{pr.name}</p>
                    {settings.industryPreset === pr.id && <Badge tone="info">Active</Badge>}
                  </div>
                  <p className="text-[12px] text-karyo-ink-secondary mt-1">{pr.desc}</p>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === 'audit' && (
        <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
          <div className="divide-y divide-karyo-border text-[13px]">
            {auditLog.map((a) => (
              <div key={a.id} className="px-5 py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-karyo-ink">{a.action} <span className="font-mono text-[12px] text-karyo-ink-secondary">· {a.entity}</span></p>
                  <p className="text-[12px] text-karyo-ink-muted">{a.actor} ({a.role})</p>
                </div>
                <span className="text-[12px] text-karyo-ink-muted tnum whitespace-nowrap">{a.timestamp}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite Team Member" subtitle="Send WhatsApp & email sign-in instructions.">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            inviteUser({ ...invForm, assignedProjectIds: [] });
            setInviteOpen(false);
            setInvForm({ name: '', role: 'accountant', title: 'Junior Accountant', phone: '+91 ', email: '' });
          }}
          className="space-y-4"
        >
          <div>
            <label className={labelCls}>Full Name *</label>
            <input required value={invForm.name} onChange={(e) => setInvForm({ ...invForm, name: e.target.value })} className={inputCls} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Role</label>
              <select value={invForm.role} onChange={(e) => setInvForm({ ...invForm, role: e.target.value as UserRole })} className={inputCls}>
                <option value="owner">Owner</option>
                <option value="admin">Administrator</option>
                <option value="accountant">Accountant</option>
                <option value="supervisor">Site Supervisor</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Job Title</label>
              <input value={invForm.title} onChange={(e) => setInvForm({ ...invForm, title: e.target.value })} className={inputCls} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Mobile (WhatsApp) *</label>
              <input required value={invForm.phone} onChange={(e) => setInvForm({ ...invForm, phone: e.target.value })} className={`${inputCls} tnum`} />
            </div>
            <div>
              <label className={labelCls}>Work Email</label>
              <input type="email" value={invForm.email} onChange={(e) => setInvForm({ ...invForm, email: e.target.value })} className={inputCls} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-karyo-border">
            <Button type="button" variant="secondary" onClick={() => setInviteOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Send Invite</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
