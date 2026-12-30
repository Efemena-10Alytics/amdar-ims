/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { submitToZoho, ZOHO_RETURN_PATH } from "@/lib/submit-to-zoho";
import {
  COUNTRIES,
  JOB_LAB_CAREERS,
  JOB_LAB_QUESTIONS,
  ZOHO_JOB_LAB_REFERRER,
  ZOHO_JOB_LAB_URL,
  type QuestionOption,
} from "../_data/registration";
import { AlertIcon, Button, ChevronIcon, CrossIcon } from "./ui";

const CONTROL =
  "w-full rounded-[14px] bg-black/28 px-4 py-[15px] text-[16px] text-white inset-ring inset-ring-white/15 transition-shadow duration-200 scheme-dark placeholder:text-[#78989f] focus:shadow-[0_0_24px_-6px_rgb(91_231_255/0.6)] focus:inset-ring-[1.5px] focus:inset-ring-[#5be7ff] focus:outline-none [&_option]:bg-[#061a1f] [&_option]:text-white";

const CHIP =
  "min-h-11 rounded-full px-4 py-2.5 text-[14px] transition-all duration-180 ease-[cubic-bezier(0.2,0.8,0.2,1)] aria-pressed:bg-[#5be7ff] aria-pressed:font-bold aria-pressed:text-[#031216] aria-pressed:shadow-[0_0_22px_-4px_rgb(91_231_255/0.9)] aria-pressed:before:content-['✓_'] not-aria-pressed:bg-black/25 not-aria-pressed:text-[#dcebee] not-aria-pressed:inset-ring not-aria-pressed:inset-ring-white/15 not-aria-pressed:hover:inset-ring-[#5be7ff]";

const flagEmoji = (code: string) =>
  [...code.toUpperCase()]
    .map((c) => String.fromCodePoint(127397 + c.charCodeAt(0)))
    .join("");

const normalizeOption = (option: QuestionOption) =>
  typeof option === "string" ? { value: option, label: option } : option;

function getGclid(): string {
  try {
    return new URLSearchParams(window.location.search).get("gclid") || "";
  } catch {
    return "";
  }
}

function normalizePhoneNumber(rawInput: string, dial: string): string {
  const trimmed = rawInput.trim();
  const dialDigits = dial.replace(/\D/g, "");
  let digits = trimmed.replace(/\D/g, "");

  if (trimmed.startsWith("+") && digits.startsWith(dialDigits)) {
    digits = digits.slice(dialDigits.length);
  } else if (digits.startsWith(`00${dialDigits}`)) {
    digits = digits.slice(dialDigits.length + 2);
  }

  return digits.replace(/^0+/, "");
}

export interface ContactDetails {
  firstName: string;
  lastName: string;
  email: string;
  phoneCountryCode: string;
  phoneNumber: string;
  career: string;
}

export interface Step2Answers {
  country: string;
  visa: string;
  soon: string;
  referralSource: string;
}

export function useJobLabRegistration() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [contact, setContact] = useState<ContactDetails | null>(null);
  const [answers, setAnswers] = useState<Step2Answers>({
    country: "",
    visa: "",
    soon: "",
    referralSource: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const submitContact = useCallback((details: ContactDetails) => {
    setContact(details);
    setSubmitError("");
    setStep(2);
    setOverlayOpen(true);
  }, []);

  const setAnswer = useCallback((key: keyof Step2Answers, value: string) => {
    setAnswers((current) => ({ ...current, [key]: value }));
  }, []);

  const complete = useCallback(async () => {
    if (!contact || isSubmitting) return;
    setSubmitError("");
    setIsSubmitting(true);

    try {
      await submitToZoho(ZOHO_JOB_LAB_URL, {
        zf_referrer_name: ZOHO_JOB_LAB_REFERRER,
        zf_redirect_url: `${window.location.origin}${ZOHO_RETURN_PATH}`,
        zc_gad: getGclid(),
        SingleLine1: contact.firstName,
        SingleLine: contact.lastName,
        Email: contact.email,
        PhoneNumber_countrycodeval: contact.phoneCountryCode,
        PhoneNumber_countrycode: contact.phoneNumber,
        SingleLine2: answers.country.trim(),
        Dropdown1: answers.visa,
        Dropdown2: contact.career,
        Dropdown3: answers.soon,
        Dropdown: answers.referralSource,
      });
    } catch {
      setSubmitError(
        "We couldn't complete your registration. Please check your details and try again."
      );
      setIsSubmitting(false);
      return;
    }

    setOverlayOpen(false);
    setIsSubmitting(false);
    router.push("/career-consultation/thank-you");
  }, [answers, contact, isSubmitting, router]);

  return {
    step,
    overlayOpen,
    contact,
    answers,
    isSubmitting,
    submitError,
    submitContact,
    setAnswer,
    complete,
    openOverlay: () => setOverlayOpen(true),
    closeOverlay: () => {
      if (!isSubmitting) setOverlayOpen(false);
    },
  };
}

export type JobLabRegistrationState = ReturnType<typeof useJobLabRegistration>;

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-[14px] font-bold text-[#dcebee]">
        {label}
      </label>
      {children}
    </div>
  );
}

