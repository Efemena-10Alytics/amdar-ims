/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { submitToZoho, ZOHO_RETURN_PATH } from "@/lib/submit-to-zoho";
import {
  COUNTRY_CODES,
  TECH_CAREER_OPTIONS,
  TECH_CAREER_QUESTIONS,
  ZOHO_TECH_CAREER_REFERRER,
  ZOHO_TECH_CAREER_URL,
  type CountryDial,
  type QuestionOption,
} from "../_data/registration";
import {
  ERROR,
  FIELD,
  FINE_PRINT,
  FORM,
  FORM_CARD,
  FORM_TITLE,
  INPUT,
  LABEL,
  tcButton,
} from "./ui";

const CHIP =
  "min-h-11 cursor-pointer rounded-xl bg-white/4 px-[15px] py-2.5 text-[14px] text-[#dcebee] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)] transition-all duration-180 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:bg-white/8 hover:shadow-[inset_0_0_0_1px_rgba(127,227,245,.5)] aria-pressed:bg-[linear-gradient(180deg,#2B93AE,#1B6F86)] aria-pressed:font-bold aria-pressed:text-white aria-pressed:shadow-[inset_0_0_0_1px_rgba(127,227,245,.7),0_0_18px_-4px_rgba(51,166,194,.8)] aria-pressed:before:content-['✓_']";

const STEP_ON =
  "after:absolute after:inset-0 after:bg-[linear-gradient(90deg,#33A6C2,#7FE3F5)] after:shadow-[0_0_12px_#33A6C2]";

const normalizeOption = (option: QuestionOption) =>
  typeof option === "string" ? { value: option, label: option } : option;

function toEmoji(code: string): string {
  return code
    .toUpperCase()
    .replace(/./g, (letter) =>
      String.fromCodePoint(127397 + letter.charCodeAt(0))
    );
}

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

export interface TechCareerAnswers {
  firstName: string;
  lastName: string;
  email: string;
  phoneCountryCode: string;
  phoneNumber: string;
  career: string;
  country: string;
  visa: string;
  soon: string;
  referralSource: string;
}

export function useTechCareerRegistration() {
  const router = useRouter();
  const [answers, setAnswers] = useState<TechCareerAnswers>({
    firstName: "",
    lastName: "",
    email: "",
    phoneCountryCode: "+44",
    phoneNumber: "",
    career: "",
    country: "",
    visa: "",
    soon: "",
    referralSource: "",
  });
  const [step, setStep] = useState<1 | 2>(1);
  const [cardView, setCardView] = useState<"form" | "pending">("form");
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [detailsError, setDetailsError] = useState("");
  const [questionsError, setQuestionsError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setAnswer = useCallback(
    (key: keyof TechCareerAnswers, value: string) => {
      setAnswers((current) => ({ ...current, [key]: value }));
    },
    []
  );

  const submitDetails = useCallback(
    ({
      firstName,
      lastName,
      email,
      country,
      phone,
    }: {
      firstName: string;
      lastName: string;
      email: string;
      country: CountryDial;
      phone: string;
    }) => {
      const phoneNumber = normalizePhoneNumber(phone, country.dial);
      if (!firstName) return setDetailsError("Please enter your first name.");
      if (!lastName) return setDetailsError("Please enter your last name.");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        return setDetailsError("Please enter a valid email address.");
      }
      if (phoneNumber.length < 6 || phoneNumber.length > 20) {
        return setDetailsError("Please enter a valid WhatsApp number.");
      }
      if (!answers.career) {
        return setDetailsError(
          "Please choose the career path you are interested in."
        );
      }

      setDetailsError("");
      setQuestionsError("");
      setAnswers((current) => ({
        ...current,
        firstName,
        lastName,
        email,
        phoneCountryCode: country.dial,
        phoneNumber,
      }));
      setStep(2);
      setOverlayOpen(true);
    },
    [answers.career]
  );

  const submitQuestions = useCallback(async () => {
    if (isSubmitting) return;

    const missing = TECH_CAREER_QUESTIONS.filter(
      ({ key }) => !answers[key].trim()
    ).map(({ label }) => label.replace(/\?$/, ""));

    if (missing.length) {
      const rest =
        missing.length > 3 ? ` and ${missing.length - 3} more.` : ".";
      setQuestionsError(`Please answer: ${missing.slice(0, 3).join("; ")}${rest}`);
      return;
    }

    setQuestionsError("");
    setIsSubmitting(true);

    try {
      await submitToZoho(ZOHO_TECH_CAREER_URL, {
        zf_referrer_name: ZOHO_TECH_CAREER_REFERRER,
        zf_redirect_url: `${window.location.origin}${ZOHO_RETURN_PATH}`,
        zc_gad: getGclid(),
        SingleLine: answers.firstName,
        SingleLine1: answers.lastName,
        Email1: answers.email,
        PhoneNumber1_countrycodeval: answers.phoneCountryCode,
        PhoneNumber1_countrycode: answers.phoneNumber,
        SingleLine2: answers.country.trim(),
        Dropdown1: answers.soon,
        Dropdown: answers.visa,
        Dropdown3: answers.career,
        Dropdown2: answers.referralSource,
      });
    } catch {
      setQuestionsError(
        "We couldn't complete your registration. Please check your details and try again."
      );
      setIsSubmitting(false);
      return;
    }

    setOverlayOpen(false);
    setIsSubmitting(false);
    router.push("/portfolio-session/thank-you");
  }, [answers, isSubmitting, router]);

  const closeOverlay = useCallback(() => {
    if (isSubmitting) return;
    setOverlayOpen(false);
    setCardView("pending");
  }, [isSubmitting]);

  return {
    answers,
    step,
    cardView,
    overlayOpen,
    detailsError,
    questionsError,
    isSubmitting,
    setAnswer,
    submitDetails,
    submitQuestions,
    closeOverlay,
    resume: () => setOverlayOpen(true),
  };
}

