"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Aos from "aos";
import { ArrowUpRight } from "lucide-react";

/** The careers page asks for the internship, not for a consulting conversation. */
const CAREERS_COPY = {
  heading: "Ready to Build Experience That Employers Value?",
  tagline:
    "Join Amdari and start working on projects that help you grow your skills, strengthen your portfolio, and prepare for your next career opportunity.",
  ctaHref: "/internship",
  ctaLabel: "Apply for an Internship",
};

const DEFAULT_COPY = {
  heading: ["Your Next Business", "Challenge Deserves the", "Right Expertise."],
  tagline:
    "Whether you're improving operations, exploring AI, strengthening data capabilities or addressing cybersecurity risks, Amdari helps you identify the right approach and move forward with confidence.",
  ctaHref: "/contact",
  ctaLabel: "Discuss a Business Challenge",
};

const CTAbanner = () => {
  const pathname = usePathname();
  const isCareers = pathname.startsWith("/hr-job-listing");
  const copy = isCareers ? CAREERS_COPY : DEFAULT_COPY;

  React.useEffect(() => {
    Aos.init({ once: true, duration: 600 });
    const timer = window.setTimeout(() => Aos.refresh(), 100);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="mx-auto w-full max-w-400 px-4 pt-12 pb-8 xl:px-16 lg:pt-16">
      <div
        data-aos="fade-up"
        className="rounded-2xl bg-[#156374] px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14"
      >
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,36rem)_auto] lg:items-start lg:gap-x-16">
          <div className="max-w-xl">
            <h2 className="font-display text-[1.85rem] leading-[1.08] font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px]">
              {Array.isArray(copy.heading) ? (
                copy.heading.map((line) => (
                  <span key={line} className="font-display lg:block">
                    {line}{" "}
                  </span>
                ))
              ) : (
                copy.heading
              )}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#C5D8DC] sm:text-[15px]">
              {copy.tagline}
            </p>
          </div>

          <Link
            href={copy.ctaHref}
            className="inline-flex h-12 w-fit shrink-0 items-center gap-3 rounded-full bg-[#FFE082] py-1.5 pr-1.5 pl-5 text-sm font-medium text-[#12343C] transition-colors hover:bg-[#F6D56A] lg:mt-1"
          >
            {copy.ctaLabel}
            <span className="flex size-9 items-center justify-center rounded-full bg-[#156374] text-white">
              <ArrowUpRight className="size-4" strokeWidth={2} />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CTAbanner;
