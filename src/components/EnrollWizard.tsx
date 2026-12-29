"use client";

import React, { useEffect, useState } from "react";
import { BOOTCAMP_CONTENT, trackPixel } from "@/lib/meta-pixel";
import { createClient } from "@supabase/supabase-js";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  FileCheck2,
  ImageIcon,
  LoaderCircle,
  Lock,
  MessageCircle,
  Upload,
  User,
  Wallet,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

type StepNumber = 1 | 2 | 3;

interface LeadData {
  name: string;
  email: string;
  whatsapp: string;
}

const STEP_LABELS: Record<StepNumber, string> = {
  1: "Your Details",
  2: "Send Payment",
  3: "Upload Proof",
};

function buildWhatsappUrl(email: string, accountName: string): string {
  const message = `I have sent my payment and uploaded the screenshot.\n\nPlease verify my payment and send the course link and WhatsApp community invite to my email.\n\nEmail: ${email}\nPayment account name: ${accountName}`;
  return `https://api.whatsapp.com/send?phone=${SITE_CONFIG.whatsappVerifyPhone}&text=${encodeURIComponent(
    message
  )}`;
}

/** 3-step manual payment enrollment card matching the observed macOS-window wizard. */
export function EnrollWizard() {
  const [step, setStep] = useState<StepNumber>(1);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [uploadToken, setUploadToken] = useState<string>("");
  const [leadData, setLeadData] = useState<LeadData>({
    name: "",
    email: "",
    whatsapp: "",
  });

  useEffect(() => {
    trackPixel("InitiateCheckout", {
      ...BOOTCAMP_CONTENT,
      value: SITE_CONFIG.pricePkr,
      currency: "PKR",
      num_items: 1,
    });
  }, []);

  return (
    <aside>
      <div className="overflow-hidden rounded-2xl border border-primary/40 bg-card shadow-glow">
        {/* macOS-style title bar */}
        <div className="flex items-center justify-between border-b border-border bg-secondary/60 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-gold" />
            <span className="h-2.5 w-2.5 rounded-full bg-navy/40" />
          </div>
          <div className="text-xs font-medium text-foreground/70">
            Enroll · Step {step} of 3
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            Live
          </div>
        </div>

        <div className="p-4 sm:p-6">
          <StepIndicator step={step} />

          {step === 1 && (
            <StepOneDetails
              initial={leadData}
              onDone={(id, data, token) => {
                setLeadId(id);
                setLeadData(data);
                setUploadToken(token);
                trackPixel(
                  "Lead",
                  { ...BOOTCAMP_CONTENT, value: SITE_CONFIG.pricePkr, currency: "PKR" },
                  `lead-${id}`
                );
                setStep(2);
              }}
            />
          )}

          {step === 2 && (
            <StepTwoPayment
              onContinue={() => {
                trackPixel("AddPaymentInfo", {
                  ...BOOTCAMP_CONTENT,
                  value: SITE_CONFIG.pricePkr,
                  currency: "PKR",
                });
                setStep(3);
              }}
              onBack={() => setStep(1)}
            />
          )}

          {step === 3 && leadId && (
            <StepThreeUpload
              leadId={leadId}
              uploadToken={uploadToken}
              leadEmail={leadData.email}
              leadName={leadData.name}
              onBack={() => setStep(2)}
            />
          )}
        </div>
      </div>
    </aside>
  );
}

