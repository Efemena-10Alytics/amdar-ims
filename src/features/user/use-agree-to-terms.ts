"use client";

import { useCallback, useState } from "react";
import axios from "axios";
import { axiosInstance } from "@/lib/axios-instance";
import { useAuthStore } from "@/store/auth-store";
import type { UserAgreements } from "@/types/user/user-info";

const PENDING_AGREEMENTS_KEY = "amdari_pending_agreements";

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

function readAuthToken(): string | null {
  const token = useAuthStore.getState().user?.token;
  return typeof token === "string" && token.length > 0 ? token : null;
}

/** True when the current session can call the agreements API. */
export function hasSignedInUser(): boolean {
  return readAuthToken() != null;
}

export function savePendingAgreements(
  payload: AgreeToTermsPayload = ALL_AGREEMENTS_ACCEPTED,
) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(PENDING_AGREEMENTS_KEY, JSON.stringify(payload));
}

export function clearPendingAgreements() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(PENDING_AGREEMENTS_KEY);
}

export function hasPendingAgreements(): boolean {
  return readPendingAgreements() != null;
}

function readPendingAgreements(): AgreeToTermsPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(PENDING_AGREEMENTS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AgreeToTermsPayload;
    if (!parsed?.agreements) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function agreeToTerms(
  payload: AgreeToTermsPayload = ALL_AGREEMENTS_ACCEPTED,
): Promise<AgreeToTermsResponse> {
  const token = readAuthToken();
  const { data } = await axiosInstance.patch<AgreeToTermsResponse>(
    "v3/user/agreements",
    payload,
    token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
  );

  if (data?.success === false) {
    throw new Error(data.message?.trim() || "Failed to save agreements.");
  }

  clearPendingAgreements();
  return data;
}

let pendingFlush: Promise<boolean> | null = null;

/** Sends a stored acceptance once a session token exists. Returns true when one was saved. */
export function flushPendingAgreements(): Promise<boolean> {
  if (pendingFlush) return pendingFlush;

  pendingFlush = (async () => {
    const pending = readPendingAgreements();
    if (!pending || !readAuthToken()) return false;
    await agreeToTerms(pending);
    return true;
  })().finally(() => {
    pendingFlush = null;
  });

  return pendingFlush;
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
