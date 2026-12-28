import type { Metadata } from "next";
import { EnrollFaq } from "@/components/EnrollFaq";
import { EnrollWizard } from "@/components/EnrollWizard";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Enroll — ${SITE_CONFIG.bootcampName}`,
  description: `Claim your seat in ${SITE_CONFIG.bootcampName} at the launch price of ${SITE_CONFIG.pricePkrFormatted}. ${SITE_CONFIG.moduleCount} modules, ${SITE_CONFIG.courseDuration.toLowerCase()} in Urdu, 2-day full refund. ${SITE_CONFIG.previousStudents} ${SITE_CONFIG.previousStudentsLabel}.`,
};

export default function EnrollPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar variant="back" backLabel="Back to Course" />

      <main className="mx-auto max-w-xl px-4 py-4 sm:px-6 sm:py-8">
        <div id="enroll-form" className="scroll-mt-20">
          <EnrollWizard />
        </div>

        <EnrollFaq />
      </main>

      <Footer compact />
    </div>
  );
}
