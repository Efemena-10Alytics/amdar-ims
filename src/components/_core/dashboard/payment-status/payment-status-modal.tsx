"use client";

import Link from "next/link";
import axios from "axios";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import {
  applyCouponDiscount,
  formatInstallmentPlanLabel,
  formatModalOverdueDate,
  formatPaymentAmount,
  formatPaymentCodeAmount,
  isValidPaymentCoupon,
  PROMO_COUPON_CODE,
  PROMO_DISCOUNT_PERCENT,
} from "@/features/payment/format-payment";
import { setAutoPaymentModalOpen } from "@/features/payment/payment-modal-visibility";
import { usePayInvoiceNow } from "@/features/payment/use-pay-invoice-now";
import type {
  PaymentLockReason,
  PaymentStatusData,
} from "@/features/payment/types";
import { cn } from "@/lib/utils";
import { PayNowIcon } from "../billing/icons";

const DISMISS_STORAGE_PREFIX = "amdari_overdue_modal_dismissed";

function getDismissStorageKey(data: PaymentStatusData): string {
  const planId = data.payment_plan?.id ?? "none";
  const invoiceId = data.invoice?.id ?? "none";
  return `${DISMISS_STORAGE_PREFIX}:${planId}:${invoiceId}:${data.status}`;
}

function isPreDueStatus(status: PaymentStatusData["status"]): boolean {
  return status === "active" || status === "due_soon" || status === "due_today";
}

function getModalCopy(
  data: PaymentStatusData,
  formattedAmount: string | null,
): {
  title: string;
  subtitle: string;
} {
  const { status, lock_reason: lockReason, grace_period_days: graceDays } = data;

  if (status === "due_today") {
    return {
      title: "Your payment is due today",
      subtitle: formattedAmount
        ? `Pay ${formattedAmount} now to keep access to your dashboard and resources.`
        : "Complete your payment today to keep access to your dashboard and resources.",
    };
  }

  if (status === "due_soon" || status === "active") {
    return {
      title: "Your payment will be due soon",
      subtitle: formattedAmount
        ? `Pay ${formattedAmount} now to keep access to your dashboard and resources.`
        : "Complete your upcoming payment to keep access to your dashboard and resources.",
    };
  }

  if (status === "grace_period") {
    return {
      title: "Your payment is overdue",
      subtitle: formattedAmount
        ? `Pay ${formattedAmount} within the ${graceDays}-day grace period to keep access to your dashboard and resources.`
        : `Pay within the ${graceDays}-day grace period to keep access to your dashboard and resources.`,
    };
  }

  if (status === "extension_period") {
    return {
      title: "Your payment is overdue",
      subtitle: formattedAmount
        ? `Pay ${formattedAmount} before your extension ends to keep access to your dashboard and resources.`
        : "Pay before your extension ends to keep access to your dashboard and resources.",
    };
  }

  const lockMessages: Record<
    PaymentLockReason,
    { title: string; subtitle: string }
  > = {
    grace_period_expired: {
      title: "Your payment is overdue",
      subtitle: formattedAmount
        ? `Your ${graceDays}-day grace period has expired. Pay ${formattedAmount} to restore access to your dashboard and resources.`
        : `Your ${graceDays}-day grace period has expired. Complete your payment to restore access to your dashboard and resources.`,
    },
    extension_expired: {
      title: "Your payment is overdue",
      subtitle: formattedAmount
        ? `Your payment extension period has expired. Pay ${formattedAmount} to restore access to your dashboard and resources.`
        : "Your payment extension period has expired. Complete your payment to restore access to your dashboard and resources.",
    },
    bad_debt: {
      title: "Your payment is overdue",
      subtitle: formattedAmount
        ? `Your payment plan is past due. Pay ${formattedAmount} to restore access to your dashboard and resources.`
        : "Your payment plan is past due. Complete your payment to restore access to your dashboard and resources.",
    },
    pending_first_payment: {
      title: "Complete your enrollment payment",
      subtitle:
        "Your initial checkout was not completed. Complete your first payment to unlock your dashboard and resources.",
    },
    cancelled: {
      title: "Payment plan cancelled",
      subtitle:
        "Your payment plan has been cancelled. Enroll in a program to regain access to your dashboard and resources.",
    },
    refunded: {
      title: "Payment plan refunded",
      subtitle:
        "Your payment plan has been refunded. Enroll in a program to regain access to your dashboard and resources.",
    },
    no_payment_plan: {
      title: "No active payment plan",
      subtitle:
        "You don't have an active payment plan for this dashboard yet. Enroll in a program to get started.",
    },
  };

  if (lockReason && lockMessages[lockReason]) {
    return lockMessages[lockReason];
  }

  return {
    title: "Dashboard access locked",
    subtitle: formattedAmount
      ? `Pay ${formattedAmount} to restore access to your dashboard and resources.`
      : "Complete your enrollment payment to access your dashboard and resources.",
  };
}

