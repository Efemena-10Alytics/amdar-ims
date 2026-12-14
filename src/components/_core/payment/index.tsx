"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import SideNav, { type PaymentStepId } from "./side-nav";
import Checkout from "./checkout";
import PaymentDetails from "./payment-details";
import CompleteProfile from "./complete-profile";
import Coupon from "./coupon";
import OffersCard from "./offers-card";
import type { InternshipProgram } from "@/types/internship-program";
import type { CheckoutData } from "@/features/payment/use-get-checkout-data";
import { usePayNow } from "@/features/payment/use-pay-now";
import { useCheckoutSelectionsStorage } from "@/features/payment/use-checkout-storage";
import { resolvePromoCode } from "@/features/payment/default-promo";
import { flushPendingAgreements } from "@/features/user/use-agree-to-terms";
import { useAuthStore } from "@/store/auth-store";
import { cn } from "@/lib/utils";
import { PaymentSuccessModal } from "./payment-success-modal";
import { SignInModal } from "./auth/sign-in-modal";
import { SignUpModal } from "./auth/sign-up-modal";
import { OtpModal } from "./auth/otp-modal";

const VALID_STEPS: PaymentStepId[] = [
  "checkout",
  "personal",
  "complete-profile",
];

const PAYMENT_SHOW_OTP_AFTER_PROFILE_KEY = "payment_show_otp_after_profile";

