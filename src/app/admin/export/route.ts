import type { NextRequest } from "next/server";
import { isLoggedIn } from "@/lib/admin-auth";
import { loginPage, messagePage, PRIVATE_HEADERS } from "@/lib/admin-html";
import {
  formatDate,
  formatTime,
  STATUS_LABEL,
  toAdminRows,
} from "@/lib/admin-rows";
import { listRegistrations } from "@/lib/enroll-store";

/** Visitors type these values, so stop Excel from running them as formulas. */
function cell(value: string): string {
  const safe = /^[\s]*[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(req: NextRequest) {
  if (!isLoggedIn(req)) return loginPage(undefined, 401);

  try {
    const rows = toAdminRows(await listRegistrations());
    const lines = [
      [
        "No.",
        "Date",
        "Time",
        "Name",
        "WhatsApp",
        "Email",
        "Status",
        "Payment sender",
        "Screenshot sent date",
        "Screenshot sent time",
      ]
        .map(cell)
        .join(","),
      ...rows.map((row, i) =>
        [
          cell(String(rows.length - i)),
          cell(formatDate(row.createdAt)),
          cell(formatTime(row.createdAt)),
          cell(row.name),
          // ="..." keeps the leading 0; the digits-and-dashes filter keeps it safe.
          `"=""${row.whatsapp.replace(/[^+\d\s-]/g, "")}"""`,
          cell(row.email),
          cell(STATUS_LABEL[row.status]),
          cell(row.payment?.senderName ?? ""),
          cell(row.payment ? formatDate(row.payment.submittedAt) : ""),
          cell(row.payment ? formatTime(row.payment.submittedAt) : ""),
        ].join(",")
      ),
    ];
    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Karachi",
    });
    return new Response(`\uFEFF${lines.join("\r\n")}`, {
      headers: {
        ...PRIVATE_HEADERS,
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="aihunar-registrations-${today}.csv"`,
      },
    });
  } catch (error) {
    console.error("Failed to export registrations.", error);
    return messagePage(
      "Could not download the list",
      "The database did not answer. Please try again in a minute.",
      500
    );
  }
}
