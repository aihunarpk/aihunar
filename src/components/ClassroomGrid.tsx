import Image from "next/image";
import Link from "next/link";
import { ClassroomProgress } from "@/components/ClassroomProgress";
import { CLASSROOM } from "@/data/classroom";

interface ClassroomGridProps {
  /** Heading level for the module titles, to suit the page they sit on. */
  titleAs?: "h2" | "h3";
  /** Load the first row straight away. Only for pages that open on the grid. */
  priority?: boolean;
}

/** Skool-style module cards, shared by /classroom and the homepage. */
export function ClassroomGrid({
  titleAs: Title = "h2",
  priority = false,
}: ClassroomGridProps) {
  return (
    <ul className="grid gap-5 text-left text-[#202124] sm:grid-cols-2 lg:grid-cols-3">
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
                width={780}
                height={402}
                loading={priority && mod.number <= 3 ? "eager" : "lazy"}
                sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <Title className="text-xl font-bold leading-snug">
                {mod.title}
              </Title>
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
  );
}
