import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClassroomViewer } from "@/components/ClassroomViewer";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CLASSROOM } from "@/data/classroom";
import { SITE_CONFIG } from "@/lib/site-config";

export function generateStaticParams() {
  return CLASSROOM.map((mod) => ({ slug: mod.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/classroom/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const mod = CLASSROOM.find((m) => m.slug === slug);
  if (!mod) return {};
  return {
    title: `${mod.title} | ${SITE_CONFIG.bootcampName}`,
    description: `See every lesson inside ${mod.title} ${mod.subtitle}, Module ${mod.number} of ${SITE_CONFIG.bootcampName}.`,
  };
}

export default async function ClassroomModulePage({
  params,
}: PageProps<"/classroom/[slug]">) {
  const { slug } = await params;
  const index = CLASSROOM.findIndex((m) => m.slug === slug);
  if (index === -1) notFound();

  const link = (i: number) => {
    const m = CLASSROOM[i];
    return m ? { slug: m.slug, title: m.title } : null;
  };

  return (
    <div className="min-h-screen bg-[#f8f7f5] text-[#202124]">
      <Navbar variant="home" />
      <ClassroomViewer
        key={slug}
        module={CLASSROOM[index]}
        previous={link(index - 1)}
        next={link(index + 1)}
      />
      <Footer />
    </div>
  );
}
