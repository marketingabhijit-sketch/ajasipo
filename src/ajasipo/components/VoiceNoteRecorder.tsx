import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Globe,
  Mic,
  Pause,
  Play,
  Square,
  Trash2,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export interface RecordedVoiceNote {
  blob: Blob;
  mimeType: string;
  durationSec: number;
  previewUrl: string;
  sizeBytes: number;
  transcript?: string;
  transcriptLang?: SpeechLangCode;
}

export type SpeechLangCode = 'en-IN' | 'as-IN' | 'hi-IN';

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

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const getSpeechRecognitionCtor = (): (new () => BrowserSpeechRecognition) | null => {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  const ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return typeof ctor === 'function' ? (ctor as new () => BrowserSpeechRecognition) : null;
};

const formatTime = (sec: number) => {
  const safe = Number.isFinite(sec) && sec >= 0 ? Math.floor(sec) : 0;
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const COPY = {
  en: {
    badge: 'Voice note · optional',
    title: 'Speak in your own words',
    subtitle: 'Record up to 5 minutes in English, Assamese, or Hindi. Review and edit the draft transcript before sending.',
    recordBtn: 'Start recording',
    stopBtn: 'Stop recording',
    reRecordBtn: 'Record again',
    removeBtn: 'Remove',
    recordingLabel: 'Recording',
    readyLabel: 'Audio attached',
    transcriptLabel: 'Editable draft transcript (original audio is preserved separately)',
    transcriptPh: 'Your live speech transcript appears here as you speak. You can edit or type manually anytime.',
    speechUnsupported: 'Live browser speech-to-text is unavailable in this browser — your audio still records safely, or you can type below.',
    speechErrorNote: 'Live speech-to-text stopped early; your audio recording is still running safely.',
    maxReached: 'Maximum 5-minute length reached.',
    unsupported: 'Audio recording is not supported in this browser. Please type your answer below.',
    permissionDenied: 'Microphone access was blocked. Allow microphone permission in browser settings or type below.',
    tooLarge: 'Recording exceeded the 15 MB limit. Please record a shorter clip.',
    genericErr: 'Could not start recording. Please check your microphone and try again.',
    consentNote: 'Stored privately. Original audio and any edited transcript are kept separate.',
    speechLangLabel: 'Speech language',
    play: 'Play audio',
    pause: 'Pause audio',
  },
  as: {
    badge: 'ভইচ নোট · ঐচ্ছিক',
    title: 'নিজৰ ভাষাত কওক',
    subtitle: 'ইংৰাজী, অসমীয়া বা হিন্দীত ৫ মিনিটলৈকে ৰেকৰ্ড কৰক। পঠোৱাৰ আগতে ট্ৰেন্সক্ৰিপ্টটো পৰীক্ষা ও সম্পাদনা কৰিব পাৰে।',
    recordBtn: 'ৰেকৰ্ডিং আৰম্ভ কৰক',
    stopBtn: 'ৰেকৰ্ডিং বন্ধ কৰক',
    reRecordBtn: 'পুনৰ ৰেকৰ্ড কৰক',
    removeBtn: 'মচক',
    recordingLabel: 'ৰেকৰ্ডিং চলি আছে',
    readyLabel: 'অডিঅ’ সংযুক্ত হ’ল',
    transcriptLabel: 'সম্পাদনাযোগ্য ট্ৰেন্সক্ৰিপ্ট (মূল অডিঅ’ পৃথককৈ সুৰক্ষিত থাকে)',
    transcriptPh: 'কোৱাৰ লগে লগে ইয়াত লিখনি দেখা যাব। আপুনি নিজেও সলনি বা টাইপ কৰিব পাৰে।',
    speechUnsupported: 'এই ব্ৰাউজাৰত লাইভ স্পীচ-টু-টেক্সট নাই — কিন্তু আপোনাৰ অডিঅ’ সুৰক্ষিতভাৱে ৰেকৰ্ড হ’ব, বা তলত লিখিব পাৰে।',
    speechErrorNote: 'লাইভ টেক্সট বন্ধ হ’ল; কিন্তু অডিঅ’ ৰেকৰ্ডিং সুৰক্ষিতভাৱে চলি আছে।',
    maxReached: 'সৰ্বোচ্চ ৫ মিনিটৰ সময়সীমা সম্পূৰ্ণ হৈছে।',
    unsupported: 'এই ব্ৰাউজাৰত অডিঅ’ ৰেকৰ্ডিং সমৰ্থিত নহয়। তলত লিখি আগবাঢ়ক।',
    permissionDenied: 'মাইক্ৰ’ফ’নৰ অনুমতি বন্ধ আছে। ছেটিঙত অনুমতি দিয়ক বা তলত লিখক।',
    tooLarge: 'ৰেকৰ্ডিং ১৫ MB সীমাতকৈ ডাঙৰ হৈছে। চুটি ক্লিপ ৰেকৰ্ড কৰক।',
    genericErr: 'ৰেকৰ্ডিং আৰম্ভ কৰিব পৰা নগ’ল। মাইক্ৰ’ফ’ন পৰীক্ষা কৰক।',
    consentNote: 'গোপনীয়ভাৱে সংৰক্ষিত। মূল অডিঅ’ আৰু ট্ৰেন্সক্ৰিপ্ট পৃথককৈ ৰখা হয়।',
    speechLangLabel: 'ভাষা',
    play: 'অডিঅ’ শুনাওক',
    pause: 'বন্ধ কৰক',
  },
} as const;

interface VoiceNoteRecorderProps {
  value: RecordedVoiceNote | null;
  onChange: (note: RecordedVoiceNote | null) => void;
  transcript?: string;
  onTranscriptChange?: (text: string, langCode: SpeechLangCode) => void;
  defaultSpeechLang?: SpeechLangCode;
  disabled?: boolean;
  compact?: boolean;
  idPrefix?: string;
}

export const VoiceNoteRecorder: React.FC<VoiceNoteRecorderProps> = ({
  value,
  onChange,
  transcript,
  onTranscriptChange,
  defaultSpeechLang,
  disabled = false,
  compact = false,
  idPrefix = 'vn',
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];

  const [speechLang, setSpeechLang] = useState<SpeechLangCode>(
    defaultSpeechLang ?? (lang === 'as' ? 'as-IN' : 'en-IN')
  );
  const [recording, setRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [interimText, setInterimText] = useState('');
  const [localTranscript, setLocalTranscript] = useState(transcript ?? '');

  // Custom responsive audio player state (fixes 390px native audio clipping!)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startedAtRef = useRef<number>(0);
  const transcriptAccRef = useRef<string>(transcript ?? '');

  useEffect(() => {
    if (transcript !== undefined && transcript !== localTranscript) {
      setLocalTranscript(transcript);
      transcriptAccRef.current = transcript;
    }
  }, [transcript]);

  useEffect(() => {
    if (value?.durationSec) {
      setAudioDuration(value.durationSec);
    }
    setPlaying(false);
    setCurrentTime(0);
  }, [value?.previewUrl, value?.durationSec]);

  const canRecord =
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined';

  const speechSupported = Boolean(getSpeechRecognitionCtor());

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const stopRecognition = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    setInterimText('');
  };

  const releaseStream = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  };

  useEffect(() => {
    return () => {
      stopTimer();
      stopRecognition();
      releaseStream();
    };
  }, []);

  const pushTranscript = (next: string) => {
    setLocalTranscript(next);
    transcriptAccRef.current = next;
    onTranscriptChange?.(next, speechLang);
  };

  const clearCurrent = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (value?.previewUrl) {
      URL.revokeObjectURL(value.previewUrl);
    }
    onChange(null);
    setPlaying(false);
    setCurrentTime(0);
    setElapsedSec(0);
    setNotice('');
    setError('');
  };

  const stopRecording = () => {
    stopTimer();
    stopRecognition();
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
    setInterimText('');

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
        const durationSec = Math.max(
          1,
          Math.min(MAX_DURATION_SEC, Math.round((Date.now() - startedAtRef.current) / 1000))
        );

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
          transcript: transcriptAccRef.current.trim(),
          transcriptLang: speechLang,
        });
      };

      recorder.start(250);
      setRecording(true);

      // Start optional browser Web Speech API live draft transcript
      const SpeechCtor = getSpeechRecognitionCtor();
      if (SpeechCtor) {
        try {
          const rec = new SpeechCtor();
          rec.lang = speechLang;
          rec.continuous = true;
          rec.interimResults = true;
          rec.onresult = (ev) => {
            let finalAdd = '';
            let interim = '';
            for (let i = ev.resultIndex; i < ev.results.length; i++) {
              const res = ev.results[i];
              const txt = res[0]?.transcript ?? '';
              if (res.isFinal) {
                finalAdd += `${txt.trim()} `;
              } else {
                interim += txt;
              }
            }
            if (finalAdd) {
              const merged = `${transcriptAccRef.current.trim()} ${finalAdd.trim()}`.trim();
              pushTranscript(merged);
            }
            setInterimText(interim.trim());
          };
          rec.onerror = (ev) => {
            if (ev.error !== 'no-speech' && ev.error !== 'aborted') {
              setNotice(c.speechErrorNote);
            }
          };
          rec.onend = () => {
            setInterimText('');
          };
          rec.start();
          recognitionRef.current = rec;
        } catch {
          // Graceful fallback: audio recording continues safely
        }
      }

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
      stopRecognition();
      setRecording(false);
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setError(c.permissionDenied);
      } else {
        setError(c.genericErr);
      }
    }
  };

  const togglePlayback = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
    } else {
      el.play().catch(() => undefined);
    }
  };

  const effectiveDuration = audioDuration > 0 ? audioDuration : value?.durationSec ?? 0;

  return (
    <div
      className={`rounded-2xl border border-[#BBD8CF] bg-[#E8F3EF] ${
        compact ? 'p-3.5 space-y-3' : 'p-4 sm:p-5 space-y-4'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1 min-w-0 flex-1">
          {!compact && (
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2A6F5B] font-semibold">
              {c.badge}
            </p>
          )}
          <h3 className={`${compact ? 'text-[14px]' : 'text-[15.5px]'} font-semibold text-[#161F2E]`}>
            {c.title}
          </h3>
          {!compact && <p className="text-[13px] leading-relaxed text-[#4A5568]">{c.subtitle}</p>}
        </div>

        {/* Speech Recognition Language Selector */}
        <label className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full bg-white border border-[#BBD8CF] text-[12px] text-[#161F2E] shrink-0">
          <Globe className="w-3.5 h-3.5 text-[#2A6F5B]" aria-hidden="true" />
          <span className="sr-only">{c.speechLangLabel}</span>
          <select
            value={speechLang}
            onChange={(e) => setSpeechLang(e.target.value as SpeechLangCode)}
            disabled={recording}
            className="bg-transparent text-[12px] font-medium focus:outline-none cursor-pointer"
          >
            <option value="en-IN">English</option>
            <option value="as-IN">অসমীয়া</option>
            <option value="hi-IN">हिन्दी</option>
          </select>
        </label>
      </div>

      {!canRecord && (
        <div className="flex items-start gap-2 text-[12.5px] text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{c.unsupported}</span>
        </div>
      )}

      {canRecord && !speechSupported && !compact && (
        <p className="text-[12px] text-[#4A5568] leading-snug">{c.speechUnsupported}</p>
      )}

      {error && (
        <div className="flex items-start gap-2 text-[12.5px] text-red-800 bg-red-50 border border-red-200 rounded-xl p-3">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {notice && <p className="text-[12.5px] font-medium text-[#2A6F5B]">{notice}</p>}

      {/* Recording Controls */}
      {canRecord && !value && (
        <div className="flex flex-wrap items-center gap-3">
          {!recording ? (
            <button
              type="button"
              onClick={startRecording}
              disabled={disabled}
              className={`inline-flex items-center gap-2 ${
                compact ? 'h-9 px-4 text-[13px]' : 'h-11 px-5 text-[14px]'
              } rounded-full bg-[#2A6F5B] text-white font-semibold hover:bg-[#1E5445] disabled:opacity-50 transition-colors`}
            >
              <Mic className="w-4 h-4" aria-hidden="true" />
              {c.recordBtn}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={stopRecording}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[#B8533A] text-white text-[13.5px] font-semibold hover:bg-[#9C422C] transition-colors"
              >
                <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                {c.stopBtn}
              </button>
              <div className="inline-flex items-center gap-2 font-mono text-[12.5px] text-[#B8533A] font-semibold">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B8533A] animate-pulse" />
                <span>{c.recordingLabel}</span>
                <span>
                  {formatTime(elapsedSec)} / {formatTime(MAX_DURATION_SEC)}
                </span>
              </div>
            </>
          )}
        </div>
      )}

      {/* Custom Responsive Audio Player — Never collapses on 390px mobile! */}
      {value && (
        <div className="rounded-xl bg-white border border-[#DCE3EC] p-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="inline-flex items-center gap-1.5 text-[#2A6F5B] font-semibold">
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              {c.readyLabel}
            </span>
            <span className="font-mono text-[11.5px] text-[#4A5568] shrink-0">
              {formatTime(effectiveDuration)} · {formatBytes(value.sizeBytes)}
            </span>
          </div>

          <audio
            ref={audioRef}
            src={value.previewUrl}
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              setPlaying(false);
              setCurrentTime(0);
            }}
            onLoadedMetadata={(e) => {
              const d = e.currentTarget.duration;
              if (Number.isFinite(d) && d > 0) setAudioDuration(d);
            }}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            className="hidden"
          />

          <div className="flex items-center gap-2.5 w-full min-w-0">
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={playing ? c.pause : c.play}
              className="w-9 h-9 rounded-full bg-[#2B4C7E] text-white flex items-center justify-center shrink-0 hover:bg-[#1F3A63] transition-colors"
            >
              {playing ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
              )}
            </button>

            <input
              type="range"
              min={0}
              max={effectiveDuration || 1}
              step={0.1}
              value={Math.min(currentTime, effectiveDuration || 1)}
              aria-label="Audio playback progress"
              onChange={(e) => {
                const nextTime = Number(e.target.value);
                setCurrentTime(nextTime);
                if (audioRef.current) audioRef.current.currentTime = nextTime;
              }}
              className="flex-1 min-w-0 h-2 accent-[#2B4C7E] cursor-pointer"
            />

            <span className="font-mono text-[11.5px] text-[#4A5568] shrink-0 tabular-nums">
              {formatTime(currentTime)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={startRecording}
              disabled={disabled}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-[#DCE3EC] bg-white text-[12px] font-medium text-[#161F2E] hover:border-[#2B4C7E] transition-colors"
            >
              <Mic className="w-3.5 h-3.5" aria-hidden="true" />
              {c.reRecordBtn}
            </button>
            <button
              type="button"
              onClick={clearCurrent}
              disabled={disabled}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-[#DCE3EC] text-[12px] font-medium text-[#4A5568] hover:text-[#B8533A] hover:border-[#B8533A] transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              {c.removeBtn}
            </button>
          </div>
        </div>
      )}

      {/* Editable Live Transcript Box — Preserves Original Language & Never Silently Overwrites */}
      {onTranscriptChange && (value || recording || localTranscript || interimText) && (
        <div className="space-y-1.5">
          <label
            htmlFor={`${idPrefix}-transcript`}
            className="block text-[12px] font-semibold text-[#161F2E]"
          >
            {c.transcriptLabel}
          </label>
          <textarea
            id={`${idPrefix}-transcript`}
            rows={compact ? 2 : 3}
            value={localTranscript}
            onChange={(e) => pushTranscript(e.target.value)}
            placeholder={c.transcriptPh}
            className="w-full rounded-xl bg-white border border-[#BBD8CF] px-3.5 py-2.5 text-[14px] leading-relaxed text-[#161F2E] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2A6F5B]/20 focus:border-[#2A6F5B]"
          />
          {interimText && (
            <p className="text-[12.5px] italic text-[#2A6F5B] px-1">
              …{interimText}
            </p>
          )}
        </div>
      )}

      {!compact && <p className="text-[12px] text-[#4A5568]">{c.consentNote}</p>}
    </div>
  );
};
