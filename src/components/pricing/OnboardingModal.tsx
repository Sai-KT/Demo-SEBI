"use client";

import type { FormEvent, RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { ServicePlan } from "@/types/config";

export interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlanId: string;
  plans: readonly ServicePlan[];
  isDemoMode: boolean;
  triggerRef?: RefObject<HTMLButtonElement | null>;
}

interface OnboardingFormErrors {
  fullName?: string;
  email?: string;
  mobile?: string;
  selectedPlanId?: string;
  disabilityStatus?: string;
  mitcAccepted?: string;
}

interface SubmittedOnboardingSummary {
  fullName: string;
  planName: string;
  disabilityStatus: string;
  assistedCallback: boolean;
}

const DISABILITY_STATUS_OPTIONS = [
  "None",
  "Person with Disability (PwD) — prefer accessible format",
  "Prefer not to say",
] as const;

const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

const INPUT_BASE_CLASS =
  "mt-1.5 block min-h-[44px] w-full rounded-md border border-border-strong bg-white px-3.5 py-2.5 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

const CHECKBOX_CLASS =
  "mt-0.5 h-5 w-5 shrink-0 rounded border border-border-strong accent-[#0F2942] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function isValidIndianMobile(value: string): boolean {
  const digits = value.replace(/[\s\-()]/g, "");
  return /^(?:\+?91)?[6-9]\d{9}$/.test(digits);
}

interface OnboardingModalContentProps {
  onClose: () => void;
  initialPlanId: string;
  plans: readonly ServicePlan[];
  isDemoMode: boolean;
  triggerRef?: RefObject<HTMLButtonElement | null>;
}

