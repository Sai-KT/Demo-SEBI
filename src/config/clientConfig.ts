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
    "DEMO TEMPLATE — Illustrative placeholder only. Not an actual SEBI-Registered Research Analyst.",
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
    logoVariant: "mark",
    primaryColorHex: "#0F2942",
    accentColorHex: "#1D4ED8",
    websiteUrl: "https://demo-sebi-ra.example.com",
  },
  analystProfile: {
    name: "Aarav Deshmukh",
    role: "Proprietor & Principal Research Analyst (Demo)",
    certifications: [
      "NISM-Series-XV: Research Analyst Certification (Demo Placeholder)",
    ],
    registrationNote:
      "SEBI-registered individual Research Analyst practicing independent fundamental equity research under Regulation 19A disclosures.",
    experienceSummary:
      "Independent fundamental research on listed Indian equities using public filings and annual reports.",
    editorialPhilosophy:
      "Clarity over conviction: every published note separates verifiable facts from assumptions and states material downside risks before any thesis pillar.",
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
    sebiRegister:
      "https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognisedFpi=yes&intmId=14",
    bseRaasb: "https://www.bseindia.com/iara/registeredra",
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
      "In accordance with Regulation 19(vii) and Regulation 24(7) of the SEBI (Research Analysts) Regulations, software and artificial intelligence tools may be used strictly for clerical assistance such as public filing extraction, data formatting, and document summarization. All research methodology, financial analysis, valuation judgments, and final report publications are authored, verified, and approved by the SEBI-registered Research Analyst. Pursuant to Regulation 24(7), the Research Analyst remains directly responsible for data security, client confidentiality, and compliance with applicable laws in respect of any AI tool usage; client personal or KYC information is not submitted to public AI models.",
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
  officialChannels: {
    socialHandles: [],
    messagingPolicyNote:
      "We do not operate any paid or free stock-tip groups on Telegram or WhatsApp, and never collect fees into personal bank accounts or non-@valid UPI IDs.",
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
        "Fundamental research notes on listed Indian equities",
        "Quarterly earnings reviews from public filings",
        "Risk disclosures and active-term archive access",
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
        "All published fundamental equity research notes",
        "Sector primers and quarterly earnings updates",
        "Full report archive and disclosure log access",
      ],
      deliveryMode: "Email distribution and subscriber archive (HTML / PDF)",
    },
  ],
  faqs: [
    {
      id: "guaranteed-returns",
      question: "Do you guarantee returns or claim accuracy percentages?",
      answer:
        "No. Securities investments carry market risk, and no Research Analyst can assure returns or claim verified accuracy percentages.",
    },
    {
      id: "ra-vs-ia",
      question:
        "How is a Research Analyst (INH) different from an Investment Adviser (INA)?",
      answer:
        "A Research Analyst publishes general, non-personalized securities research uniformly to subscribers—never personalized advice, portfolio management, or trade execution.",
    },
    {
      id: "verify-before-paying",
      question:
        "How do I verify your registration and payment channel before paying?",
      answer:
        "Confirm our registered name and INH number on SEBI's Intermediary Register and the BSE (RAASB) directory, then validate our @valid UPI ID via SEBI Check. Cash and personal UPI handles are never accepted.",
    },
    {
      id: "fees-and-refunds",
      question: "What are the SEBI fee cap and proportionate refund rules?",
      answer:
        "Individual/HUF fees are capped at Rs. 1,51,000/year per family (excl. GST), max 12 months in advance. Premature termination earns a proportionate refund with zero breakage fee.",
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
    const prodWebsite = config.brand.websiteUrl?.trim() ?? "";
    if (!prodWebsite.startsWith("https://")) {
      throw new Error(
        `brand.websiteUrl must be set to an HTTPS origin when isDemoMode is false; received "${prodWebsite}".`,
      );
    }
    if (/example\.com/i.test(prodWebsite)) {
      throw new Error(
        `Demo placeholder brand.websiteUrl ("${prodWebsite}") cannot be used when isDemoMode is false.`,
      );
    }
  }

  if (
    config.brand.websiteUrl !== undefined &&
    !config.brand.websiteUrl.trim().startsWith("https://")
  ) {
    throw new Error(
      `brand.websiteUrl ("${config.brand.websiteUrl}") must use HTTPS.`,
    );
  }

  if (
    config.disclosures.auditReportsFolderUrl !== undefined &&
    !config.disclosures.auditReportsFolderUrl.trim().startsWith("https://")
  ) {
    throw new Error(
      `disclosures.auditReportsFolderUrl ("${config.disclosures.auditReportsFolderUrl}") must use HTTPS.`,
    );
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
