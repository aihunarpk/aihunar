import type { NextRequest } from "next/server";
import { isLoggedIn } from "@/lib/admin-auth";
import { PRIVATE_HEADERS } from "@/lib/admin-html";
import { getReceiptUrl } from "@/lib/enroll-store";

const UUID_PATTERN = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isLoggedIn(req)) {
    return new Response("Please log in.", {
      status: 401,
      headers: PRIVATE_HEADERS,
    });
  }

  const { id } = await params;
  const notFound = () =>
    new Response("Not found.", { status: 404, headers: PRIVATE_HEADERS });
  if (!UUID_PATTERN.test(id)) return notFound();

  try {
    const url = await getReceiptUrl(id);
    if (!url) return notFound();
    return new Response(null, {
      status: 302,
      headers: { ...PRIVATE_HEADERS, Location: url },
    });
  } catch (error) {
    console.error("Failed to open receipt.", error);
    return new Response("Could not open the screenshot.", {
      status: 500,
      headers: PRIVATE_HEADERS,
    });
  }
}
