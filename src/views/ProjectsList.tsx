import React, { useMemo, useState } from 'react';
import { Search, Plus, ArrowRight, FolderKanban } from 'lucide-react';
import { useKaryo } from '../store/useKaryoStore';
import { formatINR, formatINRCompact, pct } from '../lib/format';
import { Badge, Button, EmptyState, Modal, inputCls, labelCls } from '../components/ui';
import { Project } from '../types';

export const ProjectsList: React.FC<{ forceCreateModal?: boolean; onModalClosed?: () => void }> = ({
  forceCreateModal = false,
  onModalClosed,
}) => {
  const { projects, getProjectFinancials, navigate, createProject } = useKaryo();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [createOpen, setCreateOpen] = useState(forceCreateModal);

  React.useEffect(() => {
    if (forceCreateModal) setCreateOpen(true);
  }, [forceCreateModal]);

  const closeCreate = () => {
    setCreateOpen(false);
    onModalClosed?.();
  };

  const [form, setForm] = useState({
    name: '',
    location: '',
    district: 'Kamrup Metro',
    client: '',
    contractRef: '',
    pmName: 'Rupam Kalita',
    approvedBudget: '20000000',
    targetDate: '2027-06-30',
    status: 'On Track' as Project['status'],
  });

  const districts = useMemo(() => Array.from(new Set(projects.map((p) => p.district))), [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (districtFilter !== 'all' && p.district !== districtFilter) return false;
      if (q && !`${p.name} ${p.location} ${p.client} ${p.pmName} ${p.district}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [projects, search, statusFilter, districtFilter]);

  const totals = useMemo(() => {
    return filtered.reduce(
      (acc, p) => {
        const f = getProjectFinancials(p.id);
        return {
          budget: acc.budget + f.budget,
          committed: acc.committed + f.committed,
          verified: acc.verified + f.verified,
          uncommitted: acc.uncommitted + f.uncommitted,
        };
      },
      { budget: 0, committed: 0, verified: 0, uncommitted: 0 }
    );
  }, [filtered, getProjectFinancials]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const budget = Number(form.approvedBudget) || 0;
    createProject({
      name: form.name,
      location: form.location || form.district,
      district: form.district,
      client: form.client || 'Internal',
      contractRef: form.contractRef || `REF-${Date.now().toString().slice(-4)}`,
      pmName: form.pmName,
      supervisorId: 'u4',
      approvedBudget: budget,
      costHeads: [
        { id: `ch-n-1-${Date.now()}`, name: 'Primary Materials & Procurement', allocated: Math.round(budget * 0.6) },
        { id: `ch-n-2-${Date.now()}`, name: 'Services, Freight & Execution', allocated: Math.round(budget * 0.4) },
      ],
      targetDate: form.targetDate,
      status: form.status,
    });
    closeCreate();
    setForm({ ...form, name: '', location: '', client: '', contractRef: '' });
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-karyo-ink">Projects & Sites</h2>
          <p className="text-[13px] text-karyo-ink-secondary mt-0.5">
            Totals dynamically match filtered rows. Remaining Uncommitted = Approved Budget − Committed POs.
          </p>
        </div>
        <Button variant="primary" onClick={() => setCreateOpen(true)}>
          <Plus className="w-4 h-4" />
          Create Project
        </Button>
      </div>

      <div className="bg-white border border-karyo-border rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-karyo-border">
        <div className="p-4">
          <p className="text-[12px] font-medium text-karyo-ink-secondary">Showing Projects</p>
          <p className="text-[22px] font-semibold text-karyo-ink tnum mt-1">{filtered.length}</p>
          <p className="text-[11px] text-karyo-ink-muted mt-0.5">of {projects.length} total active</p>
        </div>
        <div className="p-4">
          <p className="text-[12px] font-medium text-karyo-ink-secondary">Approved Budget</p>
          <p className="text-[22px] font-semibold text-karyo-ink tnum mt-1">{formatINR(totals.budget)}</p>
          <p className="text-[11px] text-karyo-ink-muted mt-0.5">{formatINRCompact(totals.budget)} sanctioned</p>
        </div>
        <div className="p-4">
          <p className="text-[12px] font-medium text-karyo-ink-secondary">PO Committed</p>
          <p className="text-[22px] font-semibold text-karyo-accent-text tnum mt-1">{formatINR(totals.committed)}</p>
          <p className="text-[11px] text-karyo-ink-muted mt-0.5 tnum">{pct(totals.committed, totals.budget)}% committed · {formatINRCompact(totals.verified)} verified</p>
        </div>
        <div className="p-4">
          <p className="text-[12px] font-medium text-karyo-ink-secondary">Remaining Uncommitted</p>
          <p className="text-[22px] font-semibold text-status-success-text tnum mt-1">{formatINR(totals.uncommitted)}</p>
          <p className="text-[11px] text-karyo-ink-muted mt-0.5 tnum">{pct(totals.uncommitted, totals.budget)}% headroom available</p>
        </div>
      </div>

      <section className="bg-white border border-karyo-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-karyo-border flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-karyo-ink-muted absolute left-3 top-2.5" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search project, district, client, PM…"
              className={`${inputCls} pl-9`}
            />
          </div>
          <div className="flex items-center gap-2">
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={`${inputCls} w-auto`}>
              <option value="all">All Statuses</option>
              <option value="On Track">On Track</option>
              <option value="Budget Watch">Budget Watch</option>
              <option value="Schedule Watch">Schedule Watch</option>
            </select>
            <select value={districtFilter} onChange={(e) => setDistrictFilter(e.target.value)} className={`${inputCls} w-auto`}>
              <option value="all">All Districts</option>
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<FolderKanban className="w-5 h-5" />}
            title="No matching projects"
            description="Adjust your search or filters, or create a new project workspace."
            action={
              <Button variant="secondary" size="sm" onClick={() => { setSearch(''); setStatusFilter('all'); setDistrictFilter('all'); }}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[920px]">
              <thead>
                <tr className="bg-karyo-rail border-b border-karyo-border text-[11px] font-semibold uppercase tracking-wider text-karyo-ink-muted">
                  <th className="px-5 py-3">Project & Location</th>
                  <th className="px-4 py-3">Client & PM</th>
                  <th className="px-4 py-3 text-right">Approved Budget</th>
                  <th className="px-4 py-3 text-right">Committed (PO)</th>
                  <th className="px-4 py-3 text-right">Verified Exp.</th>
                  <th className="px-4 py-3 text-right">Uncommitted</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-karyo-border text-[13px]">
                {filtered.map((p) => {
                  const f = getProjectFinancials(p.id);
                  const tone = p.status === 'On Track' ? 'success' : p.status === 'Budget Watch' ? 'warning' : 'danger';
                  return (
                    <tr
                      key={p.id}
                      onClick={() => navigate('project-detail', { projectId: p.id })}
                      className="hover:bg-karyo-canvas/70 cursor-pointer transition-colors"
                    >
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-karyo-ink whitespace-nowrap">{p.name}</p>
                        <p className="text-[12px] text-karyo-ink-muted whitespace-nowrap">
                          {p.district} · <span className="font-mono text-[11px]">{p.code}</span>
                        </p>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <p className="text-karyo-ink">{p.client}</p>
                        <p className="text-[12px] text-karyo-ink-muted">PM: {p.pmName}</p>
                      </td>
                      <td className="px-4 py-3.5 text-right tnum font-medium text-karyo-ink whitespace-nowrap">{formatINR(f.budget)}</td>
                      <td className="px-4 py-3.5 text-right tnum font-medium text-karyo-accent-text whitespace-nowrap">{formatINR(f.committed)}</td>
                      <td className="px-4 py-3.5 text-right tnum text-karyo-ink whitespace-nowrap">{formatINR(f.verified)}</td>
                      <td className="px-4 py-3.5 text-right tnum font-semibold text-status-success-text whitespace-nowrap">{formatINR(f.uncommitted)}</td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <Badge tone={tone} dot>{p.status}</Badge>
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 text-[12px] font-medium text-karyo-accent">
                          Open <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <Modal open={createOpen} onClose={closeCreate} title="Create New Project" subtitle="Define approved budget ceiling and leadership assignment.">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className={labelCls}>Project / Site Name *</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Bongaigaon Logistics Hub Phase I" className={inputCls} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>District / Region</label>
              <input value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Client / Department</label>
              <input value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} placeholder="e.g., PWD Assam" className={inputCls} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Approved Budget (₹) *</label>
              <input required type="number" min={100000} value={form.approvedBudget} onChange={(e) => setForm({ ...form, approvedBudget: e.target.value })} className={`${inputCls} tnum`} />
            </div>
            <div>
              <label className={labelCls}>Project Manager</label>
              <input value={form.pmName} onChange={(e) => setForm({ ...form, pmName: e.target.value })} className={inputCls} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Contract Reference</label>
              <input value={form.contractRef} onChange={(e) => setForm({ ...form, contractRef: e.target.value })} placeholder="e.g., PWD-BNG-014" className={`${inputCls} font-mono`} />
            </div>
            <div>
              <label className={labelCls}>Target Completion</label>
              <input type="date" value={form.targetDate} onChange={(e) => setForm({ ...form, targetDate: e.target.value })} className={inputCls} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-karyo-border">
            <Button type="button" variant="secondary" onClick={closeCreate}>Cancel</Button>
            <Button type="submit" variant="primary">Create Project</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
