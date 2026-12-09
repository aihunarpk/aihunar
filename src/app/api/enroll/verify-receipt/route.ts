import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/site-config";

const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as {
    contentType?: string;
    fileSize?: number;
  } | null;

  if (!body) {
    return NextResponse.json(
      { valid: false, reason: "Invalid receipt details." },
      { status: 400 }
    );
  }

  const contentType = body.contentType ?? "";

  if (contentType !== "image/png" && contentType !== "image/jpeg") {
    return NextResponse.json({
      valid: false,
      reason: "Unsupported file format. Please upload a PNG or JPG image.",
    });
  }

  if (
    typeof body.fileSize !== "number" ||
    !Number.isInteger(body.fileSize) ||
    body.fileSize <= 0
  ) {
    return NextResponse.json({
      valid: false,
      reason: "Empty file payload.",
    });
  }

  if (body.fileSize > MAX_BYTES) {
    return NextResponse.json({
      valid: false,
      reason: "Screenshot must be under 5MB.",
    });
  }

  return NextResponse.json({
    valid: true,
    verifyToken: crypto.randomUUID(),
    senderName: null,
    amount: SITE_CONFIG.pricePkr,
  });
}
