import { MODULES, type ModuleAssignment } from "@/data/bootcamp";

export interface ClassroomLecture {
  /** "1.1", "1.2"… built from the module's position in MODULES. */
  number: string;
  title: string;
  description?: string;
  /** The lecture's own 16:9 picture. Without one, a branded picture is drawn from the title. */
  cover?: string;
}

export interface ClassroomModule {
  number: number;
  title: string;
  lectures: ClassroomLecture[];
  /** Lines from the module's list that are extras, not video lectures. */
  extras: string[];
  assignment?: ModuleAssignment & { number: string };
}

/**
 * Real lecture pictures, keyed by lecture number, e.g. "1.1": "/classroom/1-1.webp".
 * Put the file in public/classroom/ and add a line here.
 */
const LECTURE_COVERS: Record<string, string> = {};

/** Modules where only the first N lines of the list are video lectures. */
const LECTURE_LIMITS: Record<number, number> = { 16: 1 };

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Splits "Lecture 1: Title: what you learn" into a title and a description. */
function parseLesson(lesson: string): { title: string; description?: string } {
  const text = lesson.replace(/^Lecture \d+:\s*/, "");
  const match = text.match(/^(.+?)(?::|(?<=\?))\s+(.+)$/);
  if (!match) return { title: text };
  return { title: match[1], description: capitalize(match[2]) };
}

export const CLASSROOM_MODULES: ClassroomModule[] = MODULES.map((mod, index) => {
  const number = index + 1;
  const lectureLimit = LECTURE_LIMITS[number] ?? mod.lessons.length;
  const lessons = mod.lessons.slice(0, lectureLimit);
  return {
    number,
    title: mod.title,
    lectures: lessons.map((lesson, lessonIndex) => {
      const lectureNumber = `${number}.${lessonIndex + 1}`;
      return {
        number: lectureNumber,
        ...parseLesson(lesson),
        cover: LECTURE_COVERS[lectureNumber],
      };
    }),
    extras: mod.lessons.slice(lectureLimit),
    assignment: mod.assignment && {
      ...mod.assignment,
      number: `${number}.${lessons.length + 1}`,
    },
  };
});

export const LECTURE_COUNT = CLASSROOM_MODULES.reduce(
  (total, mod) => total + mod.lectures.length,
  0,
);
