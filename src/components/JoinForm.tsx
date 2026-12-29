"use client";

import dynamic from "next/dynamic";
import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  CreditCard,
  Infinity as InfinityIcon,
  LoaderCircle,
  Lock,
  MessageCircle,
  MonitorPlay,
  ShieldCheck,
  Smartphone,
  Star,
  Users,
} from "lucide-react";
import { BOOTCAMP_CONTENT, trackPixel } from "@/lib/meta-pixel";
import { SITE_CONFIG } from "@/lib/site-config";

// Only loaded when someone reaches the last step, so the home page stays light.
const StepThreeUpload = dynamic(
  () => import("@/components/EnrollWizard").then((m) => m.StepThreeUpload),
  { loading: () => <LoaderCircle className="mx-auto h-6 w-6 animate-spin" /> }
);

type StepNumber = 1 | 2 | 3;

interface Details {
  name: string;
  whatsapp: string;
  email: string;
}

interface SavedJoin {
  step: StepNumber;
  leadId: string;
  uploadToken: string;
  details: Details;
}

const STEP_LABELS = ["Your details", "Payment", "Screenshot"] as const;
const STORAGE_KEY = "aih-join";
const EMPTY: Details = { name: "", whatsapp: "", email: "" };

const easypaisa =
  SITE_CONFIG.paymentMethods.find((m) => m.id === "easypaisa") ??
  SITE_CONFIG.paymentMethods[0];
const cardUrl: string = SITE_CONFIG.cardCheckoutUrl;

const CHECKOUT = {
  ...BOOTCAMP_CONTENT,
  value: SITE_CONFIG.pricePkr,
  currency: "PKR",
  form_name: "home_join",
};

// Phones often reload the tab after a trip to the EasyPaisa app, so progress is
// kept for this tab only. Storage can be blocked, hence the try/catch.
function readSaved(): SavedJoin | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedJoin) : null;
  } catch {
    return null;
  }
}

function writeSaved(value: SavedJoin) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // The form still works, it just won't survive a reload.
  }
}

function clearSaved() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing was saved in the first place.
  }
}

