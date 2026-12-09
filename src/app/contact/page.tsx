import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Contact — ${SITE_CONFIG.brandName}`,
  description: `Get in touch with ${SITE_CONFIG.bootcampName} support on WhatsApp or email.`,
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar variant="back" backLabel="Back to Course" />

      <main className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="rounded-3xl border border-border bg-white p-8 text-center shadow-glow sm:p-10">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Support
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Need Help Before Enrolling?
          </h1>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Reach out to the {SITE_CONFIG.brandName} team directly on WhatsApp
            or email for payment verification, LMS access, or curriculum
            questions.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsappSupportNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center rounded-2xl border border-emerald-500/30 bg-emerald-50/50 p-6 transition hover:border-emerald-500/60"
            >
              <MessageCircle className="h-7 w-7 text-emerald-600" />
              <div className="mt-3 font-display text-base font-bold">
                WhatsApp Support
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {SITE_CONFIG.whatsappDisplayPhone}
              </div>
            </a>

            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="flex flex-col items-center rounded-2xl border border-primary/30 bg-primary/5 p-6 transition hover:border-primary/60"
            >
              <Mail className="h-7 w-7 text-primary" />
              <div className="mt-3 font-display text-base font-bold">
                Email Support
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {SITE_CONFIG.supportEmail}
              </div>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
