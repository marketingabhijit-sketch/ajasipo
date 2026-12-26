// AJASIPO — Public Discovery Survey Submission Edge Function (Supabase Deno)
// Accepts either:
//   * application/json  — { language, answers, website, sourcePath }
//   * multipart/form-data — payload (JSON string), optional audio (File), optional audioDurationSec
// No AI transcription: recorded audio is stored privately in bucket `discovery-audio`
// and playable only by authenticated studio admins via short-lived signed URLs.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_AUDIO_BYTES = 15 * 1024 * 1024; // 15 MB
const MAX_AUDIO_SEC = 600; // 10 min hard cap

const MIME_TO_EXT: Record<string, string> = {
  'audio/webm': 'webm',
  'audio/mp4': 'm4a',
  'audio/ogg': 'ogg',
  'audio/mpeg': 'mp3',
  'audio/wav': 'wav',
  'audio/x-wav': 'wav',
};

const normalizeMime = (raw: string): string => raw.split(';')[0].trim().toLowerCase();

const getAllowedOrigin = (req: Request) => {
  const configured = Deno.env.get('ALLOWED_ORIGIN') ?? '*';
  if (configured === '*') return '*';
  const reqOrigin = req.headers.get('origin') ?? '';
  const list = configured.split(',').map((s) => s.trim()).filter(Boolean);
  return list.includes(reqOrigin) ? reqOrigin : list[0] ?? '';
};

const jsonRes = (body: unknown, status: number, origin: string) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': 'content-type, apikey, authorization',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
    },
  });

const hashString = async (value: string) => {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(buf))
    .slice(0, 12)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

const generateCode = () => {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  const rand = crypto.getRandomValues(new Uint8Array(3));
  const hex = Array.from(rand).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  return `AJS-${y}${m}${day}-${hex}`;
};

const cleanStr = (v: unknown, max = 4000): string =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';

const cleanArr = (v: unknown, maxItems = 30): string[] =>
  Array.isArray(v)
    ? v
        .filter((x): x is string => typeof x === 'string')
        .map((x) => x.trim().slice(0, 200))
        .filter(Boolean)
        .slice(0, maxItems)
    : [];

