# KARYO — Feature & Production-Readiness Audit (V1.1)

> **Product:** KARYO (`KARYO Operations`) · **Parent:** KARYO Technologies · **Tagline:** *Technology Built Around Business.*  
> **Revision:** **V1.1** — Incorporates Copilot & ChatGPT end-to-end review findings, December 2026 Indian GST update (OPC/PPC cement HSN 2523: **18%**, effective 22 Sep 2025), full financial reconciliation bridge, workflow sequence correction, and verified prototype fixes.  
> **Data Disclaimer:** All companies, projects, GSTINs, vehicles, people, and financial figures (*Brahmaputra InfraBuild Pvt Ltd*) are **illustrative sample data** running in an **interactive client-side prototype** (no live backend DB, auth server, payment gateway, or external messaging API).

---

## 1. Status Legend

| Label | Definition |
| :--- | :--- |
| **Implemented (Client-Side)** | Interactive UI, dynamic state math, validation, filtering, drawers/modals, and real browser CSV exports running in memory. |
| **Partial / Simulated (Demo)** | UI exists, but binary file storage, external APIs, persistence, authentication, or server-side authorization are simulated. |
| **Planned (Roadmap)** | Not built yet; required or recommended for production deployment. |

---

## 2. Prototype Fixes Applied in V1.1

1. **GST Rate Updated (OPC/PPC Cement, HSN 2523):** Updated Dalmia Cement rate cards (`rc3`, `rc4`), `PO-2026-0412`, `PO-2026-0415`, `INV-2026-790`, `INV-2026-884`, and `#CH-884` discrepancy notes from legacy `28%` → **`18%`** (effective **22 Sep 2025** per 56th GST Council meeting).
2. **Payment Gate Enforced in UI:** `FinanceLedgerView.tsx` Record Payment dropdown now **restricts selection strictly to `matchStatus === 'Verified'` invoices** with open balance — preventing accidental payment of `Awaiting Match` or `Discrepancy` bills inside the prototype UI.
3. **Project Activity Tab Scoped:** `ProjectDetails.tsx` Activity tab now filters `auditLog` to entries referencing the active project's code, name, POs, dispatches, vehicles, invoices, or documents.
4. **Mobile Quantity Stepper Fix:** Added `min-w-0` to `<input type="number">` in `SmartDeliveryConfirm.tsx` so the `+` button never overflows on `390px` viewports.

---

## 3. Verified Live Sample-Data Financial Reconciliation (Initial State)

**Rounding Policy:** Line-item tax & debit-note math is shown to **2 decimals** (`₹19,328.40` / `₹1,64,751.60`) where precision matters; dashboard cards & integer-stored Debit Notes display **nearest whole rupee (`₹`)** rounded using standard half-up rounding.

| Metric | Live Sample Value | Formula / Exact Reconciliation |
| :--- | ---: | :--- |
| **1. Approved Budget** *(Pillar 1)* | `₹19,35,00,000` | Sum of 6 active project budget ceilings. |
| **2. PO Commitments** *(Pillar 2)* | `₹1,08,15,986` | Sum of **Approved** POs (`incl. GST` @ 18% cement). Uncommitted Headroom = `₹18,26,84,014` (`₹18.27 Cr`). |
| **3. Verified Expenses** *(Pillar 3)* | `₹55,96,400` | `INV-841` (`₹30,44,400`) + `INV-790` (`₹11,04,480`) + `INV-852` (`₹10,00,640`) + `INV-875` (`₹4,46,880`). |
| **4. Actual Payments (Gross)** *(Pillar 4)* | `₹29,10,000` | Applied to verified bills (`pay-1` `₹18.5L` + `pay-2` `₹6.0L` + `pay-3` `₹4.6L`).<br>Breakdown: Net Bank Outflow **`₹28,75,350`** + TDS **`₹11,650`** + Retention **`₹23,000`**. |
| **5. Outstanding Payables** *(Liability Balance)* | `₹55,84,730` | **NOT an expense category.** Equals **All Open Invoices** (`₹84,94,730`) − Gross Payments (`₹29,10,000`):<br>• Verified Unpaid: **`₹26,86,400`** *(incl. Overdue `₹5,04,480` on `INV-2026-790`)*<br>• Unverified / Held: **`₹28,98,330`** (`INV-869` Awaiting Match `₹27,14,250` + `INV-884` Discrepancy `₹1,84,080`) |

