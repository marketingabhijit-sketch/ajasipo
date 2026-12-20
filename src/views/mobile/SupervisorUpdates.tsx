import React, { useState } from 'react';
import { Mic, Send, Wifi, WifiOff, Monitor } from 'lucide-react';
import { useKaryo } from '../../store/useKaryoStore';
import { useT } from '../../i18n/translations';
import { Button, inputCls, labelCls } from '../../components/ui';

export const SupervisorUpdates: React.FC = () => {
  const { activeMobileProjectId, addSiteLog, isOffline, setIsOffline, setActiveRole, activeUser, language } = useKaryo();
  const t = useT(language);
  const isAs = language === 'as';
  const [cat, setCat] = useState<'Progress' | 'Attendance' | 'Shortage / Issue'>('Progress');
  const [crew, setCrew] = useState('46');
  const [note, setNote] = useState('');
  const [voice, setVoice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addSiteLog({
      projectId: activeMobileProjectId,
      category: cat,
      summary: note || `${cat} update (${crew} crew on site)`,
      crewCount: cat === 'Attendance' ? Number(crew) || 0 : undefined,
      hasVoiceNote: voice,
    });
    setNote('');
    setVoice(false);
  };

  return (
    <div className="p-4 space-y-4 pb-6">
      <h2 className={`text-[17px] font-semibold text-karyo-ink ${isAs ? 'font-assamese' : ''}`}>{t('mobActLog')}</h2>

      <form onSubmit={handleSubmit} className="bg-white border border-karyo-border rounded-2xl p-4 space-y-3.5">
        <div className="grid grid-cols-3 gap-1.5">
          {(['Progress', 'Attendance', 'Shortage / Issue'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`py-2 px-1 rounded-xl border text-[11px] font-semibold ${cat === c ? 'bg-karyo-obsidian text-white border-karyo-obsidian' : 'bg-karyo-canvas text-karyo-ink-secondary border-karyo-border'}`}
            >
              {c === 'Shortage / Issue' ? 'Issue' : c}
            </button>
          ))}
        </div>

        {cat === 'Attendance' && (
          <div>
            <label className={labelCls}>Workers Present Today</label>
            <input type="number" value={crew} onChange={(e) => setCrew(e.target.value)} className={`${inputCls} h-11 text-center text-[18px] font-semibold tnum`} />
          </div>
        )}

        <div>
          <label className={labelCls}>Site Note</label>
          <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Describe work completed, concrete pour, or issue…" className={`${inputCls} h-auto py-2.5`} />
        </div>

        <button
          type="button"
          onClick={() => setVoice(!voice)}
          className={`w-full h-10 rounded-xl border flex items-center justify-center gap-2 text-[12px] font-medium ${voice ? 'bg-status-success-tint border-status-success-border text-status-success-text' : 'bg-karyo-canvas border-karyo-border text-karyo-ink'}`}
        >
          <Mic className="w-4 h-4" />
          {voice ? t('mobVoiceSaved') : t('mobVoiceRecord')}
        </button>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          <Send className="w-4 h-4" /> Send Update to Office
        </Button>
      </form>

      {/* Supervisor Profile & Connectivity Controls */}
      <section className="bg-white border border-karyo-border rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[14px] font-semibold text-karyo-ink">{activeUser.name}</p>
            <p className="text-[12px] text-karyo-ink-muted">{activeUser.phone}</p>
          </div>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-karyo-canvas border border-karyo-border">Site Supervisor</span>
        </div>

        <button
          type="button"
          onClick={() => setIsOffline(!isOffline)}
          className={`w-full h-10 px-3 rounded-xl border flex items-center justify-between text-[12px] font-medium ${isOffline ? 'bg-status-warning-tint border-status-warning-border text-status-warning-text' : 'bg-karyo-canvas border-karyo-border text-karyo-ink'}`}
        >
          <span className="flex items-center gap-2">{isOffline ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4 text-status-success" />} {isOffline ? 'Offline mode active' : 'Online · Connected'}</span>
          <span className="text-[11px] underline">Toggle</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveRole('owner')}
          className="w-full h-10 rounded-xl border border-karyo-border flex items-center justify-center gap-2 text-[12px] font-medium text-karyo-ink-secondary hover:bg-karyo-canvas"
        >
          <Monitor className="w-4 h-4" /> Return to Desktop Owner View
        </button>
      </section>
    </div>
  );
};
