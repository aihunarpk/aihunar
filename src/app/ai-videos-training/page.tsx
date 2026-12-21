import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  BadgeCheck,
  CalendarDays,
  CirclePlay,
  Clapperboard,
  Clock,
  Gift,
  Headphones,
  Infinity as InfinityIcon,
  Languages,
  Layers,
  Megaphone,
  MonitorSmartphone,
  RefreshCw,
  Repeat,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserRound,
  Users,
  Wallet,
  MonitorPlay,
} from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { VideoShowcase } from "@/components/VideoShowcase";
import { INCLUDED_BONUSES, MODULES, TRAINING_FAQS } from "@/data/bootcamp";
import { SITE_CONFIG } from "@/lib/site-config";

const STUDENTS_ENROLLED = SITE_CONFIG.trainingStudentsEnrolled.toLocaleString("en-US");

const DURATION = SITE_CONFIG.courseDuration;
const MODULE_COUNT = SITE_CONFIG.moduleCount;

export const metadata: Metadata = {
  title: `AI Videos Training — Create Professional AI Videos | ${SITE_CONFIG.brandName}`,
  description: `Create professional AI videos for ads, social media and YouTube using free tools. ${DURATION} of recorded training, ${MODULE_COUNT} modules, lifetime access and mentor support. ${STUDENTS_ENROLLED} students enrolled. Launch price ${SITE_CONFIG.pricePkrCode}.`,
  openGraph: {
    title: "AI Videos Training — Create Professional AI Videos With Free Tools",
    description: `${DURATION} of step-by-step training in Urdu. ${STUDENTS_ENROLLED} students enrolled. Launch price ${SITE_CONFIG.pricePkrCode}.`,
  },
};

const ENROLLMENT_DETAILS = [
  { icon: Wallet, label: "Course Fee", value: SITE_CONFIG.pricePkrCode },
  {
    icon: CalendarDays,
    label: "Course Year",
    value: `Batch ${SITE_CONFIG.copyrightYear}`,
  },
  { icon: Clock, label: "Duration", value: DURATION },
  { icon: Layers, label: "Modules", value: `${MODULE_COUNT} Modules` },
  { icon: Headphones, label: "Mentor Support", value: "Included" },
  { icon: MonitorSmartphone, label: "Watch On", value: "Mobile & PC" },
  { icon: Languages, label: "Language", value: "Urdu + English" },
  { icon: Repeat, label: "Replays", value: "Unlimited" },
  { icon: InfinityIcon, label: "Access", value: "Lifetime" },
  { icon: RefreshCw, label: "Lecture Updates", value: "Lifetime Free" },
  { icon: Users, label: "Community", value: "WhatsApp Group" },
  { icon: ShieldCheck, label: "Refund", value: "2-Day Guarantee" },
];

const YOU_WILL_CREATE = [
  {
    icon: ShoppingBag,
    title: "Product Ads for Brands",
    text: "Studio-quality product shots and video ads, without a camera or studio.",
  },
  {
    icon: UserRound,
    title: "UGC Talking Ads",
    text: "Realistic AI presenters that deliver your script for Meta & TikTok ads.",
  },
  {
    icon: Clapperboard,
    title: "Reels & Social Content",
    text: "Scroll-stopping reels and posts for your own page or your clients' pages.",
  },
  {
    icon: MonitorPlay,
    title: "Faceless YouTube Videos",
    text: "Script, visuals and voiceover for a channel that never shows your face.",
  },
  {
    icon: AudioLines,
    title: "Voiceovers & Lip-sync",
    text: "Natural AI voices in Urdu and English, matched perfectly to the video.",
  },
  {
    icon: Sparkles,
    title: "AI Influencers",
    text: "Build a consistent AI persona that can earn from brand deals.",
  },
];

const ENROLL_STEPS = [
  {
    title: "Send the fee",
    text: `Pay ${SITE_CONFIG.pricePkrCode} via EasyPaisa, JazzCash or any bank app.`,
  },
  {
    title: "Upload your receipt",
    text: "Fill the short form on the Enroll page with your payment screenshot. Takes 2 minutes.",
  },
  {
    title: "Start learning",
    text: "Get your course link on email plus your invite to the WhatsApp community.",
  },
];

const AVATAR_INITIALS = ["A", "F", "U", "S", "H"];