function OnboardingModalContent({
  onClose,
  initialPlanId,
  plans,
  isDemoMode,
  triggerRef,
}: OnboardingModalContentProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const confirmationHeadingRef = useRef<HTMLHeadingElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [selectedPlanId, setSelectedPlanId] = useState(
    () => plans.find((plan) => plan.id === initialPlanId)?.id ?? plans[0]?.id ?? "",
  );
  const [disabilityStatus, setDisabilityStatus] = useState("");
  const [assistedCallback, setAssistedCallback] = useState(false);
  const [mitcAccepted, setMitcAccepted] = useState(false);
  const [errors, setErrors] = useState<OnboardingFormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedOnboardingSummary | null>(
    null,
  );

  // Body scroll lock, Escape/Tab trap, initial focus, and focus restoration.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const savedTrigger =
      triggerRef?.current ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);

    document.body.style.overflow = "hidden";
    titleRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }

      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusables.length === 0) {
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (
          active === first ||
          active === dialogRef.current ||
          !dialogRef.current.contains(active) ||
          active === titleRef.current ||
          active === confirmationHeadingRef.current
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialogRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      savedTrigger?.focus();
    };
  }, [onClose, triggerRef]);

  // Move focus cleanly into confirmation panel after valid submission.
  useEffect(() => {
    if (submitted) {
      confirmationHeadingRef.current?.focus();
    }
  }, [submitted]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: OnboardingFormErrors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!email.trim() || !isValidEmail(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!mobile.trim() || !isValidIndianMobile(mobile)) {
      nextErrors.mobile =
        "Please enter a valid 10-digit Indian mobile number (optional +91 prefix).";
    }
    if (!plans.some((plan) => plan.id === selectedPlanId)) {
      nextErrors.selectedPlanId = "Please select a research plan.";
    }
    if (!disabilityStatus) {
      nextErrors.disabilityStatus = "Please select your disability status option.";
    }
    if (!mitcAccepted) {
      nextErrors.mitcAccepted =
        "Please confirm that you have reviewed the MITC before submitting.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    const planName =
      plans.find((plan) => plan.id === selectedPlanId)?.name ?? selectedPlanId;

    setErrors({});
    setSubmitted({
      fullName: fullName.trim(),
      planName,
      disabilityStatus,
      assistedCallback,
    });
  }

  const errorEntries = Object.entries(errors).filter(
    (entry): entry is [keyof OnboardingFormErrors, string] =>
      Boolean(entry[1]),
  );

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-[1px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-modal-title"
        aria-describedby="onboarding-modal-desc"
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-lg border border-slate-300 bg-white p-6 shadow-xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="min-w-0">
            <h2
              ref={titleRef}
              id="onboarding-modal-title"
              tabIndex={-1}
              className="font-serif text-2xl font-semibold tracking-tight text-slate-900 focus:outline-none"
            >
              Onboarding Request
            </h2>
            <p
              id="onboarding-modal-desc"
              className="mt-1 text-sm leading-6 text-slate-600"
            >
              No payment is collected here. Mandatory KYC verification and
              verifiable MITC consent precede any fee remittance.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close onboarding request dialog"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-900 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 space-y-5"
          >
            <div className="space-y-3 rounded-lg border border-emerald-200 bg-[#ECFDF5] p-5 text-[#065F46]">
              <StatusBadge variant="verified">
                Request Recorded ({isDemoMode ? "Demo Preview" : "Received"})
              </StatusBadge>
              <h3
                ref={confirmationHeadingRef}
                tabIndex={-1}
                className="font-serif text-xl font-semibold text-slate-900 focus:outline-none"
              >
                Thank you, {submitted.fullName}
              </h3>
              <p className="text-sm leading-6 text-slate-800">
                {isDemoMode
                  ? "DEMO TEMPLATE ONLY: No personal data has been transmitted, saved, or shared with any third party. In a live deployment, the onboarding team would contact you to complete KYC and verifiable MITC consent."
                  : "Your onboarding inquiry has been recorded. Our compliance team will reach out with KYC verification steps and verifiable MITC consent instructions before any fee collection."}
              </p>
            </div>

            <dl className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm">
              <div className="py-3">
                <dt className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                  Selected Plan
                </dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {submitted.planName}
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                  Disability Status
                </dt>
                <dd className="mt-1 text-slate-900">
                  {submitted.disabilityStatus}
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                  Assisted Callback
                </dt>
                <dd className="mt-1 text-slate-900">
                  {submitted.assistedCallback ? "Requested" : "Not requested"}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 ease-out hover:bg-[#163A5C] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Done &amp; Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {errorEntries.length > 0 ? (
              <div
                ref={errorSummaryRef}
                role="alert"
                aria-live="polite"
                tabIndex={-1}
                className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-900 focus:outline-none"
              >
                <p className="font-semibold">
                  Please review {errorEntries.length}{" "}
                  {errorEntries.length === 1 ? "field" : "fields"} below:
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {errorEntries.map(([field, message]) => (
                    <li key={field}>{message}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div aria-live="polite" className="sr-only" />
            )}

            <div>
              <label
                htmlFor="onboarding-full-name"
                className="block text-sm font-medium text-slate-900"
              >
                Full Name{" "}
                <span className="font-normal text-slate-600">(Required)</span>
              </label>
              <input
                id="onboarding-full-name"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? "onboarding-full-name-error" : undefined
                }
                className={INPUT_BASE_CLASS}
              />
              {errors.fullName ? (
                <p
                  id="onboarding-full-name-error"
                  className="mt-1.5 text-sm text-red-700"
                >
                  {errors.fullName}
                </p>
              ) : null}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="onboarding-email"
                  className="block text-sm font-medium text-slate-900"
                >
                  Email Address{" "}
                  <span className="font-normal text-slate-600">(Required)</span>
                </label>
                <input
                  id="onboarding-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "onboarding-email-error" : undefined
                  }
                  className={INPUT_BASE_CLASS}
                />
                {errors.email ? (
                  <p
                    id="onboarding-email-error"
                    className="mt-1.5 text-sm text-red-700"
                  >
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="onboarding-mobile"
                  className="block text-sm font-medium text-slate-900"
                >
                  Mobile Number{" "}
                  <span className="font-normal text-slate-600">(Required)</span>
                </label>
                <input
                  id="onboarding-mobile"
                  name="mobile"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={mobile}
                  onChange={(event) => setMobile(event.target.value)}
                  aria-invalid={Boolean(errors.mobile)}
                  aria-describedby={
                    errors.mobile
                      ? "onboarding-mobile-hint onboarding-mobile-error"
                      : "onboarding-mobile-hint"
                  }
                  className={INPUT_BASE_CLASS}
                />
                <p
                  id="onboarding-mobile-hint"
                  className="mt-1 text-xs leading-5 text-slate-600"
                >
                  10-digit Indian number (optional +91 prefix).
                </p>
                {errors.mobile ? (
                  <p
                    id="onboarding-mobile-error"
                    className="mt-1 text-sm text-red-700"
                  >
                    {errors.mobile}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="onboarding-plan"
                className="block text-sm font-medium text-slate-900"
              >
                Research Plan{" "}
                <span className="font-normal text-slate-600">(Required)</span>
              </label>
              <select
                id="onboarding-plan"
                name="selectedPlanId"
                required
                value={selectedPlanId}
                onChange={(event) => setSelectedPlanId(event.target.value)}
                aria-invalid={Boolean(errors.selectedPlanId)}
                aria-describedby={
                  errors.selectedPlanId ? "onboarding-plan-error" : undefined
                }
                className={INPUT_BASE_CLASS}
              >
                {plans.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.name} ({plan.billingCycle})
                  </option>
                ))}
              </select>
              {errors.selectedPlanId ? (
                <p
                  id="onboarding-plan-error"
                  className="mt-1.5 text-sm text-red-700"
                >
                  {errors.selectedPlanId}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="onboarding-disability-status"
                className="block text-sm font-medium text-slate-900"
              >
                Disability Status{" "}
                <span className="font-normal text-slate-600">(Required)</span>
              </label>
              <select
                id="onboarding-disability-status"
                name="disabilityStatus"
                required
                value={disabilityStatus}
                onChange={(event) => setDisabilityStatus(event.target.value)}
                aria-invalid={Boolean(errors.disabilityStatus)}
                aria-describedby={
                  errors.disabilityStatus
                    ? "onboarding-disability-hint onboarding-disability-error"
                    : "onboarding-disability-hint"
                }
                className={INPUT_BASE_CLASS}
              >
                <option value="">Select an option</option>
                {DISABILITY_STATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <p
                id="onboarding-disability-hint"
                className="mt-1.5 text-sm leading-5 text-slate-600"
              >
                Collected solely to provide accessible document formats and
                onboarding support in line with SEBI digital accessibility
                guidelines.
              </p>
              {errors.disabilityStatus ? (
                <p
                  id="onboarding-disability-error"
                  className="mt-1.5 text-sm text-red-700"
                >
                  {errors.disabilityStatus}
                </p>
              ) : null}
            </div>

            <div className="space-y-4 rounded-md border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start gap-3">
                <input
                  id="onboarding-assisted-callback"
                  name="assistedCallback"
                  type="checkbox"
                  checked={assistedCallback}
                  onChange={(event) => setAssistedCallback(event.target.checked)}
                  className={CHECKBOX_CLASS}
                />
                <label
                  htmlFor="onboarding-assisted-callback"
                  className="text-sm leading-6 text-slate-800"
                >
                  Request an assisted onboarding callback from our team.
                </label>
              </div>

              <div>
                <div className="flex items-start gap-3">
                  <input
                    id="onboarding-mitc-ack"
                    name="mitcAccepted"
                    type="checkbox"
                    required
                    checked={mitcAccepted}
                    onChange={(event) => setMitcAccepted(event.target.checked)}
                    aria-invalid={Boolean(errors.mitcAccepted)}
                    aria-describedby={
                      errors.mitcAccepted ? "onboarding-mitc-error" : undefined
                    }
                    className={CHECKBOX_CLASS}
                  />
                  <label
                    htmlFor="onboarding-mitc-ack"
                    className="text-sm leading-6 text-slate-800"
                  >
                    I confirm that I have reviewed the{" "}
                    <a
                      href="/disclosures#mitc"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                    >
                      Most Important Terms &amp; Conditions (MITC)
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>{" "}
                    and understand that KYC verification and verifiable consent
                    are mandatory before any fee collection.{" "}
                    <span className="text-slate-600">(Required)</span>
                  </label>
                </div>
                {errors.mitcAccepted ? (
                  <p
                    id="onboarding-mitc-error"
                    className="mt-1.5 pl-8 text-sm text-red-700"
                  >
                    {errors.mitcAccepted}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="no-print inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 ease-out hover:bg-[#163A5C] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Submit Onboarding Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/** Accessible onboarding dialog that cleanly resets form state on every reopen. */
export function OnboardingModal({
  isOpen,
  onClose,
  initialPlanId,
  plans,
  isDemoMode,
  triggerRef,
}: OnboardingModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <OnboardingModalContent
      key={initialPlanId}
      onClose={onClose}
      initialPlanId={initialPlanId}
      plans={plans}
      isDemoMode={isDemoMode}
      triggerRef={triggerRef}
    />
  );
}
