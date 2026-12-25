export type SiteLanguage = "en" | "hi";

export type PageHeaderKey =
  | "pricing"
  | "investorCharter"
  | "complaintsData"
  | "grievanceRedressal"
  | "disclosures"
  | "accessibility"
  | "contact"
  | "research"
  | "terms"
  | "privacyPolicy";

export type PrintLabelKey = "default" | "briefIndex" | "briefPdf";

export interface SiteTranslationDictionary {
  skipToMain: string;
  opensInNewTab: string;
  demoBannerText: string;
  precedenceNotice: string;
  disclaimers: {
    noGuaranteeLabel: string;
    noGuaranteeText: string;
    riskWarningLabel: string;
    riskWarningText: string;
  };
  nav: {
    ariaLabel: string;
    mobileAriaLabel: string;
    openMenu: string;
    closeMenu: string;
    home: string;
    pricing: string;
    research: string;
    charter: string;
    complaints: string;
    grievance: string;
    disclosures: string;
    contact: string;
    languageLabel: string;
  };
  printLabels: Record<PrintLabelKey, string>;
  a11yDock: {
    displayBtn: string;
    displayAriaLabel: string;
    panelTitle: string;
    closeAria: string;
    textSize: string;
    decreaseAria: string;
    resetTextAria: string;
    increaseAria: string;
    contrastLabel: string;
    highContrastMode: string;
    active: string;
    off: string;
    resetAll: string;
    statementLink: string;
    inlineEyebrow: string;
    inlineTitle: string;
    inlineIntro: string;
    languageHeading: string;
  };
  footer: {
    registeredName: string;
    partTimeBadge: string;
    sebiRegNo: string;
    bseEnlistmentNo: string;
    complianceOfficer: string;
    phone: string;
    email: string;
    hours: string;
    servicesHeading: string;
    complianceHeading: string;
    legalHeading: string;
    links: {
      home: string;
      plansFees: string;
      researchBriefs: string;
      onboardingRequest: string;
      contactUs: string;
      investorCharter: string;
      complaintsData: string;
      grievanceRedressal: string;
      disclosuresAudit: string;
      accessibilityStatement: string;
      termsOfUse: string;
      privacyPolicy: string;
      sebiCheck: string;
      sebiRegister: string;
      bseRaasb: string;
      contactShort: string;
      disclosuresShort: string;
      termsShort: string;
      privacyShort: string;
    };
    rightsReserved: string;
    validityLabel: string;
  };
  pageHeaders: Record<
    PageHeaderKey,
    { eyebrow: string; title: string; description: string }
  >;
  home: {
    hero: {
      roleLabel: string;
      h1Prefix: string;
      h1Em: string;
      h1Suffix: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      trustBse: string;
      trustFeeCapSuffix: string;
      trustUpi: string;
      dossierTitle: string;
      principalAnalyst: string;
      registeredName: string;
      tradeName: string;
      sebiRegNo: string;
      registrationType: string;
      partTimeRa: string;
      validity: string;
      bseEnlistment: string;
      copy: string;
      copied: string;
      verifySebiCheck: string;
      verifyChannels: string;
      officialContact: string;
    };
    practice: {
      eyebrow: string;
      heading: string;
      portraitSlot: string;
      certification: string;
      registration: string;
      focus: string;
      steps: readonly { index: string; title: string; description: string }[];
      inScopeHeading: string;
      inScopeItems: readonly string[];
      outsideScopeHeading: string;
      outsideScopeItems: readonly string[];
    };
    sampleReport: {
      eyebrow: string;
      heading: string;
      badge: string;
      sampleCompany: string;
      sectorLine: string;
      footerNote: string;
      exploreBriefs: string;
      tabCover: string;
      tabAppendix: string;
      tabListAria: string;
      metaFormatLabel: string;
      metaFormatValue: string;
      metaHorizonLabel: string;
      metaHorizonValue: string;
      metaDissemLabel: string;
      metaDissemValue: string;
      workflowAria: string;
      stages: readonly { step: string; label: string; detail: string }[];
      anatomy: readonly { label: string; title: string; detail: string }[];
      appendixIntro: string;
      appendixItems: readonly {
        index: string;
        field: string;
        title: string;
        detail: string;
      }[];
    };
    faq: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      readDisclosures: string;
      viewMatrix: string;
      items: Record<string, { question: string; answer: string }>;
    };
    redressal: {
      heading: string;
      matrixLink: string;
      complaintsLink: string;
    };
  };
  pricing: {
    cadenceSuffix: Record<"Quarterly" | "Half-Yearly" | "Annual", string>;
    cadenceLabel: Record<"Quarterly" | "Half-Yearly" | "Annual", string>;
    suitableFor: string;
    deliveryMode: string;
    deliverablesHeading: string;
    requestOnboarding: string;
    beginOnboardingTitle: string;
    beginOnboardingBody: string;
    openOnboardingForm: string;
    calculatorHeading: string;
    calculatorIntro: string;
    calc: {
      selectPlan: string;
      terminationLabel: string;
      dayWord: string;
      ofWord: string;
      presetDay0: string;
      preset30Days: string;
      presetMidTerm: string;
      presetsLabel: string;
      leftHeading: string;
      baseFeeLabel: string;
      gstLabel: string;
      totalPayableLabel: string;
      capVerificationTitle: string;
      withinCap: string;
      exceedsCap: string;
      annualizedBaseLabel: string;
      statutoryCapLabel: string;
      capUtilizedLabel: string;
      rightHeading: string;
      periodBreakdownLabel: string;
      daysUsedSuffix: string;
      daysRemainingSuffix: string;
      breakageLabel: string;
      zeroBreakageNote: string;
      refundLabel: string;
      footnoteSuffix: string;
    };
    modal: {
      title: string;
      subtitle: string;
      closeAria: string;
      demoRecorded: string;
      liveRecorded: string;
      thankYou: string;
      demoBody: string;
      liveBody: string;
      selectedPlan: string;
      disabilityStatus: string;
      assistedCallback: string;
      requested: string;
      notRequested: string;
      doneClose: string;
      reviewPrefix: string;
      fieldSingle: string;
      fieldPlural: string;
      fullName: string;
      email: string;
      mobile: string;
      mobileHint: string;
      researchPlan: string;
      disabilityLabel: string;
      selectOption: string;
      disabilityHint: string;
      callbackLabel: string;
      mitcPrefix: string;
      mitcLink: string;
      mitcSuffix: string;
      requiredTag: string;
      cancel: string;
      submit: string;
      disabilityOptions: readonly string[];
      errors: {
        fullName: string;
        email: string;
        mobile: string;
        selectedPlanId: string;
        disabilityStatus: string;
        mitcAccepted: string;
      };
    };
    upi: {
      badge: string;
      heading: string;
      verifiedUpiLabel: string;
      demoPlaceholderSuffix: string;
      copy: string;
      copied: string;
      accountName: string;
      bankName: string;
      accountNumber: string;
      ifscCode: string;
      verifySebiCheck: string;
      qrGuideDemo: string;
      qrGuideLive: string;
      qrNoteDemo: string;
      qrNoteLive: string;
      prohibitionNote: string;
    };
  };
  contact: {
    verifier: {
      eyebrow: string;
      heading: string;
      intro: string;
      inputLabel: string;
      verifyBtn: string;
      clearBtn: string;
      hint: string;
      emptyError: string;
      quickTestLabel: string;
      chipUpi: string;
      chipEmail: string;
      chipTelegram: string;
      verifiedBadge: string;
      canonicalLabel: string;
      matchedQueryLabel: string;
      rolesLabel: string;
      crossCheckPrefix: string;
      crossCheckMiddle: string;
      unrecognizedBadge: string;
      unrecognizedSuffix: string;
      verifySebiCheck: string;
      reportHandle: string;
    };
    form: {
      fullName: string;
      email: string;
      mobile: string;
      mobileHint: string;
      category: string;
      selectCategory: string;
      message: string;
      messageHint: string;
      requiredTag: string;
      submit: string;
      reviewPrefix: string;
      fieldSingle: string;
      fieldPlural: string;
      categories: readonly string[];
      errors: {
        fullName: string;
        email: string;
        mobile: string;
        category: string;
        message: string;
      };
      confirmedBadgeDemo: string;
      confirmedBadgeLive: string;
      thankYou: string;
      demoSuccessBody: string;
      liveSuccessBody: string;
      sendAnother: string;
      submittedCategory: string;
      submittedEmail: string;
    };
  };
  research: {
    allBriefs: string;
    categories: Record<
      "Financial Forensics" | "Governance Framework" | "Sector Methodology",
      string
    >;
    showingPrefix: string;
    ofWord: string;
    briefsSuffix: string;
    emptyState: string;
    readBrief: string;
    backToAll: string;
    docCode: string;
    published: string;
    readingTime: string;
    classification: string;
    educationalOnly: string;
    keyTakeaways: string;
    analystChecklist: string;
    disclosureHeading: string;
    readDisclosures: string;
    prevBrief: string;
    nextBrief: string;
  };
  notFound: {
    codeLabel: string;
    title: string;
    description: string;
    homeCta: string;
    researchCta: string;
    verifierCta: string;
    helpNote: string;
  };
}


