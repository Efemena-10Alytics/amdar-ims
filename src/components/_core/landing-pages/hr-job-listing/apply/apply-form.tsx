"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useCountries } from "@/features/portfolio/use-countries";
import { useApplyToRole } from "@/features/careers/use-careers";
import type { CareersRole } from "@/features/careers/types";
import {
  FileChooseField,
  PhoneField,
  ReadOnlyField,
  SelectField,
  TextField,
  TextareaField,
  UploadField,
} from "./fields";
import { ApplicationSuccessModal } from "./success-modal";

const TOTAL_STEPS = 2;

const EXPERIENCE_OPTIONS = [
  "Less than 1 year",
  "1 - 2 years",
  "2 - 3 years",
  "3 - 5 years",
  "5+ years",
];
const NYSC_OPTIONS = ["Completed", "Currently serving", "Exempted", "Not applicable"];
const YES_NO_OPTIONS = ["Yes", "No"];
const START_OPTIONS = [
  "Immediately",
  "Within 2 weeks",
  "Within 1 month",
  "More than 1 month",
];
const CONFIRM_OPTIONS = ["Yes, I confirm", "No"];

/** Used if the countries endpoint is unreachable, so the select is never empty. */
const FALLBACK_COUNTRIES = [
  "Nigeria",
  "Ghana",
  "Kenya",
  "South Africa",
  "United Kingdom",
  "United States",
  "Canada",
];

const STEP_HEADINGS = [
  {
    title: "Personal & Professional Information",
    subtitle: "Share your details and experience.",
  },
  {
    title: "Documents & Availability",
    subtitle: "Share your documents and availability.",
  },
];

function StepRing({ step }: { step: number }) {
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - step / TOTAL_STEPS);

  return (
    <span className="relative flex size-11 shrink-0 items-center justify-center">
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 44 44" aria-hidden>
        <circle cx="22" cy="22" r={radius} fill="white" stroke="#D6EFDD" strokeWidth="3" />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#22C55E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="relative font-sora text-xs font-semibold text-[#092A31]">
        {step}/{TOTAL_STEPS}
      </span>
    </span>
  );
}

/** The faint squares scattered behind the card in the design. */
function BackdropSquares() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="absolute top-16 left-[10%] size-22 bg-white/45" />
      <span className="absolute top-56 left-[10%] size-22 bg-white/45" />
      <span className="absolute top-6 left-[30%] size-16 bg-white/35" />
      <span className="absolute top-4 right-[8%] size-22 bg-white/45" />
      <span className="absolute top-26 right-[8%] size-14 bg-white/35" />
      <span className="absolute top-4 right-[14%] size-16 bg-white/35" />
    </div>
  );
}

