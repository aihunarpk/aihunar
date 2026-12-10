import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Briefcase,
  Camera,
  CircleCheck,
  CircleX,
  Clock,
  Crown,
  DollarSign,
  Flame,
  GraduationCap,
  Lock,
  MessageCircle,
  MicVocal,
  MonitorPlay,
  Rocket,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SectionHeading } from "@/components/SectionHeading";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { VideoShowcase } from "@/components/VideoShowcase";
import { MadeWithAiVideos } from "@/components/MadeWithAiVideos";
import { EnrollSteps } from "@/components/EnrollSteps";
import {
  COMMUNITY_REVIEWS,
  HOME_FAQS,
  INCLUDED_BONUSES,
  INCOME_POTENTIAL,
  MODULES,
  OUTCOMES,
  ROADMAP_STEPS,
} from "@/data/bootcamp";
import {
  SITE_CONFIG,
  SLOTS_FILLED_TEXT,
  SLOTS_PERCENT,
  SLOTS_REMAINING,
  SLOTS_TOTAL_TEXT,
} from "@/lib/site-config";

const INCOME_ICONS = {
  camera: Camera,
  mic: MicVocal,
  trending: TrendingUp,
  crown: Crown,
} as const;

const WHAT_YOU_GET = [
  {
    icon: MonitorPlay,
    title: "10 Video Modules",
    description:
      "Recorded lessons with every module fully explained. You get the Google Drive link on your email to watch at your own pace.",
  },
  {
    icon: MessageCircle,
    title: "Lifetime Community Guidance",
    description:
      "Join our WhatsApp group for life — ask questions, share your work, get feedback and stay updated as AI tools change.",
  },
  {
    icon: GraduationCap,
    title: "Personal Learning From the Mentor",
    description:
      "Learn directly from the mentor behind AI Hunar, with personal guidance when you get stuck.",
  },
];

const LEARNING_ALONE = [
  "Random YouTube tutorials in the wrong order",
  "Paying for AI tools without knowing how to use them",
  "No one to check your work or answer questions",
  "No clear idea how to find paying clients",
];

const WITH_AI_HUNAR = [
  "10 modules in the right order, from zero to client-ready",
  "Exact workflows, prompt formulas and templates",
  "Lifetime WhatsApp community and personal mentor guidance",
  "A clear path to your first paying client",
];

