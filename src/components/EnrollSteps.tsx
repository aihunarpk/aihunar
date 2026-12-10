"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Landmark,
  MessageCircle,
  Smartphone,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const methods = SITE_CONFIG.paymentMethods;
const wallets = methods.filter(
  (m) => m.id === "easypaisa" || m.id === "jazzcash",
);
const bank = methods.find((m) => m.id === "allied-bank");
const noSpaces = (v: string) => v.replace(/\s/g, "");

const STEPS = [
  <>
    Pay <strong className="text-foreground">{SITE_CONFIG.pricePkrCode}</strong>{" "}
    through JazzCash, EasyPaisa or any bank app. Account details are right
    here.
  </>,
  <>
    Open the{" "}
    <Link href="/enroll" className="font-semibold text-primary underline">
      Enroll page
    </Link>
    , add your name and email, and upload your payment screenshot. It takes
    about 2 minutes.
  </>,
  <>
    Check your email for the Google Drive link to all 10 recorded modules, and
    get your invite to the WhatsApp community.
  </>,
];

function CopyButton({
  value,
  label = "Copy",
  className = "bg-white text-navy",
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-transform hover:scale-105 ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      {copied ? "Copied" : label}
    </button>
  );
}

function CardHeader({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
        {icon}
      </div>
      <div>
        <div className="font-display text-lg font-bold">{title}</div>
        <div className="text-sm text-white/70">{subtitle}</div>
      </div>
    </div>
  );
}

function CopyLine({
  label,
  value,
  copyValue,
}: {
  label: string;
  value: string;
  copyValue?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3">
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
          {label}
        </div>
        <div className="break-all font-mono text-[15px] font-bold tracking-wide text-white sm:text-base">
          {value}
        </div>
      </div>
      <CopyButton value={copyValue ?? value} />
    </div>
  );
}

/** "Enroll in 3 simple steps" block: price, steps and bank details with copy buttons. */
export function EnrollSteps() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="text-center">
        <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
          Get access in 3 quick steps
        </h2>
        <div className="mt-4 inline-flex items-baseline gap-2 rounded-full bg-primary/10 px-5 py-2">
          <span className="font-display text-2xl font-extrabold text-primary sm:text-3xl">
            {SITE_CONFIG.pricePkrCode}
          </span>
          <span className="text-sm font-medium text-muted-foreground">
            one-time payment
          </span>
        </div>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:items-start">
        <ol className="space-y-3">
          {STEPS.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5"
            >
              <span className="gradient-brand flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-base font-bold text-white">
                {i + 1}
              </span>
              <p className="pt-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {step}
              </p>
            </li>
          ))}
        </ol>

        <div className="space-y-4">
          {wallets.length > 0 && (
            <div className="rounded-2xl bg-navy p-5 text-white shadow-glow sm:p-6">
              <CardHeader
                icon={<Smartphone className="h-6 w-6" />}
                title={wallets.map((w) => w.label).join(" / ")}
                subtitle={`Mobile wallet · Account title ${wallets[0].title}`}
              />
              <div className="mt-5 space-y-2.5">
                {wallets.map((w) => (
                  <CopyLine
                    key={w.id}
                    label={`${w.label} number`}
                    value={w.number}
                    copyValue={noSpaces(w.number)}
                  />
                ))}
              </div>
            </div>
          )}

          {bank && (
            <div className="rounded-2xl bg-navy p-5 text-white shadow-glow sm:p-6">
              <CardHeader
                icon={<Landmark className="h-6 w-6" />}
                title={bank.label}
                subtitle={bank.subtitle}
              />
              <div className="mt-5 space-y-2.5">
                <CopyLine label="Account Title" value={bank.title} />
                <CopyLine
                  label={bank.fieldLabel}
                  value={bank.number}
                  copyValue={noSpaces(bank.number)}
                />
                {bank.extraLabel && bank.extraNumber && (
                  <CopyLine label={bank.extraLabel} value={bank.extraNumber} />
                )}
              </div>
              <p className="mt-3 text-xs text-white/65">
                Works from any Pakistani bank app. Use either the IBAN or
                the account number.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm font-medium text-muted-foreground sm:text-base">
          Payment ho gayi? Bas form bharein aur screenshot upload karein.
        </p>
        <Link
          href="/enroll"
          className="gradient-brand mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02] sm:w-auto"
        >
          Submit My Payment Proof <ArrowRight className="h-5 w-5" />
        </Link>

        <div className="mx-auto mt-6 flex max-w-xl flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-white px-4 py-4 sm:flex-row sm:gap-4">
          <span className="text-sm text-muted-foreground">
            Pay karne se pehle koi sawal? WhatsApp par poochein:{" "}
            <strong className="text-foreground">
              {SITE_CONFIG.whatsappDisplayPhone}
            </strong>
          </span>
          <div className="flex gap-2">
            <CopyButton
              value={noSpaces(SITE_CONFIG.whatsappDisplayPhone)}
              label="Copy number"
              className="border border-border bg-secondary text-foreground"
            />
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsappSupportNumber}?text=${encodeURIComponent(
                "Assalam o Alaikum, mujhe AI Video course ke baare mein poochna hai",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" /> Open WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
