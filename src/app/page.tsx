import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Briefcase,
  Camera,
  CircleCheck,
  ClipboardList,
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
  FULL_FAQS,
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
    title: "16 Step-by-Step Video Modules",
    description:
      "Every lesson recorded and explained screen by screen. The Google Drive link lands in your email, so you can watch on your phone, at your own speed, as many times as you like.",
  },
  {
    icon: MessageCircle,
    title: "A WhatsApp Community for Life",
    description:
      "Post your questions, share your work and get honest feedback from people on the same journey. Hear first when a new AI tool changes the game. Your seat never expires.",
  },
  {
    icon: GraduationCap,
    title: "Direct Guidance From the Mentor",
    description:
      "Learn from the mentor who built AI Hunar. When you hit a wall, you get personal guidance, not a copy-paste reply.",
  },
];

const LEARNING_ALONE = [
  "Jumping between random YouTube videos with no clear order",
  "Paying for AI tools, then not knowing what to do with them",
  "Nobody to review your work or answer your questions",
  "Skill aa gayi, par clients kahan se milenge? No plan",
];

const WITH_AI_HUNAR = [
  "16 modules in the exact order you need, from zero to client-ready",
  "Ready-to-use workflows, prompt formulas and templates",
  "A lifetime WhatsApp community plus personal mentor guidance",
  "A step-by-step plan to land your first paying client",
];

