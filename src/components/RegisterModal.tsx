"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, CircleCheck, Lock, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

interface RegisterModalProps {
  lessonTitle: string;
  onClose: () => void;
}

const INCLUDED = [
  `All ${SITE_CONFIG.moduleCount} modules, ${SITE_CONFIG.courseDuration.toLowerCase()} of video`,
  "Practice tasks and assignments",
  "Lifetime WhatsApp community and mentor guidance",
];

/** Popup shown when a visitor clicks a locked lesson in the classroom preview. */
export function RegisterModal({ lessonTitle, onClose }: RegisterModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // showModal() gives focus trapping, Escape to close and focus return for free.
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="register-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-0 text-[#202124] shadow-2xl backdrop:bg-black/60"
    >
      <div className="relative p-6 text-center sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#5f6368] transition-colors hover:bg-[#f1f0ed]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="gradient-brand mx-auto flex h-14 w-14 items-center justify-center rounded-full text-white">
          <Lock className="h-6 w-6" />
        </div>
        <h2
          id="register-modal-title"
          className="mt-4 text-balance font-display text-xl font-bold leading-snug sm:text-2xl"
        >
          Register to access this course
        </h2>
        <p className="mt-2 text-balance text-sm leading-relaxed text-[#5f6368]">
          “{lessonTitle}” is open to {SITE_CONFIG.bootcampName} students only.
        </p>

        <ul className="mt-5 space-y-2.5 text-left text-sm">
          {INCLUDED.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-baseline justify-center gap-2.5">
          <span className="font-display text-3xl font-extrabold">
            {SITE_CONFIG.pricePkrFormatted}
          </span>
          <span className="text-base text-[#5f6368] line-through">
            {SITE_CONFIG.originalPricePkrFormatted}
          </span>
        </div>

        <Link
          href="/enroll"
          autoFocus
          onClick={onClose}
          className="gradient-brand mt-4 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold text-white transition-transform hover:scale-[1.02]"
        >
          Register Now <ArrowRight className="h-5 w-5" />
        </Link>
        <a
          href={`https://wa.me/${SITE_CONFIG.whatsappSupportNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block py-1.5 text-sm font-medium text-[#5f6368] underline-offset-2 hover:underline"
        >
          Questions? Ask us on WhatsApp
        </a>
      </div>
    </dialog>
  );
}
