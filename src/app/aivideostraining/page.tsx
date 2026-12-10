import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  CalendarDays,
  CirclePlay,
  Clock,
  Headphones,
  Infinity as InfinityIcon,
  MonitorSmartphone,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { UrgencyOfferModal } from "@/components/UrgencyOfferModal";
import { VideoShowcase } from "@/components/VideoShowcase";
import { SITE_CONFIG, SLOTS_FILLED_TEXT } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `AI Videos Training — ${SITE_CONFIG.bootcampName}`,
  description: `10-hour AI video training for ${SITE_CONFIG.pricePkrCode}. Create AI generated content for ads, social pages and YouTube — even with free tools.`,
};

const ENROLLMENT_SPECS = [
  { icon: Wallet, label: "Course Fee", value: SITE_CONFIG.pricePkrCode },
  {
    icon: CalendarDays,
    label: "Course Year",
    value: `Batch ${SITE_CONFIG.copyrightYear}`,
  },
  { icon: Clock, label: "Duration", value: "10 Hours" },
  { icon: Headphones, label: "Mentor Support", value: "Included" },
  { icon: MonitorSmartphone, label: "Watch On", value: "Mobile & PC" },
  { icon: CirclePlay, label: "Replays", value: "Unlimited" },
  { icon: InfinityIcon, label: "Access", value: "Lifetime" },
  { icon: RefreshCw, label: "Lecture Updates", value: "Lifetime Free" },
];

export default function AiVideosTrainingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <UrgencyOfferModal />
      <Navbar variant="back" backLabel="Back" />

      <main>
        <section className="mx-auto max-w-3xl px-3 pt-4 pb-8 text-center sm:px-6 sm:pt-8">
          <h1 className="font-display text-[20px] font-extrabold leading-snug tracking-tight sm:text-3xl md:text-4xl">
            This training will enable you to create{" "}
            <span className="text-highlight">
              any type of AI generated content
            </span>{" "}
            for Ads, Social Media Pages, YouTube — even with FREE tools
          </h1>

          <h2 className="mt-3 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary sm:text-xs">
            <CirclePlay className="h-3.5 w-3.5" /> Introductory Session
          </h2>

          <div className="mt-3 overflow-hidden rounded-xl border border-border bg-black shadow-glow sm:rounded-2xl">
            <VideoShowcase
              youtubeId={SITE_CONFIG.trainingYoutubeId}
              title={`${SITE_CONFIG.bootcampName} — Introductory Session`}
              badgeText="Introductory Session"
            />
          </div>

          <Link
            href="/enroll"
            className="gradient-brand mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
          >
            Enroll Now - {SITE_CONFIG.pricePkrCode}
          </Link>

          <Link
            href="/reviews"
            className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Watch Reviews
          </Link>

          <p className="mt-2.5 text-[11px] text-muted-foreground">
            Launch price · Next price {SITE_CONFIG.nextPricePkrFormatted}
          </p>
        </section>

        <section className="border-t border-border bg-card/40 px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Course <span className="text-highlight">Enrollment Details</span>
            </h2>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Everything included in your enrollment.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {ENROLLMENT_SPECS.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="rounded-2xl border border-border bg-background/60 p-4 text-center"
                  >
                    <Icon className="mx-auto h-5 w-5 text-primary" />
                    <div className="mt-2 text-[10px] uppercase tracking-wider text-muted-foreground">
                      {spec.label}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold sm:text-base">
                      {spec.value}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="gradient-brand mt-6 rounded-2xl p-[1px]">
              <div className="rounded-2xl bg-background/95 p-5 text-center sm:p-6">
                <ShieldCheck className="mx-auto h-7 w-7 text-primary" />
                <div className="mt-2 font-display text-lg font-extrabold sm:text-xl">
                  No Risk Guarantee
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  2-Day Refund Policy — if the bootcamp isn&apos;t the right fit
                  for you, request a full refund within 2 days, no questions
                  asked.
                </p>
              </div>
            </div>

            <div className="mt-7 text-center">
              <Link
                href="/enroll"
                className="gradient-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02] sm:w-auto"
              >
                Enroll Now - {SITE_CONFIG.pricePkrCode}
              </Link>
              <p className="mt-2.5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <BadgeCheck className="h-3.5 w-3.5 text-primary" />{" "}
                {SLOTS_FILLED_TEXT} students already enrolled
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer compact />
    </div>
  );
}