function EnrollButton({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <Link
      href="/enroll"
      className={`gradient-brand group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02] ${className}`}
    >
      {label}
      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

function StudentsEnrolled({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-2.5">
      <div className="flex -space-x-2">
        {AVATAR_INITIALS.map((letter, i) => (
          <span
            key={i}
            className={`grid h-7 w-7 place-items-center rounded-full border-2 text-[11px] font-bold ${
              dark
                ? "border-navy bg-white text-primary"
                : "border-white bg-primary text-white"
            }`}
          >
            {letter}
          </span>
        ))}
      </div>
      <div className="text-left leading-tight">
        <div
          className={`text-sm font-bold ${dark ? "text-white" : "text-foreground"}`}
        >
          {STUDENTS_ENROLLED} students
        </div>
        <div
          className={`text-[11px] ${dark ? "text-white/65" : "text-muted-foreground"}`}
        >
          already enrolled
        </div>
      </div>
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  highlight,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center">
      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary/70">
        {eyebrow}
      </span>
      <h2 className="mt-2 text-balance font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
        {title} <span className="text-highlight">{highlight}</span>
      </h2>
      {subtitle && (
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function AiVideosTrainingNewPage() {
  const faqItems = TRAINING_FAQS.map((faq, index) => ({
    id: `tf-${index}`,
    trigger: (
      <span className="font-display text-[15px] font-bold text-foreground sm:text-base">
        {faq.question}
      </span>
    ),
    content: <p>{faq.answer}</p>,
  }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar variant="back" backLabel="Back" />

      <main>
        {/* 1. Hero + intro session */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_0%,rgba(1,17,65,0.10),transparent_55%),radial-gradient(circle_at_85%_25%,rgba(250,183,42,0.10),transparent_50%)]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

          <div className="mx-auto max-w-3xl px-4 pt-5 pb-10 text-center sm:px-6 sm:pt-8 sm:pb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-3 py-1 text-[11px] font-semibold text-primary shadow-sm backdrop-blur">
              <span className="animate-pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
              AI Videos Training · Batch {SITE_CONFIG.copyrightYear} · Enrollment
              Open
            </span>

            <h1 className="mx-auto mt-3 max-w-2xl text-balance font-display text-[26px] font-extrabold leading-[1.15] tracking-tight sm:text-4xl md:text-[42px]">
              Create Professional{" "}
              <span className="text-highlight">AI Videos</span> for Ads, Social
              Media &amp; YouTube
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-balance text-sm leading-relaxed text-muted-foreground sm:text-base">
              A complete step-by-step training using{" "}
              <strong className="text-foreground">free AI tools</strong>. No
              camera, no studio, no experience needed.
            </p>

            <div className="mt-4">
              <StudentsEnrolled />
            </div>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary sm:text-xs">
              <CirclePlay className="h-3.5 w-3.5" /> Watch the Introductory
              Session
            </div>

            <div className="relative mt-3">
              <div className="absolute -inset-3 -z-10 rounded-[28px] bg-gradient-to-br from-primary/20 via-transparent to-gold/25 blur-2xl" />
              <div className="-mx-4 overflow-hidden border border-border bg-navy shadow-glow sm:mx-0 sm:rounded-2xl">
                <VideoShowcase
                  youtubeId={SITE_CONFIG.trainingYoutubeId}
                  title={`${SITE_CONFIG.bootcampName} — Introductory Session`}
                  badgeText="Introductory Session"
                />
              </div>
            </div>

            {/* Price block */}
            <div className="mx-auto mt-5 max-w-md rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center justify-center gap-3">
                <span className="text-sm font-medium text-muted-foreground line-through">
                  {SITE_CONFIG.originalPricePkrFormatted}
                </span>
                <span className="font-display text-3xl font-extrabold tracking-tight text-primary">
                  {SITE_CONFIG.pricePkrCode}
                </span>
                <span className="rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-navy">
                  {SITE_CONFIG.discountLabel}
                </span>
              </div>
              <EnrollButton
                label={`Enroll Now – ${SITE_CONFIG.pricePkrCode}`}
                className="mt-3"
              />
              <a
                href="#details"
                className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-border bg-white px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                See Course Details
              </a>
              <p className="mt-2.5 text-[11px] text-muted-foreground">
                Launch price · Next price {SITE_CONFIG.nextPricePkrFormatted}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground sm:text-sm">
              {["2-day full refund", "Lifetime access", "Mentor support"].map(
                (item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <BadgeCheck className="h-4 w-4 text-primary" /> {item}
                  </span>
                ),
              )}
            </div>
          </div>
        </section>

        {/* 2. Stats strip */}
        <div className="gradient-brand text-white">
          <div className="mx-auto grid max-w-4xl grid-cols-2 divide-white/10 sm:grid-cols-4 sm:divide-x">
            {[
              { value: DURATION, label: "Of Training" },
              { value: `${MODULE_COUNT}`, label: "Step-by-Step Modules" },
              { value: STUDENTS_ENROLLED, label: "Students Enrolled" },
              { value: "Lifetime", label: "Access & Updates" },
            ].map((stat) => (
              <div key={stat.label} className="px-3 py-4 text-center sm:py-5">
                <div className="font-display text-xl font-extrabold sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-white/70 sm:text-[11px]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Course Enrollment Details */}
        <section
          id="details"
          className="scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="mx-auto max-w-5xl">
            <SectionTitle
              eyebrow="Everything included"
              title="Course"
              highlight="Enrollment Details"
              subtitle="Everything you get with one simple payment. No monthly fees, no hidden charges."
            />

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {ENROLLMENT_DETAILS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="group rounded-2xl border border-border bg-white p-4 text-center transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
                  >
                    <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-primary/5 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="mt-2.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold sm:text-base">
                      {item.value}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex sm:items-center sm:gap-5 sm:p-6">
              <div className="mx-auto grid h-12 w-12 shrink-0 place-items-center rounded-full bg-emerald-600 text-white sm:mx-0">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="mt-3 text-center sm:mt-0 sm:text-left">
                <div className="font-display text-lg font-extrabold text-emerald-900">
                  No-Risk Guarantee: 2-Day Full Refund
                </div>
                <p className="mt-1 text-sm text-emerald-900/80">
                  Agar course aapke liye sahi nahi laga, 2 din ke andar full
                  refund. No questions asked.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. What you'll create */}
        <section className="border-y border-border bg-white px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <SectionTitle
              eyebrow="Skills you'll walk away with"
              title="What You'll Be Able to"
              highlight="Create"
              subtitle="Real, client-ready content that brands in Pakistan and abroad pay for."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {YOU_WILL_CREATE.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-3.5 rounded-2xl border border-border bg-background/60 p-4 sm:p-5"
                  >
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl gradient-brand text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-display text-[15px] font-bold">
                        {item.title}
                      </div>
                      <p className="mt-1 text-sm leading-snug text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Curriculum */}
        <section className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <SectionTitle
              eyebrow={`${DURATION} · ${MODULE_COUNT} modules`}
              title="The Complete"
              highlight="Curriculum"
              subtitle="From your first AI tool to your first paying client, in the right order."
            />
            <ol className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {MODULES.map((mod, index) => (
                <li
                  key={mod.code}
                  className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/5 font-display text-xs font-extrabold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-semibold sm:text-[15px]">
                    {mod.title}
                  </span>
                </li>
              ))}
            </ol>

            {/* Bonuses */}
            <div className="mt-6 rounded-2xl border border-gold/40 bg-gold/10 p-5 sm:p-6">
              <div className="flex items-center gap-2 font-display text-base font-extrabold sm:text-lg">
                <Gift className="h-5 w-5 text-primary" /> Free Bonuses Included
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {INCLUDED_BONUSES.map((bonus) => (
                  <li
                    key={bonus}
                    className="flex items-start gap-2 text-sm text-foreground/85"
                  >
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {bonus}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mx-auto mt-8 max-w-md text-center">
              <EnrollButton label={`Enroll Now – ${SITE_CONFIG.pricePkrCode}`} />
            </div>
          </div>
        </section>

        {/* 6. How to enroll */}
        <section className="border-y border-border bg-white px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <SectionTitle
              eyebrow="Simple & secure"
              title="Enroll in"
              highlight="3 Easy Steps"
              subtitle="No credit card needed. Pay the way you already do."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {ENROLL_STEPS.map((step, index) => (
                <div
                  key={step.title}
                  className="relative rounded-2xl border border-border bg-background/60 p-5"
                >
                  <span className="font-display text-3xl font-extrabold text-primary/15">
                    0{index + 1}
                  </span>
                  <div className="mt-1 font-display text-base font-bold">
                    {step.title}
                  </div>
                  <p className="mt-1 text-sm leading-snug text-muted-foreground">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-muted-foreground">
              {["EasyPaisa", "JazzCash", "Bank Transfer"].map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-border bg-white px-3 py-1.5"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <SectionTitle
              eyebrow="Got questions?"
              title="Frequently Asked"
              highlight="Questions"
            />
            <div className="mt-8">
              <Accordion
                items={faqItems}
                itemClassName="overflow-hidden rounded-2xl border border-border bg-white px-5"
                triggerClassName="py-4"
                contentClassName="pb-4 text-sm leading-relaxed text-muted-foreground"
              />
            </div>
          </div>
        </section>

        {/* 8. Final CTA */}
        <section className="px-4 pb-16 sm:px-6 sm:pb-20">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-navy text-center text-white shadow-glow">
            <div className="relative px-5 py-10 sm:px-10 sm:py-12">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(250,183,42,0.18),transparent_50%),radial-gradient(circle_at_90%_100%,rgba(26,58,143,0.6),transparent_55%)]" />
              <div className="relative">
                <Megaphone className="mx-auto h-8 w-8 text-gold" />
                <h2 className="mx-auto mt-3 max-w-lg text-balance font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                  Start Creating AI Videos That Get Results
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-white/75">
                  {DURATION} of training · {MODULE_COUNT} modules · Lifetime
                  access · Mentor support
                </p>

                <div className="mt-5 flex items-center justify-center gap-3">
                  <span className="text-sm text-white/60 line-through">
                    {SITE_CONFIG.originalPricePkrFormatted}
                  </span>
                  <span className="font-display text-3xl font-extrabold">
                    {SITE_CONFIG.pricePkrCode}
                  </span>
                </div>

                <Link
                  href="/enroll"
                  className="group mx-auto mt-4 inline-flex w-full max-w-sm items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-base font-bold text-navy shadow-lg transition-transform hover:scale-[1.02]"
                >
                  Enroll Now – {SITE_CONFIG.pricePkrCode}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <p className="mt-2.5 text-[11px] text-white/60">
                  Launch price · Next price {SITE_CONFIG.nextPricePkrFormatted}
                </p>

                <div className="mt-6">
                  <StudentsEnrolled dark />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer compact />
    </div>
  );
}
