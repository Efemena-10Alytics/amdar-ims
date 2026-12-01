import type { Metadata } from "next";
import JobDetail from "@/components/_core/landing-pages/hr-job-listing/job-detail";

type JobDetailPageProps = {
  params: Promise<{ id: string }>;
};

/**
 * Roles come from the API now, so this page is rendered on demand rather
 * than prerendered from a fixed list — a role published today is reachable
 * without a redeploy.
 */
export const metadata: Metadata = {
  title: "Role details | Amdari Careers",
  description: "Open roles at Amdari.",
};

const JobDetailPage = async ({ params }: JobDetailPageProps) => {
  const { id } = await params;

  return <JobDetail identifier={id} />;
};

export default JobDetailPage;
