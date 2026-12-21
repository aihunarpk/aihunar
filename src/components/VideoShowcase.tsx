"use client";

import React, { useState } from "react";
import { Play, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/lib/site-config";

interface VideoShowcaseProps {
  youtubeId: string;
  title: string;
  badgeText?: string;
}

/** 16:9 interactive video player facade that loads YouTube embed on click. */
export function VideoShowcase({
  youtubeId,
  title,
  badgeText = "3-Minute Intro",
}: VideoShowcaseProps) {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(
    `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`,
  );

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title}`}
      className="group relative flex aspect-video w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-navy text-white"
    >
      {/* YouTube thumbnail as the cover image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumb}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
        onLoad={(e) => {
          // YouTube serves a tiny placeholder when no HD thumbnail exists
          if (e.currentTarget.naturalWidth <= 120 && !thumb.includes("hqdefault")) {
            setThumb(`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`);
          }
        }}
        onError={() => {
          if (!thumb.includes("hqdefault")) {
            setThumb(`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`);
          }
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/30" />

      {/* Top Overlay Bar */}
      <div className="absolute left-4 right-4 top-4 z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-left">
          <BrandLogo className="h-8 w-8" />
          <div>
            <div className="font-display text-xs font-bold text-white sm:text-sm">
              {title}
            </div>
            <div className="text-[10px] text-white/65">
              {SITE_CONFIG.brandName}
            </div>
          </div>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90 backdrop-blur sm:inline-flex">
          <Sparkles className="h-3 w-3 text-gold" />
          {badgeText}
        </span>
      </div>

      {/* Center Play Button */}
      <div className="relative z-10 flex h-14 w-20 items-center justify-center rounded-2xl bg-[#FF0000] text-white shadow-xl transition-transform duration-200 group-hover:scale-110 sm:h-16 sm:w-24">
        <Play className="ml-1 h-7 w-7 fill-current sm:h-9 sm:w-9" />
      </div>
    </button>
  );
}
