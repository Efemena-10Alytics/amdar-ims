"use client";

import { useCallback, useState } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { apiBaseURL, axiosInstance } from "@/lib/axios-instance";
import type { ApplicationInput, CareersRole, OpenRolesResponse } from "./types";

/**
 * The public careers endpoints. No auth: the API only ever returns roles with
 * status "open" here, and applying is open to anyone.
 */

const CAREERS_KEY = ["careers", "roles"] as const;

/** Every open role, plus the departments to build the filter chips from. */
export function useOpenRoles() {
  const query = useQuery({
    queryKey: CAREERS_KEY,
    enabled: !!apiBaseURL,
    staleTime: 1000 * 60 * 2,
    queryFn: async (): Promise<OpenRolesResponse> => {
      const res = await axiosInstance.get<{ data: OpenRolesResponse }>("hr/jobs", {
        params: { per_page: 100 },
      });
      return res.data.data;
    },
  });

  return {
    ...query,
    roles: query.data?.jobs ?? [],
    departments: query.data?.departments ?? [],
  };
}

/** One role by slug or id. 404s once it closes, which the caller shows. */
export function useRole(identifier: string | undefined) {
  return useQuery({
    queryKey: [...CAREERS_KEY, identifier],
    enabled: !!apiBaseURL && !!identifier,
    retry: false,
    queryFn: async (): Promise<CareersRole> => {
      const res = await axiosInstance.get<{ data: { job: CareersRole } }>(
        `hr/jobs/${identifier}`,
      );
      return res.data.data.job;
    },
  });
}

const FALLBACK_MESSAGE = "We could not submit your application. Please try again.";

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;

    // `throttle:public_forms` guards the apply endpoint.
    if (status === 429) {
      return "Too many attempts. Please wait a moment and try again.";
    }
    if (status === 404) {
      return "This role is no longer accepting applications.";
    }

    const body = error.response?.data as
      | { message?: string; errors?: Record<string, string[]> }
      | undefined;

    const firstFieldError = body?.errors
      ? Object.values(body.errors)[0]?.[0]
      : undefined;

    return firstFieldError ?? body?.message ?? FALLBACK_MESSAGE;
  }

  return error instanceof Error ? error.message : FALLBACK_MESSAGE;
}

/**
 * Submits an application as multipart, because the role may ask for a CV, a
 * short video and a portfolio file.
 */
export function useApplyToRole(identifier: string | undefined) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const apply = useCallback(
    async (input: ApplicationInput): Promise<boolean> => {
      if (!identifier) {
        setErrorMessage(FALLBACK_MESSAGE);
        return false;
      }

      setIsSubmitting(true);
      setErrorMessage("");
      setFieldErrors({});

      const form = new FormData();
      Object.entries(input).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") return;
        if (value instanceof File) {
          form.append(key, value);
        } else if (typeof value === "boolean") {
          form.append(key, value ? "1" : "0");
        } else {
          form.append(key, String(value));
        }
      });

      try {
        await axiosInstance.post(`hr/jobs/${identifier}/applications`, form);
        return true;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 422) {
          const errors = (error.response.data as { errors?: Record<string, string[]> })
            ?.errors;
          if (errors) {
            setFieldErrors(
              Object.fromEntries(
                Object.entries(errors).map(([field, messages]) => [field, messages[0]]),
              ),
            );
          }
        }
        setErrorMessage(getErrorMessage(error));
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [identifier],
  );

  return { apply, isSubmitting, errorMessage, fieldErrors };
}
