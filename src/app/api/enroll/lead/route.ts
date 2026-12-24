import { after, NextResponse } from "next/server";
import { sendCapiEvent } from "@/lib/meta-capi";
import { createLead } from "@/lib/enroll-store";
import { SITE_CONFIG } from "@/lib/site-config";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as {
    name?: string;
    email?: string;
    whatsapp?: string;
  } | null;

  if (!body) {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const whatsapp =
    typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";

  if (!name || name.length > 100) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 255) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!/^[+\d\s-]{7,20}$/.test(whatsapp)) {
    return NextResponse.json(
      { error: "Please enter a valid WhatsApp number." },
      { status: 400 }
    );
  }

  try {
    const lead = await createLead({ name, email, whatsapp });
    after(() =>
      sendCapiEvent({
        eventName: "Lead",
        eventId: `lead-${lead.id}`,
        req,
        email,
        phone: whatsapp,
        fullName: name,
        externalId: lead.id,
        // Same value/currency as the browser pixel Lead, so Meta sees identical copies.
        value: SITE_CONFIG.pricePkr,
        currency: "PKR",
      })
    );
    return NextResponse.json({
      id: lead.id,
      uploadToken: lead.uploadToken,
    });
  } catch (error) {
    console.error("Failed to create enrollment lead.", error);
    return NextResponse.json(
      { error: "Unable to save enrollment details. Please try again later." },
      { status: 500 }
    );
  }
}
