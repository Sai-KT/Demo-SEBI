"use client";

import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { StatusBadge } from "@/components/ui/StatusBadge";

export interface AccessibilityFeedbackFormProps {
  isDemoMode: boolean;
  nodalOfficerEmail: string;
  nodalOfficerPhone: string;
}

interface FeedbackErrors {
  fullName?: string;
  contact?: string;
  description?: string;
}

interface SubmittedFeedback {
  fullName: string;
  contact: string;
}

const INPUT_CLASS =
  "mt-1.5 block min-h-[44px] w-full rounded-md border border-border-strong bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors duration-150 ease-out hover:border-[#0F2942] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

const ERROR_FIELD_IDS: Record<keyof FeedbackErrors, string> = {
  fullName: "a11y-full-name",
  contact: "a11y-contact",
  description: "a11y-description",
};

const INLINE_LINK_CLASS =
  "rounded-sm text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

function toTelHref(value: string): string {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

/** Accessible feedback and barrier-reporting form with zero visual CAPTCHA. */
export function AccessibilityFeedbackForm({
  isDemoMode,
  nodalOfficerEmail,
  nodalOfficerPhone,
}: AccessibilityFeedbackFormProps) {
  const fullNameInputRef = useRef<HTMLInputElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const confirmationHeadingRef = useRef<HTMLHeadingElement>(null);
  const shouldFocusNameRef = useRef(false);

  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [pageLocation, setPageLocation] = useState("");
  const [assistiveTech, setAssistiveTech] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<FeedbackErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedFeedback | null>(null);

  useEffect(() => {
    if (submitted) {
      confirmationHeadingRef.current?.focus();
    } else if (shouldFocusNameRef.current) {
      shouldFocusNameRef.current = false;
      fullNameInputRef.current?.focus();
    }
  }, [submitted]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FeedbackErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!contact.trim() || contact.trim().length < 5) {
      nextErrors.contact = "Please enter a valid email address or phone number.";
    }
    if (!description.trim() || description.trim().length < 10) {
      nextErrors.description =
        "Please describe the accessibility barrier or support needed (at least 10 characters).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setErrors({});
    setSubmitted({
      fullName: fullName.trim(),
      contact: contact.trim(),
    });
  }

  function handleReset() {
    shouldFocusNameRef.current = true;
    setFullName("");
    setContact("");
    setPageLocation("");
    setAssistiveTech("");
    setDescription("");
    setErrors({});
    setSubmitted(null);
  }

  const errorEntries = Object.entries(errors).filter(
    (entry): entry is [keyof FeedbackErrors, string] => Boolean(entry[1]),
  );

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-emerald-200 bg-[#ECFDF5] p-6 text-[#065F46] print:border-slate-300 print:bg-white print:text-slate-900"
      >
        <StatusBadge variant="verified">
          Feedback Recorded ({isDemoMode ? "Demo Preview" : "Submitted"})
        </StatusBadge>
        <h3
          ref={confirmationHeadingRef}
          tabIndex={-1}
          className="mt-3 font-serif text-xl font-semibold text-slate-900 focus:outline-none"
        >
          Thank you, {submitted.fullName}
        </h3>
        <p className="mt-2 max-w-prose text-sm leading-6 text-slate-800">
          {isDemoMode
            ? "DEMO TEMPLATE ONLY: No personal information was transmitted or stored. In a live deployment, this report would be routed to the Accessibility Nodal Officer."
            : "Your accessibility feedback has been recorded for review by the Accessibility Nodal Officer."}
        </p>
        <p className="mt-3 max-w-prose text-sm leading-6 text-slate-800">
          For urgent assistance, contact the Nodal Officer directly at{" "}
          <a
            href={`mailto:${nodalOfficerEmail}`}
            className={INLINE_LINK_CLASS}
          >
            {nodalOfficerEmail}
          </a>{" "}
          or{" "}
          <a
            href={toTelHref(nodalOfficerPhone)}
            className={`font-mono tabular-nums ${INLINE_LINK_CLASS}`}
          >
            {nodalOfficerPhone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="no-print mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition-colors duration-150 ease-out hover:border-[#0F2942] hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Submit Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="print-avoid-break space-y-5 rounded-lg border border-slate-200 bg-white p-6"
    >
      {errorEntries.length > 0 ? (
        <div
          ref={errorSummaryRef}
          role="alert"
          tabIndex={-1}
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-900 focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <p className="font-semibold">
            Please review {errorEntries.length}{" "}
            {errorEntries.length === 1 ? "field" : "fields"} below:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errorEntries.map(([field, message]) => (
              <li key={field}>
                <a
                  href={`#${ERROR_FIELD_IDS[field]}`}
                  className="rounded-sm underline underline-offset-4 hover:text-red-950 focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="a11y-full-name"
            className="block text-sm font-medium text-slate-900"
          >
            Full Name{" "}
            <span className="font-normal text-slate-600">(Required)</span>
          </label>
          <input
            ref={fullNameInputRef}
            id="a11y-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "a11y-name-error" : undefined}
            className={INPUT_CLASS}
          />
          {errors.fullName ? (
            <p id="a11y-name-error" className="mt-1.5 text-sm text-red-700">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="a11y-contact"
            className="block text-sm font-medium text-slate-900"
          >
            Email Address or Phone Number{" "}
            <span className="font-normal text-slate-600">(Required)</span>
          </label>
          <input
            id="a11y-contact"
            name="contact"
            type="text"
            spellCheck={false}
            required
            value={contact}
            onChange={(event) => setContact(event.target.value)}
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? "a11y-contact-error" : undefined}
            className={INPUT_CLASS}
          />
          {errors.contact ? (
            <p id="a11y-contact-error" className="mt-1.5 text-sm text-red-700">
              {errors.contact}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="a11y-page"
            className="block text-sm font-medium text-slate-900"
          >
            Page or Section Encountered{" "}
            <span className="font-normal text-slate-600">(Optional)</span>
          </label>
          <input
            id="a11y-page"
            name="pageLocation"
            type="text"
            value={pageLocation}
            onChange={(event) => setPageLocation(event.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="a11y-assistive-tech"
            className="block text-sm font-medium text-slate-900"
          >
            Assistive Technology / Browser Used{" "}
            <span className="font-normal text-slate-600">(Optional)</span>
          </label>
          <input
            id="a11y-assistive-tech"
            name="assistiveTech"
            type="text"
            value={assistiveTech}
            onChange={(event) => setAssistiveTech(event.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="a11y-description"
          className="block text-sm font-medium text-slate-900"
        >
          Description of Accessibility Barrier or Support Needed{" "}
          <span className="font-normal text-slate-600">(Required)</span>
        </label>
        <textarea
          id="a11y-description"
          name="description"
          rows={4}
          required
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description
              ? "a11y-description-hint a11y-description-error"
              : "a11y-description-hint"
          }
          className={INPUT_CLASS}
        />
        <p
          id="a11y-description-hint"
          className="mt-1 text-xs leading-5 text-slate-600"
        >
          Minimum 10 characters.
        </p>
        {errors.description ? (
          <p
            id="a11y-description-error"
            className="mt-1 text-sm text-red-700"
          >
            {errors.description}
          </p>
        ) : null}
      </div>

      <div className="pt-1">
        <button
          type="submit"
          className="no-print inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 ease-out hover:bg-[#163A5C] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Submit Accessibility Feedback
        </button>
      </div>
    </form>
  );
}
