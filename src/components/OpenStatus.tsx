"use client";

import { useSyncExternalStore } from "react";

/**
 * Live "open right now" indicator, evaluated in IST regardless of where the
 * visitor is. The clock is an external store: the server snapshot is empty so
 * the markup matches, and it fills in and re-checks every minute on the client.
 */

type Status = { open: boolean; label: string };

const OPEN_MINUTES = 9 * 60 + 30; // 09:30
const CLOSE_MINUTES = 19 * 60; // 19:00

function computeStatus(): Status {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";

  const weekday = get("weekday");
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));

  // if (weekday === "Sun") {
  //   return { open: false, label: "Sunday — service calls by appointment" };
  // }
  if (minutes < OPEN_MINUTES) {
    return { open: false, label: "Opens 9:30 AM" };
  }
  if (minutes >= CLOSE_MINUTES) {
    return { open: false, label: "Closed — opens 9:30 AM" };
  }
  return { open: true, label: "Open now — till 7:00 PM" };
}

// useSyncExternalStore compares snapshots by identity, so cache until it changes.
let snapshot: Status | null = null;

function getSnapshot(): Status {
  const next = computeStatus();
  if (!snapshot || snapshot.open !== next.open || snapshot.label !== next.label) {
    snapshot = next;
  }
  return snapshot;
}

function getServerSnapshot(): Status | null {
  return null;
}

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
}

export default function OpenStatus({ className = "" }: { className?: string }) {
  const status = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        aria-hidden="true"
        className={`size-[6px] shrink-0 rounded-full ${
          status?.open ? "bg-aqua-light pulse-dot" : "bg-grey-light"
        }`}
        style={{ visibility: status ? "visible" : "hidden" }}
      />
      <span className="label-mono text-grey">{status?.label ?? " "}</span>
    </span>
  );
}
