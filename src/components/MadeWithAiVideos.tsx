"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/** Shown first in the grid, embedded from the AI Hunar YouTube channel. */
const YOUTUBE_SHORTS = [
  { youtubeId: "nihbUEAcYEo", label: "AI Skincare Ad" },
  { youtubeId: "lHFQvXgHuWw", label: "AI Fashion Ad" },
  { youtubeId: "dcJYaOVOXdk", label: "AI Funny Video" },
];

const VIDEOS = [
  { src: "/videos/motion-transfer.mp4", label: "Motion Transfer" },
  {
    src: "/videos/character-consistency.mp4",
    label: "Consistent Face",
  },
  { src: "/videos/object-transfer.mp4", label: "Product Swap" },
];

/** Card that autoplays muted and loops; a tap turns sound on (and mutes the others). */
function VideoCard({
  src,
  label,
  active,
  onToggle,
}: {
  src: string;
  label: string;
  active: boolean;
  onToggle: (el: HTMLVideoElement) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  return (
    <figure className="group relative overflow-hidden rounded-2xl border border-border bg-navy shadow-lg ring-1 ring-black/5">
      <button
        type="button"
        onClick={() => ref.current && onToggle(ref.current)}
        aria-label={`${active ? "Mute" : "Play sound for"} ${label}`}
        className="relative block aspect-[9/16] w-full cursor-pointer"
      >
        <video
          ref={ref}
          src={src}
          className="absolute inset-0 h-full w-full object-contain"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur">
          {active ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </span>
      </button>
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-8 text-left text-sm font-semibold italic text-white">
        {label}
      </figcaption>
    </figure>
  );
}

const YOUTUBE_ORIGIN = "https://www.youtube-nocookie.com";

/** Same behaviour as VideoCard, but the video is streamed from YouTube. */
function YouTubeCard({
  youtubeId,
  label,
  active,
  onToggle,
}: {
  youtubeId: string;
  label: string;
  active: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLIFrameElement>(null);

  const send = (func: string, args: unknown[] = []) =>
    ref.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args }),
      YOUTUBE_ORIGIN,
    );

  // Another card took over the sound.
  useEffect(() => {
    if (!active) send("mute");
  }, [active]);

  const handleClick = () => {
    if (!active) {
      send("seekTo", [0, true]);
      send("unMute");
      send("setVolume", [100]);
      send("playVideo");
    }
    onToggle();
  };

  return (
    <figure className="group relative overflow-hidden rounded-2xl border border-border bg-navy shadow-lg ring-1 ring-black/5">
      <div className="relative aspect-[9/16] w-full">
        <iframe
          ref={ref}
          className="pointer-events-none absolute inset-0 h-full w-full"
          src={`${YOUTUBE_ORIGIN}/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&playsinline=1&rel=0&enablejsapi=1`}
          title={label}
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
          tabIndex={-1}
        />
        <button
          type="button"
          onClick={handleClick}
          aria-label={`${active ? "Mute" : "Play sound for"} ${label}`}
          className="absolute inset-0 z-10 cursor-pointer"
        >
          <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur">
            {active ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </span>
        </button>
      </div>
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-8 text-left text-sm font-semibold italic text-white">
        {label}
      </figcaption>
    </figure>
  );
}

export function MadeWithAiVideos() {
  const [activeSrc, setActiveSrc] = useState<string | null>(null);

  const muteAll = () =>
    document
      .querySelectorAll<HTMLVideoElement>("[data-made-with-ai] video")
      .forEach((v) => {
        v.muted = true;
      });

  const handleToggle = (src: string) => (el: HTMLVideoElement) => {
    const turningOn = activeSrc !== src;
    muteAll();
    if (turningOn) {
      el.muted = false;
      el.currentTime = 0;
      void el.play();
    }
    setActiveSrc(turningOn ? src : null);
  };

  return (
    <div
      data-made-with-ai
      className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3"
    >
      {YOUTUBE_SHORTS.map((y) => (
        <YouTubeCard
          key={y.youtubeId}
          youtubeId={y.youtubeId}
          label={y.label}
          active={activeSrc === y.youtubeId}
          onToggle={() => {
            muteAll();
            setActiveSrc((cur) => (cur === y.youtubeId ? null : y.youtubeId));
          }}
        />
      ))}
      {VIDEOS.map((v) => (
        <VideoCard
          key={v.src}
          src={v.src}
          label={v.label}
          active={activeSrc === v.src}
          onToggle={handleToggle(v.src)}
        />
      ))}
    </div>
  );
}
