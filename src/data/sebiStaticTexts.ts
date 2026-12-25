/**
 * WARNING: DO NOT PARAPHRASE, SHORTEN, OR REWRITE VERBATIM SEBI LEGAL COPY.
 *
 * `verbatimNoGuaranteeDisclaimer` and `standardMarketRiskWarning` must remain
 * character-for-character identical to SEBI-mandated wording. Before deploying
 * any paying client site (`isDemoMode: false`), verify Annexure D (Investor
 * Charter) and Annexure B (MITC) verbatim against the latest SEBI Master
 * Circular for Research Analysts.
 */

import type { SebiStaticTexts } from "@/types/config";

export const sebiStaticTexts: SebiStaticTexts = {
  /**
   * Exact character-for-character text mandated by SEBI Master Circular
   * Paragraph 11.2(iii). NEVER edit or abbreviate.
   */
  verbatimNoGuaranteeDisclaimer:
    "Registration granted by SEBI and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.",

  /** Standard securities market risk warning. */
  standardMarketRiskWarning:
    "Investment in securities market are subject to market risks. Read all the related documents carefully before investing.",

  /** Mandatory fee, refund, and onboarding rules surfaced on `/pricing`. */
  feeAndRefundPolicyPoints: [
    "Maximum fee cap of Rs. 1,51,000 per annum per family for Individual and HUF clients (excluding statutory levies such as GST). Fee limits do not apply to non-individual clients or accredited investors as permitted by SEBI.",
    "Advance fee collection is capped at a maximum of 1 year (12 months) at any time.",
    "In the event of premature termination of research services by either party, a proportionate refund of fees for the unexpired period will be provided with zero breakage fee.",
    "Cash payments are not accepted under any circumstances. Mandatory KRA-verified KYC and verifiable client consent to the Most Important Terms and Conditions (MITC) are completed prior to fee collection.",
  ],

  /** SEBI Annexure D — Investor Charter structure for semantic HTML rendering. */
  investorCharter: {
    title: "Investor Charter for Research Analysts (Annexure D)",
    sourceNotice:
      "Demo Template Notice: In client production deployments (isDemoMode: false), exact verbatim text from Annexure D of the current SEBI Master Circular for Research Analysts (February 6, 2026) is maintained in this module.",
    sections: [
      {
        id: "vision-mission",
        heading: "A. Vision and Mission Statements for Investors",
        paragraphs: [
          "Vision: Invest with knowledge and safety.",
          "Mission: Every investor should be able to invest in right investment products based on their needs, manage and monitor them to meet their goals, access reports, and enjoy financial wellness.",
        ],
      },
      {
        id: "business-transacted",
        heading:
          "B. Details of Business Transacted by the Research Analyst with Respect to the Investors",
        items: [
          "Publish research reports based on the research activities of the Research Analyst.",
          "Provide an independent, unbiased view on securities.",
          "Offer unbiased research views with disclosed financial interests in recommended securities.",
          "Provide research views based on analysis of publicly available information and known observations.",
          "Conduct annual compliance audits as required under applicable SEBI regulations.",
          "Ensure all advertisements and public communications adhere to the SEBI advertisement code.",
          "Maintain records of client interactions, disclosures, and research reports for the prescribed retention period.",
        ],
      },
      {
        id: "services-provided",
        heading:
          "C. Details of Services Provided to Investors (No Indicative Timelines)",
        items: [
          "Onboarding of clients with completion of KRA-verified KYC and sharing of the Most Important Terms and Conditions (MITC) for verifiable consent.",
          "Distribution of general research reports and research communications to subscribers without discrimination.",
          "Disclosure of all material information, conflicts of interest, and compensation details in research reports.",
          "Maintenance of confidentiality of research reports until they are made available in the public domain or distributed to clients.",
          "Timely redressal of investor grievances and publication of monthly complaint disposal data.",
        ],
      },
      {
        id: "grievance-redressal",
        heading:
          "D. Details of Grievance Redressal Mechanism and How to Access It",
        paragraphs: [
          "In case of any grievance or complaint, an investor should first approach the Research Analyst directly through the published contact details and Escalation Matrix. The Research Analyst shall endeavor to resolve investor grievances within 21 calendar days from receipt.",
          "If the grievance is not resolved satisfactorily within the stipulated timeline, the investor may lodge a complaint on SEBI's SCORES 2.0 portal (https://scores.sebi.gov.in) or download the SCORES mobile application.",
          "If the investor remains dissatisfied with the outcome on SCORES 2.0, online conciliation and arbitration can be initiated through the SMART ODR portal (https://smartodr.in).",
          "Physical complaints may also be addressed to the Office of Investor Assistance and Education, Securities and Exchange Board of India (SEBI), SEBI Bhavan, Bandra Kurla Complex, Mumbai - 400051.",
        ],
      },
      {
        id: "investor-responsibilities-dos",
        heading: "E. Responsibilities of Investors — Do's",
        items: [
          "Always deal with a SEBI-registered Research Analyst. Check registration details and status on the official SEBI website.",
          "Verify payment channels, @valid UPI IDs, and bank account details using SEBI Check before transferring any fee.",
          "Ensure KYC is completed and read the MITC, disclosures, and disclaimer carefully before providing consent or paying fees.",
          "Pay fees strictly through traceable banking channels, @valid UPI, or CeFCoM, and retain payment receipts.",
          "Check the monthly complaints data, escalation matrix, and annual audit status published on the Research Analyst's website.",
          "Ask questions about any disclosed conflicts of interest and review key risk factors in research reports before making independent decisions.",
        ],
      },
      {
        id: "investor-responsibilities-donts",
        heading: "F. Responsibilities of Investors — Don'ts",
        items: [
          "Do not provide cash payments or transfer funds to personal UPI handles or unverified third-party bank accounts.",
          "Do not share demat account numbers, trading passwords, OTPs, or login credentials with any Research Analyst or representative.",
          "Do not fall for promises of assured, guaranteed, or fixed returns on securities market investments.",
          "Do not rely on unverified social media groups, tipsters, or channels impersonating a SEBI-registered Research Analyst.",
          "Do not act on research without reading accompanying statutory disclosures, ratings rationale, and risk warnings.",
        ],
      },
    ],
  },

  /** SEBI Annexure B — Most Important Terms and Conditions (MITC). */
  mitc: {
    title: "Most Important Terms and Conditions (MITC — Annexure B)",
    sourceNotice:
      "Demo Template Notice: In client production deployments (isDemoMode: false), verify and maintain exact verbatim MITC wording from Annexure B of the current SEBI Master Circular for Research Analysts prior to collecting client consent.",
    sections: [
      {
        id: "mitc-scope",
        heading: "1. Scope of Services (No Trade Execution or Personalized Advice)",
        paragraphs: [
          "The Research Analyst provides general, non-personalized securities research reports and views strictly under SEBI (Research Analysts) Regulations. The Research Analyst does not execute trades on behalf of clients, does not manage client funds or portfolios, and does not provide individualized financial planning or personalized investment advice (which fall under Investment Adviser regulations).",
          "All buy, sell, or hold decisions remain solely the independent responsibility of the client.",
        ],
      },
      {
        id: "mitc-fees-refunds",
        heading: "2. Fee Limits, Payment Modes, and Refund Terms",
        items: [
          "Fees charged to Individual and HUF clients shall not exceed Rs. 1,51,000 per annum per family (excluding statutory levies such as GST).",
          "Advance fees shall not be collected for more than one year (12 months) at a time.",
          "Payments are accepted strictly via authorized banking channels, verified @valid UPI IDs, or CeFCoM. Cash payments are prohibited.",
          "Upon premature termination of services, proportionate fees for the unexpired subscription period will be refunded without any breakage fee.",
        ],
      },
      {
        id: "mitc-kyc-consent",
        heading: "3. KYC Verification, Consent, and Risk Acknowledgment",
        paragraphs: [
          "Onboarding requires completion of applicable KRA-verified KYC checks and verifiable acceptance of these MITC before any subscription fee is collected. Registration granted by SEBI and certification from NISM do not guarantee performance or assure returns; all securities investments carry market risk.",
        ],
      },
      {
        id: "mitc-conflicts-disclosures",
        heading: "4. Conflict of Interest and AI-Usage Disclosures",
        paragraphs: [
          "Material conflicts of interest, financial interests, actual/beneficial ownership disclosures, and any use of software or AI tools in research workflows (Regulations 19(vii) and 24(7)) are disclosed transparently in research reports and on the Disclosures page of this website.",
        ],
      },
      {
        id: "mitc-grievance-escalation",
        heading: "5. Grievance Redressal and Escalation",
        paragraphs: [
          "Clients may raise grievances directly via the published Escalation Matrix (target resolution within 21 calendar days). Unresolved grievances may be escalated to SEBI SCORES 2.0 (https://scores.sebi.gov.in) and thereafter to SMART ODR (https://smartodr.in) for online conciliation or arbitration.",
        ],
      },
    ],
  },

  /** Factual conflict-of-interest and independence disclosures for `/disclosures`. */
  conflictOfInterestClauses: [
    {
      id: "coi-no-assured-returns",
      heading: "No Assured or Guaranteed Returns",
      paragraphs: [
        "No research report, communication, or fee-bearing plan promises fixed, assured, or guaranteed returns, capital protection, or target accuracy rates. Securities market investments remain subject to market volatility and potential loss of principal.",
      ],
    },
    {
      id: "coi-no-execution-demat",
      heading: "No Trade Execution or Demat Account Access",
      paragraphs: [
        "The Research Analyst does not accept client funds for investment, does not manage portfolios, does not operate power-of-attorney accounts, and never requests demat passwords, trading credentials, or OTPs.",
      ],
    },
    {
      id: "coi-ownership-holdings",
      heading: "Ownership and Financial Interest Disclosures",
      paragraphs: [
        "Any actual or beneficial ownership of 1% or more in a covered company, material financial interest, or prior compensation received from a subject company or its associates (where applicable) by the Research Analyst or relatives is explicitly disclosed in each published research report in compliance with SEBI regulations.",
      ],
    },
    {
      id: "coi-research-independence",
      heading: "Independence of Research Views",
      paragraphs: [
        "Published views are prepared independently from publicly available filings, disclosures, and data. The Research Analyst does not receive remuneration from covered issuers for issuing favorable views, and research notes are distributed uniformly to eligible subscribers without selective advance sharing.",
      ],
    },
    {
      id: "coi-client-level-segregation",
      heading: "Client-Level Segregation of Research & Distribution",
      paragraphs: [
        "In compliance with SEBI (Research Analysts) Regulations, client-level segregation is maintained between research services and any distribution activities. Neither the Research Analyst nor any group/family entity provides distribution services to research clients, nor receives distribution fees or commissions from clients receiving Research Analyst services.",
      ],
    },
  ],

  /** Original template Terms of Use aligned with SEBI RA scope and MITC rules. */
  termsOfUse: {
    title: "Terms of Use",
    sourceNotice:
      "Demo Template Notice: Review and finalize these general website Terms of Use with qualified legal counsel prior to live client deployment (isDemoMode: false). These terms operate alongside — and never override — the SEBI-mandated MITC (Annexure B).",
    sections: [
      {
        id: "terms-scope",
        heading: "1. Informational Scope & Regulatory Boundary",
        paragraphs: [
          "This website publishes regulatory disclosures, educational summaries of research methodology, and subscription particulars for a SEBI-registered Research Analyst (INH). Content on this public website is provided for general informational purposes and does not constitute personalized investment advice, portfolio management, or a solicitation to buy, sell, or hold any security.",
        ],
      },
      {
        id: "terms-onboarding",
        heading: "2. Onboarding, KYC, and MITC Prerequisite",
        paragraphs: [
          "Access to paid research reports begins only after applicable KRA-verified KYC is completed and verifiable client consent to the Most Important Terms and Conditions (MITC — Annexure B) is recorded. Submitting an inquiry or onboarding request on this website creates no binding advisory contract and collects no fee.",
        ],
      },
      {
        id: "terms-fees-refunds",
        heading: "3. Fees, Authorized Payment Modes & Refunds",
        items: [
          "Published subscription fees are capped at Rs. 1,51,000 per annum per family for Individual and HUF clients (excluding statutory levies such as GST), with advance collection capped at 12 months.",
          "Payments are accepted solely via traceable banking channels, verified @valid UPI handles, or CeFCoM. Cash payments and personal UPI handles are prohibited.",
          "In the event of premature termination by either party, fees for the unexpired subscription period are refunded on a proportionate basis with zero breakage fee.",
        ],
      },
      {
        id: "terms-intellectual-property",
        heading: "4. Research Redistribution & Accuracy Boundaries",
        paragraphs: [
          "Subscribed research notes are intended solely for the active subscriber and may not be republished, resold, or redistributed without prior written permission. Analyses rely on publicly available filings and disclosures believed to be reliable, but completeness or future market outcomes are never guaranteed.",
        ],
      },
      {
        id: "terms-grievance-jurisdiction",
        heading: "5. Grievance Redressal & Governing Law",
        paragraphs: [
          "Any dispute or grievance should first be directed to the Compliance Officer listed in the official 5-row Escalation Matrix (21-calendar-day resolution commitment), followed by SEBI SCORES 2.0 and SMART ODR where applicable. These terms are governed by the laws of India and applicable SEBI regulations.",
        ],
      },
      {
        id: "terms-ai-tools",
        heading: "6. AI Tool Usage & Data Confidentiality",
        paragraphs: [
          "Use of software or artificial intelligence tools in clerical research workflows, human-analyst accountability, data security, and client confidentiality are governed by Regulations 19(vii) and 24(7) of the SEBI (Research Analysts) Regulations. See the full AI-Usage Disclosure on the Disclosures page (/disclosures#ai-disclosure); client personal or KRA KYC data is never submitted to public AI models.",
        ],
      },
    ],
  },

  /** Original privacy-first Privacy Policy aligned with zero third-party ad trackers. */
  privacyPolicy: {
    title: "Privacy Policy",
    sourceNotice:
      "Demo Template Notice: Confirm retention schedules, KYC vendor disclosures, and governing Grievance Officer details with legal counsel before flipping isDemoMode to false.",
    sections: [
      {
        id: "privacy-collection",
        heading: "1. Information Collected",
        paragraphs: [
          "This public template website operates without third-party advertising pixels, behavioral remarketing cookies, or cross-site trackers. Information is collected only when a visitor voluntarily submits an onboarding inquiry or accessibility barrier report (such as name, email, phone number, selected plan, optional assisted-callback request, and accessibility format preferences).",
          "In Demo Mode (isDemoMode: true), form submissions are processed purely inside your browser for preview purposes and are neither transmitted to nor stored on any server.",
        ],
      },
      {
        id: "privacy-purpose",
        heading: "2. Purpose & Use of Information",
        items: [
          "Responding to onboarding inquiries and coordinating mandatory SEBI KYC and verifiable MITC consent workflows.",
          "Providing requested accessible communication formats or assisted callbacks for Persons with Disabilities (PwDs).",
          "Maintaining statutory compliance records, subscriber communications, and grievance redressal logs as required under SEBI (Research Analysts) Regulations.",
        ],
      },
      {
        id: "privacy-sharing",
        heading: "3. Data Sharing & Security Safeguards",
        paragraphs: [
          "Personal or KYC information is never sold or rented to third parties and is never submitted to public AI models. In live deployments, data may be shared strictly with regulated KYC agencies, payment intermediaries (e.g., CeFCoM or authorized banks), statutory auditors, or regulatory authorities such as SEBI/RAASB when required by law.",
        ],
      },
      {
        id: "privacy-retention",
        heading: "4. Retention & Investor Rights",
        paragraphs: [
          "Statutory onboarding, KYC, research, and complaint records are retained for the minimum period prescribed under SEBI regulations (currently five years or longer if required by an ongoing inspection or dispute). Visitors may request correction of contact details or clarification on stored records by emailing the Compliance Officer or Accessibility Nodal Officer listed on this website.",
        ],
      },
      {
        id: "privacy-updates",
        heading: "5. External Links & Policy Updates",
        paragraphs: [
          "External regulatory links (including SEBI SCORES 2.0, SMART ODR, and SEBI Check) are governed by their respective portals' privacy terms. Material updates to this policy will be published directly on this page.",
        ],
      },
    ],
  },
};
