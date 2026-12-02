"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useIsInternshipSpecialist } from "@/features/auth/staff-roles";
import { useGetUserEnrollment } from "@/features/internship/use-get-user-enrollment";
import { isSpecialistPreviewEnrollment } from "@/features/internship/resolve-enrollment-journey";
import { PROMO_COUPON_CODE } from "@/features/payment/format-payment";
import { useAutoPaymentModalOpen } from "@/features/payment/payment-modal-visibility";
import { ENABLE_EOY_DISCOUNT_MODAL } from "@/features/payment/payment-status-config";
import { useGetPaymentStatus } from "@/features/payment/use-get-payment-status";
import { cn } from "@/lib/utils";
import { useEoyDeadlineCountdown } from "./eoy-countdown";
import { PaymentStatusModal } from "./payment-status-modal";

const EOY_DISCOUNT_STORAGE_KEY = "amdari_eoy_payment_discount_dismissed";
const ELIGIBLE_PLAN_STATUSES = new Set(["active", "overdue", "failed"]);

function readEoyDismissed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return sessionStorage.getItem(EOY_DISCOUNT_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function writeEoyDismissed() {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(EOY_DISCOUNT_STORAGE_KEY, "1");
  } catch {
    // Ignore storage errors in private/restricted modes
  }
}

function ArrowCircleIcon({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex size-5 items-center justify-center rounded-full bg-[#156374] text-[#FFE082]",
        className,
      )}
      aria-hidden
    >
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
        <path
          d="M7 17L17 7M17 7H9M17 7V15"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function CountdownRing({
  value,
  label,
  progress,
}: {
  value: number;
  label: string;
  progress: number;
}) {
  const size = 68;
  const stroke = 3;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(1, Math.max(0, progress)));

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative size-14 sm:size-16">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="size-full -rotate-90"
          aria-hidden
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E85A4F"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-clash-display text-lg font-semibold tabular-nums text-white sm:text-xl">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="font-sora text-xs font-medium text-white/90">
        {label}
      </span>
    </div>
  );
}

