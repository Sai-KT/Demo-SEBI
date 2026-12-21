---
trigger: always_on
description: Mandatory SEBI Research Analyst (2026) compliance, Demo Mode safety, and WCAG 2.1 AA accessibility constraints for all generated code
---

# SEBI Research Analyst Website — Hard Engineering & Compliance Rules

Follow every constraint below across all files, pages, components, and copy.

## 1. Regulatory Red Lines (Never Violate)
- **Zero SEBI / Exchange Logos:** NEVER draw, embed, import, or reference the SEBI logo, BSE logo, or "SEBI Approved" badges. Use only factual text ("SEBI-Registered Research Analyst").
- **Zero Promotional Hype or Return Claims:** NEVER write guaranteed returns, accuracy percentages, profit screenshots, "Best / No. 1 / Top Analyst" superlatives, or client testimonials.
- **Strict Scope Boundary (RA vs. IA):** This product is for a Research Analyst (`INH`), NOT an Investment Adviser (`INA`). NEVER use phrases like "personalized investment advice", "tailored portfolio management", or "we execute trades".
- **Zero Dark Patterns:** NEVER add countdown timers, fake urgency ("Only 3 slots left"), pre-ticked consent checkboxes, or confirm-shaming dialogs.
- **Verbatim Legal Text Protection:** NEVER paraphrase, shorten, or rewrite the SEBI Paragraph 11.2(iii) no-guarantee disclaimer, Annexure D (Investor Charter), or Annexure B (MITC). Always render them verbatim from `src/data/sebiStaticTexts.ts`.
- **Payment & Fee Compliance:** NEVER display cash options or personal UPI handles (`@ybl`, `@okaxis`). Pricing pages must reflect the Rs. 1,51,000/year per family cap (Individual/HUF), max 1-year advance fee, proportionate refund with zero breakage fee, and `@valid` UPI + SEBI Check verification.

## 2. Config-Driven & Demo Mode Architecture
- **No Hardcoded Client Identity:** NEVER hardcode brand names, `INH` numbers, BSE enlistment numbers, addresses, emails, phone numbers, escalation rows, or plans inside components. Always read from `src/config/clientConfig.ts`.
- **Demo Mode Safeguard:** Whenever `clientConfig.isDemoMode === true`, the root layout MUST render the top Demo Banner and inject `robots: { index: false, follow: false }` in Next.js metadata.

## 3. Native WCAG 2.1 AA / IS 17802 Accessibility
- **No Overlay Widgets:** NEVER install or build third-party floating "accessibility toolbar" plugins. Implement native semantic accessibility.
- **Landmarks & Skip Link:** Root layout must include a visible-on-focus "Skip to main content" link as the first focusable element, plus semantic `<header>`, `<nav>`, `<main id="main-content">`, and `<footer>` landmarks.
- **Headings, Contrast & Keyboard:** Maintain strict heading order (`h1` -> `h2` -> `h3` with one `h1` per page), minimum 4.5:1 text contrast, visible keyboard focus rings (`focus-visible:ring-2`), and full `Tab`/`Enter`/`Esc` keyboard operability.
- **Forms & Tables:** Every input must have a programmatic `<label>` (no placeholder-only inputs). NEVER use visual-only CAPTCHAs. Onboarding forms must include a mandatory disability-status field and an assisted-callback option. All regulatory tables must use `<caption>` or `aria-label`, `<th scope="col">`, and horizontal scroll wrappers on mobile.
- **HTML Over Scanned PDFs:** Render Investor Charter, Disclosures, Accessibility Statement, and Complaints Data as clean semantic HTML.

## 4. Technical Hygiene
- Use Next.js App Router, TypeScript strict mode, and Tailwind CSS.
- Respect `docs/PRD.md` and `docs/DESIGN_SYSTEM.md` for all routes, data contracts, and visual tokens.
- Keep components modular; never expose server secrets in `NEXT_PUBLIC_` variables.
