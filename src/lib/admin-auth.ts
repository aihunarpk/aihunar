import "server-only";
import crypto from "node:crypto";
import type { NextRequest } from "next/server";

/** Private /admin login: one password (ADMIN_PASSWORD), one signed cookie. */
export const SESSION_COOKIE = "aihunar_admin";
export const MIN_PASSWORD_LENGTH = 12;
const SESSION_DAYS = 14;

const MAX_FAILURES = 8;
const FAILURE_WINDOW_MS = 15 * 60 * 1000;
/** Per server instance only; the long minimum password is the main protection. */
const failures = new Map<string, { count: number; resetAt: number }>();

function getPassword(): string | null {
  const password = process.env.ADMIN_PASSWORD?.trim() ?? "";
  return password.length >= MIN_PASSWORD_LENGTH ? password : null;
}

export function isAdminConfigured(): boolean {
  return getPassword() !== null;
}

function sha256(value: string): Buffer {
  return crypto.createHash("sha256").update(value).digest();
}

/** Changing the password changes the key, which logs every device out. */
function sign(expiresAt: string, password: string): Buffer {
  const key = sha256(
    `${password}\n${process.env.SUPABASE_SERVICE_ROLE_KEY ?? ""}`
  );
  return crypto.createHmac("sha256", key).update(`admin.${expiresAt}`).digest();
}

export function isLoggedIn(req: NextRequest): boolean {
  const cookie = req.cookies.get(SESSION_COOKIE)?.value ?? "";
  const password = getPassword();
  const match = /^(\d{13})\.([0-9a-f]{64})$/.exec(cookie);
  if (!password || !match) return false;

  const [, expiresAt, signature] = match;
  return (
    crypto.timingSafeEqual(
      Buffer.from(signature, "hex"),
      sign(expiresAt, password)
    ) && Number(expiresAt) > Date.now()
  );
}

export function passwordMatches(attempt: string): boolean {
  const password = getPassword();
  return (
    password !== null &&
    crypto.timingSafeEqual(sha256(attempt.trim()), sha256(password))
  );
}

export function createSession(): { value: string; maxAge: number } {
  const password = getPassword();
  if (!password) throw new Error("ADMIN_PASSWORD is not configured.");
  const maxAge = SESSION_DAYS * 24 * 60 * 60;
  const expiresAt = String(Date.now() + maxAge * 1000);
  return {
    value: `${expiresAt}.${sign(expiresAt, password).toString("hex")}`,
    maxAge,
  };
}

function clientKey(req: NextRequest): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}

export function isRateLimited(req: NextRequest): boolean {
  const entry = failures.get(clientKey(req));
  return !!entry && entry.resetAt > Date.now() && entry.count >= MAX_FAILURES;
}

export function recordFailure(req: NextRequest): void {
  const now = Date.now();
  for (const [key, entry] of failures) {
    if (entry.resetAt <= now) failures.delete(key);
  }
  const key = clientKey(req);
  const entry = failures.get(key);
  if (entry) entry.count += 1;
  else failures.set(key, { count: 1, resetAt: now + FAILURE_WINDOW_MS });
}
