import type {
  BillingCycle,
  ClientConfig,
  EscalationDesignation,
  ServicePlan,
} from "@/types/config";

/** Statutory SEBI Research Analyst fee cap per annum per family (Individual/HUF, excl. GST). */
export const SEBI_FEE_CAP_INR_PER_YEAR = 151000 as const;

/** Statutory maximum advance fee collection period in months. */
export const SEBI_MAX_ADVANCE_MONTHS = 12 as const;

/** Required order/set of the 5 official SEBI Escalation Matrix designations. */
export const REQUIRED_ESCALATION_DESIGNATIONS: readonly EscalationDesignation[] =
  [
    "Customer Care",
    "Head of Customer Care",
    "Compliance Officer",
    "CEO",
    "Principal Officer",
  ];

const BILLING_CYCLE_MULTIPLIER: Record<BillingCycle, number> = {
  Quarterly: 4,
  "Half-Yearly": 2,
  Annual: 1,
};

const BANNED_PERSONAL_UPI_HANDLES = [
  "@ybl",
  "@okaxis",
  "@okhdfcbank",
  "@okicici",
  "@oksbi",
  "@paytm",
  "@ibl",
  "@axl",
] as const;

const DEMO_OFFICE_ADDRESS =
  "Office 402, Sample Business Plaza, Baner Road, Pune, Maharashtra - 411045";
const DEMO_PHONE = "+91-98000-00000";
const DEMO_EMAIL = "compliance@example-research.in";
const DEMO_WORKING_HOURS =
  "Monday – Friday, 10:00 AM – 5:00 PM IST (excluding public holidays)";

/**
 * DEMO MODE client configuration.
 * Replace every placeholder value and flip `isDemoMode` to `false` only after
 * verifying all client registration, payment, and statutory details.
 */
