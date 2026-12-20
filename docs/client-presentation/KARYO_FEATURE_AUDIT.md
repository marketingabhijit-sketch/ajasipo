# KARYO — Feature & Readiness Audit

> **Product:** KARYO (`KARYO Operations`) · **Parent:** KARYO Technologies · **Tagline:** *Technology Built Around Business.*  
> **Audit Scope:** Current local web application (`src/`, React + Vite + TypeScript + Tailwind CSS) running at `http://localhost:5173`.  
> **Note on Environment:** This workspace is an **interactive client-side prototype** using realistic Assam contracting sample data (*Brahmaputra InfraBuild Pvt Ltd*). No live backend server, database, payment gateway, or external messaging API is connected.

---

## Status Definitions

| Status | Meaning |
| :--- | :--- |
| **Implemented (Client-Side)** | Complete UI, real interactive state transitions, client-side validation, dynamic financial math, and working exports inside the running prototype. |
| **Partially Implemented (Demo / Simulated)** | UI and flow exist, but persistence, external integrations, file binary storage, or server-side enforcement are simulated with in-memory state or toast notifications. |
| **Planned / Conceptual** | Not yet built in code; recommended for production roadmap. |

---

## 1. Module-by-Module Feature Inventory

| Module / Capability | Status | Exact Verified Behavior in Current App | Gap / Production Requirement |
| :--- | :--- | :--- | :--- |
| **Authentication & Sign-In** | **Partially Implemented** | `LoginOnboarding.tsx` renders Email/Mobile login, WhatsApp OTP toggle, Forgot Password reset confirmation, and a 4-role selector (Owner, Admin, Accountant, Site Supervisor). | App auto-starts authenticated (`isAuthenticated: true`) for demo convenience. No real password verification, JWT/session handling, or live SMS/WhatsApp OTP delivery. |
| **3-Step Workspace Onboarding** | **Implemented (Client-Side)** | Steps 1–3 collect Company Legal Name, GSTIN, Industry Template (`infrastructure`, `trading`, `manufacturing`, `logistics`), first project, and team invite preview. Updates `settings` in memory. | Does not persist new workspace to a backend DB or actually send invite links. |
| **Role-Based Access Control (RBAC)** | **Partially Implemented** | Role switcher in top-right profile menu & Login routes `owner` → Overview, `admin` → Procurement, `accountant` → Finance, `supervisor` → `390px` Field App. `Team & Settings` displays user roles & scopes. | Desktop sidebar does **not** currently hide or block routes based on `activeRole`. Server-side permission enforcement is planned. |
| **Desktop Shell & Global Navigation** | **Implemented (Client-Side)** | Collapsible `240px` light rail (`#F8F9FB`), `56px` sticky header, workspace/suite switcher dropdown, grouped navigation, live badge counts, `+ Quick Create` menu, and `Cmd+K` / `Ctrl+K` Command Palette searching projects, vendors, POs, dispatches, invoices & actions. | Suite sibling apps (`KARYO People`, `KARYO Inventory`) are labeled **Soon** (not implemented). |
| **Approvals & Notifications Inbox** | **Implemented (Client-Side)** | Slide-over drawer (`InboxDrawer.tsx`) with All/Unread tabs, live Approve PO action, Mark All Read, and deep links into relevant modules. | Alerts are client-side state only; no push notification or WebSocket real-time stream. |
| **Owner Overview Dashboard** | **Implemented (Client-Side)** | Unified 4-pillar financial equation (`Approved Budget`, `PO Committed`, `Verified Expenses`, `Paid Out`) with continuous stacked progress ribbon, project filter dropdown, operational queue strip, all 6 Project Health bars, tabbed Transactions/Dispatches, live `Needs Action` approvals, and Upcoming Cash Outflows. | Sample data resets on browser refresh (no backend DB). |
| **Projects List & Create Project** | **Implemented (Client-Side)** | Search, Status filter, District filter, dynamically reconciled summary strip matching visible table sums, non-wrapping table, empty state, and Create Project modal with default cost-head split. | No Edit/Archive Project UI or custom multi-row cost-head editor in the modal. |
| **Project Details Workspace (7 Tabs)** | **Implemented (Client-Side)** | All 7 tabs populated with real project-scoped data: `Overview` (cost heads + project-scoped payables), `Purchase Orders`, `Dispatches`, `Expenses`, `Vendors`, `Documents`, and `Activity`. | Activity tab currently renders the global `auditLog` array rather than strictly project-filtered entries. |
| **Vendor Management & Rate Cards** | **Implemented (Client-Side)** | 6 Assam vendors across Materials, Equipment, Transportation & Subcontractors (with clean empty states for `Labour` and `Other services`), search, category filter chips, master-detail profile showing GSTIN/PAN/TDS/bank details/rate card/activity, and Add/Edit Vendor drawer. | Rate Card CRUD (add/edit/delete individual rate card rows inside the drawer) is not yet editable inline. |
| **Procurement & Multi-Line POs** | **Implemented (Client-Side)** | Status tabs (`All`, `Pending Approval`, `Approved`, `Draft`, `Rejected`), search, Multi-Line PO Builder with vendor rate-card quick-add, live Subtotal/GST/Grand Total calculation, live uncommitted budget headroom warning, Draft/Submit/Approve/Reject workflow, PO Detail Drawer with linked Dispatches & Invoices. | **WhatsApp share** and **PDF download** buttons display confirmation toasts rather than generating a real PDF binary or calling WhatsApp API. Attachment picker captures filename only. |
| **Logistics & Dispatch Tracker** | **Implemented (Client-Side)** | 6-stage pipeline filter chips (`Scheduled` → `Dispatched` → `In Transit` → `Arrived at Site` → `Delivered` → `Verified`), shipment table + inspector drawer, real checkpoint timeline, `tel:` driver call link, delay callout, inline Verify Receipt form. | No live GPS map/telemetry integration; WhatsApp driver action shows a toast simulation. |
| **Documents & Challan Vault** | **Implemented (Client-Side)** | Category filter chips, search, list + zoomable document preview card (`zoom in/out`), discrepancy banner linking straight to 3-Way Match, Upload & Link Document modal. | Document preview renders structured metadata as a simulated scan sheet rather than actual uploaded image/PDF binary bytes (no S3/GCS storage). |
| **Finance, 3-Way Match & Vendor Ledger** | **Implemented (Client-Side)** | Unified Payables strip, Tally-aligned Vendor Ledger (`Credit +` = bills added, `Debit −` = payments/debit notes), live CSV export, 3-Way Match Queue (`PO Ordered ↔ GRN Received ↔ Vendor Tax Invoice`), Debit Note modal (`#CH-884` −42 bags → `−₹20,966`), Payables Aging buckets, Project Expenses table, and 8-step Record Payment modal with TDS, retention, live net outflow calculation & receipt preview. | Payment proof upload records filename only; Receipt WhatsApp share is a toast simulation; no live bank API payout execution. |
| **Reports & Exports** | **Implemented (Client-Side)** | Real browser CSV downloads for **Project Budget vs Actual**, **GST Purchase Register**, and **Vendor Payables Pack**, plus live verified GST Input Tax Credit total. | **Tally XML / API Bridge** card is informational/planned (shows Phase 5 info toast). |
| **Notifications & Dual WhatsApp Digest** | **Partially Implemented** | Interactive configuration for **08:00 AM Morning Brief** and **08:00 PM Evening Recap**, language mode (`Bilingual`, `EN`, `AS`), alert trigger checkboxes, live WhatsApp preview cards pulling real store figures, and clickable recent alerts list. | **No live WhatsApp Business API** webhook/scheduler; "Send Test Digest" shows a confirmation toast. |
| **Team, RBAC & Industry Templates** | **Implemented (Client-Side)** | Team table, Invite Member modal, PO Approval Threshold rule (actually wired into PO submission logic!), Company profile editor, **4 Industry Template cards** (`infrastructure`, `trading`, `manufacturing`, `logistics`), and global Audit Log. | Switching industry template updates workspace state & toast, but does not yet rename UI module labels dynamically across all screens. |
| **Site Supervisor Mobile App (`390px`)** | **Implemented (Client-Side)** | Non-clipping `h-dvh` flex shell, persistent header with site picker & `EN / অসমীয়া` toggle, safe-area 4-tab bottom nav (`Home`, `Deliveries`, `Uploads`, `Updates`), hero arriving-truck card, 2×2 quick actions, synced site tasks, camera-first challan upload tab, daily site log & issue submission. | Preview runs inside a `390px` responsive frame on desktop; native Android/iOS packaging is planned. |
| **1-Screen Smart Delivery Confirmation** | **Implemented (Client-Side)** | Pre-filled context when launched from a truck card (or 2-step cold start picker), editable site/PO link, qty stepper, **3-state variance** (`Exact Match`, `Shortage`, `Over-Delivery`), conditional issue chips, multi-photo slot add/remove, voice-note toggle, unsaved-draft back confirmation guard, and offline save handling. | Camera capture simulates compressed photo slots (`~260–400 KB`) rather than invoking native camera stream; voice note is a UI toggle without audio recording. |
| **Bilingual EN / অসমীয়া Support** | **Partially Implemented** | Language toggle persists to `localStorage` (`karyo_lang`). `Noto Sans Bengali` loaded for Eastern Nagari / Assamese glyphs with `line-height: 1.55`. **Mobile Field App** and desktop sidebar/header translate broadly. | Secondary desktop body tables, form placeholders, modals, and toast messages remain primarily English; full native Assamese linguistic QA is still required. |
| **Offline Mode & Sync Queue** | **Partially Implemented** | Toggleable **Simulate Offline** mode shows amber banner, marks newly submitted GRNs/documents/logs as `queued`, and clears them when clicking **Sync Now**. | In-memory simulation only — no Service Worker, IndexedDB persistence, or background retry across hard reloads. |
| **Product Intro Video Player** | **Implemented (Client-Side)** | `1280×720` 7-scene Canvas motion-graphics player (`?intro=1` / `Watch Intro`), chapter scrubber, burned-in captions, browser SpeechSynthesis toggle, script copy, and MediaRecorder full-length video export (`.mp4` / `.webm`). | Export quality/codec depends on host browser support (Chrome/Edge). |

