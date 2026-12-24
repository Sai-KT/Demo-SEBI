# Client Clone & Launch SOP
## Turning `sebi-ra-demo` Into a Live SEBI Research Analyst Website (< 60 Minutes)

Follow this repeatable checklist to clone the template for a paying SEBI-registered Research Analyst (`INH`) without editing UI components or weakening compliance safeguards.

---

## 1. Pre-Build Client Intake Checklist

Collect every item below in writing before creating the client repository:

- **Registration & Brand Identity**
  - Exact Registered Name (as printed on the SEBI Certificate of Registration)
  - Trade Name (if different from Registered Name)
  - SEBI Registration No. (`INH...`)
  - BSE (RAASB) Enlistment No.
  - Registration Type (`"Individual" | "Partnership" | "Body Corporate"`)
  - Part-Time Research Analyst status (`isPartTimeRA`: `true` or `false`)
  - Registration Validity wording
  - Brand tagline (factual, zero hype, zero return claims)
- **Contact & 5-Row Escalation Matrix**
  - Registered office address, official phone, official email, and working hours
  - All 5 official SEBI Escalation Matrix rows:
    1. `Customer Care`
    2. `Head of Customer Care`
    3. `Compliance Officer`
    4. `CEO` *(for solo proprietors, use `"Not Applicable (Individual Proprietor — escalations handled by Principal Officer)"`)*
    5. `Principal Officer`
- **Accessibility Nodal Officer (PwD Support)**
  - Nodal Officer Name, Designation, Email, Phone, Office Address, and review month/year
- **Verified Payment Details**
  - Bank-issued **`@valid` UPI ID** *(never personal handles)*
  - Official bank-issued **green-triangle thumbs-up `@valid` UPI QR image** (`PNG` or `WebP`, at least `220×220px`)
  - Bank Account Name, Bank Name, Account Number, IFSC Code, and CeFCoM preference note
- **Plans & Statutory Fee Verification**
  - Plan names, billing cycles (`"Quarterly" | "Half-Yearly" | "Annual"`), INR fee, GST note, suitability description, deliverables, and delivery mode
  - Confirm every annualized plan fee is **`<= ₹1,51,000/year`** per family for Individual/HUF clients (excl. statutory levies) and advance collection is **`<= 12 months`**
- **Disclosures & Monthly Data**
  - Regulation 19(vii) AI-usage statement
  - Conflict of Interest summary
  - Any active impersonation alert (`active`, `publishedDate`, `message`, `officialChannelsNote`)
  - Annual Compliance Audit history (`FY`, status, adverse findings, action taken)
  - Latest monthly, current-FY, and annual Annexure E complaint figures
- **Domain & Hosting**
  - Registrar access (Cloudflare / GoDaddy / Namecheap) for custom domain DNS verification

---

## 2. Six-Step Technical Clone & Launch Workflow

### Step 1 — Clone & Initialize Client Repository
```bash
git clone <template-repo-url> <client-slug>-ra-site
cd <client-slug>-ra-site
rm -rf .git && git init
npm install
```
> Keep `isDemoMode: true` throughout staging until the client's custom domain and verified production assets are ready to launch.

### Step 2 — Drop Client Assets into `public/brand/`
- Save the client's logo under `public/brand/`:
  - **Square `"mark"` format** (default): transparent `SVG` or `PNG` (`>= 128×128px`) paired with the serif trade name.
  - **Horizontal `"wordmark"` format**: transparent `SVG` or `PNG` (`~380×80px`, rendered unboxed up to `190px` wide).
  - *(Optional)* Add a light/inverted version for the `#0F2942` Footer (`logoDarkPath`). If omitted, light-background logos are automatically framed on a matte `bg-white/95` plate in the Footer.