export default function HomePage() {
  const marqueeItems = [
    `Intro Price ${SITE_CONFIG.pricePkrFormatted}`,
    `${SLOTS_FILLED_TEXT} of ${SLOTS_TOTAL_TEXT} Slots Filled`,
    `${SLOTS_FILLED_TEXT} students enrolled`,
    "Price increasing soon",
    "Free hidden methods included",
  ];
  const repeatedMarquee = [...marqueeItems, ...marqueeItems, ...marqueeItems];

  const [featuredReview, ...gridReviews] = COMMUNITY_REVIEWS;

  const moduleAccordionItems = MODULES.map((mod, index) => ({
    id: `m-${index}`,
    trigger: (
      <div className="flex items-center gap-4 text-left">
        <span className="shrink-0 rounded-lg bg-primary/10 px-2.5 py-1 font-display text-xs font-bold text-primary">
          {mod.code}
        </span>
        <span className="font-display text-base font-bold sm:text-lg">
          {mod.title}
        </span>
      </div>
    ),
    content: (
      <ul className="ml-1 space-y-2 text-sm text-muted-foreground">
        {mod.lessons.map((lesson) => (
          <li key={lesson} className="flex items-start gap-2.5">
            <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{lesson}</span>
          </li>
        ))}
      </ul>
    ),
  }));

  const faqAccordionItems = HOME_FAQS.map((faq, index) => ({
    id: `f-${index}`,
    trigger: (
      <span className="font-display text-base font-bold text-foreground">
        {faq.question}
      </span>
    ),
    content: <p>{faq.answer}</p>,
  }));

  const personas = [
    {
      icon: Sparkles,
      title: "Beginner",
      description: "Zero experience? Start here. Simple step-by-step lessons.",
    },
    {
      icon: Briefcase,
      title: "Freelancer",
      description: "Add AI to your stack and 3x your rates.",
    },
    {
      icon: Users,
      title: "Business Owner",
      description: "Cut creative costs and ship ads in-house.",
    },
    {
      icon: DollarSign,
      title: "Dollar Earner",
      description: "International clients with Wise/Payoneer payouts.",
    },
    {
      icon: GraduationCap,
      title: "Student",
      description: "Side income while you study. Mobile-friendly.",
    },
    {
      icon: Rocket,
      title: "Creator",
      description: "Build a faceless brand that scales globally.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar variant="home" />

      <main>
        {/* 1. Hero + VSL */}
        <section id="top" className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_0%,rgba(1,17,65,0.10),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(1,17,65,0.06),transparent_55%)]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

          <div className="mx-auto max-w-6xl px-4 pt-6 pb-8 text-center sm:px-6 sm:pt-8 sm:pb-10 md:pt-6 md:pb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-3 py-1 text-[11px] font-semibold text-primary shadow-sm backdrop-blur sm:px-3.5 sm:py-1.5">
              🇵🇰 {SITE_CONFIG.tagline}
            </span>

            <h1 className="mx-auto mt-3 max-w-4xl text-balance text-center font-display text-[26px] font-bold leading-[1.15] tracking-tight sm:text-3xl md:text-4xl">
              Become an <span className="text-highlight">AI Video Creator</span>{" "}
              in next 10 Days —{" "}
              <span className="whitespace-nowrap">Phone se AI videos banao.</span>{" "}
              <span className="whitespace-nowrap">Dollars mein kamao.</span>
            </h1>

            <p className="mx-auto mt-2.5 max-w-2xl text-balance text-center text-sm leading-snug text-muted-foreground sm:text-base">
              Join 6,500+ students already turning AI videos into income from
              home.
            </p>

            <div className="mt-3 flex justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-[11px] font-semibold text-primary shadow-sm sm:text-xs">
                <span className="animate-bounce">👇</span> Watch this 3-minute
                video below
              </span>
            </div>

            <div className="mx-auto mt-3 w-full max-w-3xl">
              <div className="relative -mx-4 overflow-hidden rounded-none border border-border bg-navy shadow-glow sm:mx-0 sm:rounded-2xl">
                <VideoShowcase
                  youtubeId={SITE_CONFIG.heroYoutubeId}
                  title={SITE_CONFIG.bootcampName}
                />
              </div>
            </div>

            <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/aivideostraining"
                className="gradient-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03] sm:w-auto sm:text-base"
              >
                Enroll Now <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="#modules"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary sm:w-auto sm:text-base"
              >
                See Modules <ArrowDown className="h-5 w-5" />
              </a>
            </div>

            <div className="mx-auto mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground sm:text-sm">
              {[
                "Money-back guarantee",
                "Lifetime access",
                "Built for Pakistan",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CircleCheck className="h-4 w-4 text-primary" /> {item}
                </span>
              ))}
            </div>

            <div className="mx-auto mt-4 grid max-w-3xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:mt-5">
              {[
                { value: "10", label: "Modules" },
                { value: "Learn at your own Pace", label: "" },
                { value: SITE_CONFIG.pricePkrCode, label: "Today Only" },
              ].map((stat) => (
                <div
                  key={stat.value}
                  className="flex flex-col items-center justify-center bg-white px-4 py-3 text-center sm:py-4"
                >
                  <div className="text-gradient font-display text-base font-bold leading-tight sm:text-xl md:text-2xl">
                    {stat.value}
                  </div>
                  {stat.label && (
                    <div className="mt-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground sm:text-xs">
                      {stat.label}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mx-auto mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                <CircleCheck className="h-3.5 w-3.5" /> All sessions are
                recorded
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold text-foreground">
                <Users className="h-3.5 w-3.5 text-primary" /> Hosted on{" "}
                {SITE_CONFIG.brandName} Community
              </span>
            </div>
          </div>
        </section>

        {/* 2. Community Proof */}
        <section className="px-4 pb-6 pt-4 sm:px-6 sm:pb-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-xl font-bold leading-tight text-foreground sm:text-2xl md:text-3xl">
              A strong community of{" "}
              <span className="text-highlight">
                {SLOTS_FILLED_TEXT} AI Creators
              </span>
            </h2>

            <figure className="mt-6 overflow-hidden rounded-2xl border border-border bg-white shadow-lg ring-1 ring-black/5">
              <Image
                src="/proof/community.webp"
                alt="Our private community feed with pinned announcements, giveaway winners and student order posts"
                width={990}
                height={1066}
                sizes="(min-width: 768px) 768px, 100vw"
                className="h-auto w-full"
              />
            </figure>

            <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/aivideostraining"
                className="gradient-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02] sm:w-auto"
              >
                Enroll Now - {SITE_CONFIG.pricePkrCode}{" "}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="#reviews"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary sm:w-auto"
              >
                Read Reviews <ArrowDown className="h-5 w-5" />
              </a>
            </div>
          </div>
        </section>

        {/* 3. Gradient Marquee Ticker */}
        <div className="gradient-brand overflow-hidden border-y border-primary/30 py-3 text-white">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-sm font-semibold">
            {repeatedMarquee.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-3">
                <Sparkles className="h-4 w-4 opacity-80" />
                {item}
                <span className="opacity-50">•</span>
              </span>
            ))}
          </div>
        </div>

        {/* Made With AI video samples */}
        <section id="made-with-ai" className="px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Made With AI"
              title="Watch what you will learn to make"
              subtitle="Every video here was made with AI. Tap any video for sound."
            />
            <MadeWithAiVideos />
          </div>
        </section>

        {/* What You Get */}
        <section
          id="what-you-get"
          className="bg-secondary/40 px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="What You Get"
              title="More than just videos"
              subtitle="You don't learn alone. You get the lessons, the community and the mentor."
            />

            <div className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-3">
              {WHAT_YOU_GET.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-6 md:flex-col"
                >
                  <div className="gradient-brand flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-glow">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold leading-snug">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Two Ways To Learn */}
        <section id="two-ways" className="px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="Two Ways To Learn"
              title="Learn alone, or learn the system"
            />

            <div className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-muted-foreground sm:text-xl">
                  Learning alone
                </h3>
                <ul className="mt-5 space-y-4">
                  {LEARNING_ALONE.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
                    >
                      <CircleX className="mt-0.5 h-5 w-5 shrink-0 text-red-500/80" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-navy bg-navy p-6 text-white shadow-glow sm:p-8">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
                <h3 className="relative font-display text-lg font-bold sm:text-xl">
                  With {SITE_CONFIG.brandName}
                </h3>
                <ul className="relative mt-5 space-y-4">
                  {WITH_AI_HUNAR.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-white/90 sm:text-base"
                    >
                      <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Launch Offer Card */}
        <section id="enroll" className="px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-white p-8 shadow-glow sm:p-12">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
                  <Flame className="h-3.5 w-3.5" /> Launch offer
                </div>

                <div className="mt-5 flex items-end gap-3">
                  <div className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
                    {SITE_CONFIG.pricePkrFormatted}
                  </div>
                  <div className="pb-2">
                    <div className="text-sm font-medium text-muted-foreground line-through">
                      {SITE_CONFIG.originalPricePkrFormatted}
                    </div>
                    <div className="text-sm font-bold text-emerald-600">
                      {SITE_CONFIG.discountLabel}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between text-sm font-medium">
                    <span>
                      {SLOTS_FILLED_TEXT} of {SLOTS_TOTAL_TEXT} enrolled
                    </span>
                    <span className="text-muted-foreground">
                      {SLOTS_REMAINING} slots left
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="gradient-brand h-full rounded-full transition-all"
                      style={{ width: `${SLOTS_PERCENT}%` }}
                    />
                  </div>
                </div>

                <Link
                  href="/aivideostraining"
                  className="gradient-brand mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
                >
                  Enroll Now <ArrowRight className="h-5 w-5" />
                </Link>

                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <Lock className="h-3.5 w-3.5" /> Secure · One-time payment ·
                  Lifetime access
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Enroll In 3 Simple Steps */}
        <section
          id="how-to-enroll"
          className="bg-secondary/40 px-4 py-16 sm:px-6 sm:py-20"
        >
          <EnrollSteps />
        </section>

        {/* 5. Batch Success Highlights */}
        <section className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="Success Stories"
              title="A Glimpse of Our Previous Batch's Success"
            />

            <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-8">
              <figure className="mx-auto flex w-full max-w-sm flex-col items-center">
                <div className="w-full overflow-hidden rounded-2xl border border-border bg-black shadow-lg ring-1 ring-black/5">
                  <Image
                    src="/proof/student-earnings.webp"
                    alt="Student WhatsApp message showing $194.02 Facebook creator earnings from extra bonus"
                    width={853}
                    height={1844}
                    sizes="(min-width: 640px) 384px, 100vw"
                    className="h-auto max-h-[560px] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
                  Student earned $194 just from Extra Bonus from Facebook with
                  AI Content only.
                </figcaption>
              </figure>

              <figure className="mx-auto flex w-full max-w-sm flex-col items-center">
                <div className="w-full overflow-hidden rounded-2xl border border-border bg-black shadow-lg ring-1 ring-black/5">
                  <Image
                    src="/proof/student-viral.webp"
                    alt="Student WhatsApp message showing an AI podcast reel with 2,824,240 views"
                    width={853}
                    height={1844}
                    sizes="(min-width: 640px) 384px, 100vw"
                    className="h-auto max-h-[560px] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
                  2.8M views on single video — AI Podcast Videos getting huge
                  virality in an evergreen niche.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 6. 10-Module Curriculum */}
        <section id="modules" className="bg-secondary/40 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              eyebrow="Curriculum"
              title="10 Modules. Zero fluff."
            />

            <div className="mt-10">
              <Accordion items={moduleAccordionItems} />
            </div>

            <div className="gradient-brand mt-8 overflow-hidden rounded-2xl p-[1.5px] shadow-glow">
              <div className="flex flex-col items-start justify-between gap-4 rounded-[14px] bg-white p-6 sm:flex-row sm:items-center">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-primary">
                    🎁 Bonus
                  </div>
                  <h4 className="mt-1 font-display text-xl font-bold">
                    Hidden Methods to Access Paid Tools for Free
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Secret workflows to unlock premium AI tools — at zero cost.
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-muted-foreground line-through">
                    $50
                  </div>
                  <div className="text-gradient font-display text-2xl font-bold">
                    FREE
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Community Reviews */}
        <section id="reviews" className="bg-secondary/20 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              eyebrow="Real Community Feedback"
              title="What Our Students Are Saying"
              subtitle={`Real posts from our private ${SITE_CONFIG.brandName} community — ${SLOTS_FILLED_TEXT} AI creators sharing results and experiences.`}
            />

            {featuredReview && (
              <article className="mx-auto mt-10 overflow-hidden rounded-2xl border border-primary/20 bg-white p-6 shadow-glow transition hover:shadow-md sm:rounded-3xl sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-foreground sm:text-xl md:text-2xl">
                      {featuredReview.title}
                    </h3>
                    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Latest
                    </span>
                  </div>
                  <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                    {featuredReview.tag}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {featuredReview.note}
                </p>
                {featuredReview.screenshot && (
                <Image
                  src={featuredReview.screenshot.src}
                  alt={featuredReview.screenshot.alt}
                  width={featuredReview.screenshot.width}
                  height={featuredReview.screenshot.height}
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="mt-4 h-auto w-full rounded-xl border border-border"
                />
                )}
                <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {featuredReview.author}{" "}
                    <span className="font-normal text-muted-foreground">
                      ({featuredReview.handle})
                    </span>
                  </span>
                  <span>{featuredReview.dateLabel}</span>
                </div>
              </article>
            )}

            <div className="mx-auto mt-6 max-w-5xl columns-1 gap-5 sm:columns-2">
              {gridReviews.map((rev) => (
                <article
                  key={rev.id}
                  className="mb-5 flex break-inside-avoid flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-foreground sm:text-lg">
                        {rev.title}
                      </h3>
                      <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                        {rev.tag}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {rev.note}
                    </p>
                    {rev.screenshot && (
                      <Image
                        src={rev.screenshot.src}
                        alt={rev.screenshot.alt}
                        width={rev.screenshot.width}
                        height={rev.screenshot.height}
                        sizes="(min-width: 640px) 480px, 100vw"
                        className="mt-3 h-auto w-full rounded-xl border border-border"
                      />
                    )}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">
                      {rev.author}
                    </span>
                    {rev.highlightMetric ? (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                        {rev.highlightMetric}
                      </span>
                    ) : (
                      <span>{rev.dateLabel}</span>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
              <Link
                href="/aivideostraining"
                className="gradient-brand inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
              >
                Enroll Now - {SITE_CONFIG.pricePkrCode}{" "}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/reviews"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                View All Student Reviews
              </Link>
            </div>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Mentor Support | {SITE_CONFIG.copyrightYear} Content
            </p>
          </div>
        </section>

        {/* 8. Paginated 18 Student Testimonials */}
        <TestimonialsCarousel />

        {/* 9. Outcomes + Dark Navy Bonus Box */}
        <section className="px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Outcomes"
              title="By the end of this course, you will be able to:"
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {OUTCOMES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-white p-5 transition-all hover:-translate-y-1 hover:border-primary/40"
                >
                  <div className="text-3xl">{item.emoji}</div>
                  <h4 className="mt-3 font-display text-base font-bold">
                    {item.title}
                  </h4>
                  <div className="text-gradient mt-0.5 font-display text-sm font-bold">
                    {item.priceRange}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-border bg-navy p-6 text-white sm:p-8">
              <div className="text-xs font-bold uppercase tracking-wider text-gold">
                + Bonuses included
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {INCLUDED_BONUSES.map((bonus) => (
                  <div
                    key={bonus}
                    className="flex items-start gap-2.5 text-sm"
                  >
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{bonus}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10. Income Potential */}
        <section className="bg-gradient-to-b from-secondary/40 to-background px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Income Potential"
              title="What students earn in 10 days"
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {INCOME_POTENTIAL.map((card) => {
                const Icon = INCOME_ICONS[card.iconName];
                return (
                  <div
                    key={card.title}
                    className="group relative overflow-hidden rounded-2xl border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:ring-brand"
                  >
                    <div className="gradient-brand inline-flex h-11 w-11 items-center justify-center rounded-xl text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold">
                      {card.title}
                    </h3>
                    <div className="text-gradient mt-1 font-display text-xl font-bold">
                      {card.range}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 11. 14-Day Roadmap */}
        <section className="px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="14-Day Roadmap"
              title="From zero to first paycheck"
            />

            <div className="mt-12 grid gap-5 md:grid-cols-4">
              {ROADMAP_STEPS.map((step) => (
                <div
                  key={step.tag}
                  className="relative rounded-2xl border border-border bg-white p-6"
                >
                  <div className="absolute -top-3 left-6 rounded-full bg-navy px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {step.tag}
                  </div>
                  <div className="text-gradient mt-2 font-display text-4xl font-extrabold">
                    {step.stepNumber}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Who It's For */}
        <section className="bg-secondary/40 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Who It's For"
              title="If any of these is you — you're in"
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {personas.map((persona) => {
                const Icon = persona.icon;
                return (
                  <div
                    key={persona.title}
                    className="group rounded-2xl border border-border bg-white p-6 transition-all hover:border-primary/40 hover:shadow-glow"
                  >
                    <div className="gradient-brand inline-flex h-11 w-11 items-center justify-center rounded-xl text-white transition-transform group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold">
                      {persona.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {persona.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 13. FAQ */}
        <section className="px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <SectionHeading eyebrow="FAQ" title="Everything you need to know" />

            <div className="mt-10">
              <Accordion items={faqAccordionItems} />
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/faq"
                className="text-sm font-semibold text-primary hover:underline"
              >
                See all 12 frequently asked questions →
              </Link>
            </div>
          </div>
        </section>

        {/* 14. Urgency Navy Band */}
        <section className="bg-navy px-4 py-20 text-white sm:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <Clock className="mx-auto h-10 w-10 text-gold" />
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-5xl">
              Every day you wait is a day{" "}
              <span className="text-gold">someone else</span> takes your
              client.
            </h2>
            <Link
              href="/aivideostraining"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-navy shadow-lg transition-transform hover:scale-[1.03]"
            >
              Enroll Now <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>

        {/* 15. Final Light Radial CTA */}
        <section className="relative overflow-hidden px-4 py-24 sm:px-6">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(1,17,65,0.10),transparent_60%)]" />
          <div className="mx-auto max-w-4xl text-center">
            <Zap className="mx-auto h-10 w-10 text-primary" />
            <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Start <span className="text-highlight">today.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              {SITE_CONFIG.pricePkrFormatted} today. Lifetime access. 2-Day
              Refund Policy — full refund within 48 hours if the course isn&apos;t
              for you, no questions asked.
            </p>
            <Link
              href="/aivideostraining"
              className="gradient-brand mt-8 inline-flex items-center gap-2 rounded-full px-10 py-4 text-lg font-semibold text-white shadow-glow transition-transform hover:scale-[1.03]"
            >
              Enroll Now <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
