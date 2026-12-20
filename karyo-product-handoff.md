# KARYO — Product Team UI/UX & Engineering Workflow Handoff

> **Product:** **KARYO** (`KARYO Operations`) · **Parent:** KARYO Technologies  
> **Positioning:** *Technology Built Around Business.*  
> **Live Interactive Prototype:** `http://localhost:5173` (run `npm run dev` in `karyo/`)  
> **Design System Spec:** [DESIGN.md](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/DESIGN.md) · **Canonical Store:** [canonical.ts](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/data/canonical.ts)

This document gives product managers, designers, frontend/backend engineers, and QA a **single blueprint** to build KARYO from the validated prototype.

---

## 1. End-to-End Platform Architecture & Navigation Map

```mermaid
flowchart TB
    AUTH["Login & 3-Step Onboarding\n(Email / Mobile / WhatsApp OTP\n+ 4 Role Picker + Forgot Password)"]

    AUTH -->|Owner| DASH["Overview\n(4-Pillar Financial Ribbon\n+ Needs Action + Health Bars)"]
    AUTH -->|Admin| PROC["Procurement & POs"]
    AUTH -->|Accountant| FIN["Finance & 3-Way Match"]
    AUTH -->|Site Supervisor| MOB["Field App (390px Mobile)"]

    subgraph DESK["Desktop Shell (240px Light Rail + 56px Top Bar)"]
        CMD["Cmd+K Command Palette"]
        INBOX["Inbox Slide-Over (Approvals & Alerts)"]
        QC["+ Quick Create Menu"]

        DASH --> PROJ["Projects & Sites"]
        PROJ --> PROJD["Project Workspace (7 Full Tabs)"]
        PROJD --> VEND["Vendors & Rate Cards"]
        PROJD --> PROC
        PROC --> DISP["Dispatch & Receiving Tracker"]
        DISP --> DOCS["Documents & Challan Vault"]
        DOCS --> FIN
        FIN --> RPT["Reports & CSV Exports"]
        DASH --> NOTIF["Notifications & Dual WhatsApp Digest"]
        DASH --> SET["Team, RBAC & Industry Templates"]
    end

    subgraph FIELD["Mobile Field App Shell (h-dvh + Safe-Area Bottom Nav)"]
        MOB --> MHOME["Home (Hero Truck + 2x2 Quick Actions)"]
        MHOME --> MCONFIRM["1-Screen Smart Delivery Confirm (<30s)"]
        MHOME --> MDEL["Deliveries List"]
        MHOME --> MUP["Camera-First Challan Uploads"]
        MHOME --> MLOG["Daily Site Log & Issue Report"]
    end

    MCONFIRM -. "Syncs GRN, Photos & Shortage Alerts" .-> DISP
    MCONFIRM -. "Flags Discrepancy" .-> FIN
```

---

## 2. Core Purchase-to-Payment (P2P) Workflow

Every rupee in KARYO traces continuously from approved budget to settled bank transfer. Backend engineers must enforce these **exact state transitions**:

```mermaid
flowchart LR
    B["Budget Cap\n(Project & Cost Head)"] --> PO["PO Draft\n(Multi-line + Rate Card\n+ GST + Budget Check)"]
    PO -->|"> Approval Threshold"| APP["Pending Owner\nApproval"]
    PO -->|"<= Threshold"| ISS["Approved PO\n(PDF + WhatsApp Share)"]
    APP -->|"Approve"| ISS
    APP -->|"Return"| REJ["Rejected / Revise"]
    ISS --> DSP["Dispatch\nScheduled → Dispatched\n→ In Transit → Arrived"]
    DSP --> GRN["Site Gate Receipt / GRN\n(Challan Photo + Qty)"]
    GRN --> MATCH{"3-Way Match\nPO = GRN = Invoice?"}
    MATCH -->|"Exact Match"| VER["Verified Expense\n(Enters Payables)"]
    MATCH -->|"Shortage / Damage"| DN["Discrepancy Queue\n→ Issue Debit Note (−)"]
    DN --> VER
    VER --> PAY["Payment Settlement\n(Partial/Full, TDS,\nRetention, UTR & Proof)"]
    PAY --> LED["Vendor Ledger (Tally)\n& Receipt via WhatsApp"]
```

### Financial Pillar Separation Rules (Non-Negotiable)

Never merge these four values into one number anywhere in the UI or API:

| Pillar | Definition & Formula | Color Token |
| :--- | :--- | :--- |
| **Approved Budget** | `sum(project.approvedBudget)` | `#CBD5E1` (`finance-budget`) |
| **PO Committed** | `sum(PO.total)` where `approvalStatus === 'Approved'` | `#3B82F6` (`finance-committed`) |
| **Verified Expenses** | `sum(Invoice.totalAmount)` where `matchStatus === 'Verified'` **−** `sum(DebitNote.amount)` | `#0F172A` (`finance-verified`) |
| **Paid Out (Gross)** | `sum(Payment.grossApplied)` *(Net Bank Outflow = Gross − TDS − Retention)* | `#059669` (`finance-paid`) |
| **Remaining Uncommitted** | `max(0, Approved Budget − PO Committed)` *(never Budget − Verified!)* | `#065F46` (success text) |
| **Open Payable Balance** | `max(0, Invoice.totalAmount − DebitNotes − Payments.grossApplied)` | `#111827` / `#991B1B` if overdue |

