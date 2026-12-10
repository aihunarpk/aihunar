import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SectionHeading } from "@/components/SectionHeading";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { COMMUNITY_REVIEWS } from "@/data/bootcamp";
import { SITE_CONFIG, SLOTS_FILLED_TEXT } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Student Reviews | ${SITE_CONFIG.bootcampName}`,
  description: `Real reviews from ${SITE_CONFIG.bootcampName} students: first paid AI ad orders, repeat clients, learning wins and mentor support.`,
};

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar variant="back" backLabel="Back to Course" />

      <main>
        <section className="px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="Student Reviews"
              title="Real students. Real wins."
              subtitle={`Straight from inside the ${SITE_CONFIG.brandName} community of ${SLOTS_FILLED_TEXT} creators: first orders, repeat clients and honest feedback.`}
            />

            <div className="mt-10 columns-1 gap-5 sm:columns-2">
              {COMMUNITY_REVIEWS.map((rev) => (
                <article
                  key={rev.id}
                  className="mb-5 flex break-inside-avoid flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-base font-bold text-foreground sm:text-lg">
                        {rev.title}
                      </h2>
                      <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                        {rev.tag}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {rev.note}
                    </p>
                    {rev.screenshot && (
                      <Image
                        src={rev.screenshot.src}
                        alt={rev.screenshot.alt}
                        width={rev.screenshot.width}
                        height={rev.screenshot.height}
                        sizes="(min-width: 640px) 480px, 100vw"
                        className="mt-4 h-auto w-full rounded-xl border border-border"
                      />
                    )}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">
                      {rev.author} ({rev.handle})
                    </span>
                    {rev.highlightMetric ? (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                        {rev.highlightMetric}
                      </span>
                    ) : (
                      <span>{rev.dateLabel}</span>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/enroll"
                className="gradient-brand inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
              >
                Start Your Story – {SITE_CONFIG.pricePkrCode}{" "}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        <TestimonialsCarousel />
      </main>

      <Footer />
    </div>
  );
}
