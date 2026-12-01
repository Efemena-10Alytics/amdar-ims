"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BarChart3, Briefcase, MapPin, User } from "lucide-react";
import { useRole } from "@/features/careers/use-careers";

function MetaChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#F1F5F7] px-3 font-sora text-sm text-[#64748B]">
      {icon}
      {label}
    </span>
  );
}

const JobDetail = ({ identifier }: { identifier: string }) => {
  const { data: job, isPending, isError } = useRole(identifier);

  if (isPending) {
    return (
      <div className="bg-white pb-16">
        <div className="app-width max-w-6xl pt-8 lg:pt-12">
          <div className="h-10 w-48 animate-pulse rounded-lg bg-[#F1F5F6]" />
          <div className="mt-6 h-14 w-3/4 animate-pulse rounded-lg bg-[#F1F5F6]" />
          <div className="mt-8 h-64 animate-pulse rounded-2xl bg-[#F1F5F6]" />
        </div>
      </div>
    );
  }

  if (isError || !job) {
    return (
      <div className="bg-white pb-16">
        <div className="app-width max-w-6xl pt-8 lg:pt-12">
          <h1 className="font-clash-display text-3xl font-semibold text-[#092A31]">
            This role is no longer available
          </h1>
          <p className="mt-3 font-sora text-base text-[#64748B]">
            It may have closed since you last looked.
          </p>
          <Link
            href="/hr-job-listing#job-openings"
            className="mt-6 inline-flex h-13 items-center justify-center rounded-xl bg-[#156374] px-8 font-sora text-base font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
          >
            See open roles
          </Link>
        </div>
      </div>
    );
  }

  const closed = !job.is_accepting_applications;

  return (
    <div className="bg-white pb-16">
      <div className="app-width max-w-6xl pt-8 lg:pt-12">
        <Link
          href="/hr-job-listing#job-openings"
          className="inline-flex items-center gap-3 font-sora text-lg font-semibold text-[#092A31] transition-opacity hover:opacity-80"
        >
          <span className="flex size-7 items-center justify-center rounded-full bg-[#F1F5F7]">
            <ArrowLeft className="size-4" />
          </span>
          Back to positions
        </Link>

        <h1 className="mt-6 font-clash-display text-4xl font-semibold tracking-tight text-[#092A31] sm:text-5xl lg:text-[56px]">
          {job.detail_title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <MetaChip icon={<Briefcase className="size-4" />} label={job.title} />
          {job.years_experience && (
            <MetaChip icon={<BarChart3 className="size-4" />} label={job.years_experience} />
          )}
          <MetaChip
            icon={<MapPin className="size-4" />}
            label={job.workplace ?? job.location ?? "—"}
          />
          {job.experience_level && (
            <MetaChip icon={<User className="size-4" />} label={job.experience_level} />
          )}
        </div>

        {closed ? (
          <p className="mt-6 inline-flex h-13 items-center rounded-xl bg-[#F1F5F7] px-6 font-sora text-base font-medium text-[#64748B]">
            Applications for this role have closed.
          </p>
        ) : (
          <Link
            href={`/hr-job-listing/${job.slug}/apply`}
            className="mt-6 inline-flex h-13 items-center justify-center rounded-xl bg-[#156374] px-10 font-sora text-base font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
          >
            Apply Now
          </Link>
        )}

        <h2 className="mt-10 font-clash-display text-3xl font-semibold text-[#092A31] sm:text-4xl">
          Job Description
        </h2>
        <p className="mt-2 font-clash-display text-xl font-semibold text-[#156374]">
          {job.detail_title}
        </p>

        {job.about_role ? (
          // Written by HR in the dashboard editor, so it arrives as HTML.
          <div
            className="careers-rich-text mt-4 font-sora text-base leading-relaxed text-[#1F2937]"
            dangerouslySetInnerHTML={{ __html: job.about_role }}
          />
        ) : (
          <p className="mt-4 font-sora text-base leading-relaxed text-[#64748B]">
            A full description for this role is on its way. Apply and our team will share the
            details with you.
          </p>
        )}

        <div className="mt-14 rounded-2xl bg-[#A89350] px-6 py-16 text-center">
          <h2 className="font-clash-display text-4xl font-semibold text-white/90 sm:text-5xl">
            Ready to Apply?
          </h2>
          <p className="mt-3 font-sora text-lg text-white/80">
            Join our team and be part of something amazing
          </p>
          <Link
            href={`/hr-job-listing/${job.slug}/apply`}
            className="mt-7 inline-flex h-13 items-center gap-3 rounded-full bg-[#156374] py-1.5 pr-1.5 pl-7 font-sora text-base font-medium text-white transition-colors hover:bg-[#0f4d5a]"
          >
            Submit Application
            <span className="flex size-8 items-center justify-center rounded-full bg-[#FFE082] text-[#156374]">
              <ArrowUpRight className="size-4" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
