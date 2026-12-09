"use client";

import React, { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { ENROLL_FAQS } from "@/data/bootcamp";
import { LmsDashboardMockup } from "@/components/CommunityPreviewCard";

/** Enrollment page FAQ accordion with interactive LMS portal preview lightbox. */
export function EnrollFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [enlarged, setEnlarged] = useState(false);

  return (
    <section className="mt-6 sm:mt-8">
      <h2 className="mb-3 text-center font-display text-lg font-extrabold text-foreground sm:text-xl">
        Frequently Asked Questions
      </h2>

      <div className="space-y-2">
        {ENROLL_FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.question}
              className="overflow-hidden rounded-xl border border-border bg-card"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-foreground"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-border/60 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                  <p>{faq.answer}</p>
                  {idx === 0 && (
                    <button
                      type="button"
                      onClick={() => setEnlarged(true)}
                      className="mt-3 block w-full max-w-xs cursor-pointer overflow-hidden rounded-lg border border-border transition-transform hover:scale-[1.02]"
                    >
                      <LmsDashboardMockup />
                      <span className="block bg-secondary/60 px-2 py-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                        Tap to enlarge
                      </span>
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {enlarged && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setEnlarged(false)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setEnlarged(false)}
            className="absolute right-4 top-4 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/15 text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <LmsDashboardMockup />
          </div>
        </div>
      )}
    </section>
  );
}