function FormError({ children }: { children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <p role="alert" className="text-[14px] font-bold text-[#ff9c8f]">
      {children}
    </p>
  );
}

function IncompleteNotice({
  titleId,
  className = "",
  children,
}: {
  titleId?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`mb-1 flex items-center gap-3.5 rounded-[18px] border-[1.5px] border-[#e8a020] bg-[#e8a020]/14 px-4 py-3.5 shadow-[0_0_50px_-14px_rgb(232_160_32/0.7)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="jl-animate-ring grid size-11 flex-none place-items-center rounded-full bg-[#e8a020] text-[#041f25]"
      >
        <AlertIcon />
      </span>
      <div>
        <b
          id={titleId}
          className="jl-font-head block text-[18px] leading-tight font-bold text-[#fbe282] min-[561px]:text-[21px]"
        >
          Your registration is not complete.
        </b>
        <span className="block text-[14px] leading-normal text-[#f3dfae] min-[561px]:text-[15px]">
          {children}
        </span>
      </div>
    </div>
  );
}

function validateContact({
  firstName,
  lastName,
  email,
  phoneNumber,
  career,
}: ContactDetails): string {
  if (!firstName) return "Please enter your first name.";
  if (!lastName) return "Please enter your last name.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return "Please enter a valid email address.";
  }
  if (phoneNumber.length < 6 || phoneNumber.length > 20) {
    return "Please enter a valid WhatsApp number.";
  }
  if (!career) return "Please choose the career path you are interested in.";
  return "";
}

function ContactForm({
  onSubmit,
}: {
  onSubmit: (details: ContactDetails) => void;
}) {
  const [countryCode, setCountryCode] = useState("gb");
  const [error, setError] = useState("");
  const country =
    COUNTRIES.find(({ code }) => code === countryCode) ?? COUNTRIES[0];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const firstName = String(data.get("firstName") ?? "").trim();
    const lastName = String(data.get("lastName") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phoneNumber = normalizePhoneNumber(
      String(data.get("phone") ?? ""),
      country.dial
    );
    const career = String(data.get("career") ?? "");

    const details: ContactDetails = {
      firstName,
      lastName,
      email,
      phoneCountryCode: country.dial,
      phoneNumber,
      career,
    };

    const problem = validateContact(details);
    setError(problem);
    if (!problem) onSubmit(details);
  }

  return (
    <div>
      <h2 className="text-[28px] font-black">Save your free Job Lab seat</h2>
      <p className="mt-2 mb-[22px] text-[15px] text-[#9fbdc4]">
        Takes 10 seconds. Then we take you straight to WhatsApp.
      </p>
      <form noValidate onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid grid-cols-1 gap-4 min-[561px]:grid-cols-2">
          <Field id="jl-firstName" label="First name">
            <input
              id="jl-firstName"
              name="firstName"
              autoComplete="given-name"
              maxLength={255}
              placeholder="e.g. Ada"
              required
              className={CONTROL}
            />
          </Field>
          <Field id="jl-lastName" label="Last name">
            <input
              id="jl-lastName"
              name="lastName"
              autoComplete="family-name"
              maxLength={255}
              placeholder="e.g. Okafor"
              required
              className={CONTROL}
            />
          </Field>
        </div>

        <Field id="jl-email" label="Email address">
          <input
            id="jl-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            placeholder="you@example.com"
            required
            className={CONTROL}
          />
        </Field>

        <Field id="jl-phone" label="Phone (WhatsApp preferable)">
          <div className="grid grid-cols-[auto_1fr] gap-2">
            <div className="relative min-w-[108px] rounded-[14px] bg-black/28 inset-ring inset-ring-white/15 focus-within:inset-ring-[1.5px] focus-within:inset-ring-[#5be7ff]">
              <span
                aria-hidden="true"
                className="pointer-events-none flex h-full items-center gap-2 px-3 font-bold text-white"
              >
                <img
                  src={`/landing-pages/job-lab/flags/${country.code}.png`}
                  alt=""
                  className="h-[18px] w-6 rounded-[3px] object-cover"
                />
                <span>{country.dial}</span>
                <ChevronIcon className="text-[#9fbdc4]" />
              </span>
              <select
                aria-label="Country code"
                value={countryCode}
                onChange={(event) => setCountryCode(event.target.value)}
                className="absolute inset-0 size-full cursor-pointer text-[16px] opacity-0 scheme-dark [&_option]:bg-[#061a1f] [&_option]:text-white"
              >
                {COUNTRIES.map(({ code, name, dial }) => (
                  <option key={code} value={code}>
                    {flagEmoji(code)} {name} ({dial})
                  </option>
                ))}
              </select>
            </div>
            <input
              id="jl-phone"
              name="phone"
              type="tel"
              autoComplete="tel-national"
              inputMode="tel"
              maxLength={20}
              placeholder="7123 456789"
              required
              className={CONTROL}
            />
          </div>
        </Field>

        <Field id="jl-career" label="Which career path are you interested in?">
          <select id="jl-career" name="career" required className={CONTROL}>
            <option value="">Choose a career</option>
            {JOB_LAB_CAREERS.map((option) => {
              const item = normalizeOption(option);
              return (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              );
            })}
          </select>
        </Field>

        <FormError>{error}</FormError>

        <Button type="submit">
          Save my seat <span aria-hidden="true">→</span>
        </Button>
      </form>
      <p className="mt-2 text-center text-[15px] text-[#9fbdc4]">
        Free. Online. Your details are only used to contact you about Amdari.
      </p>
    </div>
  );
}

export function RegisterCard({
  cardRef,
  registration,
}: {
  cardRef: React.RefObject<HTMLDivElement | null>;
  registration: JobLabRegistrationState;
}) {
  const { step, overlayOpen, submitContact, openOverlay } = registration;
  const actionRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (overlayOpen || !actionRef.current) return;
    actionRef.current.focus({ preventScroll: true });
    actionRef.current.scrollIntoView({ block: "center" });
  }, [overlayOpen]);

  return (
    <div
      ref={cardRef}
      id="register"
      className="jl-bg-card relative col-span-full row-span-2 scroll-mt-24 overflow-hidden rounded-[28px] p-[22px] shadow-[0_0_80px_-30px_rgb(91_231_255/0.5)] inset-ring inset-ring-[#5be7ff]/35 min-[561px]:p-7 min-[1061px]:col-auto"
    >
      <span id="book" className="scroll-mt-24" />
      {step === 1 && <ContactForm onSubmit={submitContact} />}

      {step === 2 && (
        <>
          <IncompleteNotice>
            Finish it in 30 seconds to keep your seat.
          </IncompleteNotice>
          <Button ref={actionRef} onClick={openOverlay} className="mt-4 w-full">
            Finish my registration <span aria-hidden="true">→</span>
          </Button>
        </>
      )}
    </div>
  );
}

const TITLE_ID = "jl-registration-title";

export function RegistrationOverlay({
  registration,
}: {
  registration: JobLabRegistrationState;
}) {
  const {
    step,
    overlayOpen,
    answers,
    isSubmitting,
    submitError,
    setAnswer,
    complete,
    closeOverlay,
  } = registration;
  const overlayRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (!overlayOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [overlayOpen]);

  useEffect(() => {
    if (!overlayOpen) return;
    if (overlayRef.current) overlayRef.current.scrollTop = 0;
    const first = bodyRef.current?.querySelector<HTMLElement>(
      "input, button, select, a"
    );
    first?.focus({ preventScroll: true });
  }, [overlayOpen, step]);

  useEffect(() => {
    if (!overlayOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeOverlay();
      if (event.key !== "Tab" || !overlayRef.current) return;
      const controls = overlayRef.current.querySelectorAll<HTMLElement>(
        "button, a[href], input, select"
      );
      if (!controls.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [overlayOpen, closeOverlay]);

  const total = JOB_LAB_QUESTIONS.length;
  const answered = JOB_LAB_QUESTIONS.filter(({ key }) =>
    Boolean(answers[key].trim())
  ).length;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const missing = JOB_LAB_QUESTIONS.filter(
      ({ key }) => !answers[key].trim()
    ).map(({ label }) => label.replace(/\?$/, ""));

    if (missing.length) {
      const more = missing.length > 3 ? ` and ${missing.length - 3} more.` : ".";
      setValidationError(`Please answer: ${missing.slice(0, 3).join("; ")}${more}`);
      return;
    }

    setValidationError("");
    void complete();
  }

  return (
    <div
      ref={overlayRef}
      hidden={!overlayOpen}
      className="fixed inset-0 z-100 flex items-start justify-center overflow-y-auto bg-[#010a0c]/70 px-2.5 py-3 backdrop-blur-[18px] backdrop-saturate-70 min-[561px]:px-4 min-[561px]:py-7"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={TITLE_ID}
        className="jl-bg-card jl-animate-pop relative my-auto w-full max-w-[640px] rounded-[30px] px-5 py-[26px] shadow-[0_60px_120px_-40px_rgb(0_0_0/0.9),0_0_90px_-30px_rgb(91_231_255/0.5)] inset-ring inset-ring-[#5be7ff]/40 min-[561px]:px-[30px] min-[561px]:py-8"
      >
        <button
          type="button"
          aria-label="Close. You can finish your registration later"
          onClick={closeOverlay}
          disabled={isSubmitting}
          className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white/8 text-white inset-ring inset-ring-white/15 disabled:opacity-50"
        >
          <CrossIcon strokeWidth={2.6} />
        </button>

        <div aria-hidden="true" className="mr-14 mb-[22px] flex gap-1.5">
          {[1, 2, 3].map((number) => (
            <span
              key={number}
              className={`h-1 flex-1 rounded-[9px] ${number <= step ? "bg-[#5be7ff]" : "bg-white/10"}`}
            />
          ))}
        </div>

        <div ref={bodyRef}>
          <IncompleteNotice titleId={TITLE_ID} className="mr-14">
            Finish these 4 quick questions to save your seat.
          </IncompleteNotice>

          <div className="jl-font-mono mt-3.5 mb-2 flex justify-between text-[12.5px] leading-[normal] font-semibold text-[#5be7ff]">
            <span>
              {answered} of {total} answered
            </span>
            <span>Almost there</span>
          </div>

          <div
            aria-hidden="true"
            className="h-1.5 overflow-hidden rounded-full bg-white/8"
          >
            <i
              style={{ width: `${Math.round((answered / total) * 100)}%` }}
              className="block h-full rounded-full bg-linear-to-r/srgb from-[#5be7ff] to-[#e8a020] transition-[width] duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
            />
          </div>

          <form noValidate onSubmit={handleSubmit} className="mt-[22px] grid gap-4">
            <div className="grid gap-6">
              {JOB_LAB_QUESTIONS.map((question) => {
                const id = `jl-q-${question.key}`;
                const value = answers[question.key];

                if (question.type === "text") {
                  return (
                    <Field key={question.key} id={id} label={question.label}>
                      <input
                        id={id}
                        type="text"
                        placeholder={question.placeholder}
                        autoComplete={question.autoComplete}
                        maxLength={question.maxLength}
                        value={value}
                        onChange={(event) =>
                          setAnswer(question.key, event.target.value)
                        }
                        className={CONTROL}
                      />
                    </Field>
                  );
                }

                const options = (question.options ?? []).map(normalizeOption);
                return (
                  <fieldset key={question.key}>
                    <legend className="mb-2.5 text-[14px] leading-[1.4] font-bold text-[#dcebee]">
                      {question.label}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {options.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          aria-pressed={value === option.value}
                          onClick={() => setAnswer(question.key, option.value)}
                          className={CHIP}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                );
              })}
            </div>

            <FormError>{validationError || submitError}</FormError>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving your seat…" : "Complete my registration"}{" "}
              {!isSubmitting && <span aria-hidden="true">→</span>}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
