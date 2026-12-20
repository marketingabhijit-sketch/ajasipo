# AJASIPO Backend Setup Guide (Supabase + Edge Function + Admin Auth)

The AJASIPO bilingual website (`/`) and 7-stage Business Requirement Discovery Survey (`/start`) work immediately as a frontend app. To enable **real persistent storage** and unlock the private **`/admin` Inquiry Dashboard**, connect a Supabase project using the steps below.

> **Security rule:** Never place `SUPABASE_SERVICE_ROLE_KEY` in `.env`, `VITE_*` variables, or frontend code. Only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` belong in the frontend build.

## 1. Create a Supabase Project
1. Create a new project at https://supabase.com.
2. Copy your **Project URL** (`VITE_SUPABASE_URL`) and **anon public key** (`VITE_SUPABASE_ANON_KEY`) from **Project Settings → API**.

## 2. Apply Database Schema & RLS Policies
1. Open **SQL Editor** in Supabase.
2. Paste and run [`supabase/schema.sql`](../supabase/schema.sql).
3. This creates:
   - `public.discovery_inquiries` — stores every submission with indexed summary fields + full JSONB answers + unique `submission_code` + timestamps.
   - `public.studio_admins` — allow-list of authenticated studio team accounts.
   - Strict **Row Level Security (RLS)** so anonymous visitors have **zero** read/update/delete access to any respondent's inquiry.

## 3. Deploy the Submission Edge Function
Install the Supabase CLI, log in, link your project, and deploy [`supabase/functions/submit-inquiry/index.ts`](../supabase/functions/submit-inquiry/index.ts):

```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set ALLOWED_ORIGIN="https://your-production-domain.com,http://localhost:5173" RATE_LIMIT_SALT="generate-a-long-random-string"
supabase functions deploy submit-inquiry --no-verify-jwt
```

The Edge Function automatically provides:
- Server-side field & email validation
- Honeypot spam filtering (`website` hidden field)
- IP-hashed rate limiting (5 submissions / hour)
- Unique `AJS-YYYYMMDD-XXXXXX` submission codes
- Safe insertion using the server-side `SUPABASE_SERVICE_ROLE_KEY` (injected automatically by Supabase inside Edge Functions)

## 4. Create Your Studio Admin Account (for `/admin`)
1. Go to **Supabase → Authentication → Users → Add User** and create your studio email/password account (disable public signups in **Authentication → Providers → Email**).
2. Copy the new user's UUID and run in SQL Editor:

```sql
insert into public.studio_admins (user_id, email, role)
values ('YOUR-AUTH-USER-UUID', 'you@yourstudio.com', 'owner');
```

## 5. Configure Frontend Environment Variables
Copy `.env.example` to `.env` locally (or add these in **Vercel / Netlify → Environment Variables**):

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_PUBLIC_KEY
```

Rebuild and redeploy (`npm run build`). Both `/start` submission storage and `/admin` authentication will activate automatically.

## 6. Direct Link & SPA Routing
- `vercel.json` and `public/_redirects` are already configured so direct links such as `/start`, `/start?lang=as`, and `/admin` load cleanly from WhatsApp, Email, LinkedIn, or mobile browser refreshes.