- Save the client's bank-issued `@valid` UPI QR image at the path specified in `clientConfig.payments.upiQrImagePath` (e.g., `public/brand/valid-upi-qr.png`).
- *(Optional)* Drop the Principal Analyst's `4:5` portrait headshot into `public/brand/` (e.g., `public/brand/analyst-portrait.jpg`) and set `clientConfig.analystProfile.portraitImagePath` — keep the portrait clean with **zero SEBI/BSE logos overlaid**.
- **Strict Rule:** NEVER add SEBI logos, BSE logos, or `"SEBI Approved"` badges into `public/brand/`.

### Step 3 — Update `src/config/clientConfig.ts`
Replace every placeholder field in `src/config/clientConfig.ts`:
- `brand` (explicitly verify **`brand.isPartTimeRA`** matches the SEBI certificate, configure **`brand.logoPath`**, optional **`brand.logoDarkPath`**, and **`brand.logoVariant`** (`"mark" | "wordmark"` — omit `logoPath` to fall back to the architectural crest), and set **`brand.websiteUrl`** to the client's live `https://` origin without `example.com` so `/sitemap.xml` and `/robots.txt` emit the real domain)
- `analystProfile` (Principal Analyst name, role, NISM certification details, factual practice summary, and editorial philosophy; omit `portraitImagePath` to display a clean typographic monogram)
- `contact` & `regulatoryLinks` (confirm all external URLs use `https://`)
- `escalationMatrix` (all 5 unique designations required)
- `accessibility` (explicitly update **`accessibility.lastReviewedDate`**, e.g., `"December 2026"`)
- `payments` (`@valid` UPI ID, `upiQrImagePath`, bank details, `cefcomNote`, `feeCapInrPerYear: 151000`, `maxAdvanceMonths: 12`)
- `disclosures` (AI statement, COI summary, **`disclosures.impersonationAlert.active`**, `annualAuditHistory`, and optional **`disclosures.auditReportsFolderUrl`** `https://` link if publishing signed PDF audit reports)
- `plans` (factual, zero promotional superlatives, zero personalized `INA` advice phrasing)
- `faqs` (concise factual pre-subscription Q&As aligned with client scope and fee rules)

> **Build-Time Safety Net:** `validateClientConfig(clientConfig)` runs inside `src/app/layout.tsx` and fails the build loudly if `isDemoMode` is set to `false` while placeholder IDs (`INH000000000` or `0000`) or an `example.com` / missing `brand.websiteUrl` remain, if an escalation row is missing/duplicated, if a plan exceeds `₹1,51,000/yr` annualized, or if a personal UPI handle is entered.

### Step 4 — Verify Statutory Texts & Populate Complaints Data
1. **`src/data/sebiStaticTexts.ts`:**
   - Verify `verbatimNoGuaranteeDisclaimer` (Para 11.2(iii)), `standardMarketRiskWarning`, `investorCharter` (Annexure D), and `mitc` (Annexure B) verbatim against the latest SEBI Master Circular for Research Analysts.
   - Remove the `"Demo Template Notice"` wording from `investorCharter.sourceNotice` and `mitc.sourceNotice` once verified verbatim against the official SEBI circular.
2. **`src/data/demoComplaints.ts`:**
   - Replace the illustrative counts with the client's verified Annexure E figures.
   - Explicitly update **`asOfMonthLabel`**, **`lastUpdatedDate`**, and **`fyLabel`** (plus `currentMonthRows`, `impersonationComplaintsCount`, `fyMonthlyTrend`, and `annualTrend`).
   - Keep `currentMonthRows` strictly to the 3 official sources (`Directly from Investors`, `SEBI (SCORES)`, `Other Sources (if any)`) — never add a `"Stock Exchanges"` row.
   - `assertComplaintsMath` executes during build and blocks deployment if any row total or carry-forward does not balance.

### Step 5 — Run Pre-Launch Checks & Flip `isDemoMode: false`
1. Scan for leftover demo placeholder strings across `src/`:
   ```bash
   grep -rnE "Meridian|Aarav|example-research|000000000" src/
   ```
   Confirm zero unintended demo identity strings remain.
2. Once the custom domain is ready to go live, flip `isDemoMode: false` in `src/config/clientConfig.ts`.
3. Run the local verification gate:
   ```bash
   npx tsc --noEmit && npm run lint && npm run build
   ```
4. Confirm in the built output / local `npm run start` preview:
   - `/robots.txt` outputs `Allow: /`.
   - Page `<head>` emits `<meta name="robots" content="index, follow"/>`.
   - The amber Demo Banner is completely absent from the DOM.
   - `/pricing` renders the client's real bank-issued `@valid` UPI QR image cleanly (no 404).

### Step 6 — Deploy to Vercel & Attach Custom Domain
1. Push the client repository to GitHub/GitLab and import it into Vercel (zero environment variables required for v1).
2. Attach the client's custom domain in **Vercel → Project → Settings → Domains**, configure the requested DNS `A`/`CNAME` records at the registrar, and verify HTTPS SSL is active.
3. Smoke-test all 10 live URLs plus `/robots.txt` and `/sitemap.xml` on desktop and mobile:
   - `/`
   - `/pricing` *(and `/pricing#onboarding`)*
   - `/investor-charter`
   - `/complaints-data`
   - `/grievance-redressal`
   - `/disclosures`
   - `/accessibility`
   - `/contact`
   - `/terms`
   - `/privacy-policy`
   - `/robots.txt` *(outputs `Allow: /` + `Sitemap:` line)*
   - `/sitemap.xml` *(lists all 10 live URLs)*

---

## 3. Post-Launch Handoff: CA/CS & BSE Audit Screenshot Pack

Capture clean full-page screenshots or Print-to-PDF snapshots (via the built-in **Print / Save Clean Copy** button) of all 7 live routes on the client's custom domain and place them in the client's BSE (RAASB) & Annual Compliance Audit folder:

- [ ] `/` — Homepage (showing identity dossier, `INH` & BSE numbers, boundary statement, SCORES 2.0 & SMART ODR strip, Footer verbatim disclaimer)
- [ ] `/pricing` — Plans, fee cap & refund policy, `@valid` UPI ID, bank QR image, SEBI Check link
- [ ] `/investor-charter` — Complete Annexure D Investor Charter (PDF printout)
- [ ] `/complaints-data` — Annexure E Tables 1–3, `"Data Updated As Of"` badge, impersonation line, `*`/`#`/`^` footnotes
- [ ] `/grievance-redressal` — 3-step escalation path & all 5 official Escalation Matrix rows
- [ ] `/disclosures` — Para 11.2(iii) disclaimer, COI, Reg 19(vii) AI statement, MITC, Annual Compliance Audit Status table
- [ ] `/accessibility` — WCAG 2.1 AA / GIGW / IS 17802 statement, Nodal Officer contact details, feedback form

---

## 4. Monthly Maintenance SOP (Before the 7th of Every Month)

Estimated time: **5 minutes**.

1. Collect the previous month's resolved/pending complaint counts (and average resolution days) from the client.
2. Update `src/data/demoComplaints.ts`:
   - `asOfMonthLabel` & `lastUpdatedDate`
   - `currentMonthRows` (3 official rows; set `avgResolutionDays: null` when `resolved === 0`)
   - `impersonationComplaintsCount`
   - Append the new month to `fyMonthlyTrend` (roll over `fyLabel` and reset monthly array each April)
   - Update the current-FY row in `annualTrend`
3. Run the math & build check locally:
   ```bash
   npx tsc --noEmit && npm run build
   ```
   *(Any carry-forward or total mismatch fails the build via `assertComplaintsMath`.)*
4. Commit and push to `main` — Vercel auto-deploys the updated `/complaints-data` page within ~1 minute:
   ```bash
   git add src/data/demoComplaints.ts
   git commit -m "chore(complaints): update Annexure E data for <Month Year>"
   git push
   ```
5. Verify the live `/complaints-data` URL displays the new `"Data Updated As Of"` badge.