function StepIndicator({ step }: { step: StepNumber }) {
  const steps: StepNumber[] = [1, 2, 3];
  return (
    <div className="mb-4 flex items-center gap-1.5 sm:mb-5 sm:gap-2">
      {steps.map((s, idx) => {
        const isCurrent = s === step;
        const isDone = s < step;
        return (
          <div key={s} className="flex flex-1 items-center gap-1.5 sm:gap-2">
            <div
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold sm:h-8 sm:w-8 sm:text-sm ${
                isDone
                  ? "gradient-brand text-white"
                  : isCurrent
                    ? "gradient-brand text-white shadow-glow"
                    : "bg-secondary text-muted-foreground"
              }`}
            >
              {isDone ? <Check className="h-4 w-4" /> : s}
            </div>
            <div className="min-w-0 flex-1">
              <div
                className={`truncate text-[10px] font-semibold uppercase tracking-wider sm:text-xs ${
                  isCurrent || isDone
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {STEP_LABELS[s]}
              </div>
              {idx < steps.length - 1 && (
                <div className="mt-1 hidden h-px w-full bg-border sm:block" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function StepOneDetails({
  initial,
  onDone,
}: {
  initial: LeadData;
  onDone: (id: string, data: LeadData, token: string) => void;
}) {
  const [name, setName] = useState(initial.name);
  const [email, setEmail] = useState(initial.email);
  const [whatsapp, setWhatsapp] = useState(initial.whatsapp);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedWhatsapp = whatsapp.trim();

    if (!trimmedName || trimmedName.length > 100) {
      return setError("Please enter your full name.");
    }
    if (!/^\S+@\S+\.\S+$/.test(trimmedEmail) || trimmedEmail.length > 255) {
      return setError("Please enter a valid email address.");
    }
    if (!/^[+\d\s-]{7,20}$/.test(trimmedWhatsapp)) {
      return setError("Please enter a valid WhatsApp number.");
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enroll/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          whatsapp: trimmedWhatsapp,
        }),
      });
      const json = (await res.json()) as {
        id?: string;
        uploadToken?: string;
        error?: string;
      };
      if (!res.ok || !json.id || !json.uploadToken) {
        throw new Error(json.error ?? "Something went wrong. Please try again.");
      }

      onDone(
        json.id,
        { name: trimmedName, email: trimmedEmail, whatsapp: trimmedWhatsapp },
        json.uploadToken
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
        <User className="h-3.5 w-3.5" /> Step 1 of 3
      </div>

      <h2 className="text-gradient mt-2 font-display text-xl font-extrabold leading-tight sm:mt-3 sm:text-3xl">
        Claim Your Seat.
      </h2>
      <p className="mt-1.5 text-sm font-semibold text-primary sm:mt-2">
        Lock in {SITE_CONFIG.pricePkrCode} before it goes up to{" "}
        {SITE_CONFIG.nextPricePkrFormatted}
      </p>

      <div className="mt-4 space-y-3 sm:mt-5">
        <FieldLabel label="Full Name">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            placeholder="e.g. Ali Khan"
            required
            className="w-full rounded-lg border border-border bg-background/60 px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-primary sm:py-2.5"
          />
        </FieldLabel>

        <FieldLabel label="Email">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength={255}
            placeholder="you@example.com"
            required
            className="w-full rounded-lg border border-border bg-background/60 px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-primary sm:py-2.5"
          />
        </FieldLabel>

        <FieldLabel label="WhatsApp Number">
          <input
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            maxLength={20}
            placeholder="03XXXXXXXXX"
            required
            className="w-full rounded-lg border border-border bg-background/60 px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-primary sm:py-2.5"
          />
        </FieldLabel>
      </div>

      {error && <p className="mt-3 text-xs font-medium text-destructive">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="gradient-brand mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 sm:py-3.5"
      >
        {submitting ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" /> Saving…
          </>
        ) : (
          <>
            Next: Payment Details <ArrowRight className="h-5 w-5" />
          </>
        )}
      </button>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <Lock className="h-3.5 w-3.5" /> We keep your details private and use
        them only to send your course access.
      </p>
    </form>
  );
}

function StepTwoPayment({
  onContinue,
  onBack,
}: {
  onContinue: () => void;
  onBack: () => void;
}) {
  const [selectedId, setSelectedId] = useState<string>(
    SITE_CONFIG.paymentMethods[0].id
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const method =
    SITE_CONFIG.paymentMethods.find((m) => m.id === selectedId) ??
    SITE_CONFIG.paymentMethods[0];

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  return (
    <div>
      <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
        <Wallet className="h-3.5 w-3.5" /> Step 2 of 3
      </div>

      <h2 className="text-gradient mt-3 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
        Make Your Payment.
      </h2>
      <p className="mt-2 flex items-start gap-1.5 text-sm text-muted-foreground">
        <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span>
          Transfer{" "}
          <span className="font-semibold text-foreground">
            exactly {SITE_CONFIG.pricePkrFormatted}
          </span>{" "}
          to the account below.
        </span>
      </p>

      {/* Method Selector Tabs */}
      <div
        className={
          SITE_CONFIG.paymentMethods.length > 1
            ? "mt-4 flex flex-wrap items-center gap-2"
            : "hidden"
        }
      >
        {SITE_CONFIG.paymentMethods.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelectedId(m.id)}
            aria-pressed={m.id === selectedId}
            className={
              m.id === selectedId
                ? "gradient-brand inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white shadow-glow"
                : "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary"
            }
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Account Detail Rows */}
      <div className="mt-4 rounded-xl border border-border bg-background/60 px-4">
        <div className="flex items-center justify-between gap-3 border-b border-border/60 py-3">
          <div className="min-w-0">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Method
            </div>
            <div className="font-display text-sm font-semibold text-foreground sm:text-base">
              {method.label}
            </div>
            <div className="text-xs text-muted-foreground">
              {method.subtitle}
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold text-emerald-600">
            <Check className="h-3 w-3" /> Verified
          </span>
        </div>

        <CopyRow
          label="Account Title"
          value={method.title}
          copyKey="title"
          copiedKey={copiedKey}
          onCopy={handleCopy}
        />

        <CopyRow
          label={method.fieldLabel}
          value={method.number}
          copyKey="acc"
          copiedKey={copiedKey}
          onCopy={handleCopy}
          copyValue={method.number.replace(/\s/g, "")}
        />

        {method.extraLabel && method.extraNumber && (
          <CopyRow
            label={method.extraLabel}
            value={method.extraNumber}
            copyKey="accno"
            copiedKey={copiedKey}
            onCopy={handleCopy}
          />
        )}

        <div className="flex items-center justify-between gap-3 py-3">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Amount
            </div>
            <div className="font-display text-sm font-semibold text-foreground sm:text-base">
              {SITE_CONFIG.pricePkrFormatted}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-border/70 bg-secondary/40 p-3 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">Method:</span>{" "}
        {method.hint}.
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="gradient-brand mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
      >
        Payment Done, Next Step <ArrowRight className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={onBack}
        className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-secondary px-6 py-2.5 text-xs font-medium text-foreground/80 transition-colors hover:bg-background"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back
      </button>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <Lock className="h-3.5 w-3.5" /> One-time payment · Lifetime access ·
        2-day full refund
      </p>
    </div>
  );
}

export function StepThreeUpload({
  leadId,
  uploadToken,
  leadEmail,
  leadName,
  onBack,
  onComplete,
}: {
  leadId: string;
  uploadToken: string;
  leadEmail: string;
  leadName: string;
  onBack: () => void;
  onComplete?: () => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [detectedSender, setDetectedSender] = useState("");
  const [manualSender, setManualSender] = useState("");
  const [detectedAmount, setDetectedAmount] = useState<number | null>(null);
  const [verifyToken, setVerifyToken] = useState<string | null>(null);
  const [showManualFallback, setShowManualFallback] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [modalOpen, setModalOpen] = useState(true);

  const handleFileChange = async (selected: File | null) => {
    setError(null);
    setVerifyError(null);
    setVerified(false);
    setDetectedSender("");
    setManualSender("");
    setDetectedAmount(null);
    setVerifyToken(null);

    if (!selected) {
      setFile(null);
      setPreviewUrl(null);
      return;
    }

    if (selected.type !== "image/png" && selected.type !== "image/jpeg") {
      return setError("Please upload a PNG or JPG image.");
    }
    if (selected.size > 5 * 1024 * 1024) {
      return setError("Image must be under 5MB.");
    }

    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setVerifying(true);

    try {
      const res = await fetch("/api/enroll/verify-receipt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contentType: selected.type,
          fileSize: selected.size,
        }),
      });
      const json = (await res.json()) as {
        valid?: boolean;
        verifyToken?: string;
        senderName?: string | null;
        amount?: number | null;
        reason?: string;
      };

      if (json.senderName) setDetectedSender(json.senderName);
      if (json.amount) setDetectedAmount(json.amount);

      if (json.valid && json.verifyToken) {
        setVerifyToken(json.verifyToken);
        setVerified(true);
      } else {
        setShowManualFallback(true);
        setVerifyError(
          `This screenshot could not be auto-verified. Please upload the original receipt from EasyPaisa, JazzCash or your bank app.${
            json.reason ? ` (${json.reason})` : ""
          }`
        );
      }
    } catch (err) {
      setShowManualFallback(true);
      setVerifyError(
        err instanceof Error
          ? err.message
          : "Could not verify the screenshot. Please try again."
      );
    } finally {
      setVerifying(false);
    }
  };

  const effectiveSender = detectedSender.trim() || manualSender.trim();
  const canSubmit = !!file && verified && !verifying && !!effectiveSender;

  const handleFinalSubmit = async () => {
    if (!file || !verified || !verifyToken) {
      return setError("Please attach a verified payment screenshot.");
    }

    setSubmitting(true);
    setError(null);
    try {
      const uploadUrlResponse = await fetch("/api/enroll/upload-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId,
          uploadToken,
          fileName: file.name,
          contentType: file.type,
          fileSize: file.size,
        }),
      });
      const uploadInfo = (await uploadUrlResponse.json()) as {
        path?: string;
        token?: string;
        error?: string;
      };
      if (!uploadUrlResponse.ok || !uploadInfo.path || !uploadInfo.token) {
        throw new Error(uploadInfo.error ?? "Could not prepare receipt upload.");
      }

      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error("Receipt uploads are not configured.");
      }

      const supabase = createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      });
      const { error: uploadError } = await supabase.storage
        .from("payment-receipts")
        .uploadToSignedUrl(uploadInfo.path, uploadInfo.token, file, {
          contentType: file.type,
        });
      if (uploadError) {
        throw new Error("Receipt image upload failed. Please try again.");
      }

      const res = await fetch("/api/enroll/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId,
          uploadToken,
          fileName: file.name,
          contentType: file.type,
          storagePath: uploadInfo.path,
          senderName: effectiveSender,
          amount: detectedAmount ?? SITE_CONFIG.pricePkr,
          verifyToken,
        }),
      });

      if (!res.ok) {
        const responseBody = (await res.json()) as { error?: string };
        throw new Error(responseBody.error ?? "Upload failed. Please try again.");
      }
      trackPixel(
        "Purchase",
        { ...BOOTCAMP_CONTENT, value: SITE_CONFIG.pricePkr, currency: "PKR", num_items: 1 },
        `purchase-${leadId}`
      );
      trackPixel(
        "CompleteRegistration",
        {
          ...BOOTCAMP_CONTENT,
          value: SITE_CONFIG.pricePkr,
          currency: "PKR",
          status: "slot_booked",
        },
        `registration-${leadId}`
      );
      setCompleted(true);
      onComplete?.();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Upload failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsappUrl(leadEmail, effectiveSender || leadName);

  if (completed) {
    return (
      <div className="text-center">
        <div className="gradient-brand mx-auto grid h-14 w-14 place-items-center rounded-full text-white shadow-glow">
          <Check className="h-7 w-7" />
        </div>
        <h2 className="text-gradient mt-4 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
          Mubarak ho, You&apos;re In!
        </h2>
        <p className="mt-4 text-sm font-semibold text-foreground">
          One last step: message us on WhatsApp at{" "}
          <span className="select-all font-bold">
            {SITE_CONFIG.whatsappDisplayPhone}
          </span>{" "}
          with your email so we can send your course link and community invite.
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="gradient-brand mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02]"
        >
          <MessageCircle className="h-4 w-4" /> Message us on WhatsApp
        </a>

        {modalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="relative w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative bg-gradient-to-r from-[#011141] to-[#0d2266] px-5 py-4 pr-14">
                <h2 className="text-base font-bold leading-snug text-white">
                  One Last Step
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close"
                  className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/25 text-white backdrop-blur transition hover:bg-white/40"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-4 px-5 py-5 text-center">
                <p className="text-sm leading-relaxed text-gray-700">
                  Tap below to WhatsApp us at{" "}
                  <span className="select-all font-semibold">
                    {SITE_CONFIG.whatsappDisplayPhone}
                  </span>{" "}
                  with your email and screenshot. We&apos;ll send your Google
                  Drive course link and community invite.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gradient-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="h-4 w-4" /> Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
        <Upload className="h-3.5 w-3.5" /> Step 3 of 3
      </div>

      <h2 className="text-gradient mt-3 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
        Upload Your Screenshot.
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Add a clear screenshot of your {SITE_CONFIG.pricePkrFormatted}{" "}
        payment (PNG or JPG, up to 5MB).
      </p>

      <label className="mt-5 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-background/60 px-4 py-6 text-center transition-colors hover:border-primary/60">
        {previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={previewUrl}
            alt="Payment receipt preview"
            className="max-h-48 rounded-lg object-contain"
          />
        ) : (
          <>
            <ImageIcon className="h-8 w-8 text-muted-foreground" />
            <div className="text-sm font-medium text-foreground">
              Tap to choose an image
            </div>
            <div className="text-xs text-muted-foreground">
              PNG or JPG · up to 5MB
            </div>
          </>
        )}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
        />
      </label>

      {file && (
        <div className="mt-2 truncate text-xs text-muted-foreground">
          Selected: <span className="text-foreground">{file.name}</span>
        </div>
      )}

      {verifying && (
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-medium text-foreground/80">
          <LoaderCircle className="h-4 w-4 animate-spin" /> Verifying payment
          screenshot…
        </div>
      )}

      {verified && !verifying && (
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-600">
          <Check className="h-4 w-4" /> Payment screenshot verified
        </div>
      )}

      {verified && !verifying && !detectedSender.trim() && (
        <div className="mt-3 rounded-lg border border-primary/40 bg-primary/5 px-3 py-3">
          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Payment Account Name
          </span>
          <input
            type="text"
            value={manualSender}
            onChange={(e) => setManualSender(e.target.value)}
            maxLength={120}
            placeholder="e.g. Ali Khan"
            className="w-full rounded-lg border border-border bg-background/60 px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-primary"
          />
          <p className="mt-1.5 text-xs text-muted-foreground">
            Type the sender name shown on your receipt so we can match your
            payment faster.
          </p>
        </div>
      )}

      {verifyError && !verifying && (
        <div className="mt-3 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive">
          {verifyError}
        </div>
      )}

      {showManualFallback && !verified && !verifying && (
        <a
          href={`https://api.whatsapp.com/send?phone=${SITE_CONFIG.whatsappVerifyPhone}&text=${encodeURIComponent(
            "I am uploading my payment screenshot on the AI Hunar website and need manual verification."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/50 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-600 transition-colors hover:bg-emerald-500/20"
        >
          <MessageCircle className="h-4 w-4" /> Screenshot not working? Verify
          on WhatsApp
        </a>
      )}

      {error && <p className="mt-3 text-xs font-medium text-destructive">{error}</p>}

      <button
        type="button"
        onClick={handleFinalSubmit}
        disabled={submitting || !canSubmit}
        className="gradient-brand mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
      >
        {submitting ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" /> Uploading…
          </>
        ) : (
          <>
            <Upload className="h-4 w-4" /> Submit Payment Proof
          </>
        )}
      </button>

      <button
        type="button"
        onClick={onBack}
        className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-secondary px-6 py-2.5 text-xs font-medium text-foreground/80 transition-colors hover:bg-background"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back
      </button>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <Lock className="h-3.5 w-3.5" /> Your screenshot is stored securely and
        only used to verify your payment.
      </p>
    </div>
  );
}

function FieldLabel({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

function CopyRow({
  label,
  value,
  copyKey,
  copiedKey,
  onCopy,
  copyValue,
}: {
  label: string;
  value: string;
  copyValue?: string;
  copyKey: string;
  copiedKey: string | null;
  onCopy: (key: string, val: string) => void;
}) {
  const isCopied = copiedKey === copyKey;
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border/60 py-3 last:border-b-0">
      <div className="min-w-0">
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="truncate font-display text-sm font-semibold text-foreground sm:text-base">
          {value}
        </div>
      </div>
      <button
        type="button"
        onClick={() => onCopy(copyKey, copyValue ?? value)}
        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:bg-background"
      >
        {isCopied ? (
          <Check className="h-3.5 w-3.5 text-primary" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
        {isCopied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
