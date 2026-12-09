import { NextResponse } from "next/server";
import { createReceiptUpload, getLead } from "@/lib/enroll-store";

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const RECEIPT_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
};
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as {
    leadId?: string;
    uploadToken?: string;
    fileName?: string;
    contentType?: string;
    fileSize?: number;
  } | null;

  if (!body) {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const leadId = body.leadId ?? "";
  const uploadToken = body.uploadToken ?? "";
  const fileName =
    typeof body.fileName === "string" ? body.fileName.trim() : "";
  const extension = RECEIPT_EXTENSIONS[body.contentType ?? ""];

  if (
    !UUID_PATTERN.test(leadId) ||
    !UUID_PATTERN.test(uploadToken) ||
    !fileName ||
    fileName.length > 255 ||
    !extension ||
    typeof body.fileSize !== "number" ||
    !Number.isInteger(body.fileSize) ||
    body.fileSize <= 0 ||
    body.fileSize > MAX_FILE_BYTES
  ) {
    return NextResponse.json(
      { error: "Missing or invalid receipt details." },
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

    const signedUpload = await createReceiptUpload(leadId, extension);
    return NextResponse.json(signedUpload);
  } catch (error) {
    console.error("Failed to prepare payment receipt upload.", error);
    return NextResponse.json(
      { error: "Unable to prepare the receipt upload. Please try again later." },
      { status: 500 }
    );
  }
}
