"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/bootcamp";
import { SectionHeading } from "@/components/SectionHeading";

const PAGE_SIZE = 3;

/** 6-page paginated student testimonial carousel (18 student outcomes). */
export function TestimonialsCarousel() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(TESTIMONIALS.length / PAGE_SIZE);
  const visibleItems = TESTIMONIALS.slice(
    page * PAGE_SIZE,
    page * PAGE_SIZE + PAGE_SIZE
  );

  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="18 students. Real money. Real Pakistan."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {visibleItems.map((item) => {
            const initials = item.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2);

            return (
              <div
                key={item.name}
                className="flex flex-col rounded-2xl border border-border bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <div className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                    💰 {item.earnings}
                  </div>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <div className="gradient-brand flex h-10 w-10 items-center justify-center rounded-full font-display text-sm font-bold text-white">
                    {initials}
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold">
                      {item.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.role} · {item.city}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setPage(idx)}
              aria-label={`Page ${idx + 1}`}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                idx === page
                  ? "gradient-brand w-8"
                  : "w-2.5 bg-border hover:bg-muted-foreground/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
