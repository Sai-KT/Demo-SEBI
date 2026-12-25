"use client";

import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { translations } from "@/data/translations";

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
  "mt-1.5 block min-h-[44px] w-full rounded-md border border-border-strong bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors duration-150 ease-out hover:border-[#0F2942] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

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
  const { lang } = useLanguage();
  const f = translations[lang].contact.form;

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
      nextErrors.fullName = f.errors.fullName;
    }
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = f.errors.email;
    }
    if (normalizedMobile && !INDIAN_MOBILE_REGEX.test(normalizedMobile)) {
      nextErrors.mobile = f.errors.mobile;
    }
    if (!isInquiryCategory(category)) {
      nextErrors.category = f.errors.category;
    }
    if (!trimmedMessage || trimmedMessage.length < 10) {
      nextErrors.message = f.errors.message;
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
          {isDemoMode ? f.confirmedBadgeDemo : f.confirmedBadgeLive}
        </StatusBadge>
        <h3
          ref={confirmationHeadingRef}
          tabIndex={-1}
          className="mt-3 font-serif text-xl font-semibold text-slate-900 focus:outline-none"
        >
          {f.thankYou} {submitted.fullName}
        </h3>
        <dl className="mt-3 space-y-1 text-sm leading-6 text-slate-800">
          <div>
            <dt className="inline font-semibold text-slate-900">
              {f.submittedCategory}:{" "}
            </dt>
            <dd className="inline">
              {f.categories[INQUIRY_CATEGORIES.indexOf(submitted.category)] ??
                submitted.category}
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold text-slate-900">
              {f.submittedEmail}:{" "}
            </dt>
            <dd className="inline break-all">{submitted.email}</dd>
          </div>
        </dl>
        <p className="mt-3 max-w-prose text-sm leading-6 text-slate-800">
          {isDemoMode ? f.demoSuccessBody : f.liveSuccessBody}
        </p>
        <p className="mt-3 max-w-prose text-sm leading-6 text-slate-800">
          <a
            href={`mailto:${officialEmail}`}
            className={`break-all ${INLINE_LINK_CLASS}`}
          >
            {officialEmail}
          </a>{" "}
          ·{" "}
          <a
            href={toTelHref(officialPhone)}
            className={`font-mono tabular-nums ${INLINE_LINK_CLASS}`}
          >
            {officialPhone}
          </a>
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="no-print mt-5 inline-flex min-h-[44px] items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {f.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="paper-elevation no-print space-y-5 rounded-lg border border-slate-300 border-t-2 border-t-[#0F2942] bg-white p-6 sm:p-7"
    >
      {errorEntries.length > 0 ? (
        <div
          ref={errorSummaryRef}
          role="alert"
          tabIndex={-1}
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-900 focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <p className="font-semibold">
            {f.reviewPrefix} {errorEntries.length}{" "}
            {errorEntries.length === 1 ? f.fieldSingle : f.fieldPlural}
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
            {f.fullName}{" "}
            <span className="font-normal text-slate-600">{f.requiredTag}</span>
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
            {f.email}{" "}
            <span className="font-normal text-slate-600">{f.requiredTag}</span>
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
            {f.mobile}{" "}
            <span className="font-normal text-slate-600">
              {lang === "hi" ? "(वैकल्पिक)" : "(Optional)"}
            </span>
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
            {f.mobileHint}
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
            {f.category}{" "}
            <span className="font-normal text-slate-600">{f.requiredTag}</span>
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
              className="block min-h-[44px] w-full cursor-pointer appearance-none rounded-md border border-border-strong bg-white py-2.5 pr-10 pl-3.5 text-sm text-slate-900 transition-colors duration-150 ease-out hover:border-[#0F2942] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <option value="">{f.selectCategory}</option>
              {INQUIRY_CATEGORIES.map((option, index) => (
                <option key={option} value={option}>
                  {f.categories[index] ?? option}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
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
          {f.message}{" "}
          <span className="font-normal text-slate-600">{f.requiredTag}</span>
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
          {f.messageHint}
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
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-[color,background-color,box-shadow] duration-150 ease-out hover:bg-[#163A5C] hover:shadow-sm focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {f.submit}
        </button>
        <p className="text-sm text-slate-600">
          {lang === "hi"
            ? "डीमैट, ब्रोकर या बैंकिंग क्रेडेंशियल साझा न करें।"
            : "Do not include demat, broker, or banking credentials."}
        </p>
      </div>
    </form>
  );
}