---

## 2. Planned / Conceptual Capabilities (Not Yet Built)

- **Production Backend & Multi-Tenant Database:** PostgreSQL/Supabase or Cloud SQL with row-level tenant isolation, persistent uploads (S3/GCS), audit immutability, and server-side RBAC enforcement.
- **Live Authentication & OTP:** Real password hashing, mobile OTP via WhatsApp/SMS gateway, SSO/session refresh tokens.
- **WhatsApp Business API Integration:** Automated scheduled `08:00 AM` / `08:00 PM` executive digests, one-tap PO approval replies, and driver/vendor PDF delivery.
- **Real PDF Generation & E-Invoicing:** Server-rendered GST-compliant PO PDFs, Debit Note PDFs, Payment Receipt PDFs, and IRN/e-Way bill verification.
- **Live GPS / Fleet Telemetry:** Automated highway delay detection and ETA updates replacing manual/sample status events.
- **OCR-Assisted Document Recognition:** Auto-extract challan number, vehicle plate, weight, and date directly from mobile photos.
- **AI-Assisted Purchase & Invoice Matching:** Anomaly detection for duplicate invoices, abnormal rate spikes, and historical vendor variances.
- **Accounting Integrations:** Bidirectional Tally Prime XML/API and Zoho Books sync.
- **Full Assamese Localization:** 100% translation across every desktop screen, modal, validation error, PDF, and message template.
- **True Offline Persistence:** PWA / React Native build with IndexedDB encrypted queue and background image sync.
- **Multi-Product KARYO Suite:** `KARYO People` and `KARYO Inventory` modules listed in the suite switcher.

