/**
 * Strict TypeScript contracts for the config-driven SEBI Research Analyst
 * (INH) template. Every route, component, and statutory dataset reads from
 * these interfaces to keep client identity and compliance copy decoupled
 * from UI code.
 */

/**
 * Official 5-row SEBI Grievance Escalation Matrix designations.
 * All five rows must always be present for audit completeness.
 */
export type EscalationDesignation =
  | "Customer Care"
  | "Head of Customer Care"
  | "Compliance Officer"
  | "CEO"
  | "Principal Officer";

/** Single row in the mandatory Grievance Escalation Matrix table. */
export interface EscalationRow {
  designation: EscalationDesignation;
  contactPerson: string;
  address: string;
  contactNo: string;
  email: string;
  workingHours: string;
}

/**
 * Fixed 5-row tuple matching all official SEBI Escalation Matrix designations.
 * Assignable to `EscalationRow[]` while guaranteeing length 5 at compile time.
 */
export type EscalationMatrix = [
  EscalationRow,
  EscalationRow,
  EscalationRow,
  EscalationRow,
  EscalationRow,
];

/** Supported subscription billing frequencies (capped at 12 months advance). */
export type BillingCycle = "Quarterly" | "Half-Yearly" | "Annual";

/** Factual Research Analyst service plan displayed on `/pricing`. */
export interface ServicePlan {
  id: string;
  name: string;
  billingCycle: BillingCycle;
  priceInr: number;
  gstNote: string;
  suitableFor: string;
  deliverables: string[];
  deliveryMode: string;
}

/** SEBI annual compliance audit status categories. */
export type ComplianceAuditStatus =
  | "Complied"
  | "Not Applicable (Newly Registered)"
  | "Complied with Observations";

/** Single financial-year row in the Annual Compliance Audit Status table. */
export interface AnnualAuditRow {
  financialYear: string;
  complianceStatus: ComplianceAuditStatus;
  adverseFindings: string;
  actionTaken: string;
}

/** Optional public alert banner warning investors about impersonation scams. */
export interface ImpersonationAlert {
  active: boolean;
  publishedDate?: string;
  message: string;
  officialChannelsNote?: string;
}

/** Entity registration structure with SEBI. */
export type RegistrationType = "Individual" | "Partnership" | "Body Corporate";

/** Display layout for client brand logos in Navbar and Footer. */
export type LogoVariant = "mark" | "wordmark";

/** Brand and SEBI registration identity metadata. */
export interface BrandConfig {
  tradeName: string;
  registeredName: string;
  sebiRegNo: string;
  bseEnlistmentNo: string;
  registrationType: RegistrationType;
  isPartTimeRA: boolean;
  registrationValidity: string;
  tagline: string;
  /** Optional primary light-background logo under `/public/brand/` (unset in Demo Mode). */
  logoPath?: string;
  /** Optional light/inverted logo used on the dark `#0F2942` Footer. */
  logoDarkPath?: string;
  /** Logo display format: square icon (`"mark"`, default) or horizontal lockup (`"wordmark"`). */
  logoVariant?: LogoVariant;
  primaryColorHex: string;
  accentColorHex: string;
  /** Canonical HTTPS origin used for `sitemap.xml` and `robots.txt` when live. */
  websiteUrl?: string;
}

/** Public credentials and philosophy of the Principal Research Analyst. */
export interface AnalystProfile {
  name: string;
  role: string;
  certifications: readonly string[];
  registrationNote: string;
  experienceSummary: string;
  editorialPhilosophy: string;
  /** Optional relative asset path under `/public`; falls back to a typographic monogram. */
  portraitImagePath?: string;
}

/** Pre-subscription FAQ entry rendered in the homepage accordion. */
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/** Registered office contact details. */
export interface ContactConfig {
  officeAddress: string;
  phone: string;
  email: string;
  workingHours: string;
}

/** Mandatory external SEBI regulatory and grievance portal URLs. */
export interface RegulatoryLinks {
  scores: string;
  smartOdr: string;
  sebiCheck: string;
  sebiRegister: string;
  bseRaasb: string;
}

/** Nodal Officer and review metadata for digital accessibility (WCAG 2.1 AA / IS 17802). */
export interface AccessibilityConfig {
  nodalOfficerName: string;
  nodalOfficerDesignation: string;
  email: string;
  phone: string;
  officeAddress: string;
  lastReviewedDate: string;
}

/** Verified payment collection details and statutory fee-cap constants. */
export interface PaymentsConfig {
  validUpiId: string;
  upiQrImagePath: string;
  bankAccountName: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  cefcomNote: string;
  feeCapInrPerYear: 151000;
  maxAdvanceMonths: 12;
}

