# AJASIPO — Technology & Product Innovation Studio

Single-page studio website for **AJASIPO** (*Technology & Product Innovation Studio*), alongside the interactive **KARYO** (*Business Operations SaaS*) prototype built as AJASIPO's first independent product.

## Brand Architecture

- **Parent studio:** `AJASIPO` — Technology & Product Innovation Studio.
- **Featured product:** `KARYO` — *Technology Built Around Business.* (an independent product of AJASIPO).

AJASIPO is the default entry page at `/`. KARYO remains fully intact and accessible at `/?app=karyo` (and `/?app=karyo&intro=1` to launch the 74-second canvas walkthrough).

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Lucide React icons
- Google Fonts: `Space Grotesk` (display), `Inter` (body), `JetBrains Mono` (metadata/UI), `Noto Sans Assamese` (KARYO localization)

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

## Routes

| URL | View |
| --- | --- |
| `/` | AJASIPO Studio single-page website |
| `/?app=karyo` | KARYO interactive Business Operations prototype |
| `/?app=karyo&intro=1` | KARYO prototype with the 74s intro player opened |

Users inside the KARYO sign-in header can return directly to AJASIPO via the **← AJASIPO** link, or via browser Back navigation.

## Structure

```text
src/
├── ajasipo/
│   ├── AjasipoSite.tsx              # 7-section single-page studio website
│   ├── data.ts                      # Studio capabilities, process, product portfolio & contact email
│   └── components/
│       ├── AjasipoMark.tsx          # Geometric logo mark & wordmark
│       ├── HeroComposition.tsx      # Abstract 3D orbital/node hero composition
│       ├── Navbar.tsx               # Sticky header + mobile drawer
│       ├── ProductShowcase.tsx      # Extensible product case-study gallery
│       ├── RequirementForm.tsx      # Validated requirement brief form (mailto + copy fallback)
│       └── Reveal.tsx               # Scroll-reveal wrapper (respects reduced motion)
├── components/                      # KARYO shared UI, layout & intro player
├── data/                            # KARYO illustrative sample datasets
├── store/                           # KARYO client-side state store
└── views/                           # KARYO desktop & mobile prototype screens

public/assets/karyo/                 # Real V1.1 screenshots shown inside ProductShowcase
docs/client-presentation/            # KARYO V1.0 & V1.1 documentation PDFs and feature audits
```

## Maintenance Notes

### Updating the Studio Contact Email or Form Submission
- Change `STUDIO_CONTACT_EMAIL` in [`src/ajasipo/data.ts`](src/ajasipo/data.ts). It currently defaults to the placeholder `hello@ajasipo.com`.
- [`src/ajasipo/components/RequirementForm.tsx`](src/ajasipo/components/RequirementForm.tsx) intentionally does **not** fake backend submissions. With no server endpoint connected, it validates fields and offers a pre-filled `mailto:` draft plus a **Copy brief** button. When you connect a real API/form endpoint (e.g., Formspree, Resend, or a custom backend), replace `handleOpenMail` with a `fetch()` call and explicit success/error handling.

### Adding Future AJASIPO Products
Append a new `StudioProduct` object to `STUDIO_PRODUCTS` in [`src/ajasipo/data.ts`](src/ajasipo/data.ts). [`ProductShowcase`](src/ajasipo/components/ProductShowcase.tsx) renders each entry automatically with desktop/mobile screenshot tabs and launch links.

### Refreshing KARYO Screenshots
Replace the PNG files under `public/assets/karyo/`:
- `karyo-overview.png`
- `karyo-3way-match.png`
- `karyo-mobile-home.png`
- `karyo-mobile-assamese.png`

## Prototype Honesty Notice

KARYO screens shown on the AJASIPO site come from the live V1.1 client-side interactive prototype using illustrative sample data. Backend persistence, real authentication/RBAC, binary file storage, live GPS telemetry, and WhatsApp API delivery are planned production phases.