const ApplyForm = ({ job }: { job: CareersRole }) => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { data: countries } = useCountries();
  const searchParams = useSearchParams();
  const { apply, isSubmitting, errorMessage, fieldErrors } = useApplyToRole(job.slug);

  // Whether a cover letter is asked for belongs to the role itself. The old
  // ?cv-require=true link still forces it on, so existing links keep working.
  const wantsCoverLetter =
    job.application_settings.ask_cover_letter || searchParams.get("cv-require") === "true";

  // The uploads live outside `form`, which only holds strings for display.
  const [files, setFiles] = useState<{
    cv: File | null;
    coverLetter: File | null;
    video: File | null;
    portfolioFile: File | null;
  }>({ cv: null, coverLetter: null, video: null, portfolioFile: null });

  const pickFile =
    (key: keyof typeof files, nameKey: "cvName" | "coverLetterName" | "videoName" | "portfolioFileName") =>
    (file: File) => {
      setFiles((current) => ({ ...current, [key]: file }));
      set(nameKey)(file.name);
    };

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    location: "",
    phone: "",
    experience: "",
    nysc: "",
    linkedin: "",
    relevantExperience: "",
    relevantSkills: "",
    industryExperience: "",
    familiarity: "",
    cvName: "",
    coverLetterName: "",
    videoName: "",
    portfolioLink: "",
    portfolioFileName: "",
    remote: "",
    salary: "",
    startDate: "",
    confirmed: "",
  });

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const countryOptions = countries?.length
    ? countries.map((country) => country.name)
    : FALLBACK_COUNTRIES;

  const heading = STEP_HEADINGS[step - 1];

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (step === 1) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const submitted = await apply({
      first_name: form.firstName.trim(),
      last_name: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      linkedin_url: form.linkedin.trim() || undefined,
      years_experience: form.experience.trim() || undefined,
      availability_start: form.startDate.trim() || undefined,
      remote_available: form.remote || undefined,
      salary_expectation: form.salary.trim() || undefined,
      nysc_status: form.nysc || undefined,
      relevant_experience: form.relevantExperience.trim() || undefined,
      relevant_skills: form.relevantSkills.trim() || undefined,
      industry_experience: form.industryExperience.trim() || undefined,
      edtech_familiarity: form.familiarity.trim() || undefined,
      portfolio_link: form.portfolioLink.trim() || undefined,
      cv: files.cv,
      video: files.video,
      portfolio_file: files.portfolioFile ?? files.coverLetter,
      confirm_accurate: Boolean(form.confirmed),
    });

    if (submitted) {
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="relative bg-[#E8EFF1] py-10 lg:py-14">
      <BackdropSquares />

      <div className="app-width relative max-w-4xl">
        {step === 1 ? (
          <Link
            href={`/hr-job-listing/${job.slug}`}
            className="inline-flex items-center gap-2 font-sora text-base text-[#475569] transition-opacity hover:opacity-80"
          >
            <ArrowLeft className="size-4" />
            Back to positions
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setStep(1)}
            className="inline-flex items-center gap-2 font-sora text-base text-[#475569] transition-opacity hover:opacity-80"
          >
            <ArrowLeft className="size-4" />
            Back to positions
          </button>
        )}

        <div className="mt-5 flex items-center gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-3 rounded-full bg-[#C8F0D4] px-3 py-3 sm:px-4">
            <span
              aria-hidden
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#8BD9A6] text-xl"
            >
              🧑🏽‍💻
            </span>
            <div className="min-w-0">
              <p className="truncate font-clash-display text-lg font-semibold text-[#0E5F6B] sm:text-xl">
                {heading.title}
              </p>
              <p className="truncate font-sora text-sm text-[#5B6B70]">{heading.subtitle}</p>
            </div>
          </div>
          <StepRing step={step} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-4 rounded-2xl bg-white p-6 sm:p-8"
          aria-label={`Apply for ${job.detail_title}`}
        >
          <h2 className="font-sora text-lg font-semibold text-[#092A31]">
            Personal Information
          </h2>
          <p className="mt-0.5 font-sora text-sm text-[#94A3B8]">
            Fill in your appropriate details below
          </p>

          {step === 1 ? (
            <>
              <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <TextField
                  id="first-name"
                  label="First name"
                  placeholder="Enter your first name"
                  value={form.firstName}
                  onChange={set("firstName")}
                />
                <TextField
                  id="last-name"
                  label="Last name"
                  placeholder="Enter your last name"
                  value={form.lastName}
                  onChange={set("lastName")}
                />
                <TextField
                  id="email"
                  label="Email"
                  type="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={set("email")}
                />
                <SelectField
                  id="location"
                  label="Location (Country)"
                  placeholder="Select your location"
                  options={countryOptions}
                  value={form.location}
                  onChange={set("location")}
                />
                <PhoneField
                  id="phone"
                  label="Phone number"
                  value={form.phone}
                  onChange={set("phone")}
                />
                {/* Comes from the role they opened, so it cannot be mistyped. */}
                <ReadOnlyField label="Roles Applied For" value={job.detail_title} />

                <SelectField
                  id="experience"
                  label="How many years of active experience do you have?"
                  options={EXPERIENCE_OPTIONS}
                  value={form.experience}
                  onChange={set("experience")}
                />
                <TextField
                  id="linkedin"
                  label="Enter LinkedIn Profile"
                  placeholder="@username/linkedin.com"
                  value={form.linkedin}
                  onChange={set("linkedin")}
                />

                <SelectField
                  id="nysc"
                  label="What's your NYSC status?"
                  options={NYSC_OPTIONS}
                  value={form.nysc}
                  onChange={set("nysc")}
                />
                <TextField
                  id="relevant-experience"
                  label="Relevant professional/technical experience"
                  placeholder="Enter your answer"
                  value={form.relevantExperience}
                  onChange={set("relevantExperience")}
                />

                <TextField
                  id="relevant-skills"
                  label="Relevant skills and qualifications"
                  placeholder="Enter your answer"
                  value={form.relevantSkills}
                  onChange={set("relevantSkills")}
                />
                <TextField
                  id="industry-experience"
                  label="Industry or role-specific experience"
                  placeholder="Enter your answer"
                  value={form.industryExperience}
                  onChange={set("industryExperience")}
                />
              </div>

              <div className="mt-5">
                <TextareaField
                  id="familiarity"
                  label="Discuss your familiarity with tech/EdTech or online education (If none, enter NA)"
                  value={form.familiarity}
                  onChange={set("familiarity")}
                />
              </div>

              <button
                type="submit"
                className="mt-6 h-13 w-full rounded-lg bg-[#156374] font-sora text-base font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
              >
                Next
              </button>
            </>
          ) : (
            <>
              <div className="mt-6 flex flex-col gap-5">
                <UploadField
                  id="cv"
                  label="Upload your CV *"
                  cta="Click to upload CV"
                  hint="Jpeg, png (max 5mb)"
                  accept=".pdf,.doc,.docx,image/jpeg,image/png"
                  fileName={form.cvName}
                  onFile={pickFile("cv", "cvName")}
                />
                {wantsCoverLetter && (
                  <UploadField
                    id="cover-letter"
                    label="Upload your Cover Letter *"
                    cta="Click to upload Cover Letter"
                    hint="Jpeg, png (max 5mb)"
                    accept=".pdf,.doc,.docx,image/jpeg,image/png"
                    fileName={form.coverLetterName}
                    onFile={pickFile("coverLetter", "coverLetterName")}
                  />
                )}
                <UploadField
                  id="video"
                  label="Upload a Short Video Explaining Why You Are a Good Fit *"
                  cta="Click to upload video"
                  hint="(max 15mb)"
                  accept="video/*"
                  fileName={form.videoName}
                  onFile={pickFile("video", "videoName")}
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <TextField
                  id="portfolio-link"
                  label="Portfolio Link"
                  placeholder="Paste link"
                  value={form.portfolioLink}
                  onChange={set("portfolioLink")}
                />
                <FileChooseField
                  id="portfolio-file"
                  label="Portfolio File Upload"
                  accept=".pdf,.doc,.docx,.zip,image/*"
                  fileName={form.portfolioFileName}
                  onFile={pickFile("portfolioFile", "portfolioFileName")}
                />

                <SelectField
                  id="remote"
                  label="Are you available for a fully remote role?"
                  options={YES_NO_OPTIONS}
                  value={form.remote}
                  onChange={set("remote")}
                />
                <TextField
                  id="salary"
                  label="What is your salary expectation range (annually)₦"
                  placeholder="₦ e.g 300000 - 400000"
                  value={form.salary}
                  onChange={set("salary")}
                />
                <SelectField
                  id="start-date"
                  label="If you are successful in this role, how soon are you available to start?"
                  options={START_OPTIONS}
                  value={form.startDate}
                  onChange={set("startDate")}
                />
                <SelectField
                  id="confirm"
                  label="I confirm that all the information I provided is true and accurate"
                  options={CONFIRM_OPTIONS}
                  value={form.confirmed}
                  onChange={set("confirmed")}
                />
              </div>

              {(errorMessage || Object.keys(fieldErrors).length > 0) && (
                <div
                  role="alert"
                  className="mt-6 rounded-xl bg-[#FDECEC] p-4 font-sora text-sm text-[#C0392B]"
                >
                  <p className="font-semibold">{errorMessage || "Please check your answers."}</p>
                  {Object.keys(fieldErrors).length > 0 && (
                    <ul className="mt-2 flex list-disc flex-col gap-1 pl-5">
                      {Object.entries(fieldErrors).map(([field, message]) => (
                        <li key={field}>{message}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setStep(1)}
                  className="h-13 w-full rounded-lg bg-[#FFE082] font-sora text-base font-semibold text-[#0E5F6B] transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-13 w-full rounded-lg bg-[#156374] font-sora text-base font-semibold text-white transition-colors hover:bg-[#0f4d5a] disabled:opacity-60"
                >
                  {isSubmitting ? "Submitting…" : "Submit"}
                </button>
              </div>
            </>
          )}
        </form>
      </div>

      <ApplicationSuccessModal open={isSubmitted} onOpenChange={setIsSubmitted} />
    </div>
  );
};

export default ApplyForm;