export type TechCareerRegistrationState = ReturnType<
  typeof useTechCareerRegistration
>;

function CountryCodeSelect({
  country,
  onChange,
}: {
  country: CountryDial;
  onChange: (next: CountryDial) => void;
}) {
  return (
    <div className="relative min-w-[108px] rounded-xl bg-white/5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)] focus-within:shadow-[inset_0_0_0_1.5px_#33a6c2,0_0_0_5px_rgba(51,166,194,0.18)]">
      <span
        className="pointer-events-none flex h-full items-center gap-2 px-3 font-bold text-white"
        aria-hidden="true"
      >
        <img
          className="h-[18px] w-6 rounded-[3px] object-cover"
          alt=""
          width={24}
          height={18}
          src={`/landing-pages/tech-career/flags/${country.code}.png`}
        />
        <span>{country.dial}</span>
        <svg
          className="stroke-[#a9c6cd]"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1E5563"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
      <select
        className="absolute inset-0 size-full cursor-pointer text-[16px] opacity-0"
        aria-label="Country code"
        value={country.code}
        onChange={(event) => {
          const found = COUNTRY_CODES.find(
            (item) => item.code === event.target.value
          );
          if (found) onChange(found);
        }}
      >
        {COUNTRY_CODES.map((item) => (
          <option key={item.code} value={item.code}>
            {`${toEmoji(item.code)} ${item.name} (${item.dial})`}
          </option>
        ))}
      </select>
    </div>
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
      className={`${className} mb-1 flex items-center gap-3.5 rounded-2xl border-[1.5px] border-[#e8a020] bg-[linear-gradient(110deg,rgba(232,160,32,.22),rgba(232,160,32,.08))] p-3.5 shadow-[0_0_40px_-12px_rgba(232,160,32,.6)] min-[561px]:px-4`}
    >
      <span
        className="tc-animate-alert grid size-11 flex-none place-items-center rounded-full bg-[#e8a020]"
        aria-hidden="true"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#041F25"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path d="M12 7v6" />
          <path d="M12 17h.01" />
        </svg>
      </span>
      <div>
        <b
          id={titleId}
          className="tc-font-head block text-[18px] leading-tight text-[#fbe282] min-[561px]:text-[21px]"
        >
          Your registration is not complete.
        </b>
        <span className="text-[14px] text-[#F3DFAE] min-[561px]:text-[15px]">
          {children}
        </span>
      </div>
    </div>
  );
}

