import type { Metadata } from "next";
import { ArrowRight, Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Contact — ${SITE_CONFIG.brandName}`,
  description: `Contact ${SITE_CONFIG.brandName} on WhatsApp at ${SITE_CONFIG.whatsappDisplayPhone} or email ${SITE_CONFIG.supportEmail}.`,
};

const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappSupportNumber}?text=${encodeURIComponent(
  "Assalam o Alaikum, mujhe AI Video course ke baare mein poochna hai"
)}`;

const CONTACTS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: SITE_CONFIG.whatsappDisplayPhone,
    note: "The quickest way to reach us. Message anytime.",
    href: whatsappHref,
    cta: "Chat on WhatsApp",
    external: true,
    iconClass: "bg-[#25D366] text-white",
    ctaClass: "bg-[#25D366] text-white hover:bg-[#1ebe5b]",
  },
  {
    icon: Phone,
    label: "Phone",
    value: SITE_CONFIG.whatsappDisplayPhone,
    note: "Prefer to talk? Call for payment or enrollment help.",
    href: `tel:${SITE_CONFIG.phoneTel}`,
    cta: "Call now",
    external: false,
    iconClass: "bg-navy text-white",
    ctaClass: "bg-navy text-white hover:bg-navy/90",
  },
  {
    icon: Mail,
    label: "Email",
    value: SITE_CONFIG.supportEmail,
    note: "Best for detailed questions and sending receipts.",
    href: `mailto:${SITE_CONFIG.supportEmail}`,
    cta: "Send an email",
    external: false,
    iconClass: "bg-navy text-white",
    ctaClass: "bg-navy text-white hover:bg-navy/90",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar variant="back" backLabel="Back to Course" />

      <main>
        <section className="relative overflow-hidden bg-navy px-4 pb-24 pt-14 text-center text-white sm:px-6 sm:pb-28 sm:pt-20">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white">
              Get in Touch
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Questions before you join? Ask us.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Payment, enrollment or course questions, the{" "}
              {SITE_CONFIG.brandName} team is one message away on WhatsApp,
              phone or email.
            </p>
          </div>
        </section>

        <section className="px-4 sm:px-6">
          <div className="relative mx-auto -mt-16 grid max-w-5xl gap-4 sm:-mt-20 md:grid-cols-3">
            {CONTACTS.map(
              ({
                icon: Icon,
                label,
                value,
                note,
                href,
                cta,
                external,
                iconClass,
                ctaClass,
              }) => (
                <div
                  key={label}
                  className="flex flex-col rounded-2xl border border-border bg-white p-6 shadow-lg"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconClass}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {label}
                  </div>
                  <div className="mt-1 break-all font-display text-lg font-bold text-foreground sm:text-xl">
                    {value}
                  </div>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {note}
                  </p>
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={`mt-5 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${ctaClass}`}
                  >
                    {cta} <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              )
            )}
          </div>

          <div className="mx-auto mb-16 mt-8 flex max-w-5xl items-center justify-center gap-2 text-center text-sm text-muted-foreground sm:mb-24">
            <Clock className="h-4 w-4 shrink-0" />
            Want a fast answer? WhatsApp is the quickest way.
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
