"use client";

import React, { useState } from "react";
import { Quote } from "lucide-react";
import { COMMUNITY_REVIEWS } from "@/data/bootcamp";
import { SectionHeading } from "@/components/SectionHeading";

const PAGE_SIZE = 3;

/** Real students' own words, taken from their community posts and messages. */
const HIGHLIGHTS = COMMUNITY_REVIEWS.filter(
  (rev): rev is (typeof COMMUNITY_REVIEWS)[number] & { quote: string } =>
    Boolean(rev.quote),
);

/** Paginated slider of short quotes from real student reviews. */
export function TestimonialsCarousel() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(HIGHLIGHTS.length / PAGE_SIZE);
  const visibleItems = HIGHLIGHTS.slice(
    page * PAGE_SIZE,
    page * PAGE_SIZE + PAGE_SIZE
  );

  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Student Voices"
          title="In their own words"
          subtitle="Straight from our students' posts and messages, in English and Roman Urdu."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {visibleItems.map((item) => {
            const initials = item.author
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <div
                key={item.id}
                className="flex flex-col rounded-2xl border border-border bg-white p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <Quote className="h-6 w-6 fill-primary/10 text-primary" />
                  {item.highlightMetric ? (
                    <div className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                      {item.highlightMetric}
                    </div>
                  ) : (
                    <div className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                      {item.tag}
                    </div>
                  )}
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <div className="gradient-brand flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-white">
                    {initials}
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold">
                      {item.author}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.tag} · {item.handle}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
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
