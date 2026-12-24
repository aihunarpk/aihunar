import "server-only";
import crypto from "node:crypto";
import { META_PIXEL_ID } from "@/lib/site-config";

/**
 * Meta Conversions API (server-side events).
 *
 * Needs one Vercel environment variable: META_CAPI_ACCESS_TOKEN
 * (Events Manager > AI Hunar Pixel > Settings > Conversions API > Generate access token).
 * Optional: META_CAPI_TEST_EVENT_CODE to see events under "Test events".
 * If the token is missing, nothing is sent and the site works as before.
 */

const GRAPH_VERSION = "v23.0";

function sha256(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function normalizePhone(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  // Pakistani local format 03xx... -> 923xx...
  if (digits.startsWith("0")) digits = `92${digits.slice(1)}`;
  if (digits.length === 10 && digits.startsWith("3")) digits = `92${digits}`;
  return digits;
}

function readCookie(header: string | null, name: string): string | undefined {
  if (!header) return undefined;
  const match = header.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

export interface CapiEventInput {
  eventName:
    | "Lead"
    | "Purchase"
    | "CompleteRegistration"
    | "InitiateCheckout"
    | "Contact";
  eventId: string;
  req: Request;
  email?: string;
  phone?: string;
  fullName?: string;
  externalId?: string;
  value?: number;
  currency?: string;
}

export async function sendCapiEvent(input: CapiEventInput): Promise<void> {
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  if (!token) return;

  const { req } = input;
  const cookieHeader = req.headers.get("cookie");
  const forwardedFor = req.headers.get("x-forwarded-for");
  const clientIp =
    forwardedFor?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || undefined;

  const userData: Record<string, unknown> = {
    client_ip_address: clientIp,
    client_user_agent: req.headers.get("user-agent") ?? undefined,
    fbp: readCookie(cookieHeader, "_fbp"),
    fbc: readCookie(cookieHeader, "_fbc"),
    country: [sha256("pk")],
  };

  if (input.email) userData.em = [sha256(input.email.trim().toLowerCase())];
  if (input.phone) {
    const phone = normalizePhone(input.phone);
    if (phone) userData.ph = [sha256(phone)];
  }
  if (input.fullName) {
    const parts = input.fullName.trim().toLowerCase().split(/\s+/);
    if (parts[0]) userData.fn = [sha256(parts[0])];
    if (parts.length > 1) userData.ln = [sha256(parts[parts.length - 1])];
  }
  if (input.externalId) userData.external_id = [sha256(input.externalId)];

  const customData: Record<string, unknown> = {
    content_name: "AI Hunar Bootcamp",
    content_type: "product",
    content_ids: ["ai-hunar-bootcamp"],
  };
  if (typeof input.value === "number") {
    customData.value = input.value;
    customData.currency = input.currency ?? "PKR";
  }

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: input.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: input.eventId,
        action_source: "website",
        event_source_url: req.headers.get("referer") ?? "https://www.aihunar.pk/enroll",
        user_data: userData,
        custom_data: customData,
      },
    ],
  };
  const testCode = process.env.META_CAPI_TEST_EVENT_CODE;
  if (testCode) payload.test_event_code = testCode;

  try {
    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!res.ok) {
      console.error("Meta CAPI error", res.status, await res.text());
    }
  } catch (error) {
    console.error("Meta CAPI request failed", error);
  }
}
