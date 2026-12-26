import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { AjasipoLang } from '../i18n/LanguageContext';
import {
  DiscoveryInquiryRow,
  DiscoveryVoiceNoteRow,
  InquiryStatus,
  SurveyAnswers,
} from '../survey/types';

// Frontend only reads public Supabase URL + publishable/anon key (NEVER service role key!).
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/+$/, '') ?? '';
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? '';

export const isBackendConfigured = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

let clientInstance: SupabaseClient | null = null;

export const getSupabaseClient = (): SupabaseClient | null => {
  if (!isBackendConfigured()) return null;
  if (!clientInstance) {
    clientInstance = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
        storageKey: 'ajasipo:supabase_auth',
      },
    });
  }
  return clientInstance;
};

export interface SubmitResult {
  mode: 'stored' | 'unconfigured';
  submissionCode?: string;
  receivedAt?: string;
  voiceNoteSaved?: boolean;
}

export async function submitDiscoveryInquiry(params: {
  language: AjasipoLang;
  answers: SurveyAnswers;
  honeypot: string;
  sourcePath?: string;
  voiceNote?: {
    blob: Blob;
    mimeType: string;
    durationSec: number;
  } | null;
}): Promise<SubmitResult> {
  if (!isBackendConfigured()) {
    return { mode: 'unconfigured' };
  }

  const endpoint = `${SUPABASE_URL}/functions/v1/submit-inquiry`;
  const payload = {
    language: params.language,
    answers: params.answers,
    website: params.honeypot,
    sourcePath: params.sourcePath ?? window.location.pathname,
  };

  let res: Response;
  if (params.voiceNote && params.voiceNote.blob.size > 0) {
    const ext =
      params.voiceNote.mimeType.includes('mp4')
        ? 'm4a'
        : params.voiceNote.mimeType.includes('ogg')
          ? 'ogg'
          : params.voiceNote.mimeType.includes('mpeg')
            ? 'mp3'
            : params.voiceNote.mimeType.includes('wav')
              ? 'wav'
              : 'webm';
    const formData = new FormData();
    formData.append('payload', JSON.stringify(payload));
    formData.append(
      'audio',
      new File([params.voiceNote.blob], `discovery-note.${ext}`, {
        type: params.voiceNote.mimeType,
      })
    );
    formData.append('audioDurationSec', String(Math.round(params.voiceNote.durationSec)));

    res = await fetch(endpoint, {
      method: 'POST',
      headers: { apikey: SUPABASE_ANON_KEY },
      body: formData,
    });
  } else {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON_KEY,
      },
      body: JSON.stringify(payload),
    });
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.submissionCode) {
    throw new Error(data?.error ?? `Submission failed (${res.status})`);
  }

  return {
    mode: 'stored',
    submissionCode: data.submissionCode,
    receivedAt: data.receivedAt ?? new Date().toISOString(),
    voiceNoteSaved: Boolean(data.voiceNoteSaved),
  };
}

// ── Admin Auth, Inquiries & Signed Audio Playback (via @supabase/supabase-js + RLS) ──

export interface AdminSession {
  access_token: string;
  refresh_token: string;
  user: { id: string; email: string };
}

export const restoreAdminSession = async (): Promise<AdminSession | null> => {
  const supabase = getSupabaseClient();
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getSession();
  if (error || !data.session?.user) return null;
  return {
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token,
    user: { id: data.session.user.id, email: data.session.user.email ?? '' },
  };
};

export const clearAdminSession = async () => {
  const supabase = getSupabaseClient();
  if (!supabase) return;
  await supabase.auth.signOut().catch(() => undefined);
};

export async function signInStudioAdmin(email: string, password: string): Promise<AdminSession> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Backend not configured');
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.session || !data.user) {
    throw new Error(error?.message ?? 'Sign in failed');
  }
  return {
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token,
    user: { id: data.user.id, email: data.user.email ?? '' },
  };
}

export async function verifyStudioAdmin(_token?: string): Promise<boolean> {
  const supabase = getSupabaseClient();
  if (!supabase) return false;
  const { data, error } = await supabase.from('studio_admins').select('user_id').limit(1);
  if (error) return false;
  return Array.isArray(data) && data.length > 0;
}

export async function fetchInquiries(_token?: string): Promise<DiscoveryInquiryRow[]> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Backend not configured');
  const { data, error, status } = await supabase
    .from('discovery_inquiries')
    .select('*')
    .order('created_at', { ascending: false });
  if (status === 401 || status === 403) throw new Error('UNAUTHORIZED');
  if (error) throw new Error(error.message);
  return (data ?? []) as DiscoveryInquiryRow[];
}

export async function updateInquiry(
  _token: string,
  id: string,
  patch: { status?: InquiryStatus; internal_notes?: string }
): Promise<DiscoveryInquiryRow> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error('Backend not configured');
  const { data, error } = await supabase
    .from('discovery_inquiries')
    .update(patch)
    .eq('id', id)
    .select('*')
    .single();
  if (error || !data) throw new Error(error?.message ?? 'Failed to update inquiry');
  return data as DiscoveryInquiryRow;
}

export async function fetchVoiceNotes(inquiryId: string): Promise<DiscoveryVoiceNoteRow[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('discovery_voice_notes')
    .select('*')
    .eq('inquiry_id', inquiryId)
    .order('created_at', { ascending: false });
  if (error) return [];
  return (data ?? []) as DiscoveryVoiceNoteRow[];
}

export async function getSignedVoiceNoteUrl(storagePath: string): Promise<string | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;
  const { data, error } = await supabase.storage
    .from('discovery-audio')
    .createSignedUrl(storagePath, 60 * 15); // 15-minute signed playback URL
  if (error || !data?.signedUrl) return null;
  return data.signedUrl;
}
