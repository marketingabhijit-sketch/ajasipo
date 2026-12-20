import { AjasipoLang } from '../i18n/LanguageContext';
import { DiscoveryInquiryRow, InquiryStatus, SurveyAnswers } from '../survey/types';

// Frontend only reads public Supabase URL + anon key (NEVER service role key!).
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/+$/, '') ?? '';
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? '';

export const isBackendConfigured = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export interface SubmitResult {
  mode: 'stored' | 'unconfigured';
  submissionCode?: string;
  receivedAt?: string;
}

export async function submitDiscoveryInquiry(params: {
  language: AjasipoLang;
  answers: SurveyAnswers;
  honeypot: string;
  sourcePath?: string;
}): Promise<SubmitResult> {
  if (!isBackendConfigured()) {
    return { mode: 'unconfigured' };
  }

  const res = await fetch(`${SUPABASE_URL}/functions/v1/submit-inquiry`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
    },
    body: JSON.stringify({
      language: params.language,
      answers: params.answers,
      website: params.honeypot,
      sourcePath: params.sourcePath ?? window.location.pathname,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.submissionCode) {
    throw new Error(data?.error ?? `Submission failed (${res.status})`);
  }

  return {
    mode: 'stored',
    submissionCode: data.submissionCode,
    receivedAt: data.receivedAt ?? new Date().toISOString(),
  };
}

// ── Admin Auth & REST Helpers (uses Supabase GoTrue + PostgREST with RLS) ──

const SESSION_KEY = 'ajasipo:admin_session';

export interface AdminSession {
  access_token: string;
  refresh_token: string;
  user: { id: string; email: string };
}

export const getStoredAdminSession = (): AdminSession | null => {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminSession;
    return parsed?.access_token ? parsed : null;
  } catch {
    return null;
  }
};

export const clearAdminSession = () => {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
};

export async function signInStudioAdmin(email: string, password: string): Promise<AdminSession> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
    },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.access_token || !data?.user) {
    throw new Error(data?.error_description ?? data?.msg ?? 'Sign in failed');
  }
  const session: AdminSession = {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    user: { id: data.user.id, email: data.user.email },
  };
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export async function fetchInquiries(token: string): Promise<DiscoveryInquiryRow[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/discovery_inquiries?select=*&order=created_at.desc`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${token}`,
    },
  });
  if (res.status === 401 || res.status === 403) {
    throw new Error('UNAUTHORIZED');
  }
  if (!res.ok) {
    throw new Error(`Failed to fetch inquiries (${res.status})`);
  }
  return (await res.json()) as DiscoveryInquiryRow[];
}

export async function verifyStudioAdmin(token: string): Promise<boolean> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/studio_admins?select=user_id&limit=1`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) return false;
  const rows = (await res.json().catch(() => [])) as unknown[];
  return Array.isArray(rows) && rows.length > 0;
}

export async function updateInquiry(
  token: string,
  id: string,
  patch: { status?: InquiryStatus; internal_notes?: string }
): Promise<DiscoveryInquiryRow> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/discovery_inquiries?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${token}`,
      Prefer: 'return=representation',
    },
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error(`Failed to update inquiry (${res.status})`);
  const rows = (await res.json()) as DiscoveryInquiryRow[];
  return rows[0];
}
