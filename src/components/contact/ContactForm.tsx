"use client";

import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { StatusBadge } from "@/components/ui/StatusBadge";

export interface ContactFormProps {
  isDemoMode: boolean;
  officialEmail: string;
  officialPhone: string;
}

const INQUIRY_CATEGORIES = [
  "General Information",
  "Research Plans & Onboarding",
  "Billing & @valid UPI Verification",
  "Institutional / Media Inquiry",
  "Other",
] as const;

type InquiryCategory = (typeof INQUIRY_CATEGORIES)[number];

interface ContactFormErrors {
  fullName?: string;
  email?: string;
  mobile?: string;
  category?: string;
  message?: string;
}

interface SubmittedInquiry {
  fullName: string;
  email: string;
  category: InquiryCategory;
}

const FIELD_CLASS =
  "mt-1.5 block min-h-[44px] w-full rounded-md border border-border-strong bg-white px-3.5 py-2.5 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

const ERROR_FIELD_IDS: Record<keyof ContactFormErrors, string> = {
  fullName: "contact-full-name",
  email: "contact-email",
  mobile: "contact-mobile",
  category: "contact-category",
  message: "contact-message",
};

const INLINE_LINK_CLASS =
  "rounded-sm text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIAN_MOBILE_REGEX = /^(?:\+91)?[6-9]\d{9}$/;

