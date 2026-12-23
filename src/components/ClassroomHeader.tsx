import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

/** Tabs of the student community. Only Classroom opens here; the rest lead to registration. */
const TABS = [
  { label: "Community", href: "/enroll" },
  { label: "Classroom", href: "/classroom" },
  { label: "Calendar", href: "/enroll" },
  { label: "Members", href: "/enroll" },
  { label: "Map", href: "/enroll" },
  { label: "Leaderboards", href: "/enroll" },
  { label: "About", href: "/ai-videos-training" },
];

const ACTIVE_TAB = "Classroom";

/** Community-style header: logo and bootcamp name on top, tabs below. */
export function ClassroomHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 pt-2.5 pb-1.5 sm:pt-3">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <Image
              src="/aihunar-logo.png"
              alt={`${SITE_CONFIG.brandName} logo`}
              width={563}
              height={282}
              priority
              className="h-9 w-auto shrink-0 rounded-lg sm:h-10"
            />
            <span className="truncate text-base font-bold text-foreground sm:text-lg">
              {SITE_CONFIG.bootcampName}
            </span>
          </Link>
          <Link
            href="/enroll"
            className="shrink-0 rounded-md bg-gold px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-navy transition-colors hover:bg-[#ffc84f] sm:px-5 sm:text-sm"
          >
            Register
          </Link>
        </div>

        <nav
          aria-label="Bootcamp"
          className="-mx-4 flex gap-5 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:gap-7 sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {TABS.map((tab) => {
            const active = tab.label === ACTIVE_TAB;
            return (
              <Link
                key={tab.label}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`shrink-0 border-b-[3px] py-2 text-sm font-medium transition-colors sm:text-[15px] ${
                  active
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
