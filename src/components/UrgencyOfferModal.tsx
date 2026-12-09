"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import {
  SITE_CONFIG,
  SLOTS_FILLED_TEXT,
} from "@/lib/site-config";

function formatOrdinalDate(date: Date): string {
  const day = date.getDate();
  const suffix =
    day % 10 === 1 && day !== 11
      ? "st"
      : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
          ? "rd"
          : "th";
  const month = date.toLocaleString("en-US", { month: "long" });
  return `${day}${suffix} ${month} ${date.getFullYear()}`;
}

/** Timed session-gated urgency popup on /aivideostraining mirroring the reference funnel. */
export function UrgencyOfferModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      sessionStorage.getItem("aipulsePricePopupShown")
    ) {
      return;
    }

    const timer = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem("aipulsePricePopupShown", "1");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  const formattedDate = formatOrdinalDate(new Date());

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="urgency-modal-title"
        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-4 pr-14">
          <h2
            id="urgency-modal-title"
            className="text-base font-bold leading-snug text-white sm:text-lg"
          >
            Enjoy {SITE_CONFIG.pricePkrCode} A Little Longer
          </h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/25 text-white backdrop-blur transition hover:bg-white/40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-5 py-5">
          {/* Community Stats Card */}
          <div className="mx-auto grid max-w-[92%] grid-cols-3 divide-x divide-gray-200 rounded-xl border border-gray-200 bg-gray-50 py-3 text-center shadow-sm">
            <div>
              <div className="font-display text-lg font-extrabold text-gray-900">
                6.5k
              </div>
              <div className="text-[11px] text-gray-500">Members</div>
            </div>
            <div>
              <div className="font-display text-lg font-extrabold text-gray-900">
                53
              </div>
              <div className="text-[11px] text-gray-500">Online</div>
            </div>
            <div>
              <div className="font-display text-lg font-extrabold text-gray-900">
                1
              </div>
              <div className="text-[11px] text-gray-500">Mentor Team</div>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-gray-700">
            {SLOTS_FILLED_TEXT} members have already joined{" "}
            {SITE_CONFIG.bootcampName}, and due to high demand we are preparing
            to adjust the cohort fee. Right now enrollment is still{" "}
            <span className="inline-block rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700">
              {SITE_CONFIG.pricePkrCode}
            </span>{" "}
            with no change until{" "}
            <span className="inline-block rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700">
              {formattedDate}
            </span>
            .
          </p>

          <p className="text-sm leading-relaxed text-gray-700">
            After the deadline, the fee increases directly to{" "}
            <span className="inline-block rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700">
              {SITE_CONFIG.nextPricePkrFormatted}
            </span>{" "}
            to keep mentor feedback responsive for every student.
          </p>

          <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-center">
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-lg font-semibold text-green-600">PKR</span>
              <span className="text-3xl font-extrabold text-green-600">
                2,900
              </span>
              <span className="text-base text-gray-400 line-through">
                {SITE_CONFIG.nextPricePkrFormatted}
              </span>
            </div>
            <div className="mt-1 text-sm font-bold text-orange-500">
              Offer ends: {formattedDate}
            </div>
          </div>

          <Link
            href="/enroll"
            onClick={() => setOpen(false)}
            className="block w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-3 text-center text-sm font-bold text-white shadow-lg transition hover:brightness-110 active:scale-[0.98] sm:text-base"
          >
            👉 Enroll Now &amp; Secure Your Seat
          </Link>

          <p className="text-center text-xs text-gray-500">
            Mentor Support | {SITE_CONFIG.copyrightYear} Content
          </p>
        </div>
      </div>
    </div>
  );
}