export function RegisterCard({
  registration,
  cardRef,
  nameRef,
}: {
  registration: TechCareerRegistrationState;
  cardRef: React.RefObject<HTMLDivElement | null>;
  nameRef: React.RefObject<HTMLInputElement | null>;
}) {
  const {
    answers,
    cardView,
    overlayOpen,
    detailsError,
    setAnswer,
    submitDetails,
    resume,
  } = registration;
  const [country, setCountry] = useState<CountryDial>(COUNTRY_CODES[0]);
  const resumeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (cardView === "pending" && !overlayOpen) resumeRef.current?.focus();
  }, [cardView, overlayOpen]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    submitDetails({
      firstName: String(data.get("firstName") ?? "").trim(),
      lastName: String(data.get("lastName") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      country,
    });
  }

  return (
    <div
      className={`${FORM_CARD} px-5 py-8 min-[390px]:px-[30px]`}
      id="register"
      ref={cardRef}
    >
      <span id="book" className="scroll-mt-24" />
      <div hidden={cardView !== "form"}>
        <h2 className={FORM_TITLE}>Save your free seat</h2>
        <p className="mt-2 mb-[22px] text-[15px] text-[#a9c6cd]">
          Takes 10 seconds. Then we take you straight to WhatsApp.
        </p>
        <form className={FORM} noValidate onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2">
            <div className={FIELD}>
              <label className={LABEL} htmlFor="tc-firstName">
                First name
              </label>
              <input
                className={INPUT}
                id="tc-firstName"
                name="firstName"
                autoComplete="given-name"
                maxLength={255}
                placeholder="e.g. Ada"
                required
                ref={nameRef}
              />
            </div>
            <div className={FIELD}>
              <label className={LABEL} htmlFor="tc-lastName">
                Last name
              </label>
              <input
                className={INPUT}
                id="tc-lastName"
                name="lastName"
                autoComplete="family-name"
                maxLength={255}
                placeholder="e.g. Okafor"
                required
              />
            </div>
          </div>

          <div className={FIELD}>
            <label className={LABEL} htmlFor="tc-email">
              Email address
            </label>
            <input
              className={INPUT}
              id="tc-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={255}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className={FIELD}>
            <label className={LABEL} htmlFor="tc-phone">
              Phone (WhatsApp preferable)
            </label>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
              <CountryCodeSelect country={country} onChange={setCountry} />
              <input
                className={INPUT}
                id="tc-phone"
                name="phone"
                type="tel"
                autoComplete="tel-national"
                inputMode="tel"
                maxLength={20}
                placeholder="7123 456789"
                required
              />
            </div>
          </div>

          <div className={FIELD}>
            <label className={LABEL} htmlFor="tc-career">
              Which career path are you interested in?
            </label>
            <select
              id="tc-career"
              className={INPUT}
              name="career"
              required
              value={answers.career}
              onChange={(event) => setAnswer("career", event.target.value)}
            >
              <option value="">Choose a career</option>
              {TECH_CAREER_OPTIONS.map((career) => (
                <option key={career} value={career}>
                  {career}
                </option>
              ))}
            </select>
          </div>

          <p className={ERROR} role="alert" hidden={!detailsError}>
            {detailsError}
          </p>

          <button className={tcButton("amber")} type="submit">
            Save my seat <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className={FINE_PRINT}>
          Free. Online. Your details are only used to contact you about Amdari.
        </p>
      </div>

      <div hidden={cardView === "form"}>
        <IncompleteNotice>
          Finish it in 30 seconds to keep your seat.
        </IncompleteNotice>
        <button
          className={`${tcButton("amber")} mt-4 w-full`}
          type="button"
          ref={resumeRef}
          onClick={resume}
        >
          Finish my registration <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}

