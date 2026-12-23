import type { RegistrationRow } from "@/lib/enroll-store";

export type RowStatus = "sent" | "none" | "repeat";

export const STATUS_LABEL: Record<RowStatus, string> = {
  sent: "Screenshot sent",
  none: "No screenshot",
  repeat: "Sent on another entry",
};

export interface AdminRow extends RegistrationRow {
  status: RowStatus;
  /** Digits only with country code, for wa.me links. */
  phone: string;
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  day: "2-digit",
  month: "short",
  year: "numeric",
});
const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Karachi",
  hour: "numeric",
  minute: "2-digit",
});

export const formatDate = (iso: string) => dateFormat.format(new Date(iso));
export const formatTime = (iso: string) => timeFormat.format(new Date(iso));

export function toWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "").replace(/^00/, "");
  if (/^03\d{9}$/.test(digits)) return `92${digits.slice(1)}`;
  if (/^3\d{9}$/.test(digits)) return `92${digits}`;
  if (/^9203\d{9}$/.test(digits)) return `92${digits.slice(3)}`;
  return digits;
}

/**
 * Someone who fills in step 1 twice gets two entries. If either one has a
 * screenshot, the other is marked so nobody chases a person who already paid.
 */
export function toAdminRows(rows: RegistrationRow[]): AdminRow[] {
  const paid = new Set<string>();
  for (const row of rows) {
    if (!row.payment) continue;
    paid.add(row.email.toLowerCase());
    paid.add(toWhatsappNumber(row.whatsapp));
  }
  return rows.map((row) => {
    const phone = toWhatsappNumber(row.whatsapp);
    const status = row.payment
      ? "sent"
      : paid.has(row.email.toLowerCase()) || paid.has(phone)
        ? "repeat"
        : "none";
    return { ...row, phone, status };
  });
}
