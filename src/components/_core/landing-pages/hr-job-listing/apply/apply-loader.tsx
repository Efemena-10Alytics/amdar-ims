"use client";

import Link from "next/link";
import { useRole } from "@/features/careers/use-careers";
import ApplyForm from "./apply-form";

/**
 * Fetches the role the application belongs to, so the form can label itself
 * and ask for exactly what that role requires.
 */
const ApplyLoader = ({ identifier }: { identifier: string }) => {
  const { data: job, isPending, isError } = useRole(identifier);

  if (isPending) {
    return (
      <div className="bg-[#E8EFF1] py-10 lg:py-14">
        <div className="app-width max-w-4xl">
          <div className="h-10 w-44 animate-pulse rounded-lg bg-white/60" />
          <div className="mt-6 h-[32rem] animate-pulse rounded-2xl bg-white/60" />
        </div>
      </div>
    );
  }

  if (isError || !job) {
    return (
      <div className="bg-[#E8EFF1] py-16">
        <div className="app-width max-w-4xl text-center">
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

  if (!job.is_accepting_applications) {
    return (
      <div className="bg-[#E8EFF1] py-16">
        <div className="app-width max-w-4xl text-center">
          <h1 className="font-clash-display text-3xl font-semibold text-[#092A31]">
            Applications have closed
          </h1>
          <p className="mt-3 font-sora text-base text-[#64748B]">
            {job.detail_title} is no longer accepting applications.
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

  return <ApplyForm job={job} />;
};

export default ApplyLoader;
