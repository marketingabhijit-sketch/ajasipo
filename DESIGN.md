---
name: "KARYO Design System v1.0"
parent: "KARYO Technologies"
positioning: "Technology Built Around Business."
category: "Business Operations SaaS"
---

# KARYO Design System v1.0

KARYO is a modular, international Business Operations SaaS platform built by **KARYO Technologies** (*Technology Built Around Business.*). The flagship module, **KARYO Operations**, serves contractors, infrastructure firms, suppliers, and growing SMBs starting in Assam, India—with industry-neutral platform branding designed to scale across multiple business verticals and future product suites.

## Brand Identity Rules

- **Product Name:** `KARYO` (replaces legacy working name `OpsCommand` everywhere).
- **Parent Brand:** `KARYO Technologies`.
- **Logo Mark:** Minimalist geometric interlocking **K** symbol expressing precision, structure, and operational continuity. **Never** use construction-specific icons (hard hats, cranes, buildings, trucks) in platform branding.
- **Tenant Separation:** Customer workspaces (e.g., *Brahmaputra InfraBuild Pvt Ltd*) sit inside the Workspace Switcher—never merged into the KARYO platform wordmark.
- **Bilingual Parity:** English (`en`) + Assamese (`as` / অসমীয়া) supported across navigation, KPIs, actions, and **100%** of the mobile field app.

## Color Architecture

Light neutral architectural rail (`#F8F9FB`) + crisp hairline borders (`#E5E7EB`) + obsidian primary actions (`#0F172A`) + restrained cobalt accent (`#2553EB`) for active states, links, and focus rings. All foreground/background combinations clear **WCAG AA (>= 4.5:1)**.

| Token | Hex | Purpose |
| :--- | :--- | :--- |
| `karyo-obsidian` | `#0F172A` | Primary CTAs, verified spend bar, structural anchor |
| `karyo-accent` | `#2553EB` | Active selection, links, focus rings |
| `karyo-rail` | `#F8F9FB` | Collapsible desktop sidebar |
| `karyo-canvas` | `#F7F8FA` | App workspace background |
| `karyo-surface` | `#FFFFFF` | Flat cards, tables, modals, drawers |
| `karyo-border` | `#E5E7EB` | Hairline 1px borders (no heavy drop shadows) |
| `karyo-ink` | `#111827` | Primary text (17:1 on white) |
| `karyo-ink-secondary` | `#4B5563` | Secondary text (7.5:1 on white) |
| `karyo-ink-muted` | `#64748B` | Muted metadata (4.7:1 on white — AA safe) |
| `status-success` | `#059669` / tint `#ECFDF5` / text `#065F46` | Verified, paid, approved |
| `status-warning` | `#D97706` / tint `#FFFBEB` / text `#92400E` | Pending, in transit, shortage |
| `status-danger` | `#DC2626` / tint `#FEF2F2` / text `#991B1B` | Overdue, delayed, discrepancy |

## 4-Pillar Financial Separation

Never merge these four distinct financial concepts:
1. **Approved Budget** (`#CBD5E1`) — Total sanctioned capital ceiling.
2. **PO Committed** (`#3B82F6`) — Contractually committed via approved Purchase Orders.
3. **Verified Expenses** (`#0F172A`) — 3-way matched (PO ↔ GRN/Challan ↔ Tax Invoice) liabilities.
4. **Paid Out** (`#059669`) — Actual settled cash outflows with bank UTR reference.

**Creditor / Vendor Ledger Convention (Indian Tally-Aligned):**
- **Credit (+):** Purchase Invoices / Bills added (increases payable balance).
- **Debit (−):** Payments & Debit Notes (reduces payable balance).

## Typography

- **UI & Display:** `Inter` with `tabular-nums` on every currency, percentage, quantity, and date.
- **Data / Monospace:** `JetBrains Mono` for POs, Challans, GRNs, Invoices, UTRs, GSTINs, and vehicle registrations.
- **Assamese Script:** `Noto Sans Bengali` (hosted Eastern Nagari family covering Assamese glyphs) with optical `line-height: 1.55` to prevent conjunct clipping.

## Responsive Shells

- **Desktop (`>= 1024px`):** `240px` collapsible light rail + `56px` sticky header with `Cmd+K` Command Palette, single `+ Quick Create`, live Approvals/Notifications slide-over, and EN/অসমীয়া switcher.
- **Mobile Field App (`390px`):** `h-dvh` flex column shell with non-overlapping safe-area bottom nav, minimal top bar with active site switcher + offline sync status banner, and 1-screen smart delivery confirmation (`< 30s`).