### Tally-Aligned Creditor / Vendor Ledger Convention
- **Credit (+):** Purchase Invoices / Bills added *(increases payable balance)*.
- **Debit (−):** Payments applied & Debit Notes issued *(reduces payable balance)*.
- **Running Payable:** `Opening Balance + ∑Credits − ∑Debits`.

---

## 3. Site Supervisor Field Workflow (`< 30 Seconds`, Offline-First)

```mermaid
flowchart TD
    OPEN{"How did supervisor\nopen Confirm?"}
    OPEN -->|"From Expected Delivery Card"| PRE["1-Screen Confirm\n(Site, PO, Vendor & Truck Pre-filled)"]
    OPEN -->|"From Generic Quick Action"| PICK["Pick Arriving Truck\n(Step 1 of 2)"]
    PICK --> PRE

    PRE --> QTY["Enter / Step Received Qty"]
    QTY --> VAR{"Live 3-State Variance"}
    VAR -->|"= Ordered"| MATCH["Green: Exact Match"]
    VAR -->|"< Ordered"| SHORT["Amber: Shortage\n(Auto-expands Issue Chips)"]
    VAR -->|"> Ordered"| EXCESS["Blue: Over-Delivery\n(Prompts Weighbridge Check)"]

    MATCH --> PHOTO["Multi-Photo Capture\n(Challan / Weighbridge / Material)\n+ Optional Voice Note"]
    SHORT --> PHOTO
    EXCESS --> PHOTO

    PHOTO --> NET{"Connectivity?"}
    NET -->|"Online"| SYNC["Save GRN + Sync to Office\n+ Trigger Shortage Alert if Short"]
    NET -->|"Offline (Patchy 3G/4G)"| QUEUE["Save to Local Queue\n(Shows Amber Sync Banner\n+ Auto-Retry on Reconnect)"]
```

### Mandatory Field UX Guardrails
- **Zero fake pre-attached photos:** Capture slots start empty and allow add/remove of multiple compressed photos (`~250–400 KB`).
- **Back-button draft guard:** Prompt `Keep Editing` / `Discard` when leaving a dirty form.
- **100% EN / অসমীয়া parity:** Every button, status pill, empty state, and toast translates cleanly using `Noto Sans Bengali` (covering Eastern Nagari / Assamese glyphs) at `line-height: 1.55`.
- **Safe-area flex shell:** Use `h-dvh flex flex-col overflow-hidden` so bottom navigation **never** clips scrolling cards on `390px` phones.

---

## 4. Screen Inventory & Role Access Matrix

| Route / View | Prototype File | Owner | Admin | Accountant | Site Supervisor | Key Features |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Login & 3-Step Onboarding** | [LoginOnboarding.tsx](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/LoginOnboarding.tsx) | ✅ | ✅ | ✅ | ✅ | Email/mobile, WhatsApp OTP, Forgot Password, 4-role selector, 3-step setup w/ industry template. |
| **Overview Dashboard** | [OwnerDashboard.tsx](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/OwnerDashboard.tsx) | Full | Full | Redirects → Finance | Field App | 4-pillar ribbon, project filter, all 6 health bars, Needs Action inline approvals, Cash Outflows. |
| **Projects & Sites** | [ProjectsList.tsx](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/ProjectsList.tsx) | Full | Full | Read | Assigned only | Reconciled summary bar, search/district/status filters, Create Project modal. |
| **Project Workspace (7 tabs)** | [ProjectDetails.tsx](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/ProjectDetails.tsx) | Full | Full | Read + Expenses | — | Overview, POs, Dispatches, Expenses, Vendors, Documents, Activity — strictly project-scoped. |
| **Vendors & Rate Cards** | [VendorManagement.tsx](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/VendorManagement.tsx) | Full | Full | Read + Bank/TDS | — | Master-detail directory, GSTIN/PAN/bank/TDS, rate cards, empty states, link to full ledger. |
| **Procurement & POs** | [ProcurementView.tsx](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/ProcurementView.tsx) | Approve + All | Create/Manage | Read | — | Status tabs, multi-line PO builder, rate-card quick-add, live GST & budget-cap alert, PO drawer. |
| **Dispatch & Receiving** | [DispatchTracker.tsx](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/DispatchTracker.tsx) | Full | Full | Read | Mobile only | 6-stage filter strip, live timeline, call/WhatsApp driver, inline receipt verify. |
| **Documents & Challans** | [DocumentsView.tsx](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/DocumentsView.tsx) | Full | Full | Full | Upload only | Searchable vault, zoomable preview, discrepancy callouts, link to Project/PO. |
| **Finance & Vendor Ledger** | [FinanceLedgerView.tsx](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/FinanceLedgerView.tsx) | Full | Read | Full | — | Tally-aligned ledger, 3-Way Match queue, Debit Notes, Aging, 8-step Payment + Proof + Receipt. |
| **Reports & Exports** | [ReportsView.tsx](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/ReportsView.tsx) | Full | Read | Full | — | GST Purchase Register, Project Budget vs Actual, Vendor Payables CSV exports. |
| **Notifications & WhatsApp** | [NotificationsWhatsAppView.tsx](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/NotificationsWhatsAppView.tsx) | Full | Full | Finance Alerts | — | Dual-slot **08:00 AM Morning Brief + 08:00 PM Evening Recap** w/ bilingual preview & trigger rules. |
| **Team, RBAC & Settings** | [TeamSettingsView.tsx](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/TeamSettingsView.tsx) | Full | Full | — | — | Invite users, assign sites, PO approval threshold rule, Industry Template switcher, Audit Log. |
| **Field App (Mobile 390px)** | [src/views/mobile/](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/views/mobile) | Preview | Preview | — | Primary | Home, 1-screen Delivery Confirm, Deliveries, Camera Uploads, Daily Site Log, Offline Queue. |

