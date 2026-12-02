"use client";

import { useEffect, useState } from "react";

export type EoyCountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
};

const EOY_DEADLINE_ISO = "2026-12-31T23:59:59";

function computeRemainingSeconds(targetMs: number): number {
  return Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
}

function splitEoySeconds(totalSeconds: number): EoyCountdownParts {
  const s = Math.max(0, Math.floor(totalSeconds));
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const seconds = s % 60;
  return {
    days,
    hours,
    minutes,
    seconds,
    expired: s <= 0,
  };
}

export function useEoyDeadlineCountdown(
  targetIso: string = EOY_DEADLINE_ISO,
): EoyCountdownParts {
  const parsedTarget = Date.parse(targetIso);
  const targetMs = Number.isNaN(parsedTarget) ? 0 : parsedTarget;

  const [remainingSeconds, setRemainingSeconds] = useState<number>(() =>
    computeRemainingSeconds(targetMs),
  );

  useEffect(() => {
    if (!targetMs) return;

    const tick = () => {
      setRemainingSeconds(computeRemainingSeconds(targetMs));
    };

    const intervalId = window.setInterval(tick, 1000);
    return () => window.clearInterval(intervalId);
  }, [targetMs]);

  return splitEoySeconds(remainingSeconds);
}
