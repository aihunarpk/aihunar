"use client";

import React, { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const VIDEOS = [
  { src: "/videos/story.mp4", label: "Story Video" },
  { src: "/videos/ugc-ad.mp4", label: "UGC Ad" },
  { src: "/videos/cartoon.mp4", label: "Animated / Cartoon Video" },
  { src: "/videos/motion-transfer.mp4", label: "Motion Transfer" },
  {
    src: "/videos/character-consistency.mp4",
    label: "Character Consistency",
  },
  { src: "/videos/object-transfer.mp4", label: "Object Transfer" },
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

export function MadeWithAiVideos() {
  const [activeSrc, setActiveSrc] = useState<string | null>(null);

  const handleToggle = (src: string) => (el: HTMLVideoElement) => {
    const turningOn = activeSrc !== src;
    document
      .querySelectorAll<HTMLVideoElement>("[data-made-with-ai] video")
      .forEach((v) => {
        v.muted = true;
      });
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
