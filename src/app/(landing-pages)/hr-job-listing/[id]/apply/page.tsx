import { Suspense } from "react";
import type { Metadata } from "next";
import ApplyLoader from "@/components/_core/landing-pages/hr-job-listing/apply/apply-loader";

type ApplyPageProps = {
  params: Promise<{ id: string }>;
};

/**
 * The role is fetched at request time, so a vacancy published today can be
 * applied to without a redeploy.
 */
export const metadata: Metadata = {
  title: "Apply | Amdari Careers",
  description: "Submit your application for a role at Amdari.",
};

const ApplyPage = async ({ params }: ApplyPageProps) => {
  const { id } = await params;

  return (
    <Suspense fallback={null}>
      <ApplyLoader identifier={id} />
    </Suspense>
  );
};

export default ApplyPage;
