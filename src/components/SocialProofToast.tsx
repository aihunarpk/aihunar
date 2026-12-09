"use client";

import React, { useEffect, useState } from "react";
import { CircleCheck, X } from "lucide-react";

const NAMES = [
  "Ahmed",
  "Fatima",
  "Usman",
  "Ali",
  "Ayesha",
  "Hassan",
  "Zainab",
  "Bilal",
  "Sana",
  "Omar",
  "Hira",
  "Zara",
  "Hamza",
  "Maryam",
  "Saad",
];

const CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Sialkot",
  "Gujranwala",
];

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

interface ToastState {
  name: string;
  city: string;
  mins: number;
}

/** Fixed bottom-left live enrollment social proof notification toast. */
export function SocialProofToast() {
  const [toast, setToast] = useState<ToastState | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let nextTimer: ReturnType<typeof setTimeout> | undefined;

    const triggerToast = () => {
      setToast({
        name: pickRandom(NAMES),
        city: pickRandom(CITIES),
        mins: 2 + Math.floor(Math.random() * 7),
      });
      setVisible(true);
      hideTimer = setTimeout(() => setVisible(false), 4500);
      nextTimer = setTimeout(triggerToast, 15000 + Math.random() * 10000);
    };

    const initialTimer = setTimeout(triggerToast, 5000);

    return () => {
      clearTimeout(initialTimer);
      if (hideTimer) clearTimeout(hideTimer);
      if (nextTimer) clearTimeout(nextTimer);
    };
  }, []);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-4 left-4 z-50 max-w-[calc(100vw-2rem)] transition-all duration-500 sm:max-w-xs ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <div className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-border bg-card/95 px-3 py-2.5 shadow-lg backdrop-blur">
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/15">
          <CircleCheck className="h-4 w-4 text-primary" />
        </div>
        <div className="min-w-0 flex-1 text-xs leading-tight">
          <div className="truncate font-semibold text-foreground">
            {toast.name} from {toast.city}
          </div>
          <div className="text-muted-foreground">
            joined {toast.mins} minutes ago
          </div>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss"
          className="shrink-0 rounded-full p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
