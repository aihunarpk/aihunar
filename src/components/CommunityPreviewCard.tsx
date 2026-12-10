import React from "react";
import { CheckCircle2, Flame, MessageSquare, PlayCircle, Users } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG, SLOTS_FILLED_TEXT } from "@/lib/site-config";

/** Original UI preview card representing the AI Hunar community & LMS workspace. */
export function CommunityPreviewCard() {
  const threads = [
    {
      initials: "HR",
      author: "Hafiz Ramzan",
      badge: "Student Win",
      title: "Shipped my first AI skincare commercial using Module 06!",
      replies: "24 replies",
      likes: "68",
    },
    {
      initials: "HA",
      author: "Hasaan Ajmal",
      badge: "Client Work",
      title: "Client loved the first reel and booked a 4-video retainer today",
      replies: "19 replies",
      likes: "54",
    },
    {
      initials: "BB",
      author: "Bushra Bano",
      badge: "International",
      title: "First international order closed after Module 03 — Wise payout guide worked!",
      replies: "31 replies",
      likes: "92",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white text-left shadow-glow sm:rounded-3xl">
      {/* Top Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary/50 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <BrandLogo className="h-7 w-7" />
          <div>
            <div className="font-display text-xs font-bold text-foreground sm:text-sm">
              {SITE_CONFIG.bootcampName} Hub
            </div>
            <div className="text-[10px] text-muted-foreground">
              Classroom · Community · Weekly Q&amp;A
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700">
            <Users className="h-3.5 w-3.5" /> {SLOTS_FILLED_TEXT} Members
          </span>
          <span className="hidden items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-primary sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> 53 Online
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="grid gap-4 p-4 sm:grid-cols-3 sm:p-6">
        <div className="space-y-2 rounded-xl border border-border bg-background/70 p-3.5 sm:col-span-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Classroom Progress
          </div>
          {[
            "01 · Foundations",
            "04 · AI Image Pro",
            "06 · Video & Lip-Sync",
            "09 · Client Outreach",
          ].map((mod) => (
            <div
              key={mod}
              className="flex items-center justify-between rounded-lg bg-white px-2.5 py-2 text-xs font-medium text-foreground shadow-xs"
            >
              <span className="truncate">{mod}</span>
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" />
            </div>
          ))}
        </div>

        <div className="space-y-2.5 sm:col-span-2">
          {threads.map((t) => (
            <div
              key={t.author}
              className="rounded-xl border border-border/80 bg-white p-3 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="gradient-brand flex h-7 w-7 items-center justify-center rounded-full font-display text-[11px] font-bold text-white">
                    {t.initials}
                  </div>
                  <span className="text-xs font-bold text-foreground">
                    {t.author}
                  </span>
                </div>
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-primary">
                  {t.badge}
                </span>
              </div>
              <p className="mt-1.5 text-xs font-medium text-foreground/90 sm:text-sm">
                {t.title}
              </p>
              <div className="mt-2 flex items-center gap-4 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Flame className="h-3 w-3 text-orange-500" /> {t.likes}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MessageSquare className="h-3 w-3" /> {t.replies}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Compact LMS dashboard mockup shown inside the /enroll FAQ lightbox. */
export function LmsDashboardMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white text-left shadow-sm">
      <div className="flex items-center justify-between border-b border-border bg-navy px-3.5 py-2 text-white">
        <div className="flex items-center gap-2">
          <BrandLogo className="h-5 w-5" />
          <span className="font-display text-xs font-bold">
            {SITE_CONFIG.brandName} LMS Portal
          </span>
        </div>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white">
          10 Modules Unlocked
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {[
          "Module 01: Setup",
          "Module 02: AI Logic",
          "Module 03: Prompts",
          "Module 04: Imagery",
          "Module 05: Voice",
          "Module 06: Video Ads",
        ].map((item) => (
          <div
            key={item}
            className="rounded-lg border border-border bg-background p-2"
          >
            <PlayCircle className="h-4 w-4 text-primary" />
            <div className="mt-1 truncate text-[10px] font-semibold text-foreground">
              {item}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