/** Home page join form: details, payment and screenshot without leaving the page. */
export function JoinForm() {
  const topRef = useRef<HTMLDivElement>(null);
  const checkoutTracked = useRef(false);
  const [step, setStep] = useState<StepNumber>(1);
  const [details, setDetails] = useState<Details>(EMPTY);
  const [leadId, setLeadId] = useState("");
  const [uploadToken, setUploadToken] = useState("");

  useEffect(() => {
    const saved = readSaved();
    if (!saved) return;
    // Read after hydration on purpose: the server cannot see this storage.
    /* eslint-disable react-hooks/set-state-in-effect */
    setDetails(saved.details);
    setLeadId(saved.leadId);
    setUploadToken(saved.uploadToken);
    setStep(saved.step);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const goTo = (next: StepNumber, saved?: Omit<SavedJoin, "step">) => {
    setStep(next);
    writeSaved({ step: next, ...(saved ?? { leadId, uploadToken, details }) });
    topRef.current?.scrollIntoView({ block: "start" });
  };

  // Every visitor sees this form, so checkout only counts once they start typing.
  const trackCheckout = () => {
    if (checkoutTracked.current) return;
    checkoutTracked.current = true;
    trackPixel("InitiateCheckout", { ...CHECKOUT, num_items: 1 });
  };

  return (
    <div ref={topRef} className="mx-auto max-w-xl scroll-mt-20">
      <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
        Join the course
      </h2>
      <p className="mt-2 text-base text-muted-foreground sm:text-lg">
        Recorded video lessons in Urdu. Lifetime access.
      </p>
      <p className="mt-3 flex items-center gap-2 text-sm font-medium">
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold px-2.5 py-1 font-bold">
          <Star className="h-3.5 w-3.5 fill-current" />
          {SITE_CONFIG.studentRating}
        </span>
        {SITE_CONFIG.studentRatingLabel}
      </p>
      <p className="mt-2.5 flex items-center gap-2 text-sm font-medium">
        <Users className="h-4 w-4 shrink-0 text-primary" />
        {SITE_CONFIG.previousStudents} {SITE_CONFIG.previousStudentsLabel}
      </p>

      <Steps step={step} />

      {step === 1 && (
        <DetailsStep
          initial={details}
          hasLead={!!leadId}
          onStart={trackCheckout}
          onDone={(data, lead) => {
            setDetails(data);
            if (lead) {
              setLeadId(lead.id);
              setUploadToken(lead.uploadToken);
              trackPixel("Lead", CHECKOUT, `lead-${lead.id}`);
            }
            goTo(2, {
              details: data,
              leadId: lead?.id ?? leadId,
              uploadToken: lead?.uploadToken ?? uploadToken,
            });
          }}
        />
      )}

      {step === 2 && (
        <PaymentStep
          name={details.name}
          onChange={() => goTo(1)}
          onPaid={() => {
            trackPixel("AddPaymentInfo", CHECKOUT);
            goTo(3);
          }}
        />
      )}

      {step === 3 && (
        <Panel>
          <StepThreeUpload
            leadId={leadId}
            uploadToken={uploadToken}
            leadEmail={details.email}
            leadName={details.name}
            onBack={() => goTo(2)}
            onComplete={() => {
              clearSaved();
              topRef.current?.scrollIntoView({ block: "start" });
            }}
          />
        </Panel>
      )}

      {step < 3 && <AfterYouPay />}
    </div>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-7">
      {children}
    </div>
  );
}

function Steps({ step }: { step: StepNumber }) {
  return (
    <ol className="my-6 flex items-center gap-2 sm:gap-3">
      {STEP_LABELS.map((label, i) => {
        const n = i + 1;
        const done = n < step;
        const current = n === step;
        return (
          <li
            key={label}
            aria-current={current ? "step" : undefined}
            className={`flex items-center gap-2 ${n < 3 ? "flex-1" : ""}`}
          >
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold ${
                done
                  ? "bg-emerald-600 text-white"
                  : current
                    ? "gradient-brand text-white"
                    : "border border-border bg-white text-muted-foreground"
              }`}
            >
              {done ? <Check className="h-4 w-4" /> : n}
            </span>
            <span
              className={`whitespace-nowrap text-xs sm:text-sm ${
                current ? "font-semibold" : "text-muted-foreground"
              }`}
            >
              {label}
            </span>
            {n < 3 && <span className="h-px min-w-2 flex-1 bg-border" />}
          </li>
        );
      })}
    </ol>
  );
}

const BUTTON =
  "gradient-brand inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-semibold text-white shadow-glow transition-transform hover:scale-[1.01] disabled:opacity-70 disabled:hover:scale-100";

function DetailsStep({
  initial,
  hasLead,
  onStart,
  onDone,
}: {
  initial: Details;
  hasLead: boolean;
  onStart: () => void;
  onDone: (
    data: Details,
    lead: { id: string; uploadToken: string } | null
  ) => void;
}) {
  // Null until typed in, so progress restored after a reload still shows.
  const [edited, setEdited] = useState<Partial<Details>>({});
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const values = { ...initial, ...edited };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const data: Details = {
      name: values.name.trim(),
      whatsapp: values.whatsapp.trim(),
      email: values.email.trim(),
    };
    if (!data.name) return setError("Please enter your name.");
    if (!/^[+\d\s-]{7,20}$/.test(data.whatsapp)) {
      return setError("Please enter a valid WhatsApp number.");
    }
    if (!/^\S+@\S+\.\S+$/.test(data.email)) {
      return setError("Please enter a valid email address.");
    }

    // Came back with "Change" but changed nothing: keep the same registration.
    const unchanged =
      hasLead &&
      data.name === initial.name &&
      data.whatsapp === initial.whatsapp &&
      data.email === initial.email;
    if (unchanged) return onDone(data, null);

    setSaving(true);
    try {
      const res = await fetch("/api/enroll/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as {
        id?: string;
        uploadToken?: string;
        error?: string;
      };
      if (!res.ok || !json.id || !json.uploadToken) {
        throw new Error(json.error);
      }
      onDone(data, { id: json.id, uploadToken: json.uploadToken });
    } catch (err) {
      setError(
        (err instanceof Error && err.message) ||
          "Something went wrong. Please try again."
      );
      setSaving(false);
    }
  };

  const field = (
    key: keyof Details,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement>
  ) => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      <input
        {...props}
        name={key}
        required
        value={values[key]}
        onChange={(e) => {
          onStart();
          setEdited((prev) => ({ ...prev, [key]: e.target.value }));
        }}
        className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-base outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </label>
  );

  return (
    <Panel>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
          <span className="font-display font-bold">
            {SITE_CONFIG.bootcampName}
          </span>
          <span className="whitespace-nowrap font-display text-xl font-extrabold">
            {SITE_CONFIG.pricePkrFormatted}
          </span>
        </div>
        {field("name", "Name", {
          type: "text",
          autoComplete: "name",
          maxLength: 100,
          placeholder: "Ali Khan",
        })}
        {field("whatsapp", "WhatsApp number", {
          type: "tel",
          autoComplete: "tel",
          maxLength: 20,
          placeholder: "03XX XXXXXXX",
        })}
        {field("email", "Email", {
          type: "email",
          autoComplete: "email",
          maxLength: 255,
          placeholder: "you@example.com",
        })}
        {error && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {error}
          </p>
        )}
        <button type="submit" disabled={saving} className={BUTTON}>
          {saving ? (
            <>
              <LoaderCircle className="h-5 w-5 animate-spin" /> Saving…
            </>
          ) : (
            <>
              Continue to payment <ArrowRight className="h-5 w-5" />
            </>
          )}
        </button>
      </form>
    </Panel>
  );
}

function PaymentStep({
  name,
  onChange,
  onPaid,
}: {
  name: string;
  onChange: () => void;
  onPaid: () => void;
}) {
  const [method, setMethod] = useState<"easypaisa" | "card">("easypaisa");
  const [copied, setCopied] = useState(false);

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(easypaisa.number.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // The number can still be selected and copied by hand.
    }
  };

  const options = [
    { id: "easypaisa", label: "EasyPaisa", note: "", icon: Smartphone },
    { id: "card", label: "Card", note: "Visa or Mastercard", icon: CreditCard },
  ] as const;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-white px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <div className="font-semibold">{SITE_CONFIG.bootcampName}</div>
          <div className="truncate text-sm text-muted-foreground">{name}</div>
        </div>
        <button
          type="button"
          onClick={onChange}
          className="shrink-0 cursor-pointer rounded-xl border border-border px-3 py-2 text-sm font-medium hover:bg-secondary"
        >
          Change
        </button>
      </div>

      {cardUrl && (
        <fieldset>
          <legend className="mb-2 font-semibold">Choose how to pay</legend>
          <div className="grid grid-cols-2 gap-3">
            {options.map(({ id, label, note, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={method === id}
                onClick={() => setMethod(id)}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 bg-white p-3 text-left sm:p-4 ${
                  method === id ? "border-primary" : "border-border"
                }`}
              >
                <Icon className="h-6 w-6 shrink-0 text-primary" />
                <span>
                  <span className="block font-semibold">{label}</span>
                  {note && (
                    <span className="block text-xs text-muted-foreground">
                      {note}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <Panel>
        <div className="text-sm text-muted-foreground">
          {method === "card" ? "Pay this amount" : "Send this amount"}
        </div>
        <div className="font-display text-4xl font-extrabold tracking-tight">
          {SITE_CONFIG.pricePkrFormatted}
        </div>

        {method === "card" ? (
          <a
            href={cardUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BUTTON} mt-5`}
          >
            <CreditCard className="h-5 w-5" /> Pay by card
          </a>
        ) : (
          <>
            <div className="mt-4 flex items-center justify-between gap-3 border-y border-border py-4">
              <div className="min-w-0">
                <div className="text-sm text-muted-foreground">
                  {easypaisa.label}, {easypaisa.title}
                </div>
                <div className="select-all whitespace-nowrap font-display text-xl font-bold">
                  {easypaisa.number}
                </div>
              </div>
              <button
                type="button"
                onClick={copyNumber}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold hover:bg-secondary"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Take a screenshot after you pay. You will upload it next.
            </p>
          </>
        )}

        <button
          type="button"
          onClick={onPaid}
          className={
            method === "card"
              ? "mt-3 w-full cursor-pointer rounded-2xl border border-border px-6 py-3.5 font-semibold hover:bg-secondary"
              : `${BUTTON} mt-5`
          }
        >
          I have sent the payment
          {method === "easypaisa" && <ArrowRight className="h-5 w-5" />}
        </button>
      </Panel>
    </div>
  );
}

const AFTER_YOU_PAY = [
  { icon: MonitorPlay, text: "Your course link comes to your email" },
  { icon: MessageCircle, text: "Invite to the WhatsApp community" },
  { icon: InfinityIcon, text: "Lifetime access" },
  { icon: ShieldCheck, text: "2-day full refund" },
];

function AfterYouPay() {
  return (
    <div className="mt-4 rounded-3xl border border-border bg-white p-5 sm:p-7">
      <h3 className="font-display font-bold">After you pay</h3>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {AFTER_YOU_PAY.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-2.5 text-sm">
            <Icon className="h-5 w-5 shrink-0 text-primary" /> {text}
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-start gap-1.5 border-t border-border pt-4 text-xs text-muted-foreground">
        <Lock className="mt-px h-3.5 w-3.5 shrink-0" /> We use your details and
        screenshot only to confirm your payment and send your access.
      </p>
    </div>
  );
}
