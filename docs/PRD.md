# Product Requirements Document (PRD)
## Project: Config-Driven SEBI Research Analyst (RA) Demo & Template Website

**Version:** 1.0  
**Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Vercel  
**Primary Goal:** Build a reusable, institutional-grade, SEBI-compliant demo website template for Indian Research Analysts (`INH` registrants). The live demo showcases placeholder data safely under `isDemoMode: true` and converts to a production client website by swapping a single configuration file (`src/config/clientConfig.ts`) and brand assets.

---

## 1. Objectives & Target Users

### 1.1 Primary Personas
1. **Prospective Client (Newly Registered Solo/Boutique SEBI RA):** Needs a Regulation 19A-compliant website fast to report to BSE, display statutory disclosures cleanly, and look trustworthy to retail subscribers.
2. **Compliance Auditor / BSE Inspector (CA/CS/RAASB):** Visits specific routes to verify verbatim disclaimers, Annexure D Investor Charter, monthly Annexure E complaints tables, escalation matrix, `@valid` UPI details, and accessibility readiness, often capturing full-page screenshots.
3. **Retail Investor / PwD Visitor:** Evaluates research methodology and pricing, checks registration legitimacy, or submits a grievance/onboarding request using desktop, mobile, or keyboard/screen-reader navigation.

### 1.2 Core Product Principles
- **Config-First Reusability:** 100% of client identity, contacts, plans, audit rows, and toggles live in `src/config/clientConfig.ts`.
- **Audit-Friendly Routing:** Every mandatory disclosure gets its own clean, bookmarkable semantic HTML route—no buried modals or untagged scanned PDFs.
- **Zero-Hype Institutional Trust:** Turn strict SEBI boundaries ("What we never do") into clear credibility signals.

---

## 2. Demo Mode Safety Requirements

When `clientConfig.isDemoMode === true`:
1. **Global Sticky Banner:** Render a high-contrast top banner on every route:  
   *"DEMO TEMPLATE ONLY — Illustrative placeholder website. Not an actual SEBI-Registered Research Analyst."*
2. **Search Engine Blocking:** Set Next.js metadata `robots: { index: false, follow: false }` across all routes.
3. **Unmistakable Placeholders:** Use fake identifiers (`INH000000000`, BSE Enlistment `0000`, `meridianresearch.ra@validhdfc`, sample Pune address). Never use real RA data.

When flipped to `isDemoMode: false` for a paying client:
- The Demo Banner is removed from the DOM.
- Search engine indexing turns on (`index: true, follow: true`).

---

## 3. Information Architecture & Route Specifications

### Global Elements (All 7 Routes)
- **Skip Link:** First focusable DOM element jumping to `#main-content`.
- **Navbar:** Brand logo/name, subtle `SEBI Reg: INH...` pill, links (`Home`, `Plans & Fees`, `Investor Charter`, `Complaints`, `Disclosures`, `Grievance`), and keyboard-accessible mobile drawer (`Esc` closes).
- **Optional Impersonation Alert Bar:** Conditionally rendered when `clientConfig.disclosures.impersonationAlert.active === true`.
- **3-Column Global Footer:**
  - Identity Block: Exact Registered Name, Trade Name, Part-Time RA label (if `isPartTimeRA === true`), SEBI Reg. No., BSE Enlistment No., Registered Office Address, Phone, Email, Compliance Officer.
  - Column 1 (*Services*): Home, Research Plans & Fees, Onboarding Request.
  - Column 2 (*Regulatory Compliance*): Investor Charter, Monthly Complaints Data, Grievance Redressal, Disclosures & Audit Status.
  - Column 3 (*Legal & Accessibility*): Accessibility Statement, SEBI SCORES 2.0, SMART ODR Portal, SEBI Check Verification.
  - Bottom Full-Width Strip: Verbatim SEBI Paragraph 11.2(iii) disclaimer + standard market-risk warning.

---

### Route 1: `/` — Homepage
1. **Hero Section:** Registered/Trade name, visible `INH` & BSE Enlistment numbers, factual positioning statement, primary CTA (`View Research Plans` -> `/pricing`), secondary CTA (`Compliance & Disclosures` -> `/disclosures`).
2. **How Our Research Works (3 Cards):** Fundamental Coverage, Risk-First Rationale, Transparent Governance (strictly factual, zero return claims).
3. **Illustrative Research Report Preview:** Clean editorial card demonstrating report structure (Company Overview, Thesis Pillars, Key Risk Factors, Statutory Disclosures) with an inline *"Illustrative Format Only — Not a Recommendation"* label.
4. **What We Do vs. What We Never Do:** Side-by-side boundary card clarifying general securities research (`INH`) vs. personalized investment advice (`INA`), explicitly stating: no guaranteed returns, no demat/trading credentials requested, no trade execution, no cash payments.
5. **Prominent SMART ODR & SCORES 2.0 Strip:** Direct, high-visibility links to `https://smartodr.in` and `https://scores.sebi.gov.in` directly on the homepage.

---