function formatDateToLocalYmd(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function stepFromParam(param: string | null): PaymentStepId {
  return param && VALID_STEPS.includes(param as PaymentStepId)
    ? (param as PaymentStepId)
    : "checkout";
}

interface PaymentMainProps {
  program?: InternshipProgram;
  checkoutData?: CheckoutData;
  /** Payment page [id] for success redirect (so Stripe returns here with session_id) */
  paymentPageId?: string;
  /** True once scroll passes 100vh and the navbar sticks */
  navStuck?: boolean;
}

const PaymentMain = ({
  program,
  checkoutData,
  paymentPageId,
  navStuck = false,
}: PaymentMainProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const promoCode = resolvePromoCode(searchParams.get("promo_code"));
  const isUnique = searchParams.get("unique") === "1";
  const activeStep = stepFromParam(searchParams.get("step"));
  const statusParam = searchParams.get("status") ?? "";
  const statusSuccess =
    statusParam === "success" ||
    statusParam === "sucess" ||
    (typeof window !== "undefined" &&
      (window.location.search.includes("status=success") ||
        window.location.search.includes("status=sucess")));
  const [successModalDismissed, setSuccessModalDismissed] = useState(false);
  const [profileJustCompleted, setProfileJustCompleted] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [signUpOpen, setSignUpOpen] = useState(false);
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const showSuccessModal = profileJustCompleted && !successModalDismissed;
  const { user, showSignInModalDueTo401, setShowSignInModalDueTo401 } =
    useAuthStore();
  const userEmail =
    typeof user === "object" && user !== null && "user" in user && user.user && typeof user.user === "object" && "email" in user.user
      ? String((user.user as Record<string, unknown>).email)
      : typeof user === "object" && user !== null && "email" in user
        ? String(user.email)
        : "";
  const [checkoutSelections, setCheckoutSelections] =
    useCheckoutSelectionsStorage(program?.id);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [nextPaymentDateYmd, setNextPaymentDateYmd] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() + 1);
    return formatDateToLocalYmd(d);
  });

  // Weekly plans (8/9/10-installments): next payment date defaults to 7 days after the first payment (today).
  useEffect(() => {
    const planId = checkoutSelections?.planId;
    const isWeeklyPlan =
      planId === "8-installments" ||
      planId === "9-installments" ||
      planId === "10-installments";
    if (!isWeeklyPlan) return;
    const firstPaymentPlusWeek = new Date();
    firstPaymentPlusWeek.setDate(firstPaymentPlusWeek.getDate() + 7);
    setNextPaymentDateYmd(formatDateToLocalYmd(firstPaymentPlusWeek));
  }, [checkoutSelections?.planId]);

  console.log("checkoutData", checkoutData);

  const authToken =
    user && typeof user.token === "string" ? user.token : "";

  // A new user can accept the policies before an account exists. Send that
  // acceptance as soon as this page has a session.
  useEffect(() => {
    if (!authToken) return;
    void flushPendingAgreements().catch(() => {});
  }, [authToken]);

  // When 401 on payment page, open sign-in modal
  useEffect(() => {
    if (showSignInModalDueTo401) {
      setSignInOpen(true);
      setShowSignInModalDueTo401(false);
    }
  }, [showSignInModalDueTo401, setShowSignInModalDueTo401]);

  // When returning from Stripe with success: move to complete-profile step and clean URL (do not show modal yet)
  useEffect(() => {
    if (!statusSuccess) return;
    const next = new URLSearchParams(searchParams.toString());
    next.set("step", "complete-profile");
    next.delete("status");
    next.delete("session_id");
    router.replace(`${pathname}?${next.toString()}`);
  }, [statusSuccess, pathname, router, searchParams]);

  const handleProfileComplete = useCallback(() => {
    const shouldShowOtp =
      typeof window !== "undefined" &&
      sessionStorage.getItem(PAYMENT_SHOW_OTP_AFTER_PROFILE_KEY) === "1";
    if (shouldShowOtp) {
      if (typeof window !== "undefined")
        sessionStorage.removeItem(PAYMENT_SHOW_OTP_AFTER_PROFILE_KEY);
      setOtpModalOpen(true);
    } else {
      setProfileJustCompleted(true);
      setSuccessModalDismissed(false);
    }
  }, []);

  const handleOtpVerifySuccess = useCallback(() => {
    if (typeof window !== "undefined")
      sessionStorage.removeItem(PAYMENT_SHOW_OTP_AFTER_PROFILE_KEY);
    setProfileJustCompleted(true);
    setSuccessModalDismissed(false);
  }, []);

  const handleSuccessModalOpenChange = useCallback((open: boolean) => {
    if (!open) {
      setSuccessModalDismissed(true);
      setProfileJustCompleted(false);
    }
  }, []);

  const setActiveStep = useCallback(
    (value: React.SetStateAction<PaymentStepId>) => {
      const step = typeof value === "function" ? value(activeStep) : value;
      const next = new URLSearchParams(searchParams.toString());
      next.set("step", step);
      router.replace(`${pathname}?${next.toString()}`);
    },
    [activeStep, pathname, router, searchParams],
  );

  const isInstallmentPlan =
    checkoutSelections?.planId && checkoutSelections.planId !== "full";
  const nextPaymentDateForApi =
    isInstallmentPlan && nextPaymentDateYmd
      ? new Date(nextPaymentDateYmd + "T12:00:00")
      : null;

  const { payNow, isProcessingPayment } = usePayNow({
    checkoutData: checkoutData ?? null,
    checkoutSelections,
    slug: program?.slug,
    paymentPageId,
    nextPaymentDate: nextPaymentDateForApi,
    promoCode,
    promoApplied: !!promoCode,
    onError: (message) => setPaymentError(message),
    onSuccess: (checkoutUrl) => {
      setPaymentError(null);
      if (typeof window !== "undefined") {
        window.location.href = checkoutUrl;
      }
    },
  });

  const handlePayNow = () => {
    setPaymentError(null);
    payNow();
  };

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      <div
        className={cn(
          "lg:sticky lg:self-start shrink-0 transition-[top] duration-200",
          navStuck ? "lg:top-48" : "lg:top-28",
        )}
      >
        <SideNav activeStep={activeStep} onStepChange={setActiveStep} />
      </div>

      {/* Middle content – scrolls */}
      <div className="min-w-0 flex-1 w-full">
        {activeStep === "checkout" && (
          <Checkout
            checkoutData={checkoutData}
            program={program}
            promoCode={promoCode}
            isUnique={isUnique}
            onProceed={(selections) => {
              setCheckoutSelections(selections);
              if (user != null) {
                setActiveStep("personal");
              } else {
                setSignInOpen(true);
              }
            }}
          />
        )}
        {activeStep === "personal" && (
          <PaymentDetails
            checkoutSelections={checkoutSelections}
            nextPaymentDateYmd={nextPaymentDateYmd}
            onNextPaymentDateChange={setNextPaymentDateYmd}
            onProceed={
              user != null ? handlePayNow : () => setSignInOpen(true)
            }
            isProcessingPayment={isProcessingPayment}
            paymentError={paymentError}
            discount={
              checkoutData?.promo_code_data?.discount_percentage as string
            }
          />
        )}
        {activeStep === "complete-profile" && (
          <CompleteProfile
            programTitle={program?.title}
            onProfileComplete={handleProfileComplete}
          />
        )}
      </div>
      {activeStep === "checkout" && (
        <div
          className={cn(
            "lg:sticky lg:self-start shrink-0 space-y-6 lg:w-60 lg:overflow-y-auto xl:w-80 transition-[top] duration-200",
            navStuck
              ? "lg:top-48 lg:max-h-[calc(100dvh-13rem)]"
              : "lg:top-28 lg:max-h-[calc(100dvh-8rem)]",
          )}
        >
          <Coupon
            discount={
              checkoutData?.promo_code_data?.discount_percentage as string
            }
          />
          <OffersCard />
        </div>
      )}

      <PaymentSuccessModal
        open={showSuccessModal}
        onOpenChange={handleSuccessModalOpenChange}
        programSlug={program?.slug}
        sessionId={null}
        profileCompleted={profileJustCompleted}
        setActiveStep={setActiveStep}
      />

      <SignInModal
        open={signInOpen}
        onOpenChange={setSignInOpen}
        onSignUpClick={() => {
          setSignInOpen(false);
          setSignUpOpen(true);
        }}
        onSignInSuccess={
          activeStep === "checkout" ? () => setActiveStep("personal") : undefined
        }
        paymentShowOtpStorageKey={PAYMENT_SHOW_OTP_AFTER_PROFILE_KEY}
      />

      <SignUpModal
        open={signUpOpen}
        onOpenChange={setSignUpOpen}
        onLoginClick={() => {
          setSignUpOpen(false);
          setSignInOpen(true);
        }}
        onSignUpSuccess={
          activeStep === "checkout" ? () => setActiveStep("personal") : undefined
        }
        paymentShowOtpStorageKey={PAYMENT_SHOW_OTP_AFTER_PROFILE_KEY}
      />

      <OtpModal
        open={otpModalOpen}
        onOpenChange={setOtpModalOpen}
        email={userEmail || undefined}
        skipRedirect
        onVerifySuccess={handleOtpVerifySuccess}
      />
    </div>
  );
};

export default PaymentMain;
