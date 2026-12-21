import { after, NextResponse } from "next/server";
import { sendCapiEvent } from "@/lib/meta-capi";
import {
  getLead,
  receiptExists,
  saveSubmission,
} from "@/lib/enroll-store";
import { SITE_CONFIG } from "@/lib/site-config";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const RECEIPT_TYPES = new Set(["image/png", "image/jpeg"]);

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as {
    leadId?: string;
    uploadToken?: string;
    fileName?: string;
    contentType?: string;
    storagePath?: string;
    senderName?: string;
    amount?: number;
    verifyToken?: string;
  } | null;

  if (!body) {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const leadId = body.leadId ?? "";
  const uploadToken = body.uploadToken ?? "";
  const verifyToken = body.verifyToken ?? "";
  const storagePath = body.storagePath ?? "";
  const senderName =
    typeof body.senderName === "string" ? body.senderName.trim() : "";
  const fileName =
    typeof body.fileName === "string" ? body.fileName.trim() : "";
  const contentType = body.contentType ?? "";
  const amount = body.amount ?? SITE_CONFIG.pricePkr;

  if (
    !UUID_PATTERN.test(leadId) ||
    !UUID_PATTERN.test(uploadToken) ||
    !UUID_PATTERN.test(verifyToken) ||
    !senderName ||
    senderName.length > 100 ||
    !fileName ||
    fileName.length > 255 ||
    !RECEIPT_TYPES.has(contentType) ||
    !Number.isFinite(amount) ||
    amount <= 0
  ) {
    return NextResponse.json(
      { error: "Missing or invalid payment proof details." },
      { status: 400 }
    );
  }

  const storagePathPattern = new RegExp(
    `^${leadId}/[0-9a-f-]{36}\\.(png|jpg)$`,
    "i"
  );
  if (!storagePathPattern.test(storagePath)) {
    return NextResponse.json(
      { error: "Invalid receipt upload reference." },
      { status: 400 }
    );
  }

  try {
    const lead = await getLead(leadId);
    if (!lead) {
      return NextResponse.json(
        { error: "Enrollment details were not found. Please start again." },
        { status: 404 }
      );
    }
    if (lead.uploadToken !== uploadToken) {
      return NextResponse.json(
        { error: "Invalid upload session token." },
        { status: 403 }
      );
    }
    if (!(await receiptExists(storagePath))) {
      return NextResponse.json(
        { error: "Receipt image was not uploaded. Please try again." },
        { status: 400 }
      );
    }

    await saveSubmission({
      leadId,
      fileName,
      contentType,
      filePath: storagePath,
      senderName,
      amount,
      verifyToken,
      submittedAt: new Date().toISOString(),
    });

    const buyer = {
      req,
      email: lead.email,
      phone: lead.whatsapp,
      fullName: lead.name,
      externalId: leadId,
      value: SITE_CONFIG.pricePkr,
      currency: "PKR",
    };
    after(() =>
      Promise.all([
        sendCapiEvent({
          ...buyer,
          eventName: "Purchase",
          eventId: `purchase-${leadId}`,
        }),
        sendCapiEvent({
          ...buyer,
          eventName: "CompleteRegistration",
          eventId: `registration-${leadId}`,
        }),
      ])
    );

    return NextResponse.json({ ok: true, leadId });
  } catch (error) {
    console.error("Failed to save payment proof.", error);
    return NextResponse.json(
      { error: "Unable to save payment proof. Please try again later." },
      { status: 500 }
    );
  }
}
