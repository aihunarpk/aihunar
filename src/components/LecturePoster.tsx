import Image from "next/image";
import Link from "next/link";
import {
  AudioLines,
  ChartNoAxesCombined,
  Clapperboard,
  Globe,
  Handshake,
  Image as ImageIcon,
  LayoutTemplate,
  Map,
  Megaphone,
  MessageSquareText,
  Play,
  ScanSearch,
  Scissors,
  Target,
  Trophy,
  UserRoundCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ClassroomLecture } from "@/data/classroom";

/** One icon per module, in module order. */
const MODULE_ICONS: LucideIcon[] = [
  Map,
  Wrench,
  MessageSquareText,
  Megaphone,
  ImageIcon,
  Clapperboard,
  AudioLines,
  Scissors,
  ScanSearch,
  Handshake,
  UserRoundCheck,
  Target,
  ChartNoAxesCombined,
  Trophy,
  Globe,
  LayoutTemplate,
];

/** 16:9 lecture picture with a play button. Pressing it opens the registration form. */
export function LecturePoster({
  lecture,
  moduleNumber,
}: {
  lecture: ClassroomLecture;
  moduleNumber: number;
}) {
  const Icon = MODULE_ICONS[moduleNumber - 1] ?? Clapperboard;

  return (
    <Link
      href="/enroll"
      aria-label={`Register to watch lecture ${lecture.number}: ${lecture.title}`}
      className="group @container relative block aspect-video w-full overflow-hidden rounded-xl bg-primary text-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gold"
    >
      {lecture.cover ? (
        <Image
          src={lecture.cover}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 760px, 100vw"
          className="object-cover"
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,#1f46ab_0%,transparent_55%),linear-gradient(120deg,#011141_35%,#0d2266)]" />
          <Icon
            aria-hidden="true"
            strokeWidth={1}
            className="absolute -bottom-[8cqw] -right-[5cqw] h-[48cqw] w-[48cqw] text-white/10"
          />
          <div className="absolute inset-y-0 left-0 flex w-[58%] flex-col justify-between p-[4.5cqw]">
            <span className="text-[2.6cqw] font-semibold text-white/75">
              Module {moduleNumber}
            </span>
            <div>
              <span className="block font-display text-[9cqw] font-extrabold leading-none text-gold">
                {lecture.number}
              </span>
              <span className="mt-[1.8cqw] line-clamp-4 block text-balance font-display text-[4.1cqw] font-bold leading-[1.18]">
                {lecture.title}
              </span>
            </div>
          </div>
        </>
      )}

      <span className="absolute right-[13cqw] top-1/2 grid h-[17cqw] w-[17cqw] -translate-y-1/2 place-items-center rounded-full bg-white text-primary shadow-[0_1cqw_5cqw_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-110">
        <Play className="ml-[1cqw] h-[7.5cqw] w-[7.5cqw] fill-current" />
      </span>
    </Link>
  );
}
