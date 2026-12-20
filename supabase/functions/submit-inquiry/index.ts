// AJASIPO — Public Discovery Survey Submission Edge Function (Supabase Deno)
// Deploy: supabase functions deploy submit-inquiry --no-verify-jwt
// Configure CORS origins via ALLOWED_ORIGIN secret (comma-separated) for production lock-down.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return jsonRes({ error: 'Invalid JSON request body.' }, 400, origin);
  }

  // Honeypot spam protection
  if (cleanStr(payload.website, 200).length > 0) {
    return jsonRes({ ok: true, submissionCode: generateCode(), receivedAt: new Date().toISOString() }, 200, origin);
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

  // Basic rate limit: max 5 submissions per IP hash per hour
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

  const { data, error } = await supabase
    .from('discovery_inquiries')
    .insert(record)
    .select('submission_code, created_at')
    .single();

  if (error || !data) {
    console.error('Insert inquiry failed:', error?.message);
    return jsonRes({ error: 'Could not save your inquiry right now. Please try again.' }, 500, origin);
  }

  return jsonRes(
    {
      ok: true,
      submissionCode: data.submission_code,
      receivedAt: data.created_at,
    },
    201,
    origin
  );
});
