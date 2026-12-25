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
}

export const translations: Record<SiteLanguage, SiteTranslationDictionary> = {
  en: {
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
  },
  hi: {
    skipToMain: "मुख्य सामग्री पर जाएं",
    opensInNewTab: " (नए टैब में खुलता है)",
    demoBannerText:
      "डेमो टेम्पलेट — केवल उदाहरणार्थ प्लेसहोल्डर। यह वास्तविक SEBI-पंजीकृत रिसर्च एनालिस्ट नहीं है।",
    precedenceNotice:
      "हिंदी इंटरफ़ेस सक्रिय है। नीचे दिए गए विस्तृत विनियामक दस्तावेज़/शोध नोट्स ऑडिट और कानूनी स्पष्टता के लिए मूल अंग्रेज़ी पाठ में प्रस्तुत किए गए हैं; किसी भी भिन्नता की स्थिति में अंग्रेज़ी संस्करण मान्य होगा।",
    disclaimers: {
      noGuaranteeLabel: "वैधानिक अस्वीकरण: ",
      noGuaranteeText:
        "सेबी (SEBI) द्वारा प्रदान किया गया पंजीकरण और एनआईएसएम (NISM) से प्रमाणन किसी भी तरह से मध्यस्थ के प्रदर्शन की गारंटी नहीं देता है या निवेशकों को रिटर्न का कोई आश्वासन नहीं देता है।",
      riskWarningLabel: "मानक जोखिम चेतावनी: ",
      riskWarningText:
        "प्रतिभूति बाजार में निवेश बाजार जोखिमों के अधीन है। निवेश करने से पहले सभी संबंधित दस्तावेजों को ध्यान से पढ़ें।",
    },
    nav: {
      ariaLabel: "मुख्य नेविगेशन",
      mobileAriaLabel: "मोबाइल नेविगेशन",
      openMenu: "नेविगेशन मेनू खोलें",
      closeMenu: "नेविगेशन मेनू बंद करें",
      home: "होम",
      pricing: "प्लान",
      research: "शोध",
      charter: "चार्टर",
      complaints: "शिकायतें",
      grievance: "निवारण",
      disclosures: "प्रकटीकरण",
      contact: "संपर्क",
      languageLabel: "भाषा",
    },
    printLabels: {
      default: "प्रिंट / स्वच्छ प्रति सहेजें",
      briefIndex: "प्रिंट / सूची सहेजें",
      briefPdf: "प्रिंट / PDF सहेजें",
    },
    a11yDock: {
      displayBtn: "डिस्प्ले",
      displayAriaLabel: "डिस्प्ले और सुगम्यता प्राथमिकताएँ",
      panelTitle: "डिस्प्ले प्राथमिकताएँ",
      closeAria: "डिस्प्ले प्राथमिकताएँ बंद करें",
      textSize: "फ़ॉन्ट आकार",
      decreaseAria: "फ़ॉन्ट आकार घटाएँ",
      resetTextAria: "फ़ॉन्ट आकार 100% पर रीसेट करें",
      increaseAria: "फ़ॉन्ट आकार बढ़ाएँ",
      contrastLabel: "कंट्रास्ट",
      highContrastMode: "हाई-कंट्रास्ट मोड",
      active: "सक्रिय",
      off: "बंद",
      resetAll: "डिफ़ॉल्ट पर रीसेट करें",
      statementLink: "सुगम्यता वक्तव्य",
      inlineEyebrow: "IS 17802 उपयोगिता",
      inlineTitle: "डिस्प्ले और पठन प्राथमिकताएँ",
      inlineIntro:
        "मूल फ़ॉन्ट आकार बदलें या हाई-कंट्रास्ट मोड सक्रिय करें। ये प्राथमिकताएँ आपके ब्राउज़र में सहेजी जाती हैं और हर पृष्ठ पर डिस्प्ले नियंत्रण के साथ सिंक रहती हैं।",
      languageHeading: "भाषा / Language",
    },
    footer: {
      registeredName: "पंजीकृत नाम: ",
      partTimeBadge: "अंशकालिक रिसर्च एनालिस्ट",
      sebiRegNo: "SEBI पंजीकरण सं.: ",
      bseEnlistmentNo: "BSE सूचीबद्धता सं.: ",
      complianceOfficer: "अनुपालन अधिकारी: ",
      phone: "फ़ोन: ",
      email: "ईमेल: ",
      hours: "कार्य समय: ",
      servicesHeading: "सेवाएँ",
      complianceHeading: "विनियामक अनुपालन",
      legalHeading: "कानूनी एवं सुगम्यता",
      links: {
        home: "होम",
        plansFees: "शोध प्लान और शुल्क",
        researchBriefs: "शोध कार्यप्रणाली नोट्स",
        onboardingRequest: "ऑनबोर्डिंग अनुरोध",
        contactUs: "संपर्क करें",
        investorCharter: "निवेशक चार्टर",
        complaintsData: "मासिक शिकायत डेटा",
        grievanceRedressal: "शिकायत निवारण",
        disclosuresAudit: "प्रकटीकरण और ऑडिट स्थिति",
        accessibilityStatement: "सुगम्यता वक्तव्य",
        termsOfUse: "उपयोग की शर्तें",
        privacyPolicy: "गोपनीयता नीति",
        sebiCheck: "SEBI Check सत्यापन",
        sebiRegister: "SEBI मध्यस्थ रजिस्टर",
        bseRaasb: "BSE (RAASB) निर्देशिका",
        contactShort: "संपर्क",
        disclosuresShort: "प्रकटीकरण",
        termsShort: "शर्तें",
        privacyShort: "गोपनीयता",
      },
      rightsReserved: "सर्वाधिकार सुरक्षित।",
      validityLabel: "पंजीकरण वैधता: ",
    },
    pageHeaders: {
      pricing: {
        eyebrow: "शोध सेवाएँ और शुल्क पारदर्शिता",
        title: "शोध प्लान, शुल्क नियम एवं भुगतान सत्यापन",
        description:
          "सामान्य इक्विटी शोध सदस्यता के लिए पारदर्शी निर्धारित शुल्क और @valid UPI सत्यापन।",
      },
      investorCharter: {
        eyebrow: "SEBI अनुलग्नक D",
        title: "रिसर्च एनालिस्ट के लिए निवेशक चार्टर (Annexure D)",
        description:
          "SEBI मास्टर परिपत्र के अनुरूप प्रकाशित निवेशक चार्टर।",
      },
      complaintsData: {
        eyebrow: "SEBI अनुलग्नक E",
        title: "निवेशक शिकायत डेटा",
        description:
          "प्रत्येक अगले माह की 7 तारीख तक अद्यतन मासिक और वार्षिक अनुलग्नक E शिकायत विवरण।",
      },
      grievanceRedressal: {
        eyebrow: "निवेशक शिकायत निवारण",
        title: "शिकायत निवारण एवं एस्केलेशन मैट्रिक्स",
        description:
          "21-दिवसीय प्रत्यक्ष समाधान प्रक्रिया, SEBI पोर्टल और 5-स्तरीय एस्केलेशन मैट्रिक्स।",
      },
      disclosures: {
        eyebrow: "विनियामक पारदर्शिता",
        title: "प्रकटीकरण, MITC और वार्षिक ऑडिट स्थिति",
        description:
          "वैधानिक अस्वीकरण, हितों के टकराव का ढांचा, AI प्रकटीकरण, MITC और अनुपालन ऑडिट स्थिति।",
      },
      accessibility: {
        eyebrow: "WCAG 2.1 AA · GIGW · IS 17802",
        title: "डिजिटल सुगम्यता वक्तव्य",
        description:
          "WCAG 2.1 AA, GIGW और IS 17802 प्रतिबद्धता एवं नोडल अधिकारी सहायता।",
      },
      contact: {
        eyebrow: "आधिकारिक संपर्क निर्देशिका",
        title: "संपर्क और आधिकारिक माध्यम",
        description:
          "पंजीकृत कार्यालय विवरण, नामित वैधानिक अधिकारी और सामान्य पूछताछ डेस्क।",
      },
      research: {
        eyebrow: "सार्वजनिक कार्यप्रणाली अभिलेखागार",
        title: "सार्वजनिक शोध और कार्यप्रणाली संक्षेप",
        description:
          "बैलेंस-शीट विश्लेषण, कॉर्पोरेट गवर्नेंस और कैपिटल-गुड्स चक्र पर गैर-सलाहकार शैक्षणिक नोट्स।",
      },
      terms: {
        eyebrow: "वेबसाइट नीति",
        title: "उपयोग की शर्तें",
        description:
          "इस वेबसाइट और सार्वजनिक प्रकटीकरणों के उपयोग को नियंत्रित करने वाली गैर-सलाहकार शर्तें।",
      },
      privacyPolicy: {
        eyebrow: "वेबसाइट नीति",
        title: "गोपनीयता नीति",
        description:
          "आगंतुकों और संभावित ग्राहकों के लिए डेटा प्रबंधन, प्रतिधारण और शिकायत-संपर्क विवरण।",
      },
    },
    home: {
      hero: {
        roleLabel: "SEBI-पंजीकृत रिसर्च एनालिस्ट",
        h1Prefix: "स्वतंत्र इक्विटी शोध, ",
        h1Em: "सत्यापन योग्य",
        h1Suffix: " अनुशासन पर आधारित।",
        subtitle:
          "सार्वजनिक फाइलिंग, स्पष्ट जोखिम और पारदर्शी प्रकटीकरणों पर आधारित सामान्य भारतीय इक्विटी शोध।",
        primaryCta: "शोध प्लान देखें",
        secondaryCta: "निवेशक चार्टर पढ़ें",
        trustBse: "BSE सूचीबद्ध",
        trustFeeCapSuffix: "/वर्ष शुल्क सीमा",
        trustUpi: "केवल @valid UPI",
        dossierTitle: "SEBI पंजीकरण एवं विश्लेषक विवरण",
        principalAnalyst: "प्रमुख विश्लेषक",
        registeredName: "पंजीकृत नाम",
        tradeName: "व्यापार नाम",
        sebiRegNo: "SEBI पंजीकरण संख्या",
        registrationType: "पंजीकरण प्रकार",
        partTimeRa: "अंशकालिक रिसर्च एनालिस्ट",
        validity: "वैधता",
        bseEnlistment: "BSE (RAASB) सूचीबद्धता संख्या",
        copy: "कॉपी करें",
        copied: "कॉपी हुआ",
        verifySebiCheck: "SEBI Check पर सत्यापित करें",
        verifyChannels: "आधिकारिक माध्यम सत्यापित करें",
        officialContact: "आधिकारिक संपर्क",
      },
      practice: {
        eyebrow: "शोध अभ्यास",
        heading: "प्रमुख विश्लेषक और कार्यप्रणाली",
        portraitSlot: "चित्र स्थान",
        certification: "प्रमाणन",
        registration: "पंजीकरण",
        focus: "मुख्य क्षेत्र",
        steps: [
          {
            index: "01",
            title: "मौलिक विश्लेषण (Fundamental Analysis)",
            description:
              "ऑडिटेड फाइलिंग, वार्षिक रिपोर्ट, उद्योग संरचना और कॉर्पोरेट गवर्नेंस अभिलेखों की गहन समीक्षा।",
          },
          {
            index: "02",
            title: "जोखिम-प्रथम तर्क",
            description:
              "प्रत्येक रिपोर्ट में प्रमुख मान्यताएँ, मूल्यांकन ढांचा और महत्वपूर्ण नकारात्मक जोखिम स्पष्ट रूप से बताए जाते हैं।",
          },
          {
            index: "03",
            title: "समान और पारदर्शी शासन",
            description:
              "प्रकाशित शोध सभी सक्रिय ग्राहकों तक एक समान पहुँचता है, साथ ही हितों के टकराव के प्रकटीकरण और ऑडिट ट्रेल संलग्न रहते हैं।",
          },
        ],
        inScopeHeading: "कार्यक्षेत्र में शामिल (SEBI RA)",
        inScopeItems: [
          "सार्वजनिक फाइलिंग पर आधारित लिखित इक्विटी शोध।",
          "दस्तावेजी तर्क और प्रमुख जोखिम कारकों का उल्लेख।",
          "प्रकाशित शुल्क सीमा, शिकायत डेटा और प्रकटीकरण।",
          "KRA-सत्यापित KYC और MITC के बाद सभी ग्राहकों को समान वितरण।",
        ],
        outsideScopeHeading: "कार्यक्षेत्र से बाहर (कभी प्रदान नहीं)",
        outsideScopeItems: [
          "गारंटीकृत रिटर्न या सटीकता के कोई दावे नहीं।",
          "व्यक्तिगत निवेश सलाह या पोर्टफोलियो प्रबंधन (PMS) नहीं।",
          "ट्रेड निष्पादन या ब्रोकर क्रेडेंशियल का उपयोग नहीं।",
          "नकद भुगतान या व्यक्तिगत UPI स्वीकार नहीं।",
        ],
      },
      sampleReport: {
        eyebrow: "रिपोर्ट संरचना",
        heading: "उदाहरणार्थ शोध रिपोर्ट प्रारूप",
        badge: "उदाहरण प्रारूप — कोई अनुशंसा नहीं",
        sampleCompany: "Sample Industrial Components Ltd. (काल्पनिक)",
        sectorLine: "कैपिटल गुड्स · कवरेज प्रारूप",
        footerNote:
          "केवल संरचनात्मक पूर्वावलोकन — खरीद, बिक्री या होल्ड की कोई अनुशंसा नहीं।",
        exploreBriefs: "सार्वजनिक कार्यप्रणाली संक्षेप देखें",
        tabCover: "शोध नोट कवर",
        tabAppendix: "विनियम 19 प्रकटीकरण परिशिष्ट",
        tabListAria: "शोध रिपोर्ट नमूना दृश्य",
        metaFormatLabel: "प्रारूप",
        metaFormatValue: "मौलिक इक्विटी नोट",
        metaHorizonLabel: "दृष्टिकोण अवधि",
        metaHorizonValue: "बहु-वर्षीय",
        metaDissemLabel: "वितरण",
        metaDissemValue: "एक साथ (समान)",
        workflowAria: "चार-चरणीय शोध शासन कार्यप्रवाह",
        stages: [
          {
            step: "01",
            label: "सार्वजनिक फाइलिंग",
            detail: "एक्सचेंज और वार्षिक रिपोर्ट",
          },
          {
            step: "02",
            label: "वित्तीय समीक्षा",
            detail: "व्यवसाय और बैलेंस शीट",
          },
          {
            step: "03",
            label: "जोखिम और हित जांच",
            detail: "जोखिम और प्रकटीकरण",
          },
          {
            step: "04",
            label: "समान प्रकाशन",
            detail: "सभी ग्राहकों को एक साथ",
          },
        ],
        anatomy: [
          {
            label: "01",
            title: "व्यवसाय अवलोकन",
            detail: "फाइलिंग के आधार पर राजस्व चालक, खंड और उद्योग संरचना।",
          },
          {
            label: "02",
            title: "मौलिक आधार (Thesis)",
            detail: "पूंजी आवंटन, बैलेंस शीट और आय की गुणवत्ता।",
          },
          {
            label: "03",
            title: "प्रमुख जोखिम कारक",
            detail: "चक्रीयता, मार्जिन संवेदनशीलता और गवर्नेंस जोखिम।",
          },
          {
            label: "04",
            title: "SEBI प्रकटीकरण",
            detail: "हितों के टकराव की स्थिति, स्वतंत्रता और मानक जोखिम चेतावनियाँ।",
          },
        ],
        appendixIntro:
          "SEBI (रिसर्च एनालिस्ट) विनियमों के तहत प्रत्येक प्रकाशित शोध नोट के साथ संलग्न मानक वैधानिक परिशिष्ट — केवल संरचनात्मक विवरण।",
        appendixItems: [
          {
            index: "01",
            field: "Reg. 19(i)(a)",
            title: "वित्तीय हित की स्थिति",
            detail:
              "स्पष्ट करता है कि रिसर्च एनालिस्ट, संस्था या उनके संबंधियों का संबंधित कंपनी में कोई वित्तीय हित है या नहीं।",
          },
          {
            index: "02",
            field: "Reg. 19(i)(b)",
            title: "स्वामित्व >= 1% जांच",
            detail:
              "पिछले माह के अंत में संबंधित कंपनी की प्रतिभूतियों में 1% या अधिक स्वामित्व होने या न होने का प्रकटीकरण।",
          },
          {
            index: "03",
            field: "Reg. 19(ii)–(iii)",
            title: "पारिश्रमिक और कंपनी स्वतंत्रता",
            detail:
              "पिछले 12 महीनों में संबंधित कंपनी से शोध, इन्वेस्टमेंट बैंकिंग या ब्रोकरेज सेवाओं हेतु पारिश्रमिक की प्राप्ति या अप्राप्ति का प्रकटीकरण।",
          },
          {
            index: "04",
            field: "Reg. 20 प्रमाणन",
            title: "विश्लेषक प्रमाणन",
            detail:
              "विश्लेषक की हस्ताक्षरित घोषणा कि विचार सार्वजनिक फाइलिंग पर आधारित स्वतंत्र निर्णय को दर्शाते हैं।",
          },
        ],
      },
      faq: {
        eyebrow: "सदस्यता पूर्व टिप्पणियाँ",
        heading: "अक्सर पूछे जाने वाले प्रश्न",
        subtitle: "कार्यक्षेत्र, सत्यापन, शुल्क और रिफंड पर प्रमुख उत्तर।",
        readDisclosures: "प्रकटीकरण और MITC पढ़ें",
        viewMatrix: "5-स्तरीय एस्केलेशन मैट्रिक्स देखें",
        items: {
          "guaranteed-returns": {
            question: "क्या आप रिटर्न की गारंटी या सटीकता प्रतिशत का दावा करते हैं?",
            answer:
              "नहीं। प्रतिभूति निवेश बाजार जोखिमों के अधीन होते हैं, और कोई भी रिसर्च एनालिस्ट रिटर्न की गारंटी या सत्यापित सटीकता प्रतिशत का दावा नहीं कर सकता।",
          },
          "ra-vs-ia": {
            question:
              "रिसर्च एनालिस्ट (INH) और इन्वेस्टमेंट एडवाइजर (INA) में क्या अंतर है?",
            answer:
              "रिसर्च एनालिस्ट सभी ग्राहकों को एक समान सामान्य प्रतिभूति शोध प्रकाशित करता है — व्यक्तिगत निवेश सलाह, पोर्टफोलियो प्रबंधन या ट्रेड निष्पादन कभी नहीं।",
          },
          "verify-before-paying": {
            question:
              "भुगतान से पहले मैं आपका पंजीकरण और भुगतान माध्यम कैसे सत्यापित करूँ?",
            answer:
              "SEBI के मध्यस्थ रजिस्टर और BSE (RAASB) निर्देशिका पर हमारा पंजीकृत नाम और INH संख्या सत्यापित करें, फिर SEBI Check पर @valid UPI ID जांचें। नकद या व्यक्तिगत UPI स्वीकार नहीं है।",
          },
          "fees-and-refunds": {
            question: "SEBI शुल्क सीमा और आनुपातिक रिफंड नियम क्या हैं?",
            answer:
              "व्यक्तिगत/HUF ग्राहकों के लिए शुल्क सीमा ₹1,51,000/वर्ष प्रति परिवार (GST अतिरिक्त) है, अधिकतम 12 माह अग्रिम। समय से पहले समाप्ति पर शून्य ब्रेकेज शुल्क के साथ आनुपातिक रिफंड मिलता है।",
          },
        },
      },
      redressal: {
        heading: "निवेशक शिकायत एवं विनियामक पोर्टल",
        matrixLink: "शिकायत एस्केलेशन मैट्रिक्स",
        complaintsLink: "मासिक शिकायत डेटा",
      },
    },
    pricing: {
      cadenceSuffix: {
        Quarterly: "/ तिमाही",
        "Half-Yearly": "/ छमाही",
        Annual: "/ वर्ष",
      },
      cadenceLabel: {
        Quarterly: "तिमाही",
        "Half-Yearly": "छमाही",
        Annual: "वार्षिक",
      },
      suitableFor: "उपयुक्त: ",
      deliveryMode: "वितरण माध्यम: ",
      deliverablesHeading: "शोध विवरण (Deliverables)",
      requestOnboarding: "ऑनबोर्डिंग अनुरोध करें",
      beginOnboardingTitle: "ऑनबोर्डिंग अनुरोध प्रारंभ करें",
      beginOnboardingBody:
        "किसी भी शुल्क भुगतान से पहले अनिवार्य KRA-सत्यापित KYC और सत्यापन योग्य MITC सहमति पूरी की जाती है।",
      openOnboardingForm: "ऑनबोर्डिंग फॉर्म खोलें",
      calculatorHeading: "शुल्क, 18% GST और आनुपातिक रिफंड कैलकुलेटर",
      calculatorIntro:
        "वैधानिक 18% GST सहित अग्रिम सदस्यता शुल्क देखें, SEBI की वार्षिक सीमा से तुलना करें और समय से पहले समाप्ति पर शून्य ब्रेकेज शुल्क वाले आनुपातिक रिफंड का आकलन करें।",
      calc: {
        selectPlan: "शोध प्लान चुनें",
        terminationLabel: "उदाहरण समाप्ति दिवस (पूर्ण किए गए दिन)",
        dayWord: "दिन",
        ofWord: "कुल",
        presetDay0: "दिन 0",
        preset30Days: "30 दिन",
        presetMidTerm: "मध्यावधि",
        presetsLabel: "त्वरित विकल्प:",
        leftHeading: "अग्रिम शुल्क एवं वैधानिक सीमा जांच",
        baseFeeLabel: "मूल सदस्यता शुल्क",
        gstLabel: "वैधानिक GST (18%)",
        totalPayableLabel: "कुल देय राशि (@valid UPI / बैंकिंग माध्यम)",
        capVerificationTitle: "SEBI वैधानिक सीमा सत्यापन",
        withinCap: "SEBI शुल्क सीमा के भीतर",
        exceedsCap: "SEBI शुल्क सीमा से अधिक",
        annualizedBaseLabel: "वार्षिककृत मूल शुल्क",
        statutoryCapLabel: "वैधानिक सीमा (GST अतिरिक्त)",
        capUtilizedLabel: "उपयोग की गई वैधानिक सीमा",
        rightHeading: "आनुपातिक रिफंड उदाहरण",
        periodBreakdownLabel: "अवधि विवरण",
        daysUsedSuffix: "दिन प्रयुक्त",
        daysRemainingSuffix: "अप्रयुक्त दिन शेष",
        breakageLabel: "ब्रेकेज / रद्दीकरण शुल्क",
        zeroBreakageNote: "SEBI RA नियमों के अंतर्गत शून्य ब्रेकेज शुल्क",
        refundLabel: "अनुमानित आनुपातिक मूल रिफंड",
        footnoteSuffix:
          "पारिवारिक सीमा में 18% वैधानिक GST शामिल नहीं है, और समयपूर्व निकास पर GST समायोजन लागू GST क्रेडिट-नोट नियमों के अधीन होता है।",
      },
      modal: {
        title: "ऑनबोर्डिंग अनुरोध",
        subtitle:
          "यहाँ कोई भुगतान एकत्र नहीं किया जाता। किसी भी शुल्क से पहले अनिवार्य KRA-सत्यापित KYC और MITC सहमति आवश्यक है।",
        closeAria: "ऑनबोर्डिंग अनुरोध संवाद बंद करें",
        demoRecorded: "अनुरोध दर्ज (डेमो पूर्वावलोकन)",
        liveRecorded: "अनुरोध प्राप्त हुआ",
        thankYou: "धन्यवाद,",
        demoBody:
          "केवल डेमो टेम्पलेट: कोई भी व्यक्तिगत डेटा न तो प्रेषित किया गया है, न सहेजा गया है, न साझा किया गया है। लाइव वेबसाइट पर ऑनबोर्डिंग टीम KRA-सत्यापित KYC और MITC सहमति के लिए संपर्क करेगी।",
        liveBody:
          "आपका ऑनबोर्डिंग अनुरोध दर्ज कर लिया गया है। हमारी अनुपालन टीम शुल्क संग्रह से पहले KRA-सत्यापित KYC और MITC सहमति हेतु संपर्क करेगी।",
        selectedPlan: "चयनित प्लान",
        disabilityStatus: "दिव्यांगता स्थिति",
        assistedCallback: "सहायक कॉलबैक",
        requested: "अनुरोधित",
        notRequested: "अनुरोधित नहीं",
        doneClose: "पूर्ण और बंद करें",
        reviewPrefix: "कृपया नीचे दिए गए",
        fieldSingle: "फ़ील्ड की समीक्षा करें:",
        fieldPlural: "फ़ील्ड की समीक्षा करें:",
        fullName: "पूरा नाम",
        email: "ईमेल पता",
        mobile: "मोबाइल नंबर",
        mobileHint: "10 अंकों का भारतीय मोबाइल नंबर (वैकल्पिक +91 सहित)।",
        researchPlan: "शोध प्लान",
        disabilityLabel: "दिव्यांगता स्थिति",
        selectOption: "एक विकल्प चुनें",
        disabilityHint:
          "SEBI डिजिटल सुगम्यता दिशानिर्देशों के अनुरूप सुगम दस्तावेज़ प्रारूप और सहायता प्रदान करने हेतु एकत्र किया जाता है।",
        callbackLabel: "हमारी टीम से सहायक ऑनबोर्डिंग कॉलबैक का अनुरोध करें।",
        mitcPrefix: "मैं पुष्टि करता/करती हूँ कि मैंने ",
        mitcLink: "अति महत्वपूर्ण नियम एवं शर्तें (MITC)",
        mitcSuffix:
          " पढ़ ली हैं और मैं समझता/समझती हूँ कि शुल्क संग्रह से पहले KRA-सत्यापित KYC और सहमति अनिवार्य है।",
        requiredTag: "(आवश्यक)",
        cancel: "रद्द करें",
        submit: "ऑनबोर्डिंग अनुरोध जमा करें",
      },
      upi: {
        badge: "@valid UPI हैंडल — SEBI Check पर सत्यापित करें",
        heading: "भुगतान से पहले सत्यापित करें — @valid UPI एवं बैंक विवरण",
        verifiedUpiLabel: "सत्यापित @valid UPI ID",
        demoPlaceholderSuffix: " (डेमो प्लेसहोल्डर)",
        copy: "कॉपी करें",
        copied: "कॉपी हुआ",
        accountName: "खाताधारक नाम",
        bankName: "बैंक का नाम",
        accountNumber: "खाता संख्या",
        ifscCode: "IFSC कोड",
        verifySebiCheck: "SEBI Check पर सत्यापित करें",
        qrGuideDemo: "उदाहरण @valid UPI QR मार्गदर्शिका",
        qrGuideLive: "आधिकारिक @valid UPI QR कोड",
        qrNoteDemo:
          "उदाहरण डेमो QR मार्गदर्शिका — लाइव वेबसाइट पर बैंक द्वारा जारी आधिकारिक @valid UPI QR कोड प्रदर्शित होता है।",
        qrNoteLive:
          "भुगतान स्वीकृत करने से पहले हरे त्रिभुज और सफ़ेद थम्स-अप चिह्न तथा SEBI Check पर विवरण की पुष्टि करें।",
        prohibitionNote:
          "व्यक्तिगत या असत्यापित UPI हैंडल और नकद भुगतान पूर्णतः वर्जित हैं।",
      },
    },
    contact: {
      verifier: {
        eyebrow: "आधिकारिक माध्यम सत्यापन",
        heading: "आधिकारिक माध्यम सत्यापित करें या फर्जीवाड़ा पहचानें",
        intro:
          "जानकारी साझा करने या शुल्क भुगतान से पहले किसी भी UPI ID, फ़ोन नंबर, ईमेल, वेबसाइट डोमेन या मैसेजिंग हैंडल की जांच पंजीकृत अभिलेखों से करें।",
        inputLabel: "UPI ID, फ़ोन नंबर, ईमेल, डोमेन या हैंडल यहाँ पेस्ट करें",
        verifyBtn: "माध्यम जांचें",
        clearBtn: "साफ़ करें",
        hint: "आपके ब्राउज़र में ही प्रकाशित पंजीकरण अभिलेखों से जांच होती है — कोई जानकारी सहेजी या भेजी नहीं जाती।",
        emptyError:
          "जांच के लिए कृपया कोई UPI ID, फ़ोन नंबर, ईमेल, वेबसाइट या हैंडल दर्ज करें।",
        quickTestLabel: "त्वरित परीक्षण:",
        chipUpi: "नमूना आधिकारिक UPI",
        chipEmail: "नमूना आधिकारिक ईमेल",
        chipTelegram: "नमूना असत्यापित Telegram",
        verifiedBadge: "सत्यापित आधिकारिक माध्यम",
        canonicalLabel: "पंजीकृत मानक मान",
        matchedQueryLabel: "मिलान किया गया मान",
        rolesLabel: "पंजीकृत भूमिकाएँ: ",
        crossCheckPrefix: "कोई भी शुल्क भेजने से पहले कृपया ",
        crossCheckMiddle: " या बैंक विवरण को स्वतंत्र रूप से सत्यापित करें: ",
        unrecognizedBadge: "असत्यापित — संभावित प्रतिरूपण (Impersonation)",
        unrecognizedSuffix:
          "इस संस्था का आधिकारिक माध्यम नहीं है। इसके माध्यम से शुल्क भुगतान या OTP, पासवर्ड अथवा डीमैट विवरण साझा न करें।",
        verifySebiCheck: "SEBI Check पर सत्यापित करें",
        reportHandle: "संदिग्ध हैंडल की रिपोर्ट करें",
      },
      form: {
        fullName: "पूरा नाम",
        email: "ईमेल पता",
        mobile: "मोबाइल नंबर",
        mobileHint: "10 अंकों का भारतीय मोबाइल नंबर (वैकल्पिक +91 सहित)।",
        category: "पूछताछ श्रेणी",
        selectCategory: "एक श्रेणी चुनें",
        message: "संदेश",
        messageHint: "न्यूनतम 10 अक्षर। OTP या डीमैट विवरण साझा न करें।",
        requiredTag: "(आवश्यक)",
        submit: "पूछताछ जमा करें",
        reviewPrefix: "कृपया नीचे दिए गए",
        fieldSingle: "फ़ील्ड की समीक्षा करें:",
        fieldPlural: "फ़ील्ड की समीक्षा करें:",
        categories: [
          "सामान्य जानकारी",
          "शोध प्लान और ऑनबोर्डिंग",
          "बिलिंग और @valid UPI सत्यापन",
          "संस्थागत / मीडिया पूछताछ",
          "अन्य",
        ],
        errors: {
          fullName: "कृपया अपना पूरा नाम दर्ज करें (न्यूनतम 2 अक्षर)।",
          email: "कृपया मान्य ईमेल पता दर्ज करें।",
          mobile:
            "कृपया मान्य 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें (वैकल्पिक +91 सहित)।",
          category: "कृपया पूछताछ की श्रेणी चुनें।",
          message: "कृपया संक्षिप्त संदेश लिखें (न्यूनतम 10 अक्षर)।",
        },
        confirmedBadgeDemo: "पूछताछ पूर्वावलोकन दर्ज (डेमो मोड)",
        confirmedBadgeLive: "पूछताछ प्राप्त हुई",
        thankYou: "धन्यवाद,",
        demoSuccessBody:
          "केवल डेमो टेम्पलेट: कोई व्यक्तिगत डेटा प्रेषित या सहेजा नहीं गया है। लाइव वेबसाइट पर यह संदेश आधिकारिक डेस्क को भेजा जाएगा।",
        liveSuccessBody:
          "आपकी पूछताछ दर्ज कर ली गई है। हमारी टीम कार्य समय के दौरान उत्तर देगी।",
        sendAnother: "अन्य पूछताछ भेजें",
        submittedCategory: "श्रेणी",
        submittedEmail: "उत्तर ईमेल",
      },
    },
    research: {
      allBriefs: "सभी संक्षेप",
      categories: {
        "Financial Forensics": "वित्तीय विश्लेषण",
        "Governance Framework": "गवर्नेंस ढांचा",
        "Sector Methodology": "सेक्टर कार्यप्रणाली",
      },
      showingPrefix: "प्रदर्शित:",
      ofWord: "में से",
      briefsSuffix: "कार्यप्रणाली संक्षेप",
      emptyState: "चयनित श्रेणी में कोई कार्यप्रणाली संक्षेप उपलब्ध नहीं है।",
      readBrief: "कार्यप्रणाली संक्षेप पढ़ें",
      backToAll: "सभी कार्यप्रणाली संक्षेप",
      docCode: "दस्तावेज़ कोड",
      published: "प्रकाशित",
      readingTime: "पठन समय",
      classification: "वर्गीकरण",
      educationalOnly: "केवल शैक्षणिक ढांचा",
      keyTakeaways: "प्रमुख निष्कर्ष",
      analystChecklist: "विश्लेषक समीक्षा सूची",
      disclosureHeading: "विनियम 19 एवं गैर-सलाहकार प्रकटीकरण",
      readDisclosures: "पूर्ण विनियामक प्रकटीकरण, हितों के टकराव और MITC पढ़ें",
      prevBrief: "पिछला संक्षेप",
      nextBrief: "अगला संक्षेप",
    },
  },
};
