import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/lib/site-config";

interface FooterProps {
  compact?: boolean;
}

/** Dark navy site footer with navigation links. */
export function Footer({ compact = false }: FooterProps) {
  return (
    <footer className="border-t border-border bg-navy px-4 py-10 text-white/80 sm:px-6 sm:py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-3">
          <BrandLogo className="h-10 w-10" />
          <div>
            <div className="font-display text-base font-bold text-white">
              {SITE_CONFIG.bootcampName}
            </div>
            <div className="text-xs text-white/60">
              {SITE_CONFIG.brandName} · {SITE_CONFIG.tagline}
            </div>
          </div>
        </div>

        {!compact && (
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-5 text-sm"
          >
            <Link href="/enroll" className="transition-colors hover:text-white">
              Enroll
            </Link>
            <Link
              href="/#modules"
              className="transition-colors hover:text-white"
            >
              Modules
            </Link>
            <Link href="/classroom" className="transition-colors hover:text-white">
              Classroom
            </Link>
            <Link href="/faq" className="transition-colors hover:text-white">
              FAQ
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
          </nav>
        )}

        <div className="text-xs text-white/50">
          © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}
        </div>
      </div>
    </footer>
  );
}