/** Statutory disclosure texts, impersonation alerts, and audit history. */
export interface DisclosuresConfig {
  aiUsageStatement: string;
  conflictOfInterestSummary: string;
  impersonationAlert: ImpersonationAlert;
  annualAuditHistory: AnnualAuditRow[];
  /** Optional HTTPS folder URL linking to signed annual compliance audit reports. */
  auditReportsFolderUrl?: string;
}

/** Optional verified official social/messaging profile belonging to the RA. */
export interface OfficialSocialHandle {
  platform: string;
  handle: string;
  url?: string;
}

/** Optional registry of verified social handles and anti-impersonation policy copy. */
export interface OfficialChannelsConfig {
  socialHandles?: OfficialSocialHandle[];
  messagingPolicyNote: string;
}

/** Master per-client configuration object (`src/config/clientConfig.ts`). */
export interface ClientConfig {
  isDemoMode: boolean;
  demoBannerText: string;
  brand: BrandConfig;
  analystProfile: AnalystProfile;
  contact: ContactConfig;
  regulatoryLinks: RegulatoryLinks;
  escalationMatrix: EscalationMatrix;
  accessibility: AccessibilityConfig;
  payments: PaymentsConfig;
  disclosures: DisclosuresConfig;
  officialChannels?: OfficialChannelsConfig;
  plans: ServicePlan[];
  faqs: readonly FaqItem[];
}

/** Official SEBI Annexure E complaint source categories (strictly 3 rows). */
export type ComplaintSource =
  | "Directly from Investors"
  | "SEBI (SCORES)"
  | "Other Sources (if any)";

/** Single source row in Annexure E Table 1 (Current Month Complaints). */
export interface ComplaintSourceRow {
  srNo: number;
  receivedFrom: ComplaintSource;
  pendingLastMonth: number;
  received: number;
  resolved: number;
  totalPending: number;
  pendingOver3Months: number;
  /** Average resolution time in days, or `null` when `resolved === 0`. */
  avgResolutionDays: number | null;
}

/** Calculated Grand Total summary row for Annexure E Table 1. */
export interface ComplaintGrandTotalRow {
  label: "Grand Total";
  pendingLastMonth: number;
  received: number;
  resolved: number;
  totalPending: number;
  pendingOver3Months: number;
  /** Weighted average resolution time across resolved complaints, or `null` if none resolved. */
  avgResolutionDays: number | null;
}

/** Single monthly row in Annexure E Table 2 (Current FY Monthly Disposal Trend). */
export interface ComplaintMonthlyTrendRow {
  srNo: number;
  month: string;
  carriedForward: number;
  received: number;
  resolved: number;
  pending: number;
}

/** Single financial-year row in Annexure E Table 3 (Annual Disposal Trend). */
export interface ComplaintAnnualTrendRow {
  srNo: number;
  year: string;
  carriedForward: number;
  received: number;
  resolved: number;
  pending: number;
}

/** Mandatory Annexure E table footnotes (`*`, `#`, `^`). */
export interface ComplaintsFootnotes {
  resolvedNote: string;
  pendingNote: string;
  avgTimeNote: string;
}

/** Complete SEBI Annexure E monthly complaints disclosure dataset. */
export interface ComplaintsDataset {
  asOfMonthLabel: string;
  lastUpdatedDate: string;
  /** Strictly the 3 official Annexure E complaint source rows. */
  currentMonthRows: [ComplaintSourceRow, ComplaintSourceRow, ComplaintSourceRow];
  impersonationComplaintsCount: number;
  impersonationLabel: string;
  footnotes: ComplaintsFootnotes;
  fyLabel: string;
  fyMonthlyTrend: ComplaintMonthlyTrendRow[];
  annualTrend: ComplaintAnnualTrendRow[];
}

/** Semantic HTML section block for statutory documents (Annexure D, MITC, disclosures). */
export interface StatutorySection {
  id: string;
  heading: string;
  paragraphs?: string[];
  items?: string[];
  note?: string;
}

/** Structured statutory document carrying an explicit source/verification notice. */
export interface StatutoryDocument {
  title: string;
  sourceNotice: string;
  sections: StatutorySection[];
}

/** Central registry of verbatim SEBI disclaimers and structured regulatory texts. */
export interface SebiStaticTexts {
  verbatimNoGuaranteeDisclaimer: string;
  standardMarketRiskWarning: string;
  feeAndRefundPolicyPoints: string[];
  investorCharter: StatutoryDocument;
  mitc: StatutoryDocument;
  conflictOfInterestClauses: StatutorySection[];
  termsOfUse: StatutoryDocument;
  privacyPolicy: StatutoryDocument;
}
