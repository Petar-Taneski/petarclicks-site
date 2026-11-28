"use client";
import { useSyncExternalStore } from "react";
function subscribe(callback: () => void) {
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => {
    media.removeEventListener("change", callback);
  };
}
function snapshot() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, snapshot, () => true);
}
export const clamp = (n: number) => Math.max(0, Math.min(1, n));
export const smooth = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};
