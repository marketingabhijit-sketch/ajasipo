import React, { useMemo, useState } from 'react';
import {
  Search,
  Upload,
  Camera,
  Files,
  ZoomIn,
  ZoomOut,
  AlertTriangle,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import { useKaryo } from '../store/useKaryoStore';
import { DocumentType } from '../types';
import { Badge, Button, EmptyState, Modal, inputCls, labelCls } from '../components/ui';

const DOC_TYPES: ('All' | DocumentType)[] = [
  'All',
  'Delivery challan',
  'Tax invoice',
  'Purchase order',
  'Proof of delivery',
  'Payment receipt',
  'Vendor agreement',
];

export const DocumentsView: React.FC<{ forceUploadModal?: boolean; onModalClosed?: () => void }> = ({
  forceUploadModal = false,
  onModalClosed,
}) => {
  const { documents, projects, vendors, purchaseOrders, addDocument, navigate } = useKaryo();
  const [typeFilter, setTypeFilter] = useState<'All' | DocumentType>('All');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(documents[0]?.id ?? '');
  const [zoom, setZoom] = useState(1);
  const [uploadOpen, setUploadOpen] = useState(forceUploadModal);

  const [form, setForm] = useState({
    title: '',
    docNumber: '',
    type: 'Delivery challan' as DocumentType,
    projectId: projects[0].id,
    vendorId: vendors[0].id,
    poId: purchaseOrders[0].id,
    fileName: '',
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return documents.filter((d) => {
      if (typeFilter !== 'All' && d.type !== typeFilter) return false;
      if (q && !`${d.title} ${d.docNumber} ${d.uploadedBy} ${d.type}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [documents, typeFilter, search]);

  const selected = filtered.find((d) => d.id === selectedId) ?? filtered[0] ?? null;

  const closeUpload = () => {
    setUploadOpen(false);
    onModalClosed?.();
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    addDocument({
      title: form.title || `${form.type} #${form.docNumber}`,
      docNumber: form.docNumber || `DOC-${Date.now().toString().slice(-4)}`,
      type: form.type,
      projectId: form.projectId,
      vendorId: form.vendorId,
      poId: form.poId,
      fileSize: '320 KB',
      status: 'Pending Review',
      summaryMeta: {
        File: form.fileName || 'captured_scan.jpg',
        Project: projects.find((p) => p.id === form.projectId)?.name ?? '—',
        Vendor: vendors.find((v) => v.id === form.vendorId)?.name ?? '—',
      },
      syncState: 'synced',
    });
    closeUpload();
    setForm({ ...form, title: '', docNumber: '', fileName: '' });
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-karyo-ink">Documents & Challan Vault</h2>
          <p className="text-[13px] text-karyo-ink-secondary mt-0.5">
            Searchable repository linking every challan, tax invoice, PO, and UTR advice to its project.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => setUploadOpen(true)}>
            <Camera className="w-4 h-4" /> Capture
          </Button>
          <Button variant="primary" onClick={() => setUploadOpen(true)}>
            <Upload className="w-4 h-4" /> Upload Document
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {DOC_TYPES.map((t) => {
            const count = t === 'All' ? documents.length : documents.filter((d) => d.type === t).length;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1.5 rounded-full text-[12px] font-medium border transition-colors ${
                  typeFilter === t ? 'bg-karyo-obsidian text-white border-karyo-obsidian' : 'bg-white text-karyo-ink-secondary border-karyo-border hover:text-karyo-ink'
                }`}
              >
                {t} ({count})
              </button>
            );
          })}
        </div>
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-karyo-ink-muted absolute left-3 top-2.5" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search challan, invoice, PO…" className={`${inputCls} pl-9`} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-karyo-border rounded-xl">
          <EmptyState
            icon={<Files className="w-5 h-5" />}
            title="No documents found"
            description="Upload a challan, tax invoice, or agreement linked to a project."
            action={<Button variant="primary" size="sm" onClick={() => setUploadOpen(true)}>Upload Document</Button>}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <section className="xl:col-span-7 bg-white border border-karyo-border rounded-xl overflow-hidden">
            <div className="divide-y divide-karyo-border">
              {filtered.map((d) => {
                const p = projects.find((x) => x.id === d.projectId);
                const po = purchaseOrders.find((x) => x.id === d.poId);
                const active = selected?.id === d.id;
                const tone = d.status === 'Shortage Flag' ? 'danger' : d.status === 'Verified' || d.status === 'Settled' ? 'success' : d.status === 'Active' ? 'info' : 'warning';
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => { setSelectedId(d.id); setZoom(1); }}
                    className={`w-full px-5 py-4 flex items-center justify-between gap-3 text-left transition-colors ${active ? 'bg-karyo-accent-tint/50' : 'hover:bg-karyo-canvas/70'}`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-karyo-canvas border border-karyo-border flex items-center justify-center text-karyo-ink-secondary shrink-0 mt-0.5">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-karyo-ink truncate">{d.title}</p>
                        <p className="text-[12px] text-karyo-ink-muted truncate">
                          {d.type} {p ? `· ${p.name}` : ''} {po ? `· ${po.poNumber}` : ''}
                        </p>
                        <p className="text-[11px] text-karyo-ink-muted mt-0.5">
                          {d.uploadedBy} · {d.uploadedAt} · {d.fileSize}
                        </p>
                      </div>
                    </div>
                    <Badge tone={tone}>{d.status}</Badge>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Interactive Zoomable Document Preview Pane */}
          {selected && (
            <section className="xl:col-span-5 bg-white border border-karyo-border rounded-xl p-5 space-y-4 h-fit">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-[15px] font-semibold text-karyo-ink">{selected.title}</h3>
                  <p className="text-[12px] font-mono text-karyo-ink-muted mt-0.5">Ref: {selected.docNumber}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.15).toFixed(2))))} aria-label="Zoom out" className="w-7 h-7 rounded border border-karyo-border flex items-center justify-center text-karyo-ink-secondary hover:bg-karyo-canvas">
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))} aria-label="Zoom in" className="w-7 h-7 rounded border border-karyo-border flex items-center justify-center text-karyo-ink-secondary hover:bg-karyo-canvas">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Scanned Document Preview */}
              <div className="overflow-auto rounded-lg border border-karyo-border bg-karyo-canvas p-4 max-h-[340px]">
                <div
                  className="bg-white border border-karyo-border-strong rounded-md p-4 space-y-3 transition-transform origin-top-left"
                  style={{ transform: `scale(${zoom})` }}
                >
                  <div className="flex items-center justify-between border-b border-karyo-border pb-2">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-karyo-ink-muted">Scanned {selected.type}</p>
                      <p className="text-[14px] font-semibold text-karyo-ink font-mono">{selected.docNumber}</p>
                    </div>
                    <Badge tone={selected.status === 'Shortage Flag' ? 'danger' : 'success'}>{selected.status}</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 text-[12px]">
                    {Object.entries(selected.summaryMeta).map(([k, v]) => (
                      <div key={k}>
                        <p className="text-[10px] uppercase tracking-wider text-karyo-ink-muted">{k}</p>
                        <p className="font-medium text-karyo-ink tnum">{v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-dashed border-karyo-border-strong flex items-center justify-between text-[11px] text-karyo-ink-muted">
                    <span>Signed stamp verified</span>
                    <span className="font-mono">{selected.uploadedAt}</span>
                  </div>
                </div>
              </div>

              {selected.discrepancyText && (
                <div className="p-3 rounded-lg bg-status-danger-tint border border-status-danger-border flex items-start gap-2 text-[12px] text-status-danger-text">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{selected.discrepancyText}</span>
                </div>
              )}

              <div className="flex items-center gap-2 pt-2 border-t border-karyo-border">
                {selected.status === 'Shortage Flag' ? (
                  <Button variant="primary" className="flex-1" onClick={() => navigate('finance', { entityId: 'inv-884' })}>
                    Resolve in 3-Way Match & Debit Note
                  </Button>
                ) : (
                  <div className="flex items-center gap-1.5 text-[12px] text-status-success-text font-medium">
                    <CheckCircle2 className="w-4 h-4" /> Linked & archived in workspace vault
                  </div>
                )}
              </div>
            </section>
          )}
        </div>
      )}

      <Modal open={uploadOpen} onClose={closeUpload} title="Upload & Link Document" subtitle="Attach a challan, tax invoice, or agreement to its project and PO.">
        <form onSubmit={handleUpload} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Document Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as DocumentType })} className={inputCls}>
                {DOC_TYPES.filter((t) => t !== 'All').map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>Document / Challan # *</label>
              <input required value={form.docNumber} onChange={(e) => setForm({ ...form, docNumber: e.target.value })} placeholder="e.g., CH-8904" className={`${inputCls} font-mono`} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Title</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Optional label" className={inputCls} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Link to Project</label>
              <select value={form.projectId} onChange={(e) => setForm({ ...form, projectId: e.target.value })} className={inputCls}>
                {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>Link to PO</label>
              <select value={form.poId} onChange={(e) => setForm({ ...form, poId: e.target.value })} className={inputCls}>
                {purchaseOrders.map((po) => <option key={po.id} value={po.id}>{po.poNumber}</option>)}
              </select>
            </div>
          </div>
          <label className="flex flex-col items-center justify-center p-5 rounded-xl border-2 border-dashed border-karyo-border-strong bg-karyo-canvas cursor-pointer hover:border-karyo-accent">
            <Upload className="w-5 h-5 text-karyo-accent mb-1" />
            <span className="text-[13px] font-medium text-karyo-ink">{form.fileName || 'Select file or capture photo'}</span>
            <span className="text-[11px] text-karyo-ink-muted">PDF, JPG, PNG · Auto-compressed for fast sync</span>
            <input type="file" className="hidden" onChange={(e) => setForm({ ...form, fileName: e.target.files?.[0]?.name ?? '' })} />
          </label>
          <div className="flex justify-end gap-2 pt-3 border-t border-karyo-border">
            <Button type="button" variant="secondary" onClick={closeUpload}>Cancel</Button>
            <Button type="submit" variant="primary">Upload to Vault</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
