"use client";

import type { FormEvent } from "react";
import { useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clientConfig } from "@/config/clientConfig";
import { translations } from "@/data/translations";

export interface OfficialChannelVerifierProps {
  /** Prefix ensuring unique DOM IDs when mounted across multiple routes. */
  idPrefix: string;
  /** Heading level used inside the card to maintain strict sequential page headings. */
  headingLevel?: "h2" | "h3";
  /** Destination for the "Report Suspicious Handle" action on unrecognized inputs. */
  reportLinkMode?: "mailto" | "contact";
}

interface WhitelistEntry {
  channelType: string;
  canonicalValue: string;
  roles: string[];
}

interface VerificationOutcome {
  status: "verified" | "unrecognized";
  submittedQuery: string;
  match?: WhitelistEntry;
}

const DEFAULT_MESSAGING_POLICY =
  "We do not operate any paid or free stock-tip groups on Telegram or WhatsApp, and never collect fees into personal bank accounts or non-@valid UPI IDs.";

const SOCIAL_URL_PREFIXES = [
  "t.me/",
  "telegram.me/",
  "telegram.dog/",
  "wa.me/",
  "x.com/",
  "twitter.com/",
  "instagram.com/",
  "linkedin.com/in/",
  "linkedin.com/company/",
  "youtube.com/@",
  "youtube.com/",
] as const;

const ROLE_PRIORITY: Record<string, number> = {
  "Compliance Officer": 1,
  "Principal Officer": 2,
  "General Contact": 3,
  "Customer Care": 4,
  "Head of Customer Care": 5,
  CEO: 6,
  "Accessibility Nodal Officer": 7,
};

function isUsableValue(value: string): boolean {
  const trimmed = value.trim();
  return Boolean(trimmed) && !/^not applicable/i.test(trimmed);
}

function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase().replace(/^mailto:/, "");
}

function normalizeIndianPhone(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || /[a-zA-Z@./]/.test(trimmed)) {
    return null;
  }
  const stripped = trimmed.replace(/[\s\-()]/g, "").replace(/^\+/, "");
  if (!/^\d+$/.test(stripped)) {
    return null;
  }
  if (stripped.length === 12 && stripped.startsWith("91")) {
    return stripped.slice(2);
  }
  if (stripped.length === 11 && stripped.startsWith("0")) {
    return stripped.slice(1);
  }
  return stripped.length === 10 ? stripped : null;
}

