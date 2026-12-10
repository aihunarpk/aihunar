import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_CONFIG.brandName}`,
  description: `Privacy policy and enrollment data handling practices for ${SITE_CONFIG.brandName}.`,
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar variant="back" backLabel="Back to Course" />

      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="rounded-3xl border border-border bg-white p-8 shadow-sm sm:p-10">
          <h1 className="font-display text-3xl font-extrabold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            Effective {SITE_CONFIG.copyrightYear} · {SITE_CONFIG.brandName}
          </p>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="font-display text-base font-bold text-foreground">
                1. Information We Collect
              </h2>
              <p className="mt-1.5">
                When you join {SITE_CONFIG.bootcampName}, we collect your name,
                email address, WhatsApp number and payment screenshot. We use
                them only to confirm your payment and send your course link and
                community invite.
              </p>
            </section>

            <section>
              <h2 className="font-display text-base font-bold text-foreground">
                2. How We Use Your Data
              </h2>
              <p className="mt-1.5">
                Your contact details are used only to give you course access,
                answer your support requests and tell you about course updates.
                We never sell or rent student data to anyone.
              </p>
            </section>

            <section>
              <h2 className="font-display text-base font-bold text-foreground">
                3. Contact &amp; Data Requests
              </h2>
              <p className="mt-1.5">
                To ask for your data to be deleted, or for any support
                question, email{" "}
                <a
                  href={`mailto:${SITE_CONFIG.supportEmail}`}
                  className="font-semibold text-primary hover:underline"
                >
                  {SITE_CONFIG.supportEmail}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