Deno.serve(async (req: Request) => {
  const origin = getAllowedOrigin(req);

  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Headers': 'content-type, apikey, authorization',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
      },
    });
  }

  if (req.method !== 'POST') {
    return jsonRes({ error: 'Method not allowed' }, 405, origin);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceRoleKey) {
    return jsonRes({ error: 'Server database configuration missing.' }, 500, origin);
  }

  const contentType = (req.headers.get('content-type') ?? '').toLowerCase();
  let payload: Record<string, unknown> = {};
  let audioFile: File | null = null;
  let audioDurationSec = 0;

  try {
    if (contentType.includes('multipart/form-data')) {
      const form = await req.formData();
      const rawPayload = form.get('payload');
      if (typeof rawPayload !== 'string') {
        return jsonRes({ error: 'Missing submission payload.' }, 400, origin);
      }
      payload = JSON.parse(rawPayload) as Record<string, unknown>;
      const maybeAudio = form.get('audio');
      if (maybeAudio instanceof File && maybeAudio.size > 0) {
        audioFile = maybeAudio;
      }
      const rawDuration = Number(form.get('audioDurationSec') ?? 0);
      audioDurationSec = Number.isFinite(rawDuration)
        ? Math.max(0, Math.min(MAX_AUDIO_SEC, Math.round(rawDuration)))
        : 0;
    } else {
      payload = (await req.json()) as Record<string, unknown>;
    }
  } catch {
    return jsonRes({ error: 'Invalid request body.' }, 400, origin);
  }

  // Honeypot spam protection
  if (cleanStr(payload.website, 200).length > 0) {
    return jsonRes({ ok: true, submissionCode: generateCode(), receivedAt: new Date().toISOString() }, 200, origin);
  }

  // Validate optional audio before inserting anything
  let normalizedMime = '';
  let fileExt = '';
  if (audioFile) {
    if (audioFile.size > MAX_AUDIO_BYTES) {
      return jsonRes({ error: 'Voice recording exceeds the 15 MB limit.' }, 413, origin);
    }
    normalizedMime = normalizeMime(audioFile.type || '');
    fileExt = MIME_TO_EXT[normalizedMime] ?? '';
    if (!fileExt) {
      return jsonRes({ error: 'Unsupported audio format.' }, 415, origin);
    }
  }

  const answers = (payload.answers && typeof payload.answers === 'object'
    ? payload.answers
    : {}) as Record<string, unknown>;

  const language = payload.language === 'as' ? 'as' : 'en';
  const fullName = cleanStr(answers.fullName, 160);
  const businessName = cleanStr(answers.businessName, 200);
  const industry = cleanStr(answers.industry, 120);
  const email = cleanStr(answers.email, 200).toLowerCase();
  const phone = cleanStr(answers.phone, 40);
  const location = cleanStr(answers.location, 160);
  const role = cleanStr(answers.role, 120);

  if (!fullName || !businessName || !industry || !EMAIL_RE.test(email)) {
    return jsonRes({ error: 'Please complete required contact details with a valid email.' }, 422, origin);
  }

  const salt = Deno.env.get('RATE_LIMIT_SALT') ?? 'ajasipo-rate-salt';
  const rawIp =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('cf-connecting-ip') ??
    'unknown';
  const ipHash = await hashString(`${rawIp}:${salt}`);

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Rate limit: max 5 submissions per IP hash per hour
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count, error: countErr } = await supabase
    .from('discovery_inquiries')
    .select('id', { count: 'exact', head: true })
    .eq('ip_hash', ipHash)
    .gte('created_at', oneHourAgo);

  if (!countErr && typeof count === 'number' && count >= 5) {
    return jsonRes({ error: 'Too many submissions from this connection. Please try again later.' }, 429, origin);
  }

  const submissionCode = generateCode();
  const record = {
    submission_code: submissionCode,
    language,
    status: 'new',
    full_name: fullName,
    business_name: businessName,
    industry,
    location: location || null,
    role: role || null,
    email,
    phone: phone || null,
    timeline: cleanStr(answers.timeline, 120) || null,
    budget_status: cleanStr(answers.budgetStatus, 80) || null,
    budget_range: cleanStr(answers.budgetRange, 120) || null,
    primary_problem: cleanStr(answers.biggestProblem, 2000) || null,
    requested_solutions: cleanArr(answers.solutions, 20),
    answers,
    source_path: cleanStr(payload.sourcePath, 100) || '/start',
    ip_hash: ipHash,
  };

  const { data: inquiry, error: insertErr } = await supabase
    .from('discovery_inquiries')
    .insert(record)
    .select('id, submission_code, created_at')
    .single();

  if (insertErr || !inquiry) {
    console.error('Insert inquiry failed:', insertErr?.message);
    return jsonRes({ error: 'Could not save your inquiry right now. Please try again.' }, 500, origin);
  }

  let voiceNoteSaved = false;
  if (audioFile) {
    const objectPath = `${inquiry.id}/${crypto.randomUUID()}.${fileExt}`;
    const audioBytes = await audioFile.arrayBuffer();

    const { error: uploadErr } = await supabase.storage
      .from('discovery-audio')
      .upload(objectPath, audioBytes, {
        contentType: normalizedMime,
        upsert: false,
      });

    if (uploadErr) {
      console.error('Audio upload failed:', uploadErr.message);
      // Roll back inquiry only if you want strict atomicity; here we preserve text answers
      // and explicitly tell the client whether the audio attached.
    } else {
      const { error: noteErr } = await supabase.from('discovery_voice_notes').insert({
        inquiry_id: inquiry.id,
        storage_path: objectPath,
        mime_type: normalizedMime,
        duration_sec: audioDurationSec,
        file_size_bytes: audioFile.size,
        language,
      });
      if (noteErr) {
        console.error('Voice note metadata insert failed:', noteErr.message);
        await supabase.storage.from('discovery-audio').remove([objectPath]);
      } else {
        voiceNoteSaved = true;
      }
    }
  }

  return jsonRes(
    {
      ok: true,
      submissionCode: inquiry.submission_code,
      receivedAt: inquiry.created_at,
      voiceNoteSaved,
    },
    201,
    origin
  );
});
