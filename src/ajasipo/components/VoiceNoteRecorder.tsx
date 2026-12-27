import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Trash2, AlertCircle, Volume2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export interface RecordedVoiceNote {
  blob: Blob;
  mimeType: string;
  durationSec: number;
  previewUrl: string;
  sizeBytes: number;
}

const MAX_DURATION_SEC = 300;
const MAX_SIZE_BYTES = 15 * 1024 * 1024;

const MIME_CANDIDATES = [
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/mp4',
  'audio/ogg;codecs=opus',
  'audio/ogg',
];

const pickSupportedMimeType = (): string => {
  if (typeof MediaRecorder === 'undefined') return '';
  for (const type of MIME_CANDIDATES) {
    if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(type)) {
      return type;
    }
  }
  return '';
};

const formatTime = (sec: number) => {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const COPY = {
  en: {
    badge: 'Voice note · Fastest way on phone',
    title: 'Just tap and speak in your own words',
    subtitle:
      'Record up to 5 minutes in English, Assamese, Hindi, or mixed language. Our team listens directly—no typing needed.',
    recordBtn: 'Start Recording',
    stopBtn: 'Stop Recording',
    reRecordBtn: 'Record again',
    removeBtn: 'Remove',
    recordingLabel: 'Recording',
    readyLabel: 'Voice note attached — ready to send',
    maxReached: 'Maximum 5-minute length reached.',
    unsupported: 'Audio recording is not supported in this browser. Please tap options or type below.',
    permissionDenied: 'Microphone permission was blocked. Allow mic access in your browser settings or type below.',
    tooLarge: 'Recording exceeded the 15 MB limit. Please record a shorter clip.',
    genericErr: 'Could not start recording. Please check your microphone and try again.',
    consentNote: 'Stored privately and accessible only to the AJASIPO team.',
  },
  as: {
    badge: 'কণ্ঠস্বৰ টোকা · ফোনত আটাইতকৈ সহজ উপায়',
    title: 'কেৱল টেপ কৰি নিজৰ ভাষাত কওক',
    subtitle:
      'অসমীয়া, ইংৰাজী বা হিন্দীত ৫ মিনিটলৈকে এটা চুটি অডিঅ’ বাৰ্তা ৰেকৰ্ড কৰক। লিখাৰ প্ৰয়োজন নাই — আমাৰ দলে পোনপটীয়াকৈ শুনিব।',
    recordBtn: 'ৰেকৰ্ডিং আৰম্ভ কৰক',
    stopBtn: 'ৰেকৰ্ডিং বন্ধ কৰক',
    reRecordBtn: 'পুনৰ ৰেকৰ্ড কৰক',
    removeBtn: 'মচি পেলাওক',
    recordingLabel: 'ৰেকৰ্ডিং চলি আছে',
    readyLabel: 'ভইচ নোট সংযুক্ত হ’ল — পঠাবলৈ সাজু',
    maxReached: 'সৰ্বোচ্চ ৫ মিনিটৰ সময়সীমা সম্পূৰ্ণ হৈছে।',
    unsupported: 'এই ব্ৰাউজাৰত অডিঅ’ ৰেকৰ্ডিং সমৰ্থিত নহয়। অনুগ্ৰহ কৰি তলত নিৰ্বাচন কৰক বা লিখক।',
    permissionDenied: 'মাইক্ৰ’ফ’নৰ অনুমতি বন্ধ আছে। ব্ৰাউজাৰ ছেটিঙত অনুমতি দিয়ক বা তলত লিখি আগবাঢ়ক।',
    tooLarge: 'ৰেকৰ্ডিং ১৫ MB সীমাতকৈ ডাঙৰ হৈছে। অনুগ্ৰহ কৰি এটা চুটি বাৰ্তা ৰেকৰ্ড কৰক।',
    genericErr: 'ৰেকৰ্ডিং আৰম্ভ কৰিব পৰা নগ’ল। অনুগ্ৰহ কৰি মাইক্ৰ’ফ’ন পৰীক্ষা কৰক।',
    consentNote: 'এই বাৰ্তা গোপনীয়ভাৱে সংৰক্ষিত হয় আৰু কেৱল AJASIPO দলেহে শুনিব পাৰিব।',
  },
} as const;

interface VoiceNoteRecorderProps {
  value: RecordedVoiceNote | null;
  onChange: (note: RecordedVoiceNote | null) => void;
  disabled?: boolean;
}

export const VoiceNoteRecorder: React.FC<VoiceNoteRecorderProps> = ({
  value,
  onChange,
  disabled = false,
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];

  const [recording, setRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startedAtRef = useRef<number>(0);

  const canRecord =
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined';

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const releaseStream = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  };

  useEffect(() => {
    return () => {
      stopTimer();
      releaseStream();
    };
  }, []);

  const clearCurrent = () => {
    if (value?.previewUrl) {
      URL.revokeObjectURL(value.previewUrl);
    }
    onChange(null);
    setElapsedSec(0);
    setNotice('');
    setError('');
  };

  const stopRecording = () => {
    stopTimer();
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      recorder.stop();
    }
    setRecording(false);
  };

  const startRecording = async () => {
    if (!canRecord || disabled) return;
    setError('');
    setNotice('');

    if (value?.previewUrl) {
      URL.revokeObjectURL(value.previewUrl);
      onChange(null);
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const preferredMime = pickSupportedMimeType();
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      mediaRecorderRef.current = recorder;
      startedAtRef.current = Date.now();
      setElapsedSec(0);

      recorder.ondataavailable = (event: BlobEvent) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        releaseStream();
        const rawMime = (recorder.mimeType || preferredMime || 'audio/webm').split(';')[0].trim().toLowerCase();
        const blob = new Blob(chunksRef.current, { type: rawMime });
        chunksRef.current = [];
        const durationSec = Math.max(1, Math.min(MAX_DURATION_SEC, Math.round((Date.now() - startedAtRef.current) / 1000)));

        if (blob.size === 0) {
          setError(c.genericErr);
          return;
        }
        if (blob.size > MAX_SIZE_BYTES) {
          setError(c.tooLarge);
          return;
        }

        const previewUrl = URL.createObjectURL(blob);
        onChange({
          blob,
          mimeType: rawMime,
          durationSec,
          previewUrl,
          sizeBytes: blob.size,
        });
      };

      recorder.start(250);
      setRecording(true);

      timerRef.current = window.setInterval(() => {
        const secs = Math.floor((Date.now() - startedAtRef.current) / 1000);
        setElapsedSec(secs);
        if (secs >= MAX_DURATION_SEC) {
          setNotice(c.maxReached);
          stopRecording();
        }
      }, 250);
    } catch (err) {
      releaseStream();
      setRecording(false);
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setError(c.permissionDenied);
      } else {
        setError(c.genericErr);
      }
    }
  };

  return (
    <div className="rounded-2xl border border-[#BBD8CF] bg-[#E8F3EF] p-4 sm:p-5 space-y-4">
      <div className="space-y-1">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2A6F5B] font-semibold">
          {c.badge}
        </p>
        <h3 className="text-[15.5px] font-semibold text-[#161F2E]">{c.title}</h3>
        <p className="text-[13px] leading-relaxed text-[#4A5568]">{c.subtitle}</p>
      </div>

      {!canRecord && (
        <div className="flex items-start gap-2 text-[12.5px] text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{c.unsupported}</span>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2 text-[12.5px] text-red-800 bg-red-50 border border-red-200 rounded-xl p-3">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {notice && (
        <p className="text-[12.5px] font-medium text-[#2A6F5B]">{notice}</p>
      )}

      {canRecord && !value && (
        <div className="flex flex-wrap items-center gap-3">
          {!recording ? (
            <button
              type="button"
              onClick={startRecording}
              disabled={disabled}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#2A6F5B] text-white text-[14px] font-semibold hover:bg-[#1E5445] disabled:opacity-50 transition-colors"
            >
              <Mic className="w-4 h-4" />
              {c.recordBtn}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={stopRecording}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-red-600 text-white text-[13.5px] font-semibold hover:bg-red-700 transition-colors"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                {c.stopBtn}
              </button>
              <div className="inline-flex items-center gap-2 font-mono text-[12.5px] text-red-700 font-semibold">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                <span>{c.recordingLabel}</span>
                <span>{formatTime(elapsedSec)} / {formatTime(MAX_DURATION_SEC)}</span>
              </div>
            </>
          )}
        </div>
      )}

      {value && (
        <div className="space-y-3 rounded-xl bg-white border border-[#DCE3EC] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
            <div className="inline-flex items-center gap-2 text-[#2A6F5B] font-semibold">
              <Volume2 className="w-4 h-4" />
              <span>{c.readyLabel}</span>
            </div>
            <span className="font-mono text-[11.5px] text-[#64748B]">
              {formatTime(value.durationSec)} · {formatBytes(value.sizeBytes)}
            </span>
          </div>

          <audio controls src={value.previewUrl} className="w-full h-10" preload="metadata" />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={startRecording}
              disabled={disabled}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-[#DCE3EC] bg-white text-[12px] font-medium text-[#161F2E] hover:border-[#2B4C7E] transition-colors"
            >
              <Mic className="w-3.5 h-3.5" />
              {c.reRecordBtn}
            </button>
            <button
              type="button"
              onClick={clearCurrent}
              disabled={disabled}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-[#DCE3EC] text-[12px] font-medium text-[#4A5568] hover:text-red-700 hover:border-red-300 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {c.removeBtn}
            </button>
          </div>
        </div>
      )}

      <p className="text-[11.5px] text-[#4A5568]">{c.consentNote}</p>
    </div>
  );
};