### Route 2: `/investor-charter` — SEBI Annexure D Investor Charter
- Clean, print-friendly semantic HTML page displaying all standard Annexure D sections (Vision & Mission, Details of Business Transacted, Details of Services Provided, Grievance Redressal Mechanism & Timelines, Investor Responsibilities — Dos and Don'ts).
- Includes an in-page jump table of contents and a "Print / Save Clean Copy" button (`window.print()`).
- Demo mode clearly marks placeholder/template text blocks ready for verbatim copy-paste from the current SEBI Master Circular (2026).

---

### Route 3: `/complaints-data` — SEBI Annexure E Monthly Complaints
Driven by `src/data/demoComplaints.ts` (swappable to Supabase in Phase 9). Must display:
1. **"Data Updated As Of" Badge** (reminding visitors of the 7th-of-every-month update cycle).
2. **Table 1 — Current Month Complaints:**
   - Exact rows: `1. Directly from Investors`, `2. SEBI (SCORES)`, `3. Other Sources (if any)`, `Grand Total`.
   - Exact columns: `Sr. No.`, `Received from`, `Pending at the end of last month`, `Received`, `Resolved*`, `Total Pending#`, `Pending complaints (more than 3 months)`, `Average Resolution time^ (in days)`.
   - **Mandatory Impersonation Line** directly beneath Table 1: *"Number of complaints received during the month against the RA due to impersonation by some other entity: [count]"*.
   - Standard Annexure E footnotes (`*`, `#`, `^`).
3. **Table 2 — Trend of Monthly Disposal of Complaints (Current FY, Apr–Mar):** `Sr. No.`, `Month`, `Carried forward from previous month`, `Received`, `Resolved*`, `Pending#`.
4. **Table 3 — Trend of Annual Disposal of Complaints:** `Sr. No.`, `Year`, `Carried forward from previous year`, `Received`, `Resolved*`, `Pending#`.

---

### Route 4: `/grievance-redressal` — Escalation Matrix & Redressal Flow
1. **3-Step Escalation Path:**
   - Step 1: Contact the Research Analyst directly (21-calendar-day resolution commitment).
   - Step 2: Escalate on SEBI **SCORES 2.0** (`https://scores.sebi.gov.in`).
   - Step 3: Initiate online conciliation/arbitration via **SMART ODR** (`https://smartodr.in`).
2. **Mandatory Escalation Matrix Table:** Rendered from `clientConfig.escalationMatrix` covering all 5 official rows — `Customer Care`, `Head of Customer Care`, `Compliance Officer`, `CEO`, and `Principal Officer` — with Name, Address, Contact No., Email, and Working Hours.

---

### Route 5: `/disclosures` — Disclosures, MITC, AI Statement & Audit Status
1. **Verbatim SEBI Disclaimer Callout** (Paragraph 11.2(iii) exact text).
2. **Conflict of Interest & Business Activity Disclosures.**
3. **Most Important Terms & Conditions (MITC)** structured HTML block.
4. **AI-Usage Disclosure** (Regulation 19(vii)) driven by `clientConfig.disclosures.aiUsageStatement`.
5. **Annual Compliance Audit Status Table:** Financial Year, Compliance Status, Adverse Findings, Action Taken (driven by `clientConfig.disclosures.annualAuditHistory`).

---

### Route 6: `/pricing` — Plans, Fee Rules & `@valid` UPI Verification
1. **Service Tier Cards:** Rendered from `clientConfig.plans` (no promo discounts, no fake urgency, no direct unverified payment checkout).
2. **Mandatory Fee & Refund Policy Block:** Explicitly stating:
   - Fee cap of Rs. 1,51,000 per annum per family for Individual/HUF clients (excluding statutory levies).
   - Maximum advance fee limited to 1 year.
   - Proportionate refund for unexpired period upon premature termination with zero breakage fee.
   - Zero cash acceptance; KYC and verifiable MITC consent required prior to fee collection.
3. **`@valid` UPI & Payment Verification Card:** Displays `payments.validUpiId`, placeholder QR card illustrating the official green-triangle thumbs-up verification badge, bank details, CeFCoM note, and direct link to **SEBI Check** (`https://siportal.sebi.gov.in`).
4. **Accessible Onboarding Request Modal (Triggered by Plan CTA):**
   - Fields: Full Name, Email, Mobile Number, Selected Plan, **Mandatory Disability Status selector** (`None` / `Person with Disability (PwD) — prefer accessible format` / `Prefer not to say`), **Assisted Callback Request checkbox**, and an **un-ticked MITC acknowledgment checkbox**.
   - Demo submission displays a clean confirmation state without sending data to a third party.

---

### Route 7: `/accessibility` — Digital Accessibility Statement
- Aligned with WCAG 2.1 Level AA, GIGW, and IS 17802 standards.
- Displays Nodal Officer details (`clientConfig.accessibility`) for Persons with Disabilities (PwDs).
- Lists supported accessibility measures (keyboard navigation, semantic HTML, contrast compliance, accessible onboarding support).
- Includes an accessible feedback/grievance form (programmatic labels, aria-live validation, zero visual CAPTCHA).

---

## 4. Non-Functional Requirements & Acceptance Criteria

- **Accessibility:** Chrome Lighthouse Accessibility score >= 95 on every route; zero critical/serious violations in axe DevTools; complete keyboard-only navigation across navbar, modal, and forms.
- **Responsiveness:** Clean layout at 375px (mobile), 768px (tablet), and 1280px+ (desktop); all regulatory tables scroll cleanly horizontally on mobile without page overflow.
- **Performance:** Static generation where possible; zero client-side runtime console errors; `npm run build` succeeds with zero TypeScript or ESLint errors.
- **Clonability:** Flipping `isDemoMode` and editing `clientConfig.ts` updates all 7 routes with zero component file edits required.
