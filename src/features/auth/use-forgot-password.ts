import { useCallback, useState } from "react";
import { axiosInstance } from "@/lib/axios-instance";

export type UseForgotPasswordOptions = {
  onSuccess?: () => void;
};

function getForgotPasswordErrorMessage(error: unknown): string {
  return (
    (error as { response?: { data?: { message?: string } }; message?: string })
      ?.response?.data?.message ??
    (error as Error)?.message ??
    "Failed to send reset link"
  );
}

export function useForgotPassword(options: UseForgotPasswordOptions = {}) {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const submit = useCallback(
    async (email: string, submitOptions?: { skipRedirect?: boolean }) => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        await axiosInstance.post("forgot-password", { email });
        options.onSuccess?.();
        if (submitOptions?.skipRedirect || typeof window === "undefined") return;
        const params = new URLSearchParams();
        params.set("email", email);
        params.set("flow", "reset");
        window.location.replace(`/auth/otp?${params.toString()}`);
      } catch (error) {
        const message = getForgotPasswordErrorMessage(error);
        setErrorMessage(message);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [options.onSuccess],
  );

  return { submit, isLoading, errorMessage };
}