---

## 5. Canonical Data Model (For Backend API Design)

```mermaid
erDiagram
    WORKSPACE ||--o{ USER : has
    WORKSPACE ||--o{ PROJECT : owns
    WORKSPACE ||--o{ VENDOR : manages
    PROJECT ||--o{ COST_HEAD : allocates
    PROJECT ||--o{ PURCHASE_ORDER : scopes
    VENDOR ||--o{ RATE_CARD_ITEM : locks
    VENDOR ||--o{ PURCHASE_ORDER : fulfills
    PURCHASE_ORDER ||--|{ PO_LINE : contains
    PURCHASE_ORDER ||--o{ DISPATCH : ships
    DISPATCH ||--o{ DISPATCH_EVENT : logs
    DISPATCH ||--o| TAX_INVOICE : matches
    PURCHASE_ORDER ||--o{ TAX_INVOICE : bills
    TAX_INVOICE ||--o{ DEBIT_NOTE : adjusts
    TAX_INVOICE ||--o{ PAYMENT : settles
    PROJECT ||--o{ DOCUMENT : stores
    PROJECT ||--o{ SITE_LOG : records
```

All TypeScript interfaces are ready to copy directly into backend/shared schemas from [src/types/index.ts](file:///c:/Users/chetr.DESKTOP-5MOLGG6/Downloads/karyo/src/types/index.ts).

---

## 6. Suggested Sprint Plan & QA Acceptance Checklist

### Recommended Engineering Build Order
1. **Sprint 1 — Core Schema, Auth & RBAC:** Multi-tenant `workspaces`, `users` (4 roles), OTP/password auth, company GSTIN + industry preset templates, approval threshold config.
2. **Sprint 2 — Master Data & Multi-Line Procurement:** Projects + Cost Heads, Vendors + Bank/TDS + Rate Cards, multi-line PO builder, approval state machine, PDF generation & WhatsApp share links.
3. **Sprint 3 — Logistics, Mobile Field App & Offline Sync:** Dispatches + timeline events, mobile PWA / React Native shell with IndexedDB offline queue, compressed image uploads (S3/GCS signed URLs), GRN creation.
4. **Sprint 4 — 3-Way Match, Ledger & Payments:** Invoice ingestion, PO ↔ GRN ↔ Invoice matching, Debit Notes, Tally-aligned creditor ledger, partial payments + TDS/retention + UTR proof + receipt PDF.
5. **Sprint 5 — Digests, Reports & Pilot Rollout:** WhatsApp Business API dual-slot scheduler (`08:00` AM & `20:00` PM IST), GST Purchase Register & Tally XML export, Assam pilot onboarding.

### QA Verification Checklist (Run Before Launch)
- [ ] **Reconciliation Check:** Filtered KPI totals on `Projects` and `Overview` exactly match the sum of visible rows.
- [ ] **Budget Guardrail:** Creating a PO exceeding `Approved Budget − Committed POs` displays a red override warning.
- [ ] **Over-Delivery Check:** Entering `receivedQty > dispatchedQty` shows **Over-Delivery** (blue), never Shortage.
- [ ] **Offline Resilience:** Toggling offline mode queues deliveries/challans/logs, shows the amber banner, and clears cleanly on `Sync Now`.
- [ ] **WCAG AA Contrast:** Every text/badge pair clears `>= 4.5:1` contrast (checked on outdoor mobile brightness).
- [ ] **Assamese Script Rendering:** Verify `ৰ`, `ৱ`, `ক্ষ`, and conjuncts across Windows, Android Chrome, and iOS Safari.
- [ ] **Zero Legacy Branding:** Confirm no `OpsCommand` string or construction-only logo icon appears in any screen, email, PDF, or WhatsApp template.
