"use client";

import { useState } from "react";
import { formatCurrency } from "@/features/payment/mock-data";
import { ENABLE_PAYMENT_STATUS_PROMPT } from "@/features/payment/payment-status-config";
import { useGetPaymentStatus } from "@/features/payment/use-get-payment-status";
import type { NextPayment, PaymentStatusData } from "@/features/payment/types";
import { CalendarBadgeIcon, GracePeriodIcon, PayNowIcon } from "./icons";
import { GracePeriodDrawer } from "./grace-period-drawer";
import { PaymentStatusModal } from "../payment-status/payment-status-modal";

function buildFallbackModalStatus({
  nextPayment,
  nextInvoiceId,
  paymentPlanId,
  currency,
  installmentsCount,
  rawDueDate,
  isOverdue,
}: {
  nextPayment: NextPayment;
  nextInvoiceId: string | number;
  paymentPlanId?: string | number;
  currency?: string;
  installmentsCount?: number;
  rawDueDate?: string;
  isOverdue?: boolean;
}): PaymentStatusData {
  const numericInvoiceId = Number(nextInvoiceId);
  const numericPlanId = Number(paymentPlanId ?? 0);
  const dueYmd = rawDueDate?.slice(0, 10) || nextPayment.dueDate;
  const resolvedCurrency = currency || "GBP";
  const daysUntilDue = nextPayment.daysUntilDue;
  const overdueDays = isOverdue ? Math.max(1, Math.abs(daysUntilDue)) : 0;

  return {
    status: isOverdue
      ? "grace_period"
      : daysUntilDue === 0
        ? "due_today"
        : daysUntilDue <= 7
          ? "due_soon"
          : "active",
    can_access_dashboard: true,
    show_modal: true,
    lock_reason: null,
    deadline_at: null,
    seconds_remaining: null,
    days_until_due: daysUntilDue,
    days_overdue: overdueDays,
    grace_period_days: 7,
    payment_plan: {
      id: Number.isFinite(numericPlanId) ? numericPlanId : 0,
      status: isOverdue ? "overdue" : "active",
      installments: installmentsCount ?? 1,
      currency: resolvedCurrency,
      program_activated: true,
      program: null,
      cohort: null,
    },
    invoice: {
      id: Number.isFinite(numericInvoiceId) ? numericInvoiceId : 0,
      invoice_no: `INV-${nextInvoiceId}`,
      installment_number: 1,
      part_number: 1,
      installment_label: nextPayment.installmentLabel || "Next payment",
      amount: nextPayment.amount,
      currency: resolvedCurrency,
      due_date: dueYmd,
      original_due_date: dueYmd,
      status: isOverdue ? "overdue" : "pending",
    },
    grace_period: {
      id: null,
      status: null,
      requested_date: null,
      approved_date: null,
      old_due_date: null,
      has_pending_request: false,
    },
  };
}

export function PaymentBanner({
  nextPayment,
  nextInvoiceId,
  paymentPlanId,
  cohort,
  program,
  currency,
  installmentsCount,
  rawDueDate,
  isOverdue,
}: {
  nextPayment: NextPayment;
  nextInvoiceId?: string | number | null;
  paymentPlanId?: string | number;
  cohort?: string;
  program?: string;
  currency?: string;
  installmentsCount?: number;
  rawDueDate?: string;
  isOverdue?: boolean;
}) {
  const [isGracePeriodOpen, setIsGracePeriodOpen] = useState(false);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const { data: paymentStatus } = useGetPaymentStatus({
    payment_plan_id: paymentPlanId,
    enabled: ENABLE_PAYMENT_STATUS_PROMPT && paymentPlanId != null,
  });

  const modalStatus: PaymentStatusData | null =
    paymentStatus?.invoice != null &&
    (nextInvoiceId == null ||
      String(paymentStatus.invoice.id) === String(nextInvoiceId))
      ? paymentStatus
      : nextInvoiceId != null
        ? buildFallbackModalStatus({
            nextPayment,
            nextInvoiceId,
            paymentPlanId,
            currency,
            installmentsCount,
            rawDueDate,
            isOverdue,
          })
        : null;

  const billingCancelUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/dashboard/billing`
      : undefined;

  return (
    <div
      className="flex flex-col gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between"
      style={{ background: "#FFF5D8", border: "0.5px solid #E4BF7F" }}
    >
      <div className="flex items-center gap-4">
        <CalendarBadgeIcon />
        <div className="flex flex-col gap-1">
          <span className="font-sora text-sm text-[#092A31]">Next Payment Date</span>
          <div className="flex items-center gap-2">
            <span className="font-clash-display text-2xl font-semibold text-[#334155]">
              {nextPayment.dueDate}
            </span>
            <span
              className="inline-flex h-6.75 w-fit items-center gap-2 rounded-full p-1.5 font-sora text-xs text-[#092A31]"
              style={{ background: "#EDD3A7", border: "1px solid #EDD3A7" }}
            >
              In {nextPayment.daysUntilDue} days
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start gap-1 sm:mr-4">
        <span className="font-sora text-sm text-[#092A31]">
          {nextPayment.installmentLabel}
        </span>
        <span className="font-clash-display text-xl font-semibold text-[#092A31]">
          {formatCurrency(nextPayment.amount, currency)}
        </span>
      </div>

      <div className="flex flex-col items-start gap-1 sm:items-end">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (modalStatus) setIsPayModalOpen(true);
            }}
            disabled={!nextInvoiceId || !modalStatus}
            className="flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#156374] px-4 font-sora text-base text-white transition-colors hover:bg-[#156374]/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <PayNowIcon />
            Pay Now
          </button>
          <button
            type="button"
            onClick={() => setIsGracePeriodOpen(true)}
            className="flex h-12 cursor-pointer items-center gap-2 rounded-full border border-[#15637426] bg-white px-4 font-sora text-sm text-[#156374] transition-colors hover:bg-[#F8FAFC]"
          >
            <GracePeriodIcon />
            Grace Period
          </button>
        </div>
      </div>

      {modalStatus ? (
        <PaymentStatusModal
          paymentStatus={modalStatus}
          manualOpen={isPayModalOpen}
          onManualClose={() => setIsPayModalOpen(false)}
          cancelUrl={billingCancelUrl}
        />
      ) : null}

      <GracePeriodDrawer
        open={isGracePeriodOpen}
        onOpenChange={setIsGracePeriodOpen}
        paymentPlanId={paymentPlanId}
        defaultCohort={cohort}
        defaultProgram={program}
      />
    </div>
  );
}
