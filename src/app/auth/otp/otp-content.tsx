"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import ChangeEmail from "@/components/_core/auth/change-email";
import ErrorAlert from "@/components/_core/auth/error-alert";
import { PadlockInSvg } from "@/components/_core/auth/svg";
import {
  useResendOtp,
  RESEND_COOLDOWN_SECONDS,
} from "@/features/auth/use-resend-otp";
import { useForgotPassword } from "@/features/auth/use-forgot-password";
import { consumeResetOtpError, saveVerifiedResetOtp } from "@/features/auth/reset-otp-session";
import { useVerifyEmail } from "@/features/auth/use-verify-otp";
import { cn } from "@/lib/utils";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function OtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email") ?? "";
  const redirectParam = searchParams.get("redirect") ?? "";
  const programParam = searchParams.get("program") ?? "";
  const isPasswordReset = searchParams.get("flow") === "reset";

  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState(emailParam || "");
  const [changeEmailOpen, setChangeEmailOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_COOLDOWN_SECONDS);
  const [storedError, setStoredError] = useState("");

  const displayEmail = email || "your email";

  const { verify, isVerifying, errorMessage } = useVerifyEmail();
  const { resend, isResending, resendErrorMessage } = useResendOtp({
    onResendSuccess: () => setSecondsLeft(RESEND_COOLDOWN_SECONDS),
  });
  const {
    submit: resendResetCode,
    isLoading: isResendingReset,
    errorMessage: resetResendError,
  } = useForgotPassword();

  useEffect(() => {
    if (emailParam) setEmail(emailParam);
  }, [emailParam]);

  useEffect(() => {
    if (!isPasswordReset) return;
    const message = consumeResetOtpError();
    if (message) setStoredError(message);
  }, [isPasswordReset]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const canVerify = otp.length === 5;
  const canResend = secondsLeft <= 0;

  const handleResend = () => {
    if (!canResend || isResending || isResendingReset) return;
    if (isPasswordReset) {
      if (!email) return;
      void resendResetCode(email, { skipRedirect: true })
        .then(() => {
          setOtp("");
          setSecondsLeft(RESEND_COOLDOWN_SECONDS);
        })
        .catch(() => {});
      return;
    }
    void resend().catch(() => {});
  };

  const handleVerify = async () => {
    if (!canVerify) return;
    if (isPasswordReset) {
      try {
        await verify(otp, { skipRedirect: true });
        saveVerifiedResetOtp({ email, token: otp });
        const params = new URLSearchParams();
        if (email) params.set("email", email);
        router.push(`/auth/reset-password?${params.toString()}`);
      } catch {
        // errorMessage is set by the hook
      }
      return;
    }
    try {
      await verify(otp, {
        redirect: redirectParam || undefined,
        program: programParam || undefined,
      });
    } catch {
      // errorMessage is set by the hook
    }
  };

  // const signInHref = programParam
  //   ? `/auth/sign-in?program=${programParam}`
  //   : "/auth/sign-in";

  return (
    <main className="flex-1 w-full min-h-full overflow-y-auto flex flex-col">
      <div className="flex-1 flex flex-col items-start justify-start px-6 pb-12 mt-10">
        <div className="mb-4 pl-1">
          <PadlockInSvg />
        </div>
        <div className="w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 border border-gray-100 shadow-sm">
          <div className="flex flex-col gap-2 mb-2">
            <h1 className="text-xl font-semibold text-[#092A31]">
              Email verification
            </h1>
            {(errorMessage || resendErrorMessage || resetResendError || storedError) && (
              <ErrorAlert
                error={
                  errorMessage ||
                  resendErrorMessage ||
                  resetResendError ||
                  storedError
                }
              />
            )}
          </div>
          <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
            Check your email, we sent a code to{" "}
            <span className="font-medium text-[#092A31]">{displayEmail}</span>.
            If this is not your mail,{" "}
            <button
              type="button"
              onClick={() => setChangeEmailOpen(true)}
              className="text-[#156374] font-medium hover:underline"
            >
              Change email
            </button>
          </p>

          <div className="mt-6 flex justify-center">
            <InputOTP
              maxLength={5}
              value={otp}
              onChange={setOtp}
              containerClassName="gap-2"
            >
              <InputOTPGroup
                className={cn(
                  "gap-2",
                  "[&_div]:h-12 [&_div]:w-12 [&_div]:rounded-lg [&_div]:border [&_div]:border-gray-200 [&_div]:bg-[#F8FAFC] [&_div]:text-center [&_div]:text-lg",
                  "[&_div[data-active=true]]:border-[#156374] [&_div[data-active=true]]:ring-2 [&_div[data-active=true]]:ring-[#156374]/20",
                )}
              >
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
              </InputOTPGroup>
            </InputOTP>
          </div>

          <Button
            type="button"
            disabled={!canVerify || isVerifying || isResendingReset}
            onClick={handleVerify}
            className="mt-6 w-full rounded-lg bg-[#0F4652] hover:bg-[#0d3d47] text-white h-11 text-base font-medium disabled:opacity-50 disabled:pointer-events-none"
          >
            {isVerifying ? "Verifying…" : "Verify"}
          </Button>

          <p className="mt-6 text-center text-sm text-[#64748B]">
            Didn&apos;t get a code?{" "}
            {canResend ? (
              <button
                type="button"
                disabled={isResending || isResendingReset}
                onClick={handleResend}
                className="text-[#156374] font-medium hover:underline disabled:opacity-50"
              >
                {isResending || isResendingReset ? "Sending…" : "Resend code"}
              </button>
            ) : (
              <span className="text-[#156374] font-medium">
                {formatTime(secondsLeft)}
              </span>
            )}
          </p>
        </div>
      </div>

      <ChangeEmail
        open={changeEmailOpen}
        onOpenChange={setChangeEmailOpen}
        defaultEmail={email}
        onContinue={setEmail}
      />
    </main>
  );
}