export const enTranslations: SiteTranslationDictionary = {
  skipToMain: "Skip to main content",
  opensInNewTab: " (opens in a new tab)",
  demoBannerText:
    "DEMO TEMPLATE — Illustrative placeholder only. Not an actual SEBI-Registered Research Analyst.",
  precedenceNotice:
    "English interface active. All statutory texts and methodology briefs below are presented in their canonical English version.",
  disclaimers: {
    noGuaranteeLabel: "Statutory Disclaimer: ",
    noGuaranteeText:
      "Registration granted by SEBI and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.",
    riskWarningLabel: "Standard Risk Warning: ",
    riskWarningText:
      "Investment in securities market are subject to market risks. Read all the related documents carefully before investing.",
  },
  nav: {
    ariaLabel: "Primary navigation",
    mobileAriaLabel: "Mobile navigation",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    home: "Home",
    pricing: "Plans",
    research: "Research",
    charter: "Charter",
    complaints: "Complaints",
    grievance: "Grievance",
    disclosures: "Disclosures",
    contact: "Contact",
    languageLabel: "Language",
  },
  printLabels: {
    default: "Print / Save Clean Copy",
    briefIndex: "Print / Save Index",
    briefPdf: "Print / Save PDF",
  },
  a11yDock: {
    displayBtn: "Display",
    displayAriaLabel: "Display and accessibility preferences",
    panelTitle: "Display Preferences",
    closeAria: "Close display preferences",
    textSize: "Text Size",
    decreaseAria: "Decrease text size",
    resetTextAria: "Reset text size to 100%",
    increaseAria: "Increase text size",
    contrastLabel: "Contrast",
    highContrastMode: "High-Contrast Mode",
    active: "Active",
    off: "Off",
    resetAll: "Reset to Defaults",
    statementLink: "Accessibility Statement",
    inlineEyebrow: "IS 17802 Utility",
    inlineTitle: "Display & Reading Preferences",
    inlineIntro:
      "Adjust root text size or enable high-contrast presentation. Preferences are stored locally in your browser and synchronized with the Aa · Display control on every page.",
    languageHeading: "Language / भाषा",
  },
  footer: {
    registeredName: "Registered Name: ",
    partTimeBadge: "Part-Time Research Analyst",
    sebiRegNo: "SEBI Reg. No.: ",
    bseEnlistmentNo: "BSE Enlistment No.: ",
    complianceOfficer: "Compliance Officer: ",
    phone: "Phone: ",
    email: "Email: ",
    hours: "Hours: ",
    servicesHeading: "Services",
    complianceHeading: "Regulatory Compliance",
    legalHeading: "Legal & Accessibility",
    links: {
      home: "Home",
      plansFees: "Research Plans & Fees",
      researchBriefs: "Research Briefs",
      onboardingRequest: "Onboarding Request",
      contactUs: "Contact Us",
      investorCharter: "Investor Charter",
      complaintsData: "Monthly Complaints Data",
      grievanceRedressal: "Grievance Redressal",
      disclosuresAudit: "Disclosures & Audit Status",
      accessibilityStatement: "Accessibility Statement",
      termsOfUse: "Terms of Use",
      privacyPolicy: "Privacy Policy",
      sebiCheck: "SEBI Check Verification",
      sebiRegister: "SEBI Intermediary Register",
      bseRaasb: "BSE (RAASB) Directory",
      contactShort: "Contact",
      disclosuresShort: "Disclosures",
      termsShort: "Terms",
      privacyShort: "Privacy",
    },
    rightsReserved: "All rights reserved.",
    validityLabel: "Registration Validity: ",
  },
  pageHeaders: {
    pricing: {
      eyebrow: "Research Services & Fee Transparency",
      title: "Research Plans, Fee Rules & Payment Verification",
      description:
        "Transparent fixed fees and @valid UPI verification for general equity research subscriptions.",
    },
    investorCharter: {
      eyebrow: "SEBI Annexure D",
      title: "Investor Charter for Research Analysts (Annexure D)",
      description:
        "Investor Charter published pursuant to the SEBI Master Circular for Research Analysts.",
    },
    complaintsData: {
      eyebrow: "SEBI Annexure E",
      title: "Investor Complaints Data",
      description:
        "Monthly and annual Annexure E complaints disclosures, updated by the 7th of every succeeding month.",
    },
    grievanceRedressal: {
      eyebrow: "Investor Grievance Redressal",
      title: "Grievance Redressal & Escalation Matrix",
      description:
        "Direct 21-day grievance resolution, SEBI escalation portals, and the 5-row matrix.",
    },
    disclosures: {
      eyebrow: "Regulatory Transparency",
      title: "Disclosures, MITC & Annual Audit Status",
      description:
        "Statutory disclaimers, conflict framework, AI disclosure, MITC, and compliance audit status.",
    },
    accessibility: {
      eyebrow: "WCAG 2.1 AA · GIGW · IS 17802",
      title: "Digital Accessibility Statement",
      description:
        "WCAG 2.1 AA, GIGW, and IS 17802 commitment and Nodal Officer support.",
    },
    contact: {
      eyebrow: "Official Contact Directory",
      title: "Contact & Official Channels",
      description:
        "Registered office details, designated statutory officers, and general inquiry desk.",
    },
    research: {
      eyebrow: "Public Methodology Archive",
      title: "Public Research & Methodology Briefs",
      description:
        "Non-advisory educational notes documenting our balance-sheet forensics, corporate governance, and capital-goods cycle frameworks.",
    },
    terms: {
      eyebrow: "Website Policy",
      title: "Terms of Use",
      description:
        "Non-advisory conditions governing access to this website and public disclosures.",
    },
    privacyPolicy: {
      eyebrow: "Website Policy",
      title: "Privacy Policy",
      description:
        "Data handling, retention, and grievance-contact disclosures for visitors and prospective clients.",
    },
  },
  home: {
    hero: {
      roleLabel: "SEBI-Registered Research Analyst",
      h1Prefix: "Independent equity research, built on ",
      h1Em: "verifiable",
      h1Suffix: " discipline.",
      subtitle:
        "General Indian equity research grounded in public filings, clear risks, and transparent disclosures.",
      primaryCta: "View Research Plans",
      secondaryCta: "Read Investor Charter",
      trustBse: "BSE Enlisted",
      trustFeeCapSuffix: "/yr Fee Cap",
      trustUpi: "@valid UPI Only",
      dossierTitle: "SEBI Registration & Analyst Particulars",
      principalAnalyst: "Principal Analyst",
      registeredName: "Registered Name",
      tradeName: "Trade Name",
      sebiRegNo: "SEBI Registration No.",
      registrationType: "Registration Type",
      partTimeRa: "Part-Time Research Analyst",
      validity: "Validity",
      bseEnlistment: "BSE (RAASB) Enlistment No.",
      copy: "Copy",
      copied: "Copied",
      verifySebiCheck: "Verify via SEBI Check",
      verifyChannels: "Verify Official Channels",
      officialContact: "Official Contact",
    },
    practice: {
      eyebrow: "Research Practice",
      heading: "Principal Analyst & Practice",
      portraitSlot: "Portrait Slot",
      certification: "Certification",
      registration: "Registration",
      focus: "Focus",
      steps: [
        {
          index: "01",
          title: "Fundamental Analysis",
          description:
            "Bottom-up review of audited filings, annual reports, industry structure, and governance records.",
        },
        {
          index: "02",
          title: "Risk-First Rationale",
          description:
            "Every report states key assumptions, valuation framework, and material downside risks upfront.",
        },
        {
          index: "03",
          title: "Equal & Transparent Governance",
          description:
            "Published research reaches all active subscribers uniformly alongside conflict disclosures and audit trails.",
        },
      ],
      inScopeHeading: "In Scope (SEBI RA)",
      inScopeItems: [
        "Written equity research from public filings.",
        "Documented rationale and material risk factors.",
        "Published fee caps, complaints, and disclosures.",
        "Equal dissemination after KRA-verified KYC and MITC.",
      ],
      outsideScopeHeading: "Outside Scope (Never Provided)",
      outsideScopeItems: [
        "No guaranteed returns or accuracy claims.",
        "No personalized investment advice or PMS.",
        "No trade execution or broker credentials.",
        "No cash payments or personal UPI.",
      ],
    },
    sampleReport: {
      eyebrow: "Report Anatomy",
      heading: "Illustrative Research Report Format",
      badge: "Illustrative Format — Not a Recommendation",
      sampleCompany: "Sample Industrial Components Ltd. (Fictional)",
      sectorLine: "Capital Goods · Coverage Format",
      footerNote:
        "Structural preview only — not a buy, sell, or hold recommendation.",
      exploreBriefs: "Explore Public Methodology Briefs",
      tabCover: "Research Note Cover",
      tabAppendix: "Reg. 19 Disclosure Appendix",
      tabListAria: "Research report specimen views",
      metaFormatLabel: "Format",
      metaFormatValue: "Fundamental Equity Note",
      metaHorizonLabel: "Horizon",
      metaHorizonValue: "Multi-Year",
      metaDissemLabel: "Dissemination",
      metaDissemValue: "Simultaneous",
      workflowAria: "Four-stage research governance workflow",
      stages: [
        {
          step: "01",
          label: "Public Filings",
          detail: "Exchange & annual reports",
        },
        {
          step: "02",
          label: "Financial Review",
          detail: "Business & balance sheet",
        },
        {
          step: "03",
          label: "Risk & Conflict Check",
          detail: "Downside & disclosures",
        },
        {
          step: "04",
          label: "Equal Release",
          detail: "Uniform subscriber archive",
        },
      ],
      anatomy: [
        {
          label: "01",
          title: "Business Overview",
          detail:
            "Revenue drivers, segments, and industry structure from filings.",
        },
        {
          label: "02",
          title: "Fundamental Thesis",
          detail: "Capital allocation, balance sheet, and earnings quality.",
        },
        {
          label: "03",
          title: "Key Risk Factors",
          detail: "Cyclicality, margin sensitivity, and governance risks.",
        },
        {
          label: "04",
          title: "SEBI Disclosures",
          detail:
            "Conflict status, independence, and standard risk warnings.",
        },
      ],
      appendixIntro:
        "Standard statutory appendix attached to each published research note under SEBI (Research Analysts) Regulations — structural fields only.",
      appendixItems: [
        {
          index: "01",
          field: "Reg. 19(i)(a)",
          title: "Financial Interest Status",
          detail:
            "States whether the Research Analyst, entity, or relatives hold any financial interest in the subject company and the nature of that interest.",
        },
        {
          index: "02",
          field: "Reg. 19(i)(b)",
          title: "Ownership >= 1% Check",
          detail:
            "Discloses whether actual or beneficial ownership of 1% or more of the subject company's securities existed at the end of the preceding month.",
        },
        {
          index: "03",
          field: "Reg. 19(ii)–(iii)",
          title: "Compensation & Subject-Company Independence",
          detail:
            "Confirms receipt or non-receipt of compensation from the subject company for research, investment banking, or brokerage services in the past 12 months.",
        },
        {
          index: "04",
          field: "Reg. 20 Attestation",
          title: "Analyst Certification",
          detail:
            "Records the signed analyst declaration that views reflect independent judgment from public filings and are not influenced by subject-company compensation.",
        },
      ],
    },
    faq: {
      eyebrow: "Pre-Subscription Notes",
      heading: "Frequently Asked Questions",
      subtitle: "Key answers on scope, verification, fees, and refunds.",
      readDisclosures: "Read Disclosures & MITC",
      viewMatrix: "View 5-Row Escalation Matrix",
      items: {},
    },
    redressal: {
      heading: "Investor Grievance & Regulatory Portals",
      matrixLink: "Grievance Escalation Matrix",
      complaintsLink: "Monthly Complaints Data",
    },
  },
  pricing: {
    cadenceSuffix: {
      Quarterly: "/ quarter",
      "Half-Yearly": "/ 6 months",
      Annual: "/ year",
    },
    cadenceLabel: {
      Quarterly: "Quarterly",
      "Half-Yearly": "Half-Yearly",
      Annual: "Annual",
    },
    suitableFor: "Suitable for: ",
    deliveryMode: "Delivery mode: ",
    deliverablesHeading: "Research Deliverables",
    requestOnboarding: "Request Onboarding",
    beginOnboardingTitle: "Begin Onboarding Request",
    beginOnboardingBody:
      "KRA-verified KYC and verifiable MITC consent are completed before any fee payment.",
    openOnboardingForm: "Open Onboarding Form",
    calculatorHeading: "Fee, 18% GST & Pro-Rata Refund Calculator",
    calculatorIntro:
      "Preview upfront subscription charges including statutory 18% GST, check annualized fee compliance against SEBI's annual cap, and model a zero-breakage proportionate refund on early exit.",
    calc: {
      selectPlan: "Select Research Plan",
      terminationLabel: "Illustrative Termination Day (Days Completed)",
      dayWord: "Day",
      ofWord: "of",
      presetDay0: "Day 0",
      preset30Days: "30 Days",
      presetMidTerm: "Mid-Term",
      presetsLabel: "Presets:",
      leftHeading: "Upfront Fee & Statutory Cap Check",
      baseFeeLabel: "Base Subscription Fee",
      gstLabel: "Statutory GST (18%)",
      totalPayableLabel: "Total Payable (@valid UPI / Banking Channel)",
      capVerificationTitle: "SEBI Statutory Cap Verification",
      withinCap: "Within SEBI Fee Cap",
      exceedsCap: "Exceeds SEBI Fee Cap",
      annualizedBaseLabel: "Annualized Base Fee",
      statutoryCapLabel: "Statutory Cap (excl. GST)",
      capUtilizedLabel: "Statutory Cap Utilized",
      rightHeading: "Proportionate Pro-Rata Refund Illustration",
      periodBreakdownLabel: "Period Breakdown",
      daysUsedSuffix: "days used",
      daysRemainingSuffix: "unexpired days remaining",
      breakageLabel: "Breakage / Cancellation Fee",
      zeroBreakageNote: "Zero breakage fee under SEBI RA norms",
      refundLabel: "Illustrative Pro-Rata Base Refund",
      footnoteSuffix:
        "family cap excludes statutory 18% GST, and any GST adjustment on early exit follows applicable GST credit-note regulations.",
    },
    modal: {
      title: "Onboarding Request",
      subtitle:
        "No payment is collected here. Mandatory KRA-verified KYC and verifiable MITC consent precede any fee remittance.",
      closeAria: "Close onboarding request dialog",
      demoRecorded: "Request Recorded (Demo Preview)",
      liveRecorded: "Request Recorded (Received)",
      thankYou: "Thank you,",
      demoBody:
        "DEMO TEMPLATE ONLY: No personal data has been transmitted, saved, or shared with any third party. In a live deployment, the onboarding team would contact you to complete KRA-verified KYC and verifiable MITC consent.",
      liveBody:
        "Your onboarding inquiry has been recorded. Our compliance team will reach out with KRA-verified KYC steps and verifiable MITC consent instructions before any fee collection.",
      selectedPlan: "Selected Plan",
      disabilityStatus: "Disability Status",
      assistedCallback: "Assisted Callback",
      requested: "Requested",
      notRequested: "Not requested",
      doneClose: "Done & Close",
      reviewPrefix: "Please review",
      fieldSingle: "field below:",
      fieldPlural: "fields below:",
      fullName: "Full Name",
      email: "Email Address",
      mobile: "Mobile Number",
      mobileHint: "10-digit Indian number (optional +91 prefix).",
      researchPlan: "Research Plan",
      disabilityLabel: "Disability Status",
      selectOption: "Select an option",
      disabilityHint:
        "Collected solely to provide accessible document formats and onboarding support in line with SEBI digital accessibility guidelines.",
      callbackLabel: "Request an assisted onboarding callback from our team.",
      mitcPrefix: "I confirm that I have reviewed the ",
      mitcLink: "Most Important Terms & Conditions (MITC)",
      mitcSuffix:
        " and understand that KRA-verified KYC and verifiable consent are mandatory before any fee collection.",
      requiredTag: "(Required)",
      cancel: "Cancel",
      submit: "Submit Onboarding Request",
      disabilityOptions: [
        "None",
        "Person with Disability (PwD) — prefer accessible format",
        "Prefer not to say",
      ],
      errors: {
        fullName: "Please enter your full name.",
        email: "Please enter a valid email address.",
        mobile:
          "Please enter a valid 10-digit Indian mobile number (optional +91 prefix).",
        selectedPlanId: "Please select a research plan.",
        disabilityStatus: "Please select your disability status option.",
        mitcAccepted:
          "Please confirm that you have reviewed the MITC before submitting.",
      },
    },
    upi: {
      badge: "@valid UPI Handle — Verify on SEBI Check",
      heading: "Verify Before You Pay — @valid UPI & Bank Particulars",
      verifiedUpiLabel: "Verified @valid UPI ID",
      demoPlaceholderSuffix: " (Demo Placeholder)",
      copy: "Copy",
      copied: "Copied",
      accountName: "Account Name",
      bankName: "Bank Name",
      accountNumber: "Account Number",
      ifscCode: "IFSC Code",
      verifySebiCheck: "Verify via SEBI Check",
      qrGuideDemo: "Illustrative @valid UPI QR Guide",
      qrGuideLive: "Official @valid UPI QR Code",
      qrNoteDemo:
        "Illustrative Demo QR Guide — Production client websites display the RA's bank-issued @valid UPI QR code here.",
      qrNoteLive:
        "Look for the green triangle with white thumbs-up symbol and confirm details on SEBI Check before approving any transfer.",
      prohibitionNote:
        "Personal or unverified UPI handles and cash payments are strictly prohibited.",
    },
  },
  contact: {
    verifier: {
      eyebrow: "Official Channel Verification",
      heading: "Verify an Official Channel or Detect Impersonation",
      intro:
        "Cross-check any UPI ID, telephone number, email address, website domain, or messaging handle against registered records before sharing information or paying fees.",
      inputLabel: "Paste a UPI ID, phone number, email, domain, or handle",
      verifyBtn: "Verify Channel",
      clearBtn: "Clear",
      hint: "Checked locally in your browser against published registration records — nothing you enter is stored or transmitted.",
      emptyError:
        "Enter a UPI ID, phone number, email address, website, or handle to verify.",
      quickTestLabel: "Quick Test:",
      chipUpi: "Sample Official UPI",
      chipEmail: "Sample Official Email",
      chipTelegram: "Sample Unverified Telegram",
      verifiedBadge: "Verified Official Channel",
      canonicalLabel: "Canonical Registered Value",
      matchedQueryLabel: "Matched Query",
      rolesLabel: "Registered roles: ",
      crossCheckPrefix: "Before transferring any fee, always cross-check ",
      crossCheckMiddle: " or bank details independently on ",
      unrecognizedBadge: "Unrecognized — Potential Impersonation",
      unrecognizedSuffix:
        "is not an official channel of this entity. Do not pay fees or share OTPs, passwords, or demat details through it.",
      verifySebiCheck: "Verify via SEBI Check",
      reportHandle: "Report Suspicious Handle",
    },
    form: {
      fullName: "Full Name",
      email: "Email Address",
      mobile: "Mobile Number",
      mobileHint: "10-digit Indian mobile number (optional +91 prefix).",
      category: "Inquiry Category",
      selectCategory: "Select a category",
      message: "Message",
      messageHint: "Minimum 10 characters. Do not share OTPs or demat details.",
      requiredTag: "(Required)",
      submit: "Submit Inquiry",
      reviewPrefix: "Please review",
      fieldSingle: "field below:",
      fieldPlural: "fields below:",
      categories: [
        "General Information",
        "Research Plans & Onboarding",
        "Billing & @valid UPI Verification",
        "Institutional / Media Inquiry",
        "Other",
      ],
      errors: {
        fullName: "Please enter your full name (at least 2 characters).",
        email: "Please enter a valid email address.",
        mobile:
          "Please enter a valid 10-digit Indian mobile number (optional +91 prefix).",
        category: "Please select an inquiry category.",
        message: "Please enter a brief message (at least 10 characters).",
      },
      confirmedBadgeDemo: "Inquiry Preview Recorded (Demo Mode)",
      confirmedBadgeLive: "Inquiry Received",
      thankYou: "Thank you,",
      demoSuccessBody:
        "DEMO TEMPLATE ONLY: No personal data was transmitted or stored. In a live deployment, this inquiry would be routed to our official desk.",
      liveSuccessBody:
        "Your inquiry has been recorded. Our team will respond during official working hours.",
      sendAnother: "Send Another Inquiry",
      submittedCategory: "Category",
      submittedEmail: "Reply Email",
    },
  },
  research: {
    allBriefs: "All Briefs",
    categories: {
      "Financial Forensics": "Financial Forensics",
      "Governance Framework": "Governance Framework",
      "Sector Methodology": "Sector Methodology",
    },
    showingPrefix: "Showing",
    ofWord: "of",
    briefsSuffix: "methodology briefs",
    emptyState: "No methodology briefs match the selected category.",
    readBrief: "Read Methodology Brief",
    backToAll: "All Methodology Briefs",
    docCode: "Document Code",
    published: "Published",
    readingTime: "Reading Time",
    classification: "Classification",
    educationalOnly: "Educational Framework Only",
    keyTakeaways: "Key Framework Takeaways",
    analystChecklist: "Analyst Review Checklist",
    disclosureHeading: "Regulation 19 & Non-Advisory Disclosure",
    readDisclosures: "Read Full Regulatory Disclosures, Conflicts & MITC",
    prevBrief: "Previous Brief",
    nextBrief: "Next Brief",
  },
  notFound: {
    codeLabel: "HTTP 404",
    title: "Page Not Found",
    description:
      "The page you requested could not be found, may have moved, or the address may contain a typo.",
    homeCta: "Return to Home",
    researchCta: "Browse Research Briefs",
    verifierCta: "Verify Official Channels",
    helpNote:
      "If you followed an external link claiming to represent us, verify the website domain, email, or @valid UPI handle using our Official Channel Verifier before sharing details or remitting any fee.",
  },
};