export function RegistrationOverlay({
  registration,
}: {
  registration: TechCareerRegistrationState;
}) {
  const {
    answers,
    step,
    overlayOpen,
    questionsError,
    isSubmitting,
    setAnswer,
    submitQuestions,
    closeOverlay,
  } = registration;
  const overlayRef = useRef<HTMLDivElement>(null);
  const started = step > 1;
  const total = TECH_CAREER_QUESTIONS.length;
  const answered = TECH_CAREER_QUESTIONS.filter(({ key }) =>
    Boolean(answers[key].trim())
  ).length;

  useEffect(() => {
    if (!overlayOpen) return;
    const overlay = overlayRef.current;
    if (!overlay) return;
    overlay.scrollTop = 0;
    const timer = setTimeout(() => {
      overlay
        .querySelector<HTMLElement>("#tc-step2 input, #tc-step2 button, #tc-step2 select")
        ?.focus({ preventScroll: true });
    }, 60);
    return () => clearTimeout(timer);
  }, [overlayOpen, step]);

  useEffect(() => {
    if (!overlayOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeOverlay();
      if (event.key !== "Tab" || !overlayRef.current) return;
      const fields = [
        ...overlayRef.current.querySelectorAll<HTMLElement>(
          "button, a[href], input, select"
        ),
      ].filter((field) => field.offsetParent !== null);
      if (!fields.length) return;
      const first = fields[0];
      const last = fields[fields.length - 1];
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

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitQuestions();
  }

  return (
    <div
      className="fixed inset-0 z-100 flex items-start justify-center overflow-y-auto bg-[rgba(2,14,18,.6)] px-2.5 py-3 backdrop-blur-lg backdrop-saturate-80 min-[561px]:px-4 min-[561px]:py-7"
      hidden={!overlayOpen}
      ref={overlayRef}
    >
      <div
        className={`${FORM_CARD} tc-animate-pop my-auto w-full max-w-[640px] px-5 py-[26px] min-[561px]:px-[30px] min-[561px]:py-8`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tc-ovTitle"
      >
        <button
          className="absolute top-4 right-4 grid size-11 cursor-pointer place-items-center rounded-xl bg-white/8 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)] disabled:opacity-50"
          type="button"
          aria-label="Close. You can finish your registration later"
          onClick={closeOverlay}
          disabled={isSubmitting}
        >
          <svg
            className="stroke-white"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#041F25"
            strokeWidth="2.6"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="mr-14 mb-[22px] flex gap-1.5" aria-hidden="true">
          {[1, 2, 3].map((number) => (
            <span
              key={number}
              className={`relative h-1 flex-1 overflow-hidden rounded-[9px] bg-white/10 ${number <= step ? STEP_ON : ""}`}
            />
          ))}
        </div>

        <div id="tc-step2">
          <IncompleteNotice titleId="tc-ovTitle" className="mr-14">
            Finish these 4 quick questions to save your seat.
          </IncompleteNotice>

          <div className="tc-font-mono mt-3.5 mb-2 flex justify-between text-[12.5px] leading-[normal] font-semibold text-[#7fe3f5]">
            <span>{`${answered} of ${total} answered`}</span>
            <span>Almost there</span>
          </div>

          <div
            className="h-1.5 overflow-hidden rounded-full bg-white/8"
            aria-hidden="true"
          >
            <i
              className="block h-full w-0 rounded-full bg-[linear-gradient(90deg,#33A6C2,#7FE3F5)] shadow-[0_0_14px_#33A6C2] transition-[width] duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
              style={
                started
                  ? { width: `${Math.round((answered / total) * 100)}%` }
                  : undefined
              }
            />
          </div>

          <form
            className={`${FORM} mt-[22px]`}
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 gap-6">
              {started &&
                TECH_CAREER_QUESTIONS.map((question) => {
                  const id = `tc-q-${question.key}`;
                  const value = answers[question.key];

                  if (question.type === "text") {
                    return (
                      <div key={question.key} className={FIELD}>
                        <label className={LABEL} htmlFor={id}>
                          {question.label}
                        </label>
                        <input
                          className={INPUT}
                          id={id}
                          type="text"
                          placeholder={question.placeholder}
                          autoComplete={question.autoComplete}
                          maxLength={question.maxLength}
                          value={value}
                          onChange={(event) =>
                            setAnswer(question.key, event.target.value)
                          }
                        />
                      </div>
                    );
                  }

                  const options = (question.options ?? []).map(normalizeOption);
                  return (
                    <fieldset key={question.key} className="min-w-0">
                      <legend className="mb-2.5 text-[14px] leading-[1.4] font-bold text-[#dcebee]">
                        {question.label}
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {options.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            className={CHIP}
                            aria-pressed={value === option.value}
                            onClick={() =>
                              setAnswer(question.key, option.value)
                            }
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  );
                })}
            </div>

            <p className={ERROR} role="alert" hidden={!questionsError}>
              {questionsError}
            </p>

            <button
              className={tcButton("amber")}
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving your seat…" : "Complete my registration"}{" "}
              {!isSubmitting && <span aria-hidden="true">→</span>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
