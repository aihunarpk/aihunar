"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ENROLL_FAQS } from "@/data/bootcamp";

/** Enrollment page FAQ accordion. */
export function EnrollFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="mt-6 sm:mt-8">
      <h2 className="mb-3 text-center font-display text-lg font-extrabold text-foreground sm:text-xl">
        Quick Answers Before You Pay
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
                </div>
              )}
            </div>
          );
        })}
      </div>

    </section>
  );
}
