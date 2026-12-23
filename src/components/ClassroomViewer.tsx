"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ClipboardList, Lock, Play } from "lucide-react";
import { ClassroomProgress } from "@/components/ClassroomProgress";
import { RegisterModal } from "@/components/RegisterModal";
import type { ClassroomLesson, ClassroomModule } from "@/data/classroom";

interface ModuleLink {
  slug: string;
  title: string;
}

interface ClassroomViewerProps {
  module: ClassroomModule;
  previous: ModuleLink | null;
  next: ModuleLink | null;
}

/** Skool-style course page: lesson list on the left, locked lesson on the right. */
export function ClassroomViewer({
  module: mod,
  previous,
  next,
}: ClassroomViewerProps) {
  // Open on the first video, so the player is the first thing people see.
  const [active, setActive] = useState(() =>
    Math.max(0, mod.lessons.findIndex((l) => l.kind === "video"))
  );
  const [modalOpen, setModalOpen] = useState(false);
  const lessonRef = useRef<HTMLElement>(null);
  const lesson = mod.lessons[active];

  const openLesson = (index: number) => {
    setActive(index);
    // On phones the list sits above the lesson, so bring the lesson into view.
    if (window.matchMedia("(max-width: 767px)").matches) {
      lessonRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="mx-auto max-w-[1100px] px-4 pb-16 pt-5 sm:px-6 sm:pt-8">
      <Link
        href="/classroom"
        className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-[#5f6368] transition-colors hover:text-[#202124]"
      >
        <ArrowLeft className="h-4 w-4" /> All modules
      </Link>

      <div className="mt-3 grid items-start gap-6 md:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="md:sticky md:top-24">
          <h1 className="px-3 text-lg font-bold leading-snug">{mod.title}</h1>
          <ClassroomProgress className="mx-3 mt-2.5" />
          <ul className="mt-4">
            {mod.lessons.map((item, index) => (
              <li key={item.title}>
                <button
                  type="button"
                  onClick={() => openLesson(index)}
                  aria-current={index === active ? "true" : undefined}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] px-3 py-3 text-left text-base leading-snug transition-colors ${
                    index === active ? "bg-[#f8e0a6]" : "hover:bg-[#ebe9e4]"
                  }`}
                >
                  <span>{item.title}</span>
                  <Lock
                    className="h-4 w-4 shrink-0 text-[#8a8d91]"
                    aria-label="Locked"
                  />
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <article
          ref={lessonRef}
          className="scroll-mt-20 rounded-[10px] border border-[#e4e4e4] bg-white p-4 sm:p-8"
        >
          <h2 className="text-xl font-bold leading-snug sm:text-2xl">
            {lesson.title}
          </h2>

          {lesson.kind !== "text" && (
            <LockedScreen lesson={lesson} onOpen={() => setModalOpen(true)} />
          )}

          <div className="mt-5 space-y-4 text-base leading-relaxed">
            <p>{lesson.intro}</p>
            {lesson.points.length > 0 && (
              <>
                <h3 className="text-lg font-bold">
                  {lesson.kind === "text"
                    ? "How to use this course"
                    : "In this lesson"}
                </h3>
                <ul className="list-disc space-y-2 pl-6">
                  {lesson.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </>
            )}
            {lesson.practice && (
              <>
                <h3 className="text-lg font-bold">Practice task</h3>
                <p>{lesson.practice}</p>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="gradient-brand mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold text-white transition-transform hover:scale-[1.02] sm:w-auto"
          >
            <Lock className="h-4 w-4" /> Get access to this course
          </button>
        </article>
      </div>

      <nav
        aria-label="Modules"
        className="mt-8 flex items-center justify-between gap-4 text-sm font-semibold"
      >
        {previous ? (
          <Link
            href={`/classroom/${previous.slug}`}
            className="inline-flex items-center gap-2 py-2 hover:underline"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" /> {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/classroom/${next.slug}`}
            className="inline-flex items-center gap-2 py-2 text-right hover:underline"
          >
            {next.title} <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        )}
      </nav>

      {modalOpen && (
        <RegisterModal
          lessonTitle={lesson.title}
          onClose={() => setModalOpen(false)}
        />
      )}
    </main>
  );
}

/** Black player with no video behind it. Any click opens the register popup. */
function LockedScreen({
  lesson,
  onOpen,
}: {
  lesson: ClassroomLesson;
  onOpen: () => void;
}) {
  const isVideo = lesson.kind === "video";
  const Icon = isVideo ? Play : ClipboardList;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${isVideo ? "Watch" : "Open"} ${lesson.title}`}
      className="group relative mt-4 flex aspect-video w-full cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-[10px] bg-black px-4 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-4"
    >
      <span className="line-clamp-2 max-w-lg text-balance text-center text-base font-semibold leading-snug text-white/85 transition-colors group-hover:text-white sm:text-xl">
        {lesson.title}
      </span>
      <span className="flex h-12 w-[72px] items-center justify-center rounded-xl bg-white/20 transition duration-200 group-hover:scale-110 group-hover:bg-white group-hover:text-black sm:h-14 sm:w-20">
        <Icon
          className={`h-6 w-6 sm:h-7 sm:w-7 ${isVideo ? "fill-current" : ""}`}
        />
      </span>
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 transition-colors group-hover:text-white sm:text-sm">
        <Lock className="h-3.5 w-3.5" />
        {isVideo ? "Register to watch" : "Register to open"}
      </span>
      {lesson.duration && (
        <span className="absolute bottom-3 right-3 rounded-md bg-white/15 px-2 py-1 text-xs font-semibold tabular-nums">
          {lesson.duration}
        </span>
      )}
    </button>
  );
}
