const VERIFIED_KEY = "amdari_verified_reset_otp";
const ERROR_KEY = "amdari_reset_otp_error";

export type VerifiedResetOtp = {
  email: string;
  token: string;
};

export function saveVerifiedResetOtp(value: VerifiedResetOtp) {
  sessionStorage.setItem(VERIFIED_KEY, JSON.stringify(value));
}

export function readVerifiedResetOtp(): VerifiedResetOtp | null {
  try {
    const raw = sessionStorage.getItem(VERIFIED_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as VerifiedResetOtp;
    if (!parsed?.token) return null;
    return {
      email: typeof parsed.email === "string" ? parsed.email : "",
      token: parsed.token,
    };
  } catch {
    return null;
  }
}

export function clearVerifiedResetOtp() {
  sessionStorage.removeItem(VERIFIED_KEY);
}

export function saveResetOtpError(message: string) {
  sessionStorage.setItem(ERROR_KEY, message);
}

export function consumeResetOtpError() {
  const message = sessionStorage.getItem(ERROR_KEY) ?? "";
  if (message) sessionStorage.removeItem(ERROR_KEY);
  return message;
}
