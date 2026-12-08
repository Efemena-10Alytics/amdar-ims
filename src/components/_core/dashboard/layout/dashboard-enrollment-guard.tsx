"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { PresencePing } from "@/components/_core/presence/presence-ping";
import { useIsInternshipSpecialist } from "@/features/auth/staff-roles";
import { useGetUserEnrollment } from "@/features/internship/use-get-user-enrollment";
import {
  enrollmentSelectionsMatch,
  toEnrollmentSelection,
  useSyncEnrollmentSelection,
} from "@/features/internship/use-sync-enrollment-selection";
import { resolveEnrollmentJourneyRedirect } from "@/features/internship/resolve-enrollment-journey";
import { useEnrollmentSelectionStore } from "@/store/enrollment-selection-store";

function DashboardEnrollmentGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { isInternshipSpecialist, isRoleReady } = useIsInternshipSpecialist();
  const enrollmentId = useEnrollmentSelectionStore((s) => s.enrollmentId);
  const programId = useEnrollmentSelectionStore((s) => s.programId);
  const cohortId = useEnrollmentSelectionStore((s) => s.cohortId);
  const cohortStartDate = useEnrollmentSelectionStore((s) => s.cohortStartDate);

  // Non-specialists must not send the persisted pair. A bare enrollment call
  // is what returns their latest assignment, which sync then copies into the
  // store. Specialists keep the stored pair, and only after the role is known,
  // so this does not briefly request the wrong cohort.
  const { data: enrollment, isPending, isError, isAuthReady } =
    useGetUserEnrollment({ enabled: isRoleReady });

  useSyncEnrollmentSelection(enrollment);

  const latestSelection =
    !isInternshipSpecialist && enrollment
      ? toEnrollmentSelection(enrollment)
      : null;
  const awaitingLatestSelection =
    latestSelection != null &&
    !enrollmentSelectionsMatch(
      { enrollmentId, programId, cohortId, cohortStartDate },
      latestSelection,
    );

  // Portfolio owns its own missing/incomplete redirects (→ create-portfolio).
  // Don't let the enrollment journey guard steal those navigations to pre-diagnostic.
  const isPortfolioRoute = pathname.startsWith("/dashboard/portfolio");

  // Specialists in preview mode are skipped inside resolveEnrollmentJourneyRedirect
  // (`is_specialist_preview`). Specialists on their own enrollment still get
  // redirected to finish onboarding / pre-diagnostic like any other intern.
  const redirectHref = enrollment
    ? resolveEnrollmentJourneyRedirect(enrollment)
    : null;

  useEffect(() => {
    if (
      !isRoleReady ||
      isPending ||
      isError ||
      awaitingLatestSelection ||
      !redirectHref ||
      isPortfolioRoute
    ) {
      return;
    }
    router.replace(redirectHref);
  }, [
    awaitingLatestSelection,
    isError,
    isPending,
    isPortfolioRoute,
    isRoleReady,
    redirectHref,
    router,
  ]);

  let content: React.ReactNode;
  if (!isAuthReady || !isRoleReady || isPending || awaitingLatestSelection) {
    content = (
      <div className="flex flex-1 items-center justify-center p-8">
        <p className="text-sm text-[#64748B]">Loading your enrollment...</p>
      </div>
    );
  } else if (isError || !redirectHref || isPortfolioRoute) {
    content = children;
  } else {
    content = (
      <div className="flex flex-1 items-center justify-center p-8">
        <p className="text-sm text-[#64748B]">Redirecting to continue your journey...</p>
      </div>
    );
  }

  return (
    <>
      <PresencePing />
      {content}
    </>
  );
}

export default DashboardEnrollmentGuard;