export const clientConfig: ClientConfig = {
  isDemoMode: true,
  demoBannerText:
    "DEMO TEMPLATE ONLY — Illustrative placeholder website. Not an actual SEBI-Registered Research Analyst.",
  brand: {
    tradeName: "Meridian Equity Research",
    registeredName: "Aarav Deshmukh (Proprietor, Meridian Equity Research)",
    sebiRegNo: "INH000000000",
    bseEnlistmentNo: "0000",
    registrationType: "Individual",
    isPartTimeRA: false,
    registrationValidity:
      "Perpetual (subject to continued compliance and periodic renewal fee — Demo Placeholder)",
    tagline:
      "Independent, fundamental equity research governed by transparent statutory disclosures.",
    logoPath: "/brand/demo-logo.svg",
    primaryColorHex: "#0F2942",
    accentColorHex: "#1D4ED8",
  },
  contact: {
    officeAddress: DEMO_OFFICE_ADDRESS,
    phone: DEMO_PHONE,
    email: DEMO_EMAIL,
    workingHours: DEMO_WORKING_HOURS,
  },
  regulatoryLinks: {
    scores: "https://scores.sebi.gov.in",
    smartOdr: "https://smartodr.in",
    sebiCheck: "https://siportal.sebi.gov.in",
  },
  escalationMatrix: [
    {
      designation: "Customer Care",
      contactPerson: "Aarav Deshmukh (Client Support Desk — Demo)",
      address: DEMO_OFFICE_ADDRESS,
      contactNo: DEMO_PHONE,
      email: DEMO_EMAIL,
      workingHours: DEMO_WORKING_HOURS,
    },
    {
      designation: "Head of Customer Care",
      contactPerson: "Aarav Deshmukh (Proprietor — Demo)",
      address: DEMO_OFFICE_ADDRESS,
      contactNo: DEMO_PHONE,
      email: DEMO_EMAIL,
      workingHours: DEMO_WORKING_HOURS,
    },
    {
      designation: "Compliance Officer",
      contactPerson: "Aarav Deshmukh (Compliance Officer — Demo)",
      address: DEMO_OFFICE_ADDRESS,
      contactNo: DEMO_PHONE,
      email: DEMO_EMAIL,
      workingHours: DEMO_WORKING_HOURS,
    },
    {
      designation: "CEO",
      contactPerson:
        "Not Applicable (Individual Proprietor — escalations handled by Principal Officer)",
      address: DEMO_OFFICE_ADDRESS,
      contactNo: DEMO_PHONE,
      email: DEMO_EMAIL,
      workingHours: DEMO_WORKING_HOURS,
    },
    {
      designation: "Principal Officer",
      contactPerson: "Aarav Deshmukh (Proprietor & Principal Officer — Demo)",
      address: DEMO_OFFICE_ADDRESS,
      contactNo: DEMO_PHONE,
      email: DEMO_EMAIL,
      workingHours: DEMO_WORKING_HOURS,
    },
  ],
  accessibility: {
    nodalOfficerName: "Aarav Deshmukh",
    nodalOfficerDesignation: "Proprietor & Accessibility Nodal Officer",
    email: "accessibility@example-research.in",
    phone: DEMO_PHONE,
    officeAddress: DEMO_OFFICE_ADDRESS,
    lastReviewedDate: "December 2026",
  },
  payments: {
    validUpiId: "meridianresearch.ra@validhdfc",
    upiQrImagePath: "/brand/demo-valid-upi-qr.png",
    bankAccountName: "Meridian Equity Research (Demo Placeholder)",
    bankName: "Sample Scheduled Commercial Bank",
    accountNumber: "00000000000000",
    ifscCode: "SAMP0000000",
    cefcomNote:
      "Fees may also be paid through the Centralized Fee Collection Mechanism (CeFCoM) where opted in by the subscriber. Cash payments are strictly prohibited. Verify the @valid UPI ID or bank details via SEBI Check before initiating any transfer.",
    feeCapInrPerYear: SEBI_FEE_CAP_INR_PER_YEAR,
    maxAdvanceMonths: SEBI_MAX_ADVANCE_MONTHS,
  },
  disclosures: {
    aiUsageStatement:
      "In accordance with Regulation 19(vii) of the SEBI (Research Analysts) Regulations, software and artificial intelligence tools may be used strictly for clerical assistance such as public filing extraction, data formatting, and document summarization. All research methodology, financial analysis, valuation judgments, and final report publications are authored, verified, and approved by the SEBI-registered Research Analyst. Client personal or KYC information is not submitted to public AI models.",
    conflictOfInterestSummary:
      "Meridian Equity Research operates strictly as a Research Analyst entity (INH) providing general securities research and does not offer personalized investment advice, portfolio management, or trade execution services. No guaranteed returns are offered, no compensation is received from subject companies for research coverage, and any material financial interest or shareholding by the Research Analyst or relatives is disclosed in each respective research report.",
    impersonationAlert: {
      active: false,
      message: "",
    },
    annualAuditHistory: [
      {
        financialYear: "FY 2024-25",
        complianceStatus: "Complied",
        adverseFindings: "None",
        actionTaken: "Not Applicable",
      },
      {
        financialYear: "FY 2025-26",
        complianceStatus: "Complied",
        adverseFindings: "None",
        actionTaken: "Not Applicable",
      },
    ],
  },
  plans: [
    {
      id: "core-equity-research",
      name: "Core Equity Research",
      billingCycle: "Quarterly",
      priceInr: 7500,
      gstNote: "Rs. 7,500 per quarter + applicable GST (excludes statutory levies)",
      suitableFor:
        "Self-directed Individual and HUF subscribers seeking periodic, general fundamental equity research reports.",
      deliverables: [
        "Fundamental company research notes on publicly listed Indian equities",
        "Quarterly earnings review summaries based on public filings",
        "Structured risk-factor commentary and statutory disclosures in every note",
        "Archive access to published general research reports during the active term",
      ],
      deliveryMode: "Email distribution and subscriber archive (HTML / PDF)",
    },
    {
      id: "comprehensive-research-desk",
      name: "Comprehensive Research Desk",
      billingCycle: "Annual",
      priceInr: 25000,
      gstNote: "Rs. 25,000 per year + applicable GST (excludes statutory levies)",
      suitableFor:
        "Self-directed Individual, HUF, and non-individual subscribers seeking year-round company and sector research coverage.",
      deliverables: [
        "Full coverage of published general fundamental equity research notes",
        "Sector thematic primers and periodic industry data trackers",
        "Quarterly earnings review summaries and model-assumption updates",
        "Full archive access to published reports and disclosure logs during the active term",
      ],
      deliveryMode: "Email distribution and subscriber archive (HTML / PDF)",
    },
  ],
};