export function EoyPaymentDiscountModal() {
  const { isInternshipSpecialist, isRoleReady } = useIsInternshipSpecialist();
  const { data: enrollment } = useGetUserEnrollment();
  const isSpecialistPreview = isSpecialistPreviewEnrollment(enrollment);
  const isAutoPaymentModalOpen = useAutoPaymentModalOpen();

  const shouldCheck =
    ENABLE_EOY_DISCOUNT_MODAL &&
    isRoleReady &&
    !isInternshipSpecialist &&
    !isSpecialistPreview;

  const { data: paymentStatus } = useGetPaymentStatus({
    enabled: shouldCheck,
  });

  const countdown = useEoyDeadlineCountdown();
  const [dismissed, setDismissed] = useState<boolean>(() => readEoyDismissed());
  const [promoOpen, setPromoOpen] = useState(false);
  const [payModalOpen, setPayModalOpen] = useState(false);

  const planStatus = paymentStatus?.payment_plan?.status ?? "";
  const isEligible =
    shouldCheck &&
    !countdown.expired &&
    paymentStatus != null &&
    !paymentStatus.is_excluded &&
    paymentStatus.can_access_dashboard &&
    paymentStatus.invoice != null &&
    paymentStatus.payment_plan != null &&
    ELIGIBLE_PLAN_STATUSES.has(planStatus);

  useEffect(() => {
    if (!isEligible || dismissed || isAutoPaymentModalOpen || payModalOpen) {
      return;
    }
    const timer = window.setTimeout(() => {
      setPromoOpen(true);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [dismissed, isAutoPaymentModalOpen, isEligible, payModalOpen]);

  const handleClosePromo = (nextOpen: boolean) => {
    setPromoOpen(nextOpen);
    if (!nextOpen) {
      writeEoyDismissed();
      setDismissed(true);
    }
  };

  const handlePayNowClick = () => {
    writeEoyDismissed();
    setDismissed(true);
    setPromoOpen(false);
    setPayModalOpen(true);
  };

  if (!isEligible) {
    return null;
  }

  return (
    <>
      <Dialog open={promoOpen} onOpenChange={handleClosePromo}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="z-200 bg-black/65 backdrop-blur-xs"
          className="z-200 max-h-[min(96vh,900px)] w-[96vw] max-w-222.5 gap-0 overflow-hidden rounded-2xl border-0 bg-[#083A45] p-0 text-white sm:max-w-222.5"
        >
          <div className="relative max-h-[min(96vh,900px)] overflow-y-auto md:overflow-hidden">
            {/* Soft office backdrop across the modal */}
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              <Image
                src="/2years-aniversary/2years-ani-image.png"
                alt=""
                fill
                className="object-cover opacity-30"
                sizes="890px"
                priority
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(270deg, rgba(13, 74, 88, 0.72) 0%, rgba(16, 86, 102, 0.86) 52%, #0D5565 100%)",
                }}
              />
            </div>

            {/* Top header bar */}
            <div className="relative z-20 flex items-center justify-between px-5 pt-4 sm:px-7 sm:pt-5">
              <span className="font-clash-display text-lg font-semibold tracking-tight text-white sm:text-xl">
                Payment Discount
              </span>

              <button
                type="button"
                onClick={() => handleClosePromo(false)}
                className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/75 text-white transition hover:bg-white/10"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="relative z-10 grid items-end md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
              {/* Left hero cutout + tilted offer badges */}
              <div className="relative order-2 flex min-h-64 items-end justify-center pt-2 md:order-1 md:min-h-[380px]">
                <div className="relative h-64 w-full max-w-[420px] sm:h-80 md:h-[395px]">
                  <Image
                    src="/eoy-offer/eoy-hero.png"
                    alt="End of year 20% payment discount"
                    fill
                    className="object-contain object-bottom drop-shadow-2xl"
                    sizes="(max-width: 768px) 90vw, 430px"
                    priority
                  />
                </div>

                <div
                  className="pointer-events-none absolute bottom-4 left-4 z-10 flex flex-col items-center sm:bottom-6 sm:left-6 md:bottom-20 md:left-20 -rotate-6"
                  aria-hidden
                >
                  <span className="-rotate-2 rounded-xl bg-[#090B0E] px-4 py-1.5 font-clash-display text-xl font-bold text-white shadow-lg sm:text-2xl md:text-3xl">
                    End Of
                  </span>
                  <span className="-mt-1 -rotate-2 rounded-xl bg-[#FFE082] px-5 py-1.5 font-clash-display text-2xl font-bold text-[#092A31] shadow-lg sm:text-3xl md:text-4xl">
                    Year Offer
                  </span>
                  <span className="-mt-1.5 -rotate-2 rounded-full border border-white/80 bg-[#090B0E] px-3.5 py-0.5 font-sora text-xs font-semibold text-white shadow">
                    20% Off
                  </span>
                </div>
              </div>

              {/* Right offer details + CTA + countdown rings */}
              <div className="order-1 flex flex-col items-start px-5 pt-4 pb-6 sm:px-8 md:order-2 md:py-8 md:pr-10 md:pl-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C7B0E4] px-3 py-1 font-sora text-xs font-semibold text-[#1F0047]">
                  <Image
                    src="/iwd/iwd-time-icon.svg"
                    width={16}
                    height={16}
                    alt=""
                    className="shrink-0"
                  />
                  Limited End Of Year Offer
                </span>

                <DialogTitle className="mt-4 font-clash-display! text-3xl leading-[1.12] font-semibold text-white sm:text-4xl lg:text-[2.35rem]">
                  Enjoy <span className="text-[#FFE082]">20% Off</span> Your
                  Outstanding Balance
                </DialogTitle>

                <p className="mt-3 font-sora text-sm leading-relaxed text-white/90 sm:text-lg">
                  AMDARI 2026 End-of-Year Payment Discount!
                </p>

                <button
                  type="button"
                  onClick={handlePayNowClick}
                  className="mt-6 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FFE082] px-7 font-sora text-sm font-semibold text-[#0F4652] shadow-md transition hover:bg-[#FAD664] sm:w-auto sm:min-w-[300px]"
                >
                  Pay Now
                  <ArrowCircleIcon />
                </button>

                <div className="mt-6 flex flex-wrap gap-3 sm:gap-5">
                  <CountdownRing
                    value={countdown.days}
                    label="Days"
                    progress={countdown.days / 31}
                  />
                  <CountdownRing
                    value={countdown.hours}
                    label="Hours"
                    progress={countdown.hours / 24}
                  />
                  <CountdownRing
                    value={countdown.minutes}
                    label="Minutes"
                    progress={countdown.minutes / 60}
                  />
                  <CountdownRing
                    value={countdown.seconds}
                    label="Seconds"
                    progress={countdown.seconds / 60}
                  />
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {paymentStatus ? (
        <PaymentStatusModal
          paymentStatus={paymentStatus}
          manualOpen={payModalOpen}
          onManualClose={() => setPayModalOpen(false)}
          defaultCouponCode={PROMO_COUPON_CODE}
          autoApplyDefaultCoupon
        />
      ) : null}
    </>
  );
}
