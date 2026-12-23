import { NextResponse, type NextRequest } from "next/server";
import {
  createSession,
  isAdminConfigured,
  isLoggedIn,
  isRateLimited,
  MIN_PASSWORD_LENGTH,
  passwordMatches,
  recordFailure,
  SESSION_COOKIE,
} from "@/lib/admin-auth";
import {
  loginPage,
  messagePage,
  PRIVATE_HEADERS,
  registrationsPage,
} from "@/lib/admin-html";
import { toAdminRows } from "@/lib/admin-rows";
import { listRegistrations } from "@/lib/enroll-store";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/admin",
} as const;

function notConfigured() {
  return messagePage(
    "Password not set yet",
    `Add ADMIN_PASSWORD (at least ${MIN_PASSWORD_LENGTH} characters) in the Vercel project settings, then redeploy.`,
    503
  );
}

function backToAdmin() {
  // Relative, so the visitor stays on whichever domain they used.
  return new NextResponse(null, {
    status: 303,
    headers: { ...PRIVATE_HEADERS, Location: "/admin" },
  });
}

export async function GET(req: NextRequest) {
  const loggedIn = isLoggedIn(req);
  if (!isAdminConfigured()) return notConfigured();
  if (!loggedIn) return loginPage();

  try {
    return registrationsPage(toAdminRows(await listRegistrations()));
  } catch (error) {
    console.error("Failed to load registrations.", error);
    return messagePage(
      "Could not load registrations",
      "The database did not answer. Please try again in a minute.",
      500
    );
  }
}

export async function POST(req: NextRequest) {
  const form = await req.formData().catch(() => null);

  if (form?.get("action") === "logout") {
    const res = backToAdmin();
    res.cookies.set(SESSION_COOKIE, "", { ...COOKIE_OPTIONS, maxAge: 0 });
    return res;
  }

  if (!isAdminConfigured()) return notConfigured();
  if (isRateLimited(req)) {
    return loginPage("Too many tries. Wait 15 minutes, then try again.", 429);
  }

  const password = form?.get("password");
  if (typeof password !== "string" || !passwordMatches(password)) {
    recordFailure(req);
    return loginPage("Wrong password. Please try again.", 401);
  }

  const session = createSession();
  const res = backToAdmin();
  res.cookies.set(SESSION_COOKIE, session.value, {
    ...COOKIE_OPTIONS,
    maxAge: session.maxAge,
  });
  return res;
}
