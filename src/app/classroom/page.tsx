import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ClassroomProgress } from "@/components/ClassroomProgress";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CLASSROOM } from "@/data/classroom";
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
          <h1 className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {SITE_CONFIG.bootcampName}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#5f6368] sm:text-lg">
            {SITE_CONFIG.moduleCount} modules, {SITE_CONFIG.courseDuration.toLowerCase()} of lessons in Urdu.
            <br />
            Open any module to see what’s inside.
          </p>
        </div>

        <ul className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {CLASSROOM.map((mod) => (
            <li key={mod.slug}>
              <Link
                href={`/classroom/${mod.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-[#e4e4e4] bg-white transition-shadow duration-200 hover:shadow-[0_4px_16px_rgba(60,64,67,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="overflow-hidden">
                  <Image
                    src={mod.cover}
                    alt=""
                    width={900}
                    height={464}
                    loading={mod.number <= 3 ? "eager" : "lazy"}
                    sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h2 className="text-xl font-bold leading-snug">{mod.title}</h2>
                  <p className="mt-1.5 text-base">{mod.subtitle}</p>
                  <p className="mb-5 mt-1.5 text-sm text-[#5f6368]">
                    {mod.lessons.length} lessons
                  </p>
                  <ClassroomProgress className="mt-auto" />
                </div>
              </Link>
            </li>
          ))}
        </ul>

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