export default function HomePage() {
  const marqueeItems = [
    `Launch price ${SITE_CONFIG.pricePkrFormatted}`,
    `Only ${SLOTS_REMAINING} of ${SLOTS_TOTAL_TEXT} seats left`,
    `${SLOTS_FILLED_TEXT} creators already inside`,
    `Price goes up to ${SITE_CONFIG.nextPricePkrFormatted} soon`,
    "Free bonus: premium AI tools without the monthly bill",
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
      <div className="space-y-4">
        <ul className="ml-1 space-y-2 text-sm text-muted-foreground">
          {mod.lessons.map((lesson) => (
            <li key={lesson} className="flex items-start gap-2.5">
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{lesson}</span>
            </li>
          ))}
        </ul>
        {mod.assignment && (
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4 shrink-0 text-primary" />
              <span className="font-display text-sm font-bold text-foreground">
                Assignment
              </span>
              <span className="text-sm text-muted-foreground">
                · {mod.assignment.title}
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {mod.assignment.brief}
            </p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-muted-foreground marker:font-semibold marker:text-primary">
              {mod.assignment.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-foreground">
              <span className="font-semibold">Submit: </span>
              {mod.assignment.submit}
            </p>
          </div>
        )}
      </div>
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
      description: "Never touched AI? Perfect. We start from zero, one simple step at a time.",
    },
    {
      icon: Briefcase,
      title: "Freelancer",
      description: "Add AI video to your services and charge premium rates.",
    },
    {
      icon: Users,
      title: "Business Owner",
      description: "Make your own ads in-house and stop overpaying agencies.",
    },
    {
      icon: DollarSign,
      title: "Dollar Earner",
      description: "Work with international clients and get paid through Wise or Payoneer.",
    },
    {
      icon: GraduationCap,
      title: "Student",
      description: "Earn on the side while you study, right from your phone.",
    },
    {
      icon: Rocket,
      title: "Creator",
      description: "Build a faceless brand that grows worldwide.",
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
              in next 14 Days —{" "}
              <span className="whitespace-nowrap">Phone se AI videos banao.</span>{" "}
              <span className="whitespace-nowrap">Dollars mein kamao.</span>
            </h1>

            <p className="mx-auto mt-2.5 max-w-2xl text-balance text-center text-sm leading-snug text-muted-foreground sm:text-base">
              Join 6,500+ students already turning AI videos into income from
              home.
            </p>

            <div className="mt-3 flex justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-[11px] font-semibold text-primary shadow-sm sm:text-xs">
                <span className="animate-bounce">👇</span> Pehle ye 3-minute
                video dekhein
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
                Start Learning Today <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="#modules"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary sm:w-auto sm:text-base"
              >
                See What&apos;s Inside <ArrowDown className="h-5 w-5" />
              </a>
            </div>

            <div className="mx-auto mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground sm:text-sm">
              {[
                "2-day full refund",
                "Lifetime access",
                "Made for Pakistan",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CircleCheck className="h-4 w-4 text-primary" /> {item}
                </span>
              ))}
            </div>

            <div className="mx-auto mt-4 grid max-w-3xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:mt-5">
              {[
                { value: "16", label: "Modules" },
                { value: "Self-Paced", label: "Phone or Laptop" },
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
                <CircleCheck className="h-3.5 w-3.5" /> 100% recorded, watch
                anytime
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold text-foreground">
                <Users className="h-3.5 w-3.5 text-primary" /> Lifetime
                WhatsApp community
              </span>
            </div>
          </div>
        </section>

        {/* 2. Community Proof */}
        <section className="px-4 pb-6 pt-4 sm:px-6 sm:pb-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-xl font-bold leading-tight text-foreground sm:text-2xl md:text-3xl">
              <span className="text-highlight">
                {SLOTS_FILLED_TEXT} AI creators.
              </span>{" "}
              <span className="whitespace-nowrap">One community.</span>
            </h2>

            <figure className="mt-6 overflow-hidden rounded-2xl border border-border bg-white shadow-lg ring-1 ring-black/5">
              <Image
                src="/proof/community.webp?v=2"
                alt="Our private community feed with pinned announcements, giveaway winners and student order posts"
                width={1000}
                height={1078}
                sizes="(min-width: 768px) 768px, 100vw"
                className="h-auto w-full"
              />
            </figure>

            <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/aivideostraining"
                className="gradient-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02] sm:w-auto"
              >
                Join Them – {SITE_CONFIG.pricePkrCode}{" "}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="#reviews"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary sm:w-auto"
              >
                See Student Results <ArrowDown className="h-5 w-5" />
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
              eyebrow="100% AI-Made"
              title="See what you'll be making"
              subtitle="No camera, no actors, no studio. Every clip below was created with AI. Tap any video to hear it."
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
              eyebrow="What's Included"
              title="Lessons, a community and a mentor"
              subtitle="Most courses hand you videos and disappear. Here you get the lessons, the people and the guidance to actually finish."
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
              eyebrow="The Difference"
              title="Figure it out alone, or follow a proven path"
            />

            <div className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
                <h3 className="font-display text-lg font-bold text-muted-foreground sm:text-xl">
                  The hard way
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
                  The {SITE_CONFIG.brandName} way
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
                  <Flame className="h-3.5 w-3.5" /> Launch price
                </div>

                <div className="mt-5 flex items-end gap-3">
                  <div className="whitespace-nowrap font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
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

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  The full bootcamp, a lifetime community and mentor guidance.
                  Pay once, keep it forever.
                </p>

                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between text-sm font-medium">
                    <span>
                      {SLOTS_FILLED_TEXT} of {SLOTS_TOTAL_TEXT} seats taken
                    </span>
                    <span className="text-muted-foreground">
                      Only {SLOTS_REMAINING} left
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
                  Join {SITE_CONFIG.brandName} Today{" "}
                  <ArrowRight className="h-5 w-5" />
                </Link>

                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <Lock className="h-3.5 w-3.5" /> One-time payment · No monthly
                  fees · 2-day full refund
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
              eyebrow="Proof, Not Promises"
              title="Real results from our last batch"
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
                  $194 from Facebook&apos;s Extra Bonus program, earned with
                  nothing but AI-made content.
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
                  2.8 million views on a single AI podcast clip, in a niche
                  that never goes out of style.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 6. 16-Module Curriculum */}
        <section id="modules" className="bg-secondary/40 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              eyebrow="The Curriculum"
              title="16 modules. Every one practical."
              subtitle="Tap any module to see exactly what you'll learn."
            />

            <div className="mt-10">
              <Accordion items={moduleAccordionItems} />
            </div>

            <div className="gradient-brand mt-8 overflow-hidden rounded-2xl p-[1.5px] shadow-glow">
              <div className="flex flex-col items-start justify-between gap-4 rounded-[14px] bg-white p-6 sm:flex-row sm:items-center">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-primary">
                    🎁 Free Bonus
                  </div>
                  <h4 className="mt-1 font-display text-xl font-bold">
                    Use Premium AI Tools Without Paying for Them
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Little-known methods to work with paid AI tools at zero
                    cost, so the course fee is your only investment.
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
              eyebrow="Student Reviews"
              title="Don't take our word for it"
              subtitle={`Real posts from inside the private ${SITE_CONFIG.brandName} community, where ${SLOTS_FILLED_TEXT} creators share their wins and progress.`}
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
                Start Your Story – {SITE_CONFIG.pricePkrCode}{" "}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/reviews"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Read Every Review
              </Link>
            </div>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Mentor support included · Updated for {SITE_CONFIG.copyrightYear}
            </p>
          </div>
        </section>

        {/* 8. Student quotes slider (real reviews) */}
        <TestimonialsCarousel />

        {/* 9. Outcomes + Dark Navy Bonus Box */}
        <section className="px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Skills You'll Walk Away With"
              title="8 services brands pay for, and you'll know how to make them"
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
                + Free bonuses with your seat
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
              eyebrow="Earning Potential"
              title="What brands pay for these skills"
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
            <p className="mt-6 text-center text-xs text-muted-foreground sm:text-sm">
              Typical market rates per project or per month. Your results
              depend on your practice and outreach.
            </p>
          </div>
        </section>

        {/* 11. 14-Day Roadmap */}
        <section className="px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Your 14-Day Game Plan"
              title="Zero se first paid order tak"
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
              eyebrow="Who This Is For"
              title="Sound like you? Then you belong here."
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
            <SectionHeading
              eyebrow="Questions? Answered."
              title="Read this before you join"
            />

            <div className="mt-10">
              <Accordion items={faqAccordionItems} />
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/faq"
                className="text-sm font-semibold text-primary hover:underline"
              >
                See all {FULL_FAQS.length} questions →
              </Link>
            </div>
          </div>
        </section>

        {/* 14. Urgency Navy Band */}
        <section className="bg-navy px-4 py-20 text-white sm:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <Clock className="mx-auto h-10 w-10 text-gold" />
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-5xl">
              While you think about it,{" "}
              <span className="text-gold">someone else</span> is landing
              your client.
            </h2>
            <Link
              href="/aivideostraining"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-navy shadow-lg transition-transform hover:scale-[1.03]"
            >
              Haan, Mujhe Seekhna Hai <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>

        {/* 15. Final Light Radial CTA */}
        <section className="relative overflow-hidden px-4 py-24 sm:px-6">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(1,17,65,0.10),transparent_60%)]" />
          <div className="mx-auto max-w-4xl text-center">
            <Zap className="mx-auto h-10 w-10 text-primary" />
            <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Aaj hi{" "}
              <span className="text-highlight whitespace-nowrap">
                shuru karein.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              One payment of {SITE_CONFIG.pricePkrFormatted}. Lifetime access.
              And if it&apos;s not for you, ask within 2 days for a full
              refund. No questions asked.
            </p>
            <Link
              href="/aivideostraining"
              className="gradient-brand mt-8 inline-flex items-center gap-2 rounded-full px-10 py-4 text-lg font-semibold text-white shadow-glow transition-transform hover:scale-[1.03]"
            >
              Claim My Seat <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
