# SEBI Research Analyst Website Template (`sebi-ra-demo`)

A reusable, config-driven, institutional-grade website template built for Indian SEBI-Registered Research Analysts (`INH` registrants). Designed to align with **SEBI Regulation 19A**, the **SEBI Master Circular for Research Analysts (2026)**, and **WCAG 2.1 Level AA / GIGW / IS 17802** digital accessibility standards.

> **Demo Mode Default:** This repository ships with `isDemoMode: true` and unmistakable placeholder data (`Meridian Equity Research`, `INH000000000`, BSE Enlistment `0000`). Do not represent the demo site as an actual SEBI-registered entity.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, `cacheComponents: true`)
- **UI Library:** React 19
- **Language:** TypeScript (`strict: true`, zero `any`)
- **Styling:** Tailwind CSS v4 (`@theme inline`, light-only institutional editorial palette)
- **Fonts:** `Source Serif 4`, `Inter`, and `JetBrains Mono` via `next/font/google`
- **Hosting:** Vercel (zero environment variables required for v1)

---

## Route Architecture (10 Public Routes + `robots.txt` + `sitemap.xml`)

| Route | Purpose |
| :--- | :--- |
| `/` | 6-band editorial homepage: Hero + dossier + statutory ledger, asymmetric Practice/Analyst & Scope boundary, layered report specimen + 4-stage governance flow, Four Checks due diligence, single-open FAQ accordion, and prominent SMART ODR & SCORES 2.0 strip |
| `/pricing` | Factual research plans, `#onboarding` entry point, accessible Onboarding Request modal, statutory fee cap (`₹1,51,000/yr`) & refund rules, and `@valid` UPI / SEBI Check verification card with 1-click Copy |
| `/investor-charter` | Print-ready semantic HTML SEBI Annexure D Investor Charter with in-page jump navigation |
| `/complaints-data` | SEBI Annexure E monthly, FY-trend, and annual complaint disposal tables (3 official rows, impersonation line, `*`/`#`/`^` footnotes) with build-time math verification |
| `/grievance-redressal` | 3-step grievance escalation flow (21-day SLA, SCORES 2.0, SMART ODR) and mandatory 5-row Escalation Matrix |
| `/disclosures` | Numbered Swiss jump index (`01`–`05`), verbatim Para 11.2(iii) disclaimer, Conflict of Interest, Regulation 19(vii) AI-usage statement, MITC (Annexure B), impersonation alert slot, and Annual Compliance Audit Status table (with optional signed audit folder link) |
| `/accessibility` | WCAG 2.1 AA / GIGW / IS 17802 accessibility statement, Nodal Officer details, and CAPTCHA-free barrier-reporting form |
| `/contact` | Official registered office & contact ledger with 1-click Copy, designated statutory officers directory, scope/grievance routing callout, and CAPTCHA-free general inquiry form |
| `/terms` | Print-ready general website Terms of Use operating alongside SEBI-mandated MITC |
| `/privacy-policy` | Privacy-first policy documenting zero third-party ad trackers and statutory retention rules |
| `/robots.txt` | Generated dynamically from `src/app/robots.ts` (`Disallow: /` in Demo Mode; `Allow: /` + `Sitemap:` when live) |
| `/sitemap.xml` | Generated dynamically from `src/app/sitemap.ts` (empty `<urlset>` in Demo Mode; all 10 live URLs when `isDemoMode: false`) |

---

## Config-Driven & Dual-Mode Safeguard

All client identity, registration IDs, contacts, escalation rows, payment details, audit history, and plans live in a single file: **`src/config/clientConfig.ts`**.

| Setting | `isDemoMode: true` (Template / Staging) | `isDemoMode: false` (Live Paying Client) |
| :--- | :--- | :--- |
| Top Demo Banner | Rendered on every route | Removed from DOM |
| `<meta name="robots">` | `noindex, nofollow` | `index, follow` |
| `/robots.txt` | `Disallow: /` | `Allow: /` |
| `@valid` UPI QR Card | Inline SVG illustrative guide (zero 404s) | Bank-issued QR image via `payments.upiQrImagePath` |
| Build-time ID Guard | Allows placeholder `INH000000000` / `0000` | `validateClientConfig` fails build if placeholders remain |

HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) are applied globally in `next.config.ts`.

---

## Local Setup & Verification

Zero environment variables are needed:

```bash
npm install
npm run dev      # Local development server at http://localhost:3000
npm run lint     # ESLint checks
npx tsc --noEmit # TypeScript strict check
npm run build    # Production build + static prerender + config/math guards
```

---

## Project Documentation

- [docs/PRD.md](docs/PRD.md) — Product requirements, Demo Mode rules, and per-route specifications
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) — Typography, WCAG-verified color tokens (`#0F2942`, `#64748B`), layout rhythm, and component patterns
- [docs/CLIENT_CLONE_SOP.md](docs/CLIENT_CLONE_SOP.md) — Step-by-step client intake, cloning, launch, audit handoff, and monthly Annexure E update SOP
- [.agents/rules/sebi-compliance.md](.agents/rules/sebi-compliance.md) — Hard regulatory, Demo Mode, and accessibility guardrails
