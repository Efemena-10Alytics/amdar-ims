"use client";

import { useCallback, useState } from "react";
import axios from "axios";
import { axiosInstance } from "@/lib/axios-instance";
import type { UserAgreements } from "@/types/user/user-info";

/** PATCH /api/v3/user/agreements */
export type UserAgreementFlags = UserAgreements;

export type AgreeToTermsPayload = {
  agreements: UserAgreementFlags;
};

export type AgreeToTermsResponse = {
  success?: boolean;
  message?: string;
  data?: unknown;
};

export const ALL_AGREEMENTS_ACCEPTED: AgreeToTermsPayload = {
  agreements: {
    terms_and_conditions: true,
    program_switching_policy: true,
    auto_debit_policy: true,
    refund_policy: true,
  },
};

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const apiMessage = (error.response?.data as { message?: string } | undefined)
      ?.message;
    if (typeof apiMessage === "string" && apiMessage.trim()) {
      return apiMessage.trim();
    }
  }
  if (error instanceof Error && error.message) return error.message;
  return "Failed to save agreements.";
}

export async function agreeToTerms(
  payload: AgreeToTermsPayload = ALL_AGREEMENTS_ACCEPTED,
): Promise<AgreeToTermsResponse> {
  const { data } = await axiosInstance.patch<AgreeToTermsResponse>(
    "v3/user/agreements",
    payload,
  );

  if (data?.success === false) {
    throw new Error(data.message?.trim() || "Failed to save agreements.");
  }

  return data;
}

export function useAgreeToTerms() {
  const [isAgreeing, setIsAgreeing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const submitAgreements = useCallback(
    async (payload: AgreeToTermsPayload = ALL_AGREEMENTS_ACCEPTED) => {
      setIsAgreeing(true);
      setErrorMessage("");
      try {
        return await agreeToTerms(payload);
      } catch (error) {
        const message = getErrorMessage(error);
        setErrorMessage(message);
        throw new Error(message);
      } finally {
        setIsAgreeing(false);
      }
    },
    [],
  );

  return { submitAgreements, isAgreeing, errorMessage };
}
