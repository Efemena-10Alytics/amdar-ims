"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { PresencePing } from "@/components/_core/presence/presence-ping";
import { TermsConditionDialog } from "@/components/_core/payment/terms-&-conditions";
import { useIsInternshipSpecialist } from "@/features/auth/staff-roles";
import {
  USER_INFO_QUERY_KEY,
  useGetUserInfo,
} from "@/features/auth/use-get-user-info";
import {
  ALL_AGREEMENTS_ACCEPTED,
  flushPendingAgreements,
} from "@/features/user/use-agree-to-terms";
import { hasUnsignedAgreement, type UserInfo } from "@/types/user/user-info";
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
  const queryClient = useQueryClient();
  const { data: userInfo } = useGetUserInfo();
  const [termsOpen, setTermsOpen] = useState(false);
  const [agreementSyncReady, setAgreementSyncReady] = useState(false);
  const needsAgreement =
    userInfo != null && hasUnsignedAgreement(userInfo.agreements);
  const userId = userInfo?.id;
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
    if (userId == null) return;
    let cancelled = false;
    setAgreementSyncReady(false);

    void (async () => {
      try {
        const saved = await flushPendingAgreements();
        if (!cancelled && saved) {
          queryClient.setQueryData<UserInfo>(
            USER_INFO_QUERY_KEY(userId),
            (current) =>
              current
                ? {
                    ...current,
                    agreements: ALL_AGREEMENTS_ACCEPTED.agreements,
                  }
                : current,
          );
        }
      } catch {
        // The stored acceptance stays queued, and the dialog can collect it again.
      } finally {
        if (!cancelled) setAgreementSyncReady(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [queryClient, userId]);

  useEffect(() => {
    if (!agreementSyncReady || !needsAgreement) return;
    setTermsOpen(true);
  }, [agreementSyncReady, needsAgreement]);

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

  const handleAgreementsAccepted = () => {
    if (!userInfo) return;
    queryClient.setQueryData<UserInfo>(
      USER_INFO_QUERY_KEY(userInfo.id),
      (current) =>
        current
          ? { ...current, agreements: ALL_AGREEMENTS_ACCEPTED.agreements }
          : current,
    );
  };

  return (
    <>
      <PresencePing />
      {content}
      <TermsConditionDialog
        open={termsOpen && needsAgreement}
        onOpenChange={setTermsOpen}
        onAgree={handleAgreementsAccepted}
      />
    </>
  );
}

export default DashboardEnrollmentGuard;
