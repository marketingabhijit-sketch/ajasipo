import React, { useState } from 'react';
import { Camera, FileText, CheckCircle2, Clock } from 'lucide-react';
import { useKaryo } from '../../store/useKaryoStore';
import { useT } from '../../i18n/translations';
import { Badge, Button, inputCls, labelCls } from '../../components/ui';

export const SupervisorUploads: React.FC = () => {
  const { documents, addDocument, activeMobileProjectId, isOffline, language } = useKaryo();
  const t = useT(language);
  const [challanNo, setChallanNo] = useState('');
  const isAs = language === 'as';

  const quickSnap = () => {
    const num = challanNo || `CH-${Math.floor(8910 + Math.random() * 80)}`;
    addDocument({
      title: `Field Challan #${num}`,
      docNumber: num,
      type: 'Delivery challan',
      projectId: activeMobileProjectId,
      fileSize: '310 KB',
      status: 'Pending Review',
      summaryMeta: { Source: 'Field Camera', Mode: isOffline ? 'Queued Offline' : 'Synced Live' },
      syncState: isOffline ? 'queued' : 'synced',
    });
    setChallanNo('');
  };

  return (
    <div className="p-4 space-y-4 pb-6">
      <h2 className={`text-[17px] font-semibold text-karyo-ink ${isAs ? 'font-assamese' : ''}`}>{t('mobActChallan')}</h2>

      <section className="bg-white border border-karyo-border rounded-2xl p-4 space-y-3">
        <button
          type="button"
          onClick={quickSnap}
          className="w-full min-h-[120px] rounded-xl border-2 border-dashed border-karyo-accent bg-karyo-accent-tint/50 flex flex-col items-center justify-center gap-1.5 text-karyo-accent-text active:scale-[0.98] transition-transform"
        >
          <Camera className="w-8 h-8" />
          <span className={`text-[14px] font-semibold ${isAs ? 'font-assamese' : ''}`}>{t('mobTapCamera')}</span>
          <span className={`text-[11px] text-karyo-ink-muted ${isAs ? 'font-assamese' : ''}`}>{t('mobCameraHint')}</span>
        </button>

        <div>
          <label className={`${labelCls} ${isAs ? 'font-assamese' : ''}`}>{t('mobChallanNumber')}</label>
          <input value={challanNo} onChange={(e) => setChallanNo(e.target.value)} placeholder={t('mobChallanPlaceholder')} className={`${inputCls} h-11 font-mono`} />
        </div>

        <Button variant="primary" size="lg" className="w-full" onClick={quickSnap}>
          <Camera className="w-4 h-4" /> Save & Attach Slip
        </Button>
      </section>

      <section className="space-y-2.5">
        <h3 className="text-[13px] font-semibold text-karyo-ink">Recent Uploads ({documents.length})</h3>
        {documents.slice(0, 5).map((doc) => (
          <div key={doc.id} className="bg-white border border-karyo-border rounded-xl p-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <FileText className="w-4 h-4 text-karyo-ink-muted shrink-0" />
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-karyo-ink truncate">{doc.title}</p>
                <p className="text-[11px] text-karyo-ink-muted">{doc.uploadedAt} · {doc.fileSize}</p>
              </div>
            </div>
            {doc.syncState === 'queued' ? (
              <Badge tone="warning"><Clock className="w-3 h-3" /> Queued</Badge>
            ) : (
              <Badge tone={doc.status === 'Shortage Flag' ? 'danger' : 'success'}><CheckCircle2 className="w-3 h-3" /> {doc.status === 'Shortage Flag' ? 'Short' : 'Synced'}</Badge>
            )}
          </div>
        ))}
      </section>
    </div>
  );
};
