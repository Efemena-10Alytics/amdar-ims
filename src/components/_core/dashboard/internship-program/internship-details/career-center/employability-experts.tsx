"use client";

import { useState } from "react";
import Image from "next/image";
import { CalendarCheck, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InfoToastBanner } from "@/components/ui/info-toast-banner";
import { cn } from "@/lib/utils";
import { getSiteUrl } from "@/lib/site-url";
import { formatGmtPlus1Range } from "@/lib/timezone";
import EmployabilitySessionDrawer from "@/components/_core/dashboard/internship-program/internship-details/career-center/drawers/employability-session";

const SERVICE_FLAGS = [
  { src: "/images/svgs/country/UK.svg", alt: "United Kingdom" },
  { src: "/images/svgs/country/USA.svg", alt: "United States" },
];

const EmployabilityExperts = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const availabilityHours = formatGmtPlus1Range("14:00", "23:00");

  return (
    <div className="flex h-full flex-col">
      <section className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-[#0B2B33]">
            Speak with our Employability Experts
          </h3>
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#E8F4F8] text-[#1A6B8A]"
            aria-hidden
          >
            <Tag className="size-5" strokeWidth={2} />
          </span>
        </div>

        <div className="mt-4 rounded-xl bg-[#E8F4F8] p-4">
          <p className="text-sm leading-relaxed text-[#475467]">
            Book a session with our employability expert to help eliminate your job search issues, review your CV & optimize your CV
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[#0E6174] text-white"
              aria-hidden
            >
              <CalendarCheck className="size-5" strokeWidth={2.5} />
            </span>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-[#D4EBF1] px-3 py-1 text-sm font-medium text-[#0B2B33]">
                Mon - Fri
              </span>
              <span className="rounded-full bg-[#D4EBF1] px-3 py-1 text-sm font-medium text-[#0B2B33]">
                {availabilityHours}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-5 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center">
              {SERVICE_FLAGS.map((flag, index) => (
                <span
                  key={flag.alt}
                  className={cn(
                    "relative flex size-8 shrink-0 overflow-hidden rounded-full border-2 border-white bg-white shadow-sm",
                    index > 0 && "-ml-2",
                  )}
                >
                  <Image
                    src={flag.src}
                    alt={flag.alt}
                    width={32}
                    height={32}
                    className="size-full object-cover"
                  />
                </span>
              ))}
            </div>

            <a
              href={`${getSiteUrl()}/cv-review`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#1A6B8A] underline underline-offset-2 hover:text-[#0E6174]"
            >
              Optimize your CV
            </a>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setSuccessMessage("");
              setIsDrawerOpen(true);
            }}
            className="h-11 w-full rounded-full border-[#134E5E] bg-transparent text-sm font-semibold text-[#134E5E] hover:bg-[#E8F4F8] hover:text-[#0E6174]"
          >
            Book session
          </Button>
        </div>
      </section>

      <EmployabilitySessionDrawer
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        onBooked={setSuccessMessage}
      />

      {successMessage ? (
        <InfoToastBanner
          message={successMessage}
          onDismiss={() => setSuccessMessage("")}
        />
      ) : null}
    </div>
  );
};

export default EmployabilityExperts;