function toTelHref(value: string): string {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

function isInquiryCategory(value: string): value is InquiryCategory {
  return (INQUIRY_CATEGORIES as readonly string[]).includes(value);
}

/** Accessible, CAPTCHA-free general inquiry form with honest Demo/Static submission states. */
export function ContactForm({
  isDemoMode,
  officialEmail,
  officialPhone,
}: ContactFormProps) {
  const fullNameInputRef = useRef<HTMLInputElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const confirmationHeadingRef = useRef<HTMLHeadingElement>(null);
  const shouldFocusNameRef = useRef(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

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

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const normalizedMobile = mobile.trim().replace(/[\s-]/g, "");
    const trimmedMessage = message.trim();

    const nextErrors: ContactFormErrors = {};

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (normalizedMobile && !INDIAN_MOBILE_REGEX.test(normalizedMobile)) {
      nextErrors.mobile =
        "Please enter a valid 10-digit Indian mobile number (optional +91 prefix).";
    }
    if (!isInquiryCategory(category)) {
      nextErrors.category = "Please select an inquiry category.";
    }
    if (!trimmedMessage || trimmedMessage.length < 10) {
      nextErrors.message =
        "Please enter your message (at least 10 characters).";
    }

    if (Object.keys(nextErrors).length > 0 || !isInquiryCategory(category)) {
      setErrors(nextErrors);
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setErrors({});
    setSubmitted({
      fullName: trimmedName,
      email: trimmedEmail,
      category,
    });
  }

  function handleReset() {
    shouldFocusNameRef.current = true;
    setFullName("");
    setEmail("");
    setMobile("");
    setCategory("");
    setMessage("");
    setErrors({});
    setSubmitted(null);
  }

  const errorEntries = Object.entries(errors).filter(
    (entry): entry is [keyof ContactFormErrors, string] => Boolean(entry[1]),
  );

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-emerald-200 bg-[#ECFDF5] p-6 text-[#065F46] print:border-slate-300 print:bg-white print:text-slate-900"
      >
        <StatusBadge variant="verified">
          {isDemoMode
            ? "Inquiry Preview Recorded (Demo Mode)"
            : "Inquiry Details Validated"}
        </StatusBadge>
        <h3
          ref={confirmationHeadingRef}
          tabIndex={-1}
          className="mt-3 font-serif text-xl font-semibold text-slate-900 focus:outline-none"
        >
          Thank you, {submitted.fullName}
        </h3>
        <dl className="mt-3 space-y-1 text-sm leading-6 text-slate-800">
          <div>
            <dt className="inline font-semibold text-slate-900">
              Inquiry Category:{" "}
            </dt>
            <dd className="inline">{submitted.category}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-slate-900">
              Reply Email:{" "}
            </dt>
            <dd className="inline break-all">{submitted.email}</dd>
          </div>
        </dl>
        <p className="mt-3 max-w-prose text-sm leading-6 text-slate-800">
          {isDemoMode
            ? "DEMO TEMPLATE ONLY: No personal information was transmitted or stored. In a live deployment, this form would require a connected backend email handler to deliver messages."
            : "This static form does not transmit messages electronically unless connected to a backend delivery service. Please contact our official email address or telephone line below for immediate assistance."}
        </p>
        <p className="mt-3 max-w-prose text-sm leading-6 text-slate-800">
          Direct official channels:{" "}
          <a
            href={`mailto:${officialEmail}`}
            className={`break-all ${INLINE_LINK_CLASS}`}
          >
            {officialEmail}
          </a>{" "}
          or{" "}
          <a
            href={toTelHref(officialPhone)}
            className={`font-mono tabular-nums ${INLINE_LINK_CLASS}`}
          >
            {officialPhone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="no-print mt-5 inline-flex min-h-[44px] items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="no-print space-y-5 rounded-lg border border-slate-200 bg-white p-6"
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
            {errorEntries.map(([field, msg]) => (
              <li key={field}>
                <a
                  href={`#${ERROR_FIELD_IDS[field]}`}
                  className="rounded-sm underline underline-offset-4 hover:text-red-950 focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-full-name"
            className="block text-sm font-medium text-slate-900"
          >
            Full Name{" "}
            <span className="font-normal text-slate-600">(Required)</span>
          </label>
          <input
            ref={fullNameInputRef}
            id="contact-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? "contact-full-name-error" : undefined
            }
            className={FIELD_CLASS}
          />
          {errors.fullName ? (
            <p
              id="contact-full-name-error"
              className="mt-1.5 text-sm text-red-700"
            >
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-slate-900"
          >
            Email Address{" "}
            <span className="font-normal text-slate-600">(Required)</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={FIELD_CLASS}
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-1.5 text-sm text-red-700">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-mobile"
            className="block text-sm font-medium text-slate-900"
          >
            Mobile Number{" "}
            <span className="font-normal text-slate-600">(Optional)</span>
          </label>
          <input
            id="contact-mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={mobile}
            onChange={(event) => setMobile(event.target.value)}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={
              errors.mobile
                ? "contact-mobile-hint contact-mobile-error"
                : "contact-mobile-hint"
            }
            className={FIELD_CLASS}
          />
          <p
            id="contact-mobile-hint"
            className="mt-1 text-xs leading-5 text-slate-600"
          >
            10-digit Indian mobile number (optional +91 prefix).
          </p>
          {errors.mobile ? (
            <p
              id="contact-mobile-error"
              className="mt-1 text-sm text-red-700"
            >
              {errors.mobile}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-category"
            className="block text-sm font-medium text-slate-900"
          >
            Inquiry Category{" "}
            <span className="font-normal text-slate-600">(Required)</span>
          </label>
          <div className="relative mt-1.5">
            <select
              id="contact-category"
              name="category"
              required
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={
                errors.category ? "contact-category-error" : undefined
              }
              className="block min-h-[44px] w-full appearance-none rounded-md border border-border-strong bg-white py-2.5 pr-10 pl-3.5 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              <option value="">Select an inquiry category</option>
              {INQUIRY_CATEGORIES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-700"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4 6 4 4 4-4"
              />
            </svg>
          </div>
          {errors.category ? (
            <p
              id="contact-category-error"
              className="mt-1.5 text-sm text-red-700"
            >
              {errors.category}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-slate-900"
        >
          Message{" "}
          <span className="font-normal text-slate-600">(Required)</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message
              ? "contact-message-hint contact-message-error"
              : "contact-message-hint"
          }
          className={`${FIELD_CLASS} min-h-[120px]`}
        />
        <p
          id="contact-message-hint"
          className="mt-1 text-xs leading-5 text-slate-600"
        >
          Minimum 10 characters.
        </p>
        {errors.message ? (
          <p id="contact-message-error" className="mt-1 text-sm text-red-700">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 ease-out hover:bg-[#163A5C] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Submit General Inquiry
        </button>
        <p className="text-sm text-slate-600">
          Do not include demat, broker, or banking credentials.
        </p>
      </div>
    </form>
  );
}