---

## 3. Data & Sample Scope Note

- **Canonical Sample Company:** *Brahmaputra InfraBuild Pvt Ltd* (`GSTIN: 18AABCB4920K1Z4`) — 6 Assam projects, 6 vendors, 12 POs, 4 dispatches, 6 tax invoices, 3 recorded payments, 5 vault documents.
- **Live Verified Headline Totals (Unmodified Initial State):**
  - Approved Budget: `₹19,35,00,000` (`₹19.35 Cr`)
  - PO Committed (Approved POs): `₹1,09,25,186` (`5.6%`)
  - Verified Expenses (3-way matched): `₹56,90,000` (`2.9%`)
  - Paid Out (Gross): `₹29,10,000` (`51.1%` of verified)
  - Outstanding Payables: `₹56,93,930`
  - Overdue Payables: `₹5,98,080` (`1` bill — `INV-2026-790`, Dalmia Cement)
  - Illustrative Discrepancy Example: `PO-2026-0412` / `Challan #CH-884` / `INV-2026-884` — **400 bags ordered & billed, 358 bags received (−42 bags short = ₹20,966 incl. GST)** flagged for Debit Note.
- All financial figures, GSTINs, vehicle numbers, and people names are **illustrative demo data**, not live customer production metrics.

---

## 4. Minor Visual Defect Found During Screenshot Audit

- **`SmartDeliveryConfirm.tsx` (`390px` mobile quantity stepper):** The `<input type="number" className="flex-1">` lacks `min-w-0`, causing the browser's default input width to push the `+` button to the edge/overflow of the card on `390px` screens. Fix before production release (`min-w-0` on the numeric input).
- **Documented without code modification** per audit scope (no edits were made to the existing application UI).

