/**
 * Static educational & methodology briefs for public investor literacy.
 *
 * COMPLIANCE RULE: Purely non-advisory frameworks only.
 * Zero real listed company names, zero stock tickers, zero buy/sell/hold calls,
 * zero target prices, and zero historical/backtested return claims.
 */

export type ResearchBriefCategory =
  | "Financial Forensics"
  | "Governance Framework"
  | "Sector Methodology";

export interface ResearchBriefSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  checklist?: readonly string[];
}

export interface ResearchBrief {
  slug: string;
  code: string;
  title: string;
  category: ResearchBriefCategory;
  publishedLabel: string;
  readTimeLabel: string;
  abstract: string;
  keyTakeaways: readonly string[];
  sections: readonly ResearchBriefSection[];
  scopeDisclaimer: string;
}

export const RESEARCH_BRIEFS: readonly ResearchBrief[] = [
  {
    slug: "capital-allocation-balance-sheet-forensics",
    code: "NOTE-01",
    title:
      "Capital Allocation & Balance-Sheet Forensics: Evaluating Industrial Cash Conversion",
    category: "Financial Forensics",
    publishedLabel: "November 2026",
    readTimeLabel: "5 min read",
    abstract:
      "A structured framework for separating accounting earnings from realized operating cash flow, testing working-capital quality, and auditing multi-year capital allocation across industrial businesses using public filings.",
    keyTakeaways: [
      "Evaluate cumulative operating cash flow against cumulative operating profit over a 5-year window rather than relying on a single reporting period.",
      "Decompose receivables, inventory, and payable days separately to distinguish structural growth investment from deteriorating collection discipline.",
      "Separate maintenance capital expenditure from growth capital expenditure before assessing free cash flow durability or dividend funding capacity.",
    ],
    sections: [
      {
        id: "cash-conversion-baseline",
        heading: "Establishing a Multi-Year Cash Conversion Baseline",
        paragraphs: [
          "Single-year cash conversion ratios can swing sharply due to year-end customer disbursements, raw-material restocking, or contract milestone timing. A robust reading compares cumulative cash flow from operations (after working-capital changes and cash taxes paid) against cumulative EBITDA or profit before tax across at least one full demand cycle.",
          "Where reported earnings persistently outpace operating cash flow without a clearly disclosed expansion phase, analysts examine balance-sheet schedules for rising unbilled revenue, capitalized operating expenses, or stretched customer credit terms.",
        ],
        checklist: [
          "Compare 5-year cumulative CFO against 5-year cumulative operating profit before taxes.",
          "Reconcile cash taxes paid in the cash flow statement against current tax expense in the income statement.",
          "Review other current assets and loans/advances footnotes for recurring non-operating items.",
        ],
      },
      {
        id: "working-capital-decomposition",
        heading: "Working-Capital Cycle & Receivable Aging",
        paragraphs: [
          "Industrial enterprises frequently operate across staggered billing schedules, retention monies, and seasonal order books. Reading receivable days alongside revenue recognition notes reveals whether incremental sales are converting into collectable cash or building up inside aged buckets.",
          "Similarly, inventory composition matters more than the headline balance: a surge in work-in-progress backed by confirmed customer advances carries a different risk profile than finished goods accumulating after a demand slowdown.",
        ],
        checklist: [
          "Inspect trade receivables aging buckets beyond 180 days and compare them against expected credit loss provisions.",
          "Verify whether channel financing, bill discounting, or factoring programs obscure underlying receivable days.",
          "Track finished goods versus raw-material inventory relative to quarterly cost of goods sold.",
        ],
      },
      {
        id: "capital-allocation-ledger",
        heading: "Testing Capital Allocation & Funding Discipline",
        paragraphs: [
          "Durable compounding requires cash generated from core operations to be redeployed into projects earning above the entity's cost of capital—or returned transparently when high-confidence reinvestment opportunities are scarce. Annual cash flow summaries allow readers to build a simple sources-and-uses ledger across five years.",
          "Capitalized interest, frequent revisions to useful asset lives, and recurring write-offs of capital work-in-progress warrant careful cross-referencing between the fixed-asset schedule and management's commentary in the annual report.",
        ],
        checklist: [
          "Map cumulative sources (CFO, equity raised, net debt added) against uses (capex, acquisitions, dividends, buybacks).",
          "Check whether dividend payouts or debt repayments were funded from free cash flow or incremental borrowing.",
          "Flag acquisitions valued meaningfully above tangible book value with repeated subsequent impairment reviews.",
        ],
      },
    ],
    scopeDisclaimer:
      "This brief describes an educational balance-sheet analysis framework derived strictly from standard accounting concepts. It does not analyze, rate, or recommend any specific security or issuer.",
  },
  {
    slug: "governance-red-flags-mid-cap-manufacturing",
    code: "NOTE-02",
    title:
      "Governance Red Flags in Mid-Cap Manufacturing: Related-Party & Promoter Pledge Checklists",
    category: "Governance Framework",
    publishedLabel: "October 2026",
    readTimeLabel: "6 min read",
    abstract:
      "A practical filing-review checklist focused on related-party transaction footnotes, promoter share pledges, board independence, and auditor disclosures in manufacturing enterprises.",
    keyTakeaways: [
      "Read related-party transaction schedules alongside segment margins to detect non-arm's-length pricing, royalty leaks, or indirect financing.",
      "Track promoter shareholding encumbrances, including non-disposal undertakings and structured pledges disclosed under exchange shareholding filings.",
      "Monitor auditor tenure, key audit matters, emphasis-of-matter notes, and mid-term resignations as early governance signals.",
    ],
    sections: [
      {
        id: "related-party-mapping",
        heading: "Mapping Related-Party Flows Beyond the Summary Table",
        paragraphs: [
          "Routine commercial transactions with affiliates are common in supplier ecosystems, particularly where entities share logistics, tooling, or distribution infrastructure. Governance scrutiny focuses on materiality, pricing transparency, and whether independent shareholders benefit symmetrically from those arrangements.",
          "Cross-checking the identity of top customers, raw-material suppliers, landlords, and brand-licensing entities in annual disclosures helps distinguish operational efficiency from recurring value transfer outside the listed perimeter.",
        ],
        checklist: [
          "Measure total related-party sales, purchases, royalties, and loans as a percentage of consolidated revenue and net worth.",
          "Confirm whether material related-party agreements received Audit Committee approval and disclose pricing benchmarks.",
          "Look for unsecured loans, corporate guarantees, or advances extended to promoter-controlled entities.",
        ],
      },
      {
        id: "promoter-pledge-and-encumbrance",
        heading: "Assessing Promoter Share Pledges & Encumbrances",
        paragraphs: [
          "Pledged promoter equity introduces non-operational market risk: collateral top-up triggers during sector drawdowns can force involuntary share sales regardless of underlying factory performance. Exchange disclosures distinguish direct share pledges from broader encumbrances such as non-disposal undertakings.",
          "Reading the stated purpose of pledged borrowings—whether supporting core plant expansion or funding unrelated private ventures—is essential for evaluating alignment with minority shareholders.",
        ],
        checklist: [
          "Review quarterly shareholding pattern filings for both direct pledges and indirect encumbrances.",
          "Trace multi-quarter changes in pledge percentage alongside overall promoter stake movements and warrants.",
          "Verify whether proceeds of promoter-level borrowing support unrelated entities or personal obligations.",
        ],
      },
      {
        id: "audit-and-board-oversight",
        heading: "Auditor Disclosures, Controls & Board Composition",
        paragraphs: [
          "Independent auditors publish structured commentary under Key Audit Matters and internal financial controls reporting. While routine notes reflect business complexity, sudden auditor exits before completion of an audit term, qualified opinions, or repeated restatements require heightened caution.",
          "Board quality is similarly assessed through attendance records, domain expertise across independent directors, Audit Committee composition, and historical consistency in executive remuneration relative to operating cash flows.",
        ],
        checklist: [
          "Read the full Independent Auditor's Report, including Emphasis of Matter and CARO annexures.",
          "Check for unexplained resignations of independent directors, CFOs, or statutory auditors within a 24-month window.",
          "Compare total promoter/executive remuneration growth against multi-year operating cash flow and minority shareholder outcomes.",
        ],
      },
    ],
    scopeDisclaimer:
      "This methodology note provides a general corporate-governance reading checklist based on publicly mandated disclosure schedules. It makes no comment on or recommendation regarding any listed company.",
  },
  {
    slug: "cyclicality-vs-structural-moats-capital-goods",
    code: "NOTE-03",
    title:
      "Cyclicality vs. Structural Moats: Mapping Capacity Utilization in Capital Goods",
    category: "Sector Methodology",
    publishedLabel: "September 2026",
    readTimeLabel: "5 min read",
    abstract:
      "How to distinguish temporary operating-leverage peaks from durable competitive advantages when evaluating order books, gross-margin resilience, and capacity additions across capital-goods cycles.",
    keyTakeaways: [
      "Separate cyclical volume tailwinds from structural pricing power by inspecting gross margin stability during prior demand contractions.",
      "Stress-test headline order books for cancellation clauses, raw-material pass-through indexing, and execution-period concentration.",
      "Monitor industry-wide announced capacity additions relative to realistic end-market absorption before projecting mid-cycle margins.",
    ],
    sections: [
      {
        id: "utilization-and-operating-leverage",
        heading: "Capacity Utilization & False Margin Peaks",
        paragraphs: [
          "In capital-intensive manufacturing, fixed-cost absorption causes operating margins to expand disproportionately as plant utilization moves from 60% toward 90%. At peak utilization, businesses can temporarily report elevated returns on capital even when underlying product differentiation remains modest.",
          "Analytical discipline therefore centers on estimating normalized, mid-cycle economics rather than extrapolating peak-cycle utilization or temporary supply-chain tightness across future periods.",
        ],
        checklist: [
          "Compare current plant utilization levels against historical trough, average, and peak cycle disclosures.",
          "Analyze gross profit margin (revenue minus direct inputs) separately from EBITDA margin to isolate operating leverage.",
          "Track peer capital-expenditure announcements to gauge upcoming industry supply additions over the next 24–36 months.",
        ],
      },
      {
        id: "order-book-quality",
        heading: "Evaluating Order Book Quality Over Headline Size",
        paragraphs: [
          "A large order-book-to-sales ratio provides limited visibility unless contract structure protects unit economics. Fixed-price, multi-year contracts expose manufacturers to commodity inflation and execution delays, whereas indexed contracts or recurring aftermarket service agreements dampen cyclical swings.",
          "Customer concentration and receivable terms embedded inside large public-sector or infrastructure tenders can also alter cash conversion profiles sharply as execution scales up.",
        ],
        checklist: [
          "Break down the order book between fixed-price, price-indexed, and recurring spare-parts or maintenance revenue.",
          "Inspect customer diversification and historical order cancellation or deferral disclosures.",
          "Compare execution timelines (book-to-bill ratio) against installed manufacturing capacity and skilled-labor availability.",
        ],
      },
      {
        id: "testing-structural-moats",
        heading: "Identifying Durable Competitive Advantages Across Cycles",
        paragraphs: [
          "True structural moats in capital goods typically surface during downturns: high qualification barriers, safety-critical approvals, proprietary tooling, installed-base service lock-in, and disciplined bidding behavior allow resilient operators to preserve balance-sheet strength when weaker peers discount aggressively.",
          "Evidence of a moat appears in multi-cycle consistency—retention of key customer approvals, disciplined refusal of low-margin bids, and steady reinvestment in engineering capability through soft demand phases.",
        ],
        checklist: [
          "Review market-share and gross-margin resilience during historical macro slowdowns or raw-material spikes.",
          "Assess product switching costs, regulatory/OEM certification timelines, and aftermarket service attach rates.",
          "Evaluate whether engineering spend and quality certifications were sustained through weaker revenue periods.",
        ],
      },
    ],
    scopeDisclaimer:
      "This brief outlines a qualitative sector-analysis methodology for educational purposes only. It contains no security-specific views, earnings forecasts, valuation targets, or investment recommendations.",
  },
];

/** Pure lookup helper returning the matching methodology brief or `undefined`. */
export function getResearchBriefBySlug(
  slug: string,
): ResearchBrief | undefined {
  return RESEARCH_BRIEFS.find((brief) => brief.slug === slug);
}
