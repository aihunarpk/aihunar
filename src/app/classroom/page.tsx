import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ClassroomGrid } from "@/components/ClassroomGrid";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Classroom | ${SITE_CONFIG.bootcampName}`,
  description: `Look inside ${SITE_CONFIG.bootcampName}: all ${SITE_CONFIG.moduleCount} modules and every lesson, exactly as students see them.`,
};

export default function ClassroomPage() {
  return (
    <div className="min-h-screen bg-[#f8f7f5] text-[#202124]">
      <Navbar variant="home" />

      <main className="mx-auto max-w-[1100px] px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        <div className="text-center">
          <h1 className="font-display text-[28px] font-bold leading-[1.4] tracking-tight sm:text-5xl sm:leading-[1.4]">
              <span className="text-highlight">{SITE_CONFIG.bootcampName}</span>
            </h1>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#5f6368] sm:text-lg">
            {SITE_CONFIG.moduleCount} modules, {SITE_CONFIG.courseDuration.toLowerCase()} of lessons in Urdu.
            <br />
            Open any module to see what’s inside.
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <ClassroomGrid priority />
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/enroll"
            className="gradient-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02] sm:w-auto"
          >
            Register for {SITE_CONFIG.pricePkrCode}{" "}
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
