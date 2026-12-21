# Design System — Institutional SEBI Research Analyst Template

## 1. Visual Philosophy
- **Tone:** Quiet, institutional, verifiable Indian equity research firm. Restraint equals trust.
- **Anti-Patterns (Strict Bans):** No neon greens, no dark-mode trading-terminal gimmicks, no animated stock tickers, no pulsing CTA buttons, no floating chat widgets, no overlay accessibility toolbars.
- **Motion:** Subtle transitions only (`150ms–200ms ease-out`). Respect `prefers-reduced-motion: reduce`.

---

## 2. Color Palette (WCAG 2.1 AA Verified)

Every text-on-background pairing maintains at least **4.5:1** contrast for normal text and **3:1** for large text/UI borders.

| Token Name | Hex | Tailwind Equivalent | Usage |
| :--- | :--- | :--- | :--- |
| `brand-navy` | `#0F2942` | Custom / `slate-900` | Primary headings, primary CTA buttons, footer background |
| `brand-navy-hover` | `#163A5C` | Custom | Hover state for primary buttons |
| `brand-accent` | `#1D4ED8` | `blue-700` | Interactive links, active nav indicators, focus rings (6.7:1 on white) |
| `surface-page` | `#FFFFFF` | `white` | Main page canvas |
| `surface-subtle` | `#F8FAFC` | `slate-50` | Alternating table rows, trust cards, callout panels |
| `surface-muted` | `#F1F5F9` | `slate-100` | Badges (`INH` pill, Last Updated tag), secondary pills |
| `border-subtle` | `#E2E8F0` | `slate-200` | Card borders, section dividers, table gridlines |
| `border-strong` | `#64748B` | `slate-500` | Form input borders (4.76:1 on white, exceeds WCAG 1.4.11 3:1 UI contrast) |
| `text-primary` | `#0F172A` | `slate-900` | Primary body copy and headings (17.9:1 on white) |
| `text-secondary` | `#334155` | `slate-700` | Supporting descriptions, table labels (10.7:1 on white) |
| `text-muted` | `#475569` | `slate-600` | Footnotes, timestamps, captions (7.5:1 on white — NEVER use `slate-400` for readable text) |
| `status-demo-bg` | `#FEF3C7` | `amber-100` | Demo Mode banner background |
| `status-demo-text` | `#78350F` | `amber-900` | Demo Mode banner text (9.1:1 on amber-100) |
| `status-verified-bg` | `#ECFDF5` | `emerald-50` | `@valid` UPI / "Complied" status pill background |
| `status-verified-text` | `#065F46` | `emerald-800` | Verified status text (7.8:1 on emerald-50) |
| `status-error` | `#B91C1C` | `red-700` | Form validation errors and prohibited-action indicators |

---

## 3. Typography

Load via `next/font/google` in `src/app/layout.tsx`:
- **Headings (Editorial Authority):** `Source Serif 4` (`weights: 600, 700`) — variable `--font-serif`.
- **UI & Body Copy (High Legibility):** `Inter` (`weights: 400, 500, 600, 700`) — variable `--font-sans`.
- **Regulatory IDs & Table Numbers:** `JetBrains Mono` or `tabular-nums` on `Inter` so `INH` numbers and Annexure E complaint figures align vertically.

### Type Scale
- **H1 (Page Title):** `text-3xl sm:text-4xl font-serif font-semibold tracking-tight text-slate-900` (One `<h1>` per page).
- **H2 (Section Title):** `text-2xl font-serif font-semibold text-slate-900`.
- **H3 (Card / Subsection Title):** `text-lg font-sans font-semibold text-slate-900`.
- **Body:** `text-base leading-7 text-slate-700` (max line length `max-w-prose` / `65ch–72ch` on long-form legal pages).
- **Disclaimers & Footnotes:** Minimum `text-sm` (`14px`) with `leading-6 text-slate-700`—never shrink statutory disclaimers into unreadable micro-text.

---

## 4. Layout Grid & Spacing Rhythm
- **Max Container Width:** `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8` for standard pages; `max-w-4xl` for long-form statutory reading (`/investor-charter`, `/disclosures`, `/accessibility`).
- **Vertical Section Spacing:** `py-14 sm:py-20` on the homepage; `py-10 sm:py-14` on internal compliance pages.
- **Section Separation:** Alternate clean `bg-white` and `bg-slate-50` bands separated by crisp `border-y border-slate-200` hairlines instead of heavy drop shadows.

---

## 5. Core Component Patterns

### 5.1 Buttons & Links
- **Primary Button:** `bg-[#0F2942] text-white hover:bg-[#163A5C] px-5 py-2.5 rounded-md font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2`
- **Secondary Button:** `bg-white text-slate-900 border border-slate-300 hover:bg-slate-50 px-5 py-2.5 rounded-md font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2`
- **Inline Links:** Always underlined (`underline underline-offset-4 text-blue-700 hover:text-blue-900`) so color is never the sole indicator of a link (WCAG 1.4.1).

### 5.2 Regulatory Tables (Annexure E, Escalation Matrix, Audit History)
- Always wrap tables inside `<div className="overflow-x-auto rounded-lg border border-slate-200">`.
- Header row: `bg-slate-100 text-slate-900 text-xs font-semibold uppercase tracking-wide`.
- Cells: `px-4 py-3 text-sm text-slate-700 border-t border-slate-200`; apply `tabular-nums text-right` to numeric columns.
- Grand Total / Summary rows: `bg-slate-50 font-semibold text-slate-900`.

### 5.3 Cards & Statutory Callouts
- **Standard Card:** `bg-white border border-slate-200 rounded-lg p-6` (flat, crisp, no heavy shadows).
- **Statutory Disclaimer / Compliance Callout:** `bg-slate-50 border-l-4 border-[#0F2942] rounded-r-lg p-5`.

### 5.4 Accessible Forms & Modals
- Visible `<label htmlFor="...">` above every field; required fields marked clearly with `(Required)`.
- Focus trap inside Onboarding Modal; pressing `Escape` closes the modal and returns focus to the trigger button.
- Error messages linked via `aria-describedby` and announced in an `aria-live="polite"` region.

### 5.5 Skip-to-Content Link
- Hidden off-screen by default (`sr-only`), snaps into clear view on keyboard focus:
  `sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#0F2942] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:ring-2 focus:ring-white`
