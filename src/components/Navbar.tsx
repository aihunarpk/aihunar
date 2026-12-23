import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Flame } from "lucide-react";
import {
  SITE_CONFIG,
  SLOTS_FILLED_TEXT,
  SLOTS_TOTAL_TEXT,
} from "@/lib/site-config";

interface NavbarProps {
  variant?: "home" | "back";
  backLabel?: string;
}

/** Sticky glassmorphic header matching the AI Hunar landing & funnel shell. */
export function Navbar({
  variant = "home",
  backLabel = "Back to Course",
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3">
        <Link href="/" className="flex items-center" aria-label={SITE_CONFIG.brandName}>
          <Image
            src="/aihunar-logo.png"
            alt={`${SITE_CONFIG.brandName} logo`}
            width={563}
            height={282}
            priority
            className="h-10 w-auto rounded-lg shadow-sm sm:h-12"
          />
        </Link>

        {variant === "home" ? (
          <>
            <div className="hidden items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700 md:flex">
              <Flame className="h-3.5 w-3.5" />
              <span className="animate-pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-orange-500" />
              {SLOTS_FILLED_TEXT} of {SLOTS_TOTAL_TEXT} seats taken
            </div>

            <div className="flex items-center gap-1 sm:gap-3">
              <Link
                href="/classroom"
                className="rounded-full px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:py-2 sm:text-sm"
              >
                Classroom
              </Link>
              <Link
                href="/ai-videos-training"
                className="gradient-brand inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white shadow-glow transition-transform hover:scale-[1.03] sm:px-4 sm:py-2 sm:text-sm"
              >
                Join Now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </>
        ) : (
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:bg-secondary sm:px-4 sm:py-2 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">{backLabel}</span>
            <span className="sm:hidden">Back</span>
          </Link>
        )}
      </div>
    </header>
  );
}
