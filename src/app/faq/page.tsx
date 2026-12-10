import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SectionHeading } from "@/components/SectionHeading";
import { FULL_FAQS } from "@/data/bootcamp";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `FAQ | ${SITE_CONFIG.bootcampName}`,
  description: `Straight answers about ${SITE_CONFIG.bootcampName}: fee, payment methods, language, course access, refunds, earning and support.`,
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FULL_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const accordionItems = FULL_FAQS.map((faq, idx) => ({
    id: `full-faq-${idx}`,
    trigger: (
      <span className="font-display text-base font-bold text-foreground">
        {faq.question}
      </span>
    ),
    content: <p>{faq.answer}</p>,
  }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar variant="back" backLabel="Back to Course" />

      <main className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Questions? Answered."
            title="Everything people ask before joining"
            subtitle={`Fee, payment, language, access, refunds and support. If your question isn't here, WhatsApp us and the ${SITE_CONFIG.brandName} team will answer.`}
          />

          <div className="mt-10">
            <Accordion items={accordionItems} defaultOpenId="full-faq-0" />
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/enroll"
              className="gradient-brand inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
            >
              Ready? Join Now – {SITE_CONFIG.pricePkrCode}{" "}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
