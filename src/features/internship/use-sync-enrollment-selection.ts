"use client";

import { useEffect } from "react";
import { useIsInternshipSpecialist } from "@/features/auth/staff-roles";
import {
  useEnrollmentSelectionStore,
  type EnrollmentSelection,
} from "@/store/enrollment-selection-store";
import type { UserEnrollment } from "@/types/user/enrollment";

function pickId(...values: unknown[]): number | null {
  for (const value of values) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
  }
  return null;
}

/** Ids worth persisting. Null when the row has no program/cohort pair. */
export function toEnrollmentSelection(
  enrollment: UserEnrollment,
): EnrollmentSelection | null {
  const next: EnrollmentSelection = {
    enrollmentId: pickId(enrollment.id),
    programId: pickId(enrollment.program_id, enrollment.program?.id),
    cohortId: pickId(enrollment.cohort_id, enrollment.cohort?.id),
    cohortStartDate: enrollment.cohort?.start_date ?? null,
  };

  if (next.programId == null || next.cohortId == null) return null;
  return next;
}

export function enrollmentSelectionsMatch(
  current: EnrollmentSelection,
  next: EnrollmentSelection,
): boolean {
  return (
    current.enrollmentId === next.enrollmentId &&
    current.programId === next.programId &&
    current.cohortId === next.cohortId &&
    (current.cohortStartDate ?? null) === (next.cohortStartDate ?? null)
  );
}

/**
 * Non-specialists get no enrollment switcher, so nothing else writes the
 * selection store — yet the project, progress and schedule queries are gated on
 * it. Mirror the enrollment the API resolved (the most recently assigned one)
 * into the store, overwriting any selection persisted by an earlier session.
 */
export function useSyncEnrollmentSelection(
  enrollment: UserEnrollment | null | undefined,
) {
  const { isInternshipSpecialist, isRoleReady } = useIsInternshipSpecialist();
  const setSelection = useEnrollmentSelectionStore((s) => s.setSelection);

  useEffect(() => {
    if (!isRoleReady || isInternshipSpecialist || !enrollment) return;

    const next = toEnrollmentSelection(enrollment);
    if (!next) return;

    const current = useEnrollmentSelectionStore.getState();
    if (enrollmentSelectionsMatch(current, next)) return;

    setSelection(next);
  }, [enrollment, isInternshipSpecialist, isRoleReady, setSelection]);
}