function ModalPaymentIcon() {
  return (
    <div className="mx-auto flex size-11 items-center justify-center rounded-xl bg-[#FFF3C4]">
      <PayNowIcon width={22} height={15} fill="#0C3640" />
    </div>
  );
}

export function PaymentStatusModal({
  paymentStatus,
  manualOpen,
  onManualClose,
  cancelUrl,
  defaultCouponCode,
  autoApplyDefaultCoupon = false,
}: {
  paymentStatus: PaymentStatusData;
  manualOpen?: boolean;
  onManualClose?: () => void;
  cancelUrl?: string;
  defaultCouponCode?: string;
  autoApplyDefaultCoupon?: boolean;
}) {
  const isManualMode = manualOpen !== undefined;
  const isDismissible = isManualMode ? true : paymentStatus.can_access_dashboard;
  const dismissKey = getDismissStorageKey(paymentStatus);
  const shouldPreApply =
    Boolean(autoApplyDefaultCoupon) &&
    Boolean(defaultCouponCode && isValidPaymentCoupon(defaultCouponCode));
  const initialCoupon = shouldPreApply
    ? PROMO_COUPON_CODE
    : defaultCouponCode ?? "";

  const [dismissedKey, setDismissedKey] = useState<string | null>(() => {
    if (typeof window === "undefined" || !isDismissible || isManualMode) {
      return null;
    }
    try {
      return sessionStorage.getItem(dismissKey) === "1" ? dismissKey : null;
    } catch {
      return null;
    }
  });

  const [couponInput, setCouponInput] = useState(initialCoupon);
  const [isCouponApplied, setIsCouponApplied] = useState(shouldPreApply);
  const [couponError, setCouponError] = useState("");

  const { mutate: payNow, isPending: isPayingNow } = usePayInvoiceNow();
  const [payError, setPayError] = useState("");

  const isDismissed = !isManualMode && isDismissible && dismissedKey === dismissKey;
  const isOpen = isManualMode
    ? manualOpen
    : paymentStatus.show_modal && !isDismissed;

  useEffect(() => {
    if (isManualMode) return;
    setAutoPaymentModalOpen(isOpen);
    return () => setAutoPaymentModalOpen(false);
  }, [isManualMode, isOpen]);

  const handleDismiss = () => {
    if (!isDismissible) return;
    if (isManualMode) {
      setCouponInput(initialCoupon);
      setIsCouponApplied(shouldPreApply);
      setCouponError("");
      setPayError("");
      onManualClose?.();
      return;
    }
    try {
      sessionStorage.setItem(dismissKey, "1");
    } catch {
      // Ignore storage quota/privacy mode errors
    }
    setDismissedKey(dismissKey);
  };

  useEffect(() => {
    if (!isDismissible || !isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleDismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!isOpen) {
    return null;
  }

  const { invoice, payment_plan: plan } = paymentStatus;
  const preDue = isPreDueStatus(paymentStatus.status);
  const effectiveAmount =
    invoice != null
      ? isCouponApplied
        ? applyCouponDiscount(invoice.amount)
        : invoice.amount
      : null;
  const formattedEffectiveAmount =
    invoice != null && effectiveAmount != null
      ? formatPaymentAmount(effectiveAmount, invoice.currency)
      : null;

  const { title, subtitle } = getModalCopy(
    paymentStatus,
    formattedEffectiveAmount,
  );

  const handleApplyCoupon = () => {
    const trimmed = couponInput.trim();
    if (!trimmed) {
      setCouponError("Enter a coupon code.");
      setIsCouponApplied(false);
      return;
    }
    if (!isValidPaymentCoupon(trimmed)) {
      setCouponError(`Invalid coupon code. Use ${PROMO_COUPON_CODE} for 20% off.`);
      setIsCouponApplied(false);
      return;
    }
    setCouponError("");
    setCouponInput(PROMO_COUPON_CODE);
    setIsCouponApplied(true);
  };

  const handlePayNow = () => {
    if (!invoice || isPayingNow) return;
    setPayError("");
    payNow(
      {
        invoiceId: invoice.id,
        ...(cancelUrl ? { cancelUrl } : {}),
        ...(isCouponApplied ? { couponCode: PROMO_COUPON_CODE } : {}),
      },
      {
        onSuccess: (response) => {
          const url = response?.data?.checkout_session?.url;
          if (url) {
            window.location.href = url;
          } else {
            setPayError("Could not start checkout. Please try again.");
          }
        },
        onError: (error) => {
          if (axios.isAxiosError(error)) {
            const msg = (error.response?.data as { message?: string } | undefined)
              ?.message;
            if (msg) {
              setPayError(msg);
              return;
            }
          }
          setPayError("Could not start checkout. Please try again.");
        },
      },
    );
  };

  const dateLabel = preDue
    ? "Due on"
    : paymentStatus.days_overdue > 0
      ? "Overdue on"
      : "Due on";
  const displayDate = preDue
    ? invoice?.due_date || invoice?.original_due_date
    : invoice?.original_due_date;

  const modalNode = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-status-modal-title"
      className="absolute inset-0 z-40 bg-[#092A31]/45 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget && isDismissible) {
          handleDismiss();
        }
      }}
    >
      <div
        className="sticky top-0 flex min-h-screen w-full items-center justify-center p-4"
        onClick={(event) => {
          if (event.target === event.currentTarget && isDismissible) {
            handleDismiss();
          }
        }}
      >
        <div className="relative w-full max-w-[540px] rounded-2xl bg-white p-6 shadow-2xl sm:p-7">
          {isDismissible ? (
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close modal"
              className="absolute top-4 right-4 flex size-8 cursor-pointer items-center justify-center rounded-full text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F2A33]"
            >
              <X className="size-4" />
            </button>
          ) : null}

          <ModalPaymentIcon />

          <h2
            id="payment-status-modal-title"
            className="mt-4 text-center font-sora text-xl font-bold text-[#0C3640]"
          >
            {title}
          </h2>

          <p className="mt-2 text-center font-sora text-sm leading-relaxed text-[#5C6777]">
            {subtitle}
          </p>

          {invoice ? (
            <>
              <div className="mt-5 rounded-xl bg-[#F4F7F8] p-3.5">
                {plan ? (
                  <p className="mb-2.5 font-sora text-xs font-medium text-[#334155]">
                    {formatInstallmentPlanLabel(plan.installments)}
                  </p>
                ) : null}

                <div
                  className={cn(
                    "space-y-2.5 rounded-lg border px-3.5 py-3",
                    preDue
                      ? "border-[#E9C97B] bg-[#FFF9E6]"
                      : "border-[#F28B8B] bg-[#FEF4F4]",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sora text-sm font-medium text-[#1E293B]">
                      {invoice.installment_label}
                    </span>

                    <div className="flex items-center gap-2 font-sora text-sm">
                      {isCouponApplied && effectiveAmount != null ? (
                        <>
                          <span className="font-normal text-[#64748B] line-through">
                            {formatPaymentCodeAmount(
                              invoice.amount,
                              invoice.currency,
                            )}
                          </span>
                          <span className="font-bold text-[#0F2A33]">
                            {formatPaymentCodeAmount(
                              effectiveAmount,
                              invoice.currency,
                            )}
                          </span>
                        </>
                      ) : (
                        <span className="font-bold text-[#0F2A33]">
                          {formatPaymentCodeAmount(
                            invoice.amount,
                            invoice.currency,
                          )}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sora text-xs text-[#64748B]">
                      {dateLabel}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2.5 py-0.5 font-sora text-[11px] font-medium",
                        preDue
                          ? "bg-[#FDE68A] text-[#78530A]"
                          : "bg-[#FDE2E2] text-[#B91C1C]",
                      )}
                    >
                      {formatModalOverdueDate(displayDate)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="font-sora text-sm font-bold text-[#0C3640]">
                  Coupon / promo code
                </h3>

                <div className="mt-2.5 rounded-xl border border-[#EEF2F5] bg-white p-3.5 shadow-[0_1px_2px_rgba(15,42,51,0.04)]">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="payment-modal-coupon-code"
                        className="mb-1.5 block font-sora text-xs font-medium text-[#334155]"
                      >
                        Code
                      </label>
                      <input
                        id="payment-modal-coupon-code"
                        type="text"
                        value={couponInput}
                        onChange={(event) => {
                          setCouponInput(event.target.value);
                          setCouponError("");
                          if (isCouponApplied) {
                            setIsCouponApplied(false);
                          }
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            event.preventDefault();
                            handleApplyCoupon();
                          }
                        }}
                        placeholder="Enter code"
                        autoComplete="off"
                        className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 font-sora text-sm text-[#0F2A33] placeholder:text-[#94A3B8] focus:border-[#156374] focus:outline-none"
                      />
                    </div>

                    <div>
                      <span className="mb-1.5 block font-sora text-xs font-medium text-[#334155]">
                        Discount
                      </span>
                      <div
                        className={cn(
                          "flex h-10 w-full items-center rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3 font-sora text-sm",
                          isCouponApplied
                            ? "font-medium text-[#0F2A33]"
                            : "text-[#94A3B8]",
                        )}
                      >
                        {isCouponApplied
                          ? `${PROMO_DISCOUNT_PERCENT}%`
                          : "Discount shows here"}
                      </div>
                    </div>
                  </div>

                  {couponError ? (
                    <p
                      className="mt-2 font-sora text-xs text-[#B91C1C]"
                      role="alert"
                    >
                      {couponError}
                    </p>
                  ) : null}

                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    disabled={isCouponApplied}
                    className={cn(
                      "mt-3 flex h-10 w-full items-center justify-center rounded-lg font-sora text-sm font-medium transition-colors",
                      isCouponApplied
                        ? "cursor-default bg-[#E8EFF1] text-[#156374]"
                        : "cursor-pointer bg-[#156374] text-white hover:bg-[#125260]",
                    )}
                  >
                    {isCouponApplied ? "Applied" : "Apply coupon"}
                  </button>
                </div>
              </div>
            </>
          ) : null}

          {payError ? (
            <p
              className="mt-3 text-center font-sora text-xs text-[#B91C1C]"
              role="alert"
            >
              {payError}
            </p>
          ) : null}

          <div className="mt-5">
            {invoice ? (
              <button
                type="button"
                onClick={handlePayNow}
                disabled={isPayingNow}
                className={cn(
                  "flex h-11 w-full cursor-pointer items-center justify-center rounded-xl px-5 font-sora text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60",
                  isCouponApplied
                    ? "bg-[#156374] text-white hover:bg-[#125260]"
                    : "bg-[#E8EFF1] text-[#156374] hover:bg-[#DCE7EA]",
                )}
              >
                {isPayingNow ? "Processing…" : "Proceed to make payment"}
              </button>
            ) : (
              <Link
                href="/internship"
                className="flex h-11 w-full items-center justify-center rounded-xl bg-[#156374] px-5 font-sora text-sm font-medium text-white transition-colors hover:bg-[#125260]"
              >
                Browse internship programs
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const sidebarInset =
    typeof document !== "undefined"
      ? document.querySelector('[data-slot="sidebar-inset"]')
      : null;

  return sidebarInset ? createPortal(modalNode, sidebarInset) : modalNode;
}