function normalizeDomain(raw: string): string | null {
  const trimmed = raw.trim().toLowerCase();
  // Strict matcher separation: email/UPI/handle inputs containing "@" never fall through to domain matching.
  if (!trimmed || trimmed.includes("@") || /\s/.test(trimmed)) {
    return null;
  }
  if (/^(mailto:|tel:)/i.test(trimmed)) {
    return null;
  }
  const withoutProtocol = trimmed.replace(/^https?:\/\//, "");
  const authority = withoutProtocol.split(/[/?#]/)[0] ?? "";
  const withoutPort = authority.replace(/:\d+$/, "");
  const hostname = withoutPort.replace(/^www\./, "").replace(/\.$/, "");
  if (!hostname || !hostname.includes(".") || !/^[a-z0-9.-]+$/.test(hostname)) {
    return null;
  }
  return hostname;
}

function normalizeSocialHandle(raw: string): string | null {
  let value = raw.trim().toLowerCase();
  if (!value || /\s/.test(value)) {
    return null;
  }
  value = value.replace(/^https?:\/\//, "").replace(/^www\./, "");
  for (const prefix of SOCIAL_URL_PREFIXES) {
    if (value.startsWith(prefix)) {
      value = value.slice(prefix.length);
      break;
    }
  }
  value = value.split(/[?#]/)[0]?.replace(/\/+$/, "").replace(/^@+/, "") ?? "";
  return value || null;
}

function pickPrimaryRoleLabel(roles: readonly string[], suffix: string): string {
  const sorted = [...roles].sort(
    (a, b) => (ROLE_PRIORITY[a] ?? 99) - (ROLE_PRIORITY[b] ?? 99),
  );
  const primary = sorted[0];
  return primary ? `Official ${primary} ${suffix}` : `Official ${suffix}`;
}

function addRoleEntry(
  map: Map<string, WhitelistEntry>,
  key: string,
  canonicalValue: string,
  role: string,
  suffix: string,
) {
  const existing = map.get(key);
  if (existing) {
    if (!existing.roles.includes(role)) {
      existing.roles.push(role);
      existing.channelType = pickPrimaryRoleLabel(existing.roles, suffix);
    }
    return;
  }
  const roles = [role];
  map.set(key, {
    channelType: pickPrimaryRoleLabel(roles, suffix),
    canonicalValue,
    roles,
  });
}

function buildOfficialWhitelist() {
  const upis = new Map<string, WhitelistEntry>();
  const emails = new Map<string, WhitelistEntry>();
  const phones = new Map<string, WhitelistEntry>();
  const domains = new Map<string, WhitelistEntry>();
  const socials = new Map<string, WhitelistEntry>();

  if (isUsableValue(clientConfig.payments.validUpiId)) {
    upis.set(clientConfig.payments.validUpiId.trim().toLowerCase(), {
      channelType: "Official SEBI @valid UPI Handle",
      canonicalValue: clientConfig.payments.validUpiId,
      roles: ["Verified Fee Collection UPI"],
    });
  }

  const emailSources: Array<{ value: string; role: string }> = [
    { value: clientConfig.contact.email, role: "General Contact" },
    ...clientConfig.escalationMatrix.map((row) => ({
      value: row.email,
      role: row.designation,
    })),
    {
      value: clientConfig.accessibility.email,
      role: "Accessibility Nodal Officer",
    },
  ];
  for (const source of emailSources) {
    if (isUsableValue(source.value)) {
      addRoleEntry(
        emails,
        normalizeEmail(source.value),
        source.value.trim(),
        source.role,
        "Email",
      );
    }
  }

  const phoneSources: Array<{ value: string; role: string }> = [
    { value: clientConfig.contact.phone, role: "General Contact" },
    ...clientConfig.escalationMatrix.map((row) => ({
      value: row.contactNo,
      role: row.designation,
    })),
    {
      value: clientConfig.accessibility.phone,
      role: "Accessibility Nodal Officer",
    },
  ];
  for (const source of phoneSources) {
    if (isUsableValue(source.value)) {
      const normalized = normalizeIndianPhone(source.value);
      if (normalized) {
        addRoleEntry(
          phones,
          normalized,
          source.value.trim(),
          source.role,
          "Phone Number",
        );
      }
    }
  }

  if (clientConfig.brand.websiteUrl) {
    const domain = normalizeDomain(clientConfig.brand.websiteUrl);
    if (domain) {
      domains.set(domain, {
        channelType: "Official Website Domain",
        canonicalValue: domain,
        roles: [clientConfig.brand.tradeName],
      });
    }
  }

  for (const handleItem of clientConfig.officialChannels?.socialHandles ?? []) {
    const normalized = normalizeSocialHandle(handleItem.handle);
    if (normalized) {
      socials.set(normalized, {
        channelType: `Official ${handleItem.platform} Handle`,
        canonicalValue: handleItem.handle.trim(),
        roles: [handleItem.platform],
      });
    }
  }

  return { upis, emails, phones, domains, socials };
}

const OFFICIAL_WHITELIST = buildOfficialWhitelist();

function verifyIdentifier(rawQuery: string): VerificationOutcome {
  const submittedQuery = rawQuery.trim();

  if (submittedQuery.includes("@")) {
    const lower = normalizeEmail(submittedQuery);
    const upiMatch = OFFICIAL_WHITELIST.upis.get(lower);
    if (upiMatch) {
      return { status: "verified", submittedQuery, match: upiMatch };
    }
    const emailMatch = OFFICIAL_WHITELIST.emails.get(lower);
    if (emailMatch) {
      return { status: "verified", submittedQuery, match: emailMatch };
    }
    const normalizedHandle = normalizeSocialHandle(submittedQuery);
    const socialMatch = normalizedHandle
      ? OFFICIAL_WHITELIST.socials.get(normalizedHandle)
      : undefined;
    if (socialMatch) {
      return { status: "verified", submittedQuery, match: socialMatch };
    }
    return { status: "unrecognized", submittedQuery };
  }

  const normalizedPhone = normalizeIndianPhone(submittedQuery);
  if (normalizedPhone) {
    const phoneMatch = OFFICIAL_WHITELIST.phones.get(normalizedPhone);
    if (phoneMatch) {
      return { status: "verified", submittedQuery, match: phoneMatch };
    }
  }

  const normalizedDomain = normalizeDomain(submittedQuery);
  if (normalizedDomain) {
    const domainMatch = OFFICIAL_WHITELIST.domains.get(normalizedDomain);
    if (domainMatch) {
      return { status: "verified", submittedQuery, match: domainMatch };
    }
  }

  const normalizedHandle = normalizeSocialHandle(submittedQuery);
  if (normalizedHandle) {
    const socialMatch = OFFICIAL_WHITELIST.socials.get(normalizedHandle);
    if (socialMatch) {
      return { status: "verified", submittedQuery, match: socialMatch };
    }
  }

  return { status: "unrecognized", submittedQuery };
}

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className="ml-1 inline-block h-3.5 w-3.5 shrink-0 align-[-0.125em]"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.25 3.75H3.75v8.5h8.5v-2.5M9.25 3.75h3v3M12.25 3.75 7.5 8.5"
      />
    </svg>
  );
}

/** Deterministic client-side verifier comparing user-supplied identifiers against `clientConfig`. */
export function OfficialChannelVerifier({
  idPrefix,
  headingLevel = "h2",
  reportLinkMode = "mailto",
}: OfficialChannelVerifierProps) {
  const { lang } = useLanguage();
  const t = translations[lang];
  const v = t.contact.verifier;

  const [query, setQuery] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState<VerificationOutcome | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const inputId = `${idPrefix}-channel-input`;
  const hintId = `${idPrefix}-channel-hint`;
  const errorId = `${idPrefix}-channel-error`;
  const headingId = `${idPrefix}-channel-verifier-heading`;

  const messagingPolicyNote =
    clientConfig.officialChannels?.messagingPolicyNote ??
    DEFAULT_MESSAGING_POLICY;

  const complianceOfficerEmail =
    clientConfig.escalationMatrix.find(
      (row) => row.designation === "Compliance Officer" && isUsableValue(row.email),
    )?.email ?? clientConfig.contact.email;

  const mailtoReportHref = `mailto:${complianceOfficerEmail}?subject=${encodeURIComponent(
    "Impersonation / Suspicious Channel Report",
  )}`;

  const demoQuickTests = [
    { label: v.chipUpi, value: clientConfig.payments.validUpiId },
    { label: v.chipEmail, value: clientConfig.contact.email },
    { label: v.chipTelegram, value: "@fake_tips_ra" },
  ] as const;

  const printEmails = Array.from(OFFICIAL_WHITELIST.emails.values());
  const printPhones = Array.from(OFFICIAL_WHITELIST.phones.values());
  const printDomains = Array.from(OFFICIAL_WHITELIST.domains.values());

  function runVerification(raw: string) {
    if (!raw.trim()) {
      setResult(null);
      setErrorMessage(v.emptyError);
      inputRef.current?.focus();
      return;
    }
    setErrorMessage("");
    setResult(verifyIdentifier(raw));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runVerification(query);
  }

  function handleQuickTest(sampleValue: string) {
    setQuery(sampleValue);
    runVerification(sampleValue);
  }

  function handleClear() {
    setQuery("");
    setErrorMessage("");
    setResult(null);
    inputRef.current?.focus();
  }

  const HeadingTag = headingLevel;
  const describedByIds = errorMessage ? `${hintId} ${errorId}` : hintId;

  return (
    <div className="paper-elevation print-avoid-break overflow-hidden rounded-lg border border-slate-300 border-t-2 border-t-[#0F2942] bg-white print:border-t-slate-900 print:shadow-none">
      <div className="px-5 py-6 sm:px-8 sm:py-7">
        <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-slate-600 uppercase">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-500"
          />
          <span>{v.eyebrow}</span>
        </p>

        <HeadingTag
          id={headingId}
          className="mt-2 font-serif text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl"
        >
          {v.heading}
        </HeadingTag>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-700">
          {v.intro}
        </p>

        {/* Interactive Form (screen-only) */}
        <form onSubmit={handleSubmit} noValidate className="no-print mt-6">
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-slate-900"
          >
            {v.inputLabel}
          </label>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <input
              ref={inputRef}
              id={inputId}
              name="channelIdentifier"
              type="text"
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="none"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                if (errorMessage) {
                  setErrorMessage("");
                }
              }}
              aria-invalid={Boolean(errorMessage)}
              aria-describedby={describedByIds}
              className="block min-h-[44px] w-full flex-1 rounded-md border border-border-strong bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors duration-150 ease-out placeholder:text-slate-500 hover:border-[#0F2942] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            />
            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="submit"
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-medium whitespace-nowrap text-white shadow-xs transition-[color,background-color,box-shadow] duration-150 ease-out hover:bg-[#163A5C] hover:shadow-sm focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none sm:flex-initial"
              >
                {v.verifyBtn}
              </button>
              {query || result || errorMessage ? (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-150 ease-out hover:border-[#0F2942] hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  {v.clearBtn}
                </button>
              ) : null}
            </div>
          </div>

          <p id={hintId} className="mt-2 text-xs leading-5 text-slate-600">
            {v.hint}
          </p>

          {errorMessage ? (
            <p
              id={errorId}
              role="alert"
              className="mt-2.5 text-sm font-medium text-red-700"
            >
              {errorMessage}
            </p>
          ) : null}

          {clientConfig.isDemoMode ? (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono text-[11px] tracking-[0.1em] text-slate-600 uppercase">
                {v.quickTestLabel}
              </span>
              {demoQuickTests.map((chip) => (
                <button
                  key={chip.value}
                  type="button"
                  onClick={() => handleQuickTest(chip.value)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center rounded-md border border-slate-300 bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-slate-800 transition-colors duration-150 ease-out hover:border-[#0F2942] hover:bg-white focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          ) : null}
        </form>

        {/* Live Result Ledger (separate from empty-input role="alert") */}
        <div role="status" aria-live="polite" className="no-print">
          {result?.status === "verified" && result.match ? (
            <div className="mt-5 rounded-md border border-emerald-200 border-l-4 border-l-[#065F46] bg-[#ECFDF5] p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  className="h-5 w-5 shrink-0 text-[#065F46]"
                >
                  <circle cx="10" cy="10" r="7.5" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m6.75 10.25 2.25 2.25 4.25-4.5"
                  />
                </svg>
                <StatusBadge variant="verified">
                  {v.verifiedBadge}
                </StatusBadge>
                <span
                  lang="en"
                  className="text-sm font-semibold text-[#065F46]"
                >
                  {result.match.channelType}
                </span>
              </div>

              <dl className="mt-3.5 grid grid-cols-1 gap-3 border-t border-emerald-200 pt-3.5 text-sm text-slate-900 sm:grid-cols-2">
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] tracking-[0.1em] text-slate-700 uppercase">
                    {v.canonicalLabel}
                  </dt>
                  <dd className="mt-0.5 font-mono font-semibold break-all text-[#0F2942] tabular-nums">
                    {result.match.canonicalValue}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] tracking-[0.1em] text-slate-700 uppercase">
                    {v.matchedQueryLabel}
                  </dt>
                  <dd className="mt-0.5 font-mono break-all text-slate-800">
                    {result.submittedQuery}
                  </dd>
                </div>
              </dl>

              {result.match.roles.length > 1 ? (
                <p className="mt-2.5 text-xs leading-5 text-slate-700">
                  {v.rolesLabel}
                  <span lang="en">{result.match.roles.join(", ")}</span>.
                </p>
              ) : null}

              <p className="mt-3 border-t border-emerald-200 pt-3 text-sm leading-6 text-slate-800">
                {v.crossCheckPrefix}
                <span className="font-mono font-medium break-all">
                  {clientConfig.payments.validUpiId}
                </span>
                {v.crossCheckMiddle}
                <a
                  href={clientConfig.regulatoryLinks.sebiCheck}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <span lang="en">SEBI Check</span>
                  <ExternalLinkIcon />
                  <span className="sr-only">{t.opensInNewTab}</span>
                </a>
                .
              </p>
            </div>
          ) : null}

          {result?.status === "unrecognized" ? (
            <div className="mt-5 rounded-md border border-red-200 border-l-4 border-l-red-700 bg-red-50 p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  className="h-5 w-5 shrink-0 text-red-800"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 3.25 2.75 16h14.5L10 3.25Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 8.25v3.5M10 14h.01"
                  />
                </svg>
                <StatusBadge variant="alert">
                  {v.unrecognizedBadge}
                </StatusBadge>
              </div>

              <p className="mt-3 text-sm leading-6 text-red-950">
                <strong className="font-semibold break-all">
                  {result.submittedQuery}
                </strong>{" "}
                {v.unrecognizedSuffix}
              </p>

              <p lang="en" className="mt-2 text-sm leading-6 text-red-900">
                {messagingPolicyNote}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-red-200 pt-3">
                <a
                  href={clientConfig.regulatoryLinks.sebiCheck}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-sm text-sm font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <span>{v.verifySebiCheck}</span>
                  <ExternalLinkIcon />
                  <span className="sr-only">{t.opensInNewTab}</span>
                </a>

                {reportLinkMode === "contact" ? (
                  <Link
                    href="/contact#inquiry-form"
                    className="inline-flex min-h-[44px] items-center rounded-sm text-sm font-semibold text-red-800 underline underline-offset-4 hover:text-red-950 focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {v.reportHandle}
                  </Link>
                ) : (
                  <a
                    href={mailtoReportHref}
                    className="inline-flex min-h-[44px] items-center rounded-sm text-sm font-semibold text-red-800 underline underline-offset-4 hover:text-red-950 focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {v.reportHandle}
                  </a>
                )}
              </div>
            </div>
          ) : null}
        </div>

        {/* Print-Safe Static Summary of Whitelisted Official Channels */}
        <div className="mt-5 hidden border-t border-slate-300 pt-4 text-sm text-slate-900 print:block">
          <p className="font-semibold">Verified Official Channels Summary</p>
          <dl className="mt-2 space-y-1.5">
            <div>
              <dt className="inline font-semibold">Official @valid UPI ID: </dt>
              <dd className="inline font-mono break-all">
                {clientConfig.payments.validUpiId}
              </dd>
            </div>
            {printEmails.map((entry) => (
              <div key={entry.canonicalValue}>
                <dt className="inline font-semibold">{entry.channelType}: </dt>
                <dd className="inline break-all">{entry.canonicalValue}</dd>
              </div>
            ))}
            {printPhones.map((entry) => (
              <div key={entry.canonicalValue}>
                <dt className="inline font-semibold">{entry.channelType}: </dt>
                <dd className="inline font-mono tabular-nums">
                  {entry.canonicalValue}
                </dd>
              </div>
            ))}
            {printDomains.map((entry) => (
              <div key={entry.canonicalValue}>
                <dt className="inline font-semibold">
                  Official Website Domain:{" "}
                </dt>
                <dd className="inline font-mono break-all">
                  {entry.canonicalValue}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs leading-5 text-slate-700">
            {messagingPolicyNote}
          </p>
        </div>
      </div>
    </div>
  );
}