/** Converts a subscription plan's fee into its annualized INR amount (excl. GST). */
export function annualizePlanFeeInr(plan: ServicePlan): number {
  return plan.priceInr * BILLING_CYCLE_MULTIPLIER[plan.billingCycle];
}

/**
 * Runtime guard verifying key SEBI compliance invariants on a `ClientConfig`.
 * Throws a descriptive `Error` if any statutory rule is violated.
 */
export function validateClientConfig(config: ClientConfig): void {
  if (!config.isDemoMode) {
    if (config.brand.sebiRegNo.trim().toUpperCase() === "INH000000000") {
      throw new Error(
        `Demo placeholder sebiRegNo ("${config.brand.sebiRegNo}") cannot be used when isDemoMode is false.`,
      );
    }
    if (config.brand.bseEnlistmentNo.trim() === "0000") {
      throw new Error(
        `Demo placeholder bseEnlistmentNo ("${config.brand.bseEnlistmentNo}") cannot be used when isDemoMode is false.`,
      );
    }
  }

  if (config.escalationMatrix.length !== REQUIRED_ESCALATION_DESIGNATIONS.length) {
    throw new Error(
      `escalationMatrix must contain exactly ${REQUIRED_ESCALATION_DESIGNATIONS.length} rows; received ${config.escalationMatrix.length}.`,
    );
  }

  const seenDesignations = new Set<EscalationDesignation>();
  for (const row of config.escalationMatrix) {
    if (seenDesignations.has(row.designation)) {
      throw new Error(
        `Duplicate escalationMatrix designation detected: "${row.designation}".`,
      );
    }
    seenDesignations.add(row.designation);
  }

  for (const required of REQUIRED_ESCALATION_DESIGNATIONS) {
    if (!seenDesignations.has(required)) {
      throw new Error(
        `escalationMatrix is missing required designation: "${required}".`,
      );
    }
  }

  if (config.payments.feeCapInrPerYear > SEBI_FEE_CAP_INR_PER_YEAR) {
    throw new Error(
      `payments.feeCapInrPerYear (${config.payments.feeCapInrPerYear}) exceeds statutory cap (${SEBI_FEE_CAP_INR_PER_YEAR}).`,
    );
  }

  if (config.payments.maxAdvanceMonths > SEBI_MAX_ADVANCE_MONTHS) {
    throw new Error(
      `payments.maxAdvanceMonths (${config.payments.maxAdvanceMonths}) exceeds statutory limit (${SEBI_MAX_ADVANCE_MONTHS}).`,
    );
  }

  const normalizedUpi = config.payments.validUpiId.toLowerCase();
  if (!normalizedUpi.includes("@valid")) {
    throw new Error(
      `payments.validUpiId ("${config.payments.validUpiId}") must use a SEBI-verified "@valid" UPI handle.`,
    );
  }
  for (const bannedHandle of BANNED_PERSONAL_UPI_HANDLES) {
    if (normalizedUpi.endsWith(bannedHandle)) {
      throw new Error(
        `payments.validUpiId ("${config.payments.validUpiId}") cannot use personal UPI handle "${bannedHandle}".`,
      );
    }
  }

  for (const [key, url] of Object.entries(config.regulatoryLinks)) {
    if (!url.startsWith("https://")) {
      throw new Error(
        `regulatoryLinks.${key} ("${url}") must use HTTPS.`,
      );
    }
  }

  for (const plan of config.plans) {
    if (!Number.isFinite(plan.priceInr) || plan.priceInr <= 0) {
      throw new Error(
        `Plan "${plan.id}" must have a positive finite priceInr.`,
      );
    }
    const annualized = annualizePlanFeeInr(plan);
    if (annualized > config.payments.feeCapInrPerYear) {
      throw new Error(
        `Plan "${plan.id}" annualizes to Rs. ${annualized}, exceeding the Rs. ${config.payments.feeCapInrPerYear}/year cap.`,
      );
    }
  }
}