### Illustrative Discrepancy Check (`PO-2026-0412` / `CH-884` / `INV-2026-884`) — Sample Data @ 18% GST
- **Ordered & Billed:** `400 bags × ₹390 × 1.18` = **`₹1,84,080.00`** (`₹1,56,000.00` taxable + `₹28,080.00` GST)
- **Received at Site:** `358 bags` (`−42 bags short`)
- **Indicative Debit Note:** `42 × ₹390 × 1.18` = **`₹19,328.40`** *(`₹19,328` rounded; **subject to invoice verification & supplier agreement**)*
- **Adjusted Net Payable:** `₹1,84,080.00 − ₹19,328.40` = **`₹1,64,751.60`** *(`₹1,64,752` rounded)*

---

## 4. Feature Status Summary Matrix

| Area | Status | Honest Scope & Production Gap |
| :--- | :--- | :--- |
| **Auth / Login / OTP** | **Partial / Demo** | Auto-starts authenticated; no credential hashing, JWT session, or live OTP gateway. |
| **3-Step Workspace Setup** | **Implemented (Client)** | Collects company name, GSTIN, preset & invite preview in memory. |
| **Role Switching / RBAC** | **Partial / Demo** | Routes landing screens & labels only; **not** secure server-side RBAC. |
| **Overview, Projects & 7 Tabs** | **Implemented (Client)** | Reconciled metrics, cost-head bars, project-scoped payables & Activity tab. Custom multi-row cost-head editing planned. |
| **Vendors & Rate Cards** | **Implemented (Client)** | GSTIN/PAN/bank/TDS, empty states & Add/Edit drawer. Inline rate-card line CRUD planned. |
| **Procurement & Multi-Line PO** | **Partial (Outputs Demo)** | Builder, GST math, budget guardrail & approval gate work live. PDF download & WhatsApp share are toast simulations. |
| **Dispatch & Tracking** | **Partial (No Live GPS)** | 6-stage pipeline, timeline & driver `tel:` link work. No live GPS/fleet telemetry; WA driver action simulated. |
| **Documents & Challan Vault** | **Partial (No S3 Storage)** | Search, filters, zoomable metadata preview & upload modal work. **No real binary file storage** yet. |
| **Finance, 3-Way Match & Ledger** | **Implemented (Client)** | **Verified-only payment gate**, Debit Notes, Aging, TDS/Retention/UTR & **Tally-aligned convention** (*not* live Tally sync). |
| **Reports & CSV Exports** | **Implemented (Client)** | 3 real browser CSV downloads (`Budget`, `GST Register`, `Payables`). Tally XML bridge planned. |
| **WhatsApp Dual Digest** | **Partial (UI Preview)** | Configurable 08:00 AM / 08:00 PM bilingual previews & rules. **No live WhatsApp Business API.** |
| **Site Supervisor Field App** | **Implemented (Client)** | Fixed `min-w-0` qty stepper, 1-screen confirm, 3-state variance, multi-photo slots & EN/অসমীয়া. Native camera/audio planned. |
| **Assamese (অসমীয়া) Support** | **Partial** | Full Field App + main nav persisted in `localStorage`. Desktop tables/modals & native QA still pending. |
| **Offline Mode & Sync Queue** | **Partial (Simulated)** | In-memory toggle/queue clears on reload; IndexedDB + PWA Service Worker planned. |
| **Intro Video Player** | **Implemented (Client)** | 7-scene 720p Canvas player. Video export (`.mp4`/`.webm`) depends on host browser MediaRecorder codec support. |

---

## 5. Production-Readiness Checklist (Before Multi-User SaaS Launch)

- [ ] **Backend & Database:** PostgreSQL / Cloud SQL with strict multi-tenant row-level isolation.
- [ ] **Authentication:** Secure password hashing, mobile OTP gateway (WhatsApp/SMS), session refresh & audit logging.
- [ ] **Server-Side RBAC:** Route/API permission checks, project-level scoping & maker-checker payment approvals.
- [ ] **Persistent File Storage:** Signed S3/GCS uploads for challans, tax invoices, PO specs & UTR payment proofs.
- [ ] **Server PDF Engine:** GST-compliant PO, Debit Note & Payment Receipt PDF generation.
- [ ] **External Integrations:** WhatsApp Business API scheduler, Tally Prime XML/API, live GPS webhook & e-Way/IRN checks.
- [ ] **True Offline PWA / Mobile App:** IndexedDB encrypted queue + automatic background image upload retry.
- [ ] **Separate Purchase Requisition (PR) Module:** Pre-PO site material requisition & approval prior to PO drafting.
