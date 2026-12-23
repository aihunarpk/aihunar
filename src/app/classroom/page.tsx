import type { Metadata } from "next";
import { ClassroomHeader } from "@/components/ClassroomHeader";
import { ClassroomViewer } from "@/components/ClassroomViewer";
import { Footer } from "@/components/Footer";
import { LECTURE_COUNT } from "@/data/classroom";
import { SITE_CONFIG } from "@/lib/site-config";

const DESCRIPTION = `Look inside the ${SITE_CONFIG.bootcampName} classroom: ${SITE_CONFIG.moduleCount} modules and ${LECTURE_COUNT} lectures on making AI videos and ads. Pick a lecture and register to watch.`;

export const metadata: Metadata = {
  title: `Classroom | ${SITE_CONFIG.bootcampName}`,
  description: DESCRIPTION,
  openGraph: {
    title: `Classroom | ${SITE_CONFIG.bootcampName}`,
    description: DESCRIPTION,
  },
};

export default function ClassroomPage() {
  return (
    <div className="min-h-screen bg-[#f8f7f5] text-foreground">
      <ClassroomHeader />

      <main className="mx-auto max-w-6xl px-4 pt-6 pb-14 sm:px-6 sm:pt-9 sm:pb-20">
        <div className="mb-5 max-w-3xl sm:mb-7">
          <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-tight sm:text-4xl">
            {SITE_CONFIG.bootcampName}
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground sm:text-lg">
            Step inside the classroom: {SITE_CONFIG.moduleCount} modules, from
            your first AI tool to your first paying client. Koi bhi lecture
            kholein, play dabayein aur register karein.
          </p>
        </div>

        <ClassroomViewer />
      </main>

      <Footer compact />
    </div>
  );
}
