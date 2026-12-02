"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
let autoPaymentModalOpen = false;

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function getSnapshot(): boolean {
  return autoPaymentModalOpen;
}

function getServerSnapshot(): boolean {
  return false;
}

export function setAutoPaymentModalOpen(open: boolean) {
  if (autoPaymentModalOpen === open) return;
  autoPaymentModalOpen = open;
  emit();
}

export function useAutoPaymentModalOpen(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
