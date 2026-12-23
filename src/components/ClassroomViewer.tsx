"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  CircleCheck,
  ClipboardList,
  Lock,
} from "lucide-react";
import { LecturePoster } from "@/components/LecturePoster";
import { CLASSROOM_MODULES, type ClassroomModule } from "@/data/classroom";
import { SITE_CONFIG } from "@/lib/site-config";

interface ClassroomItem {
  number: string;
  title: string;
  module: ClassroomModule;
}

function itemsOf(mod: ClassroomModule): ClassroomItem[] {
  const items = mod.lectures.map(({ number, title }) => ({
    number,
    title,
    module: mod,
  }));
  if (mod.assignment) {
    items.push({
      number: mod.assignment.number,
      title: `Assignment: ${mod.assignment.title}`,
      module: mod,
    });
  }
  return items;
}

const ITEMS = CLASSROOM_MODULES.flatMap(itemsOf);

/** Course sidebar plus lecture panel. Lectures can be browsed; watching needs registration. */
export function ClassroomViewer() {
  const [activeNumber, setActiveNumber] = useState(ITEMS[0].number);
  const [openModules, setOpenModules] = useState<number[]>([1]);
  const panelRef = useRef<HTMLElement>(null);

  const activeIndex = ITEMS.findIndex((item) => item.number === activeNumber);
  const active = ITEMS[activeIndex];
  const next = ITEMS[activeIndex + 1];
  const activeModule = active.module;
  const lecture = activeModule.lectures.find(
    (item) => item.number === activeNumber,
  );

  const toggleModule = (number: number) =>
    setOpenModules((open) =>
      open.includes(number)
        ? open.filter((item) => item !== number)
        : [...open, number],
    );

  const openItem = (item: ClassroomItem) => {
    setActiveNumber(item.number);
    setOpenModules((open) =>
      open.includes(item.module.number) ? open : [...open, item.module.number],
    );
    // On phones the list sits below the lecture, so bring the lecture back into view.
    const panel = panelRef.current;
    if (panel && panel.getBoundingClientRect().top < 0) {
      panel.scrollIntoView({ block: "start" });
    }
  };

  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-6">
      {/* Lecture panel */}
      <section
        ref={panelRef}
        className="scroll-mt-28 rounded-xl border border-border bg-white p-4 shadow-sm sm:p-6 lg:order-2"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2
            aria-live="polite"
            className="text-balance text-lg font-bold leading-snug sm:text-2xl"
          >
            {active.number} {active.title}
          </h2>
          <CircleCheck
            aria-hidden="true"
            className="mt-0.5 h-6 w-6 shrink-0 text-border sm:h-7 sm:w-7"
          />
        </div>

        {lecture ? (
          <>
            <LecturePoster
              key={lecture.number}
              lecture={lecture}
              moduleNumber={activeModule.number}
            />

            <div className="mt-4 flex flex-col gap-3 rounded-lg bg-gold/15 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-2.5 text-sm leading-snug text-foreground sm:text-[15px]">
                <Lock className="mt-0.5 h-4 w-4 shrink-0" />
                Register to unlock all {SITE_CONFIG.moduleCount} modules for{" "}
                {SITE_CONFIG.pricePkrCode}, paid once. Your course link comes by
                email.
              </p>
              <RegisterButton label="Register to watch" />
            </div>

            {lecture.description && (
              <p className="mt-5 text-[15px] leading-relaxed text-foreground/85 sm:text-base">
                {lecture.description}.
              </p>
            )}

            {activeModule.extras.length > 0 && (
              <div className="mt-5">
                <h3 className="text-[15px] font-bold">Also in this module</h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-foreground/85">
                  {activeModule.extras.map((extra) => (
                    <li key={extra}>{extra}</li>
                  ))}
                </ul>
              </div>
            )}
          </>
        ) : (
          activeModule.assignment && (
            <div className="text-[15px] leading-relaxed text-foreground/85">
              <p>{activeModule.assignment.brief}</p>
              <ol className="mt-4 list-decimal space-y-2 pl-5 marker:font-semibold marker:text-foreground">
                {activeModule.assignment.steps.map((step) => (
                  <li key={step} className="pl-1">
                    {step}
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-lg bg-gold/15 p-4 text-foreground">
                <span className="font-bold">Submit: </span>
                {activeModule.assignment.submit}
              </p>
              <div className="mt-4">
                <RegisterButton label="Register to start" />
              </div>
            </div>
          )
        )}

        {next && (
          <button
            type="button"
            onClick={() => openItem(next)}
            className="group mt-6 flex w-full cursor-pointer items-center justify-between gap-3 border-t border-border pt-4 text-left"
          >
            <span className="min-w-0">
              <span className="block text-xs text-muted-foreground">
                Up next
              </span>
              <span className="block truncate text-sm font-semibold sm:text-[15px]">
                {next.number} {next.title}
              </span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
          </button>
        )}
      </section>

      {/* Course sidebar */}
      <aside className="rounded-xl border border-border bg-white p-3 shadow-sm lg:sticky lg:top-28 lg:order-1 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
        <div className="px-2 pt-2 pb-3">
          <div className="text-lg font-bold">{SITE_CONFIG.bootcampName}</div>
          <div
            role="progressbar"
            aria-label="Course progress"
            aria-valuenow={0}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2.5 rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground"
          >
            0%
          </div>
        </div>

        <ul>
          {CLASSROOM_MODULES.map((mod) => {
            const open = openModules.includes(mod.number);
            return (
              <li key={mod.number}>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`classroom-module-${mod.number}`}
                  onClick={() => toggleModule(mod.number)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-2.5 text-left text-[15px] font-bold leading-snug transition-colors hover:bg-secondary"
                >
                  <span>
                    Module {mod.number}: {mod.title}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
                      open ? "" : "-rotate-90"
                    }`}
                  />
                </button>
                <ul
                  id={`classroom-module-${mod.number}`}
                  hidden={!open}
                  className="pb-2"
                >
                  {itemsOf(mod).map((item) => {
                    const isActive = item.number === activeNumber;
                    const isAssignment = item.number === mod.assignment?.number;
                    return (
                      <li key={item.number}>
                        <button
                          type="button"
                          aria-current={isActive ? "true" : undefined}
                          onClick={() => openItem(item)}
                          className={`flex w-full cursor-pointer items-start gap-2.5 rounded-lg py-2.5 pl-4 pr-2 text-left text-sm leading-snug transition-colors ${
                            isActive
                              ? "bg-gold/35 font-semibold"
                              : "hover:bg-secondary"
                          }`}
                        >
                          <span className="w-8 shrink-0 tabular-nums">
                            {item.number}
                          </span>
                          <span className="flex-1">{item.title}</span>
                          {isAssignment && (
                            <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      </aside>
    </div>
  );
}

function RegisterButton({ label }: { label: string }) {
  return (
    <Link
      href="/enroll"
      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0d2266]"
    >
      {label}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}
