"use client";

import { useSyncExternalStore } from "react";
import { daysUntilDate } from "@/lib/calendarDate";

const subscribe = (onChange) => {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
};

let cached = 0;
const getSnapshot = () => {
  // Round to the minute so the snapshot is stable between renders.
  const now = Math.floor(Date.now() / 60_000) * 60_000;
  if (now !== cached) cached = now;
  return cached;
};

/** Current time on the client (minute precision); null during server render. */
export function useNow() {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}

/** Whole calendar days until `iso`, or null on the server. Date-only values stay on that day. */
export function useDaysUntil(iso) {
  const now = useNow();
  if (now === null) return null;
  return daysUntilDate(iso, now);
}
