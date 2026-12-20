# AJASIPO — Bilingual Studio Website & Business Requirement Discovery

Bilingual (`English` / `অসমীয়া`) single-page studio website for **AJASIPO** (*Technology & Product Innovation Studio*), a guided 7-stage **Business Requirement Discovery Survey** (`/start`), a private **Inquiry Dashboard** (`/admin`), and the interactive **KARYO** (*Business Operations SaaS*) prototype (`/?app=karyo`).

## Routes

| URL | View |
| --- | --- |
| `/` or `/?lang=as` | AJASIPO bilingual studio website |
| `/start` or `/start?lang=as` | Guided 7-stage Business Requirement Discovery Survey (with conditional follow-ups, draft auto-save, review & share link) |
| `/admin` | Private studio inquiry dashboard (Supabase Auth + RLS protected) |
| `/?app=karyo` | KARYO interactive Business Operations prototype |
| `/?app=karyo&intro=1` | KARYO prototype with the 74s walkthrough player open |

Language selection persists across routes and browser reloads via `localStorage` (`ajasipo:lang`) and `?lang=en|as`. Switching languages inside `/start` preserves all entered answers instantly.

## Local Development

```bash
npm install
npm run dev
```

On Windows PowerShell where script execution policies restrict `npm.ps1`, use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

### Production Build & Type Check

```bash
npm run build
npm run preview
```

## Backend & Database Setup (Supabase)

No backend credentials are committed in this repository. Without Supabase configured:
- `/start` saves drafts locally and **honestly** discloses that server storage is not connected yet, offering **Email Draft**, **Copy full summary**, **Download `.txt`**, and **Download `.json`**.
- `/admin` displays a setup gate instead of fake data or simulated login.

To enable real persistent submissions, validation, rate limiting, and the authenticated `/admin` dashboard, follow [`docs/BACKEND_SETUP.md`](docs/BACKEND_SETUP.md).

Files provided:
- [`supabase/schema.sql`](supabase/schema.sql) — Postgres schema, `studio_admins` allow-list & strict RLS policies
- [`supabase/functions/submit-inquiry/index.ts`](supabase/functions/submit-inquiry/index.ts) — Edge Function with validation, honeypot spam protection, IP-hashed rate limiting, and unique `AJS-YYYYMMDD-XXXXXX` IDs
- [`.env.example`](.env.example) — Safe frontend environment variable template
- `vercel.json` & `public/_redirects` — SPA rewrite rules so direct `/start` and `/admin` links work on refresh or social sharing

## Key Structure

```text
src/ajasipo/
├── AjasipoSite.tsx              # 5-section bilingual homepage + footer
├── i18n/
│   ├── LanguageContext.tsx      # Persistent EN / অসমীয়া context
│   ├── site.ts                  # Main website dictionary (EN + authentic Assamese)
│   ├── survey.ts                # Full 7-stage discovery survey dictionary
│   └── admin.ts                 # Private /admin dashboard dictionary
├── survey/
│   ├── types.ts                 # Survey & inquiry TypeScript types
│   └── DiscoverySurvey.tsx      # Guided multi-step survey with conditional logic
├── admin/
│   └── AdminDashboard.tsx       # Supabase Auth + RLS inquiry management dashboard
├── lib/
│   └── backend.ts               # Public anon-key fetch client (no service-role secrets)
└── components/                  # Navbar, HeroComposition, ProductShowcase, RequirementForm, LanguageToggle, Reveal
```

## Maintenance Notes

- Update `STUDIO_CONTACT_EMAIL` in [`src/ajasipo/data.ts`](src/ajasipo/data.ts) (currently placeholder `hello@ajasipo.com`).
- Add future studio products inside `src/ajasipo/i18n/site.ts` and `ProductShowcase`.
- KARYO screenshots shown on the site reflect the **V1.1 interactive client-side prototype using illustrative sample data**.
