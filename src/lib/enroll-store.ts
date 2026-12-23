import "server-only";
import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";

const RECEIPT_BUCKET = "payment-receipts";

export interface LeadRecord {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  uploadToken: string;
  createdAt: string;
}

export interface SubmissionRecord {
  leadId: string;
  fileName: string;
  contentType: string;
  filePath: string;
  senderName: string;
  amount: number;
  verifyToken: string;
  submittedAt: string;
}

function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be configured."
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export async function createLead(input: {
  name: string;
  email: string;
  whatsapp: string;
}): Promise<LeadRecord> {
  const { data, error } = await getSupabaseAdmin()
    .from("enrollment_leads")
    .insert(input)
    .select("id, name, email, whatsapp, upload_token, created_at")
    .single();

  if (error) {
    throw new Error(`Could not save enrollment details: ${error.message}`);
  }

  return {
    id: data.id,
    name: data.name,
    email: data.email,
    whatsapp: data.whatsapp,
    uploadToken: data.upload_token,
    createdAt: data.created_at,
  };
}

export async function getLead(leadId: string): Promise<LeadRecord | null> {
  const { data, error } = await getSupabaseAdmin()
    .from("enrollment_leads")
    .select("id, name, email, whatsapp, upload_token, created_at")
    .eq("id", leadId)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load enrollment details: ${error.message}`);
  }
  if (!data) return null;

  return {
    id: data.id,
    name: data.name,
    email: data.email,
    whatsapp: data.whatsapp,
    uploadToken: data.upload_token,
    createdAt: data.created_at,
  };
}

export async function createReceiptUpload(
  leadId: string,
  extension: string
): Promise<{ path: string; token: string }> {
  const path = `${leadId}/${crypto.randomUUID()}.${extension}`;
  const { data, error } = await getSupabaseAdmin()
    .storage.from(RECEIPT_BUCKET)
    .createSignedUploadUrl(path);

  if (error) {
    throw new Error(`Could not prepare receipt upload: ${error.message}`);
  }

  return { path, token: data.token };
}

export async function receiptExists(filePath: string): Promise<boolean> {
  const separator = filePath.lastIndexOf("/");
  const folder = filePath.slice(0, separator);
  const fileName = filePath.slice(separator + 1);
  const { data, error } = await getSupabaseAdmin()
    .storage.from(RECEIPT_BUCKET)
    .list(folder, { search: fileName, limit: 1 });

  if (error) {
    throw new Error(`Could not verify receipt upload: ${error.message}`);
  }

  return data.some((file) => file.name === fileName);
}

export async function saveSubmission(
  submission: SubmissionRecord
): Promise<void> {
  const { error } = await getSupabaseAdmin()
    .from("enrollment_submissions")
    .upsert(
      {
        lead_id: submission.leadId,
        file_name: submission.fileName,
        content_type: submission.contentType,
        file_path: submission.filePath,
        sender_name: submission.senderName,
        amount: submission.amount,
        verify_token: submission.verifyToken,
        submitted_at: submission.submittedAt,
      },
      { onConflict: "lead_id" }
    );

  if (error) {
    throw new Error(`Could not save payment proof: ${error.message}`);
  }
}

export interface RegistrationRow {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  createdAt: string;
  payment: { senderName: string; submittedAt: string } | null;
}

const PAGE_SIZE = 1000;

/** Supabase returns at most 1,000 rows per request, so read page by page. */
async function readAll<T>(
  readPage: (
    from: number,
    to: number
  ) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>
): Promise<T[]> {
  const rows: T[] = [];
  for (;;) {
    const { data, error } = await readPage(
      rows.length,
      rows.length + PAGE_SIZE - 1
    );
    if (error) {
      throw new Error(`Could not load registrations: ${error.message}`);
    }
    if (!data?.length) return rows;
    rows.push(...data);
  }
}

/** Every registration, newest first, with its payment proof if one was sent. */
export async function listRegistrations(): Promise<RegistrationRow[]> {
  const supabase = getSupabaseAdmin();
  const [leads, submissions] = await Promise.all([
    readAll<{
      id: string;
      name: string;
      email: string;
      whatsapp: string;
      created_at: string;
    }>((from, to) =>
      supabase
        .from("enrollment_leads")
        .select("id, name, email, whatsapp, created_at")
        .order("created_at", { ascending: false })
        .order("id")
        .range(from, to)
    ),
    readAll<{ lead_id: string; sender_name: string; submitted_at: string }>(
      (from, to) =>
        supabase
          .from("enrollment_submissions")
          .select("lead_id, sender_name, submitted_at")
          .order("lead_id")
          .range(from, to)
    ),
  ]);

  const payments = new Map(submissions.map((s) => [s.lead_id, s]));
  return leads.map((lead) => {
    const payment = payments.get(lead.id);
    return {
      id: lead.id,
      name: lead.name,
      email: lead.email,
      whatsapp: lead.whatsapp,
      createdAt: lead.created_at,
      payment: payment
        ? {
            senderName: payment.sender_name,
            submittedAt: payment.submitted_at,
          }
        : null,
    };
  });
}

/** Ids travel in the request URL, so keep each request short. */
const DELETE_BATCH = 100;

/**
 * Permanently deletes registrations. The database removes the matching payment
 * proof by itself (on delete cascade); the screenshots are removed here.
 */
export async function deleteRegistrations(ids: string[]): Promise<number> {
  const supabase = getSupabaseAdmin();
  let deleted = 0;

  for (let i = 0; i < ids.length; i += DELETE_BATCH) {
    const { data, error } = await supabase
      .from("enrollment_leads")
      .delete()
      .in("id", ids.slice(i, i + DELETE_BATCH))
      .select("id");
    if (error) {
      throw new Error(`Could not delete registrations: ${error.message}`);
    }
    deleted += data.length;
    for (const { id } of data) await deleteReceiptFiles(id);
  }
  return deleted;
}

/** The entry is already gone, so a leftover private image is only logged. */
async function deleteReceiptFiles(leadId: string): Promise<void> {
  const bucket = getSupabaseAdmin().storage.from(RECEIPT_BUCKET);
  const { data, error } = await bucket.list(leadId);
  if (error) {
    console.error(`Could not list receipts of ${leadId}.`, error);
    return;
  }
  if (!data.length) return;
  const removed = await bucket.remove(data.map((f) => `${leadId}/${f.name}`));
  if (removed.error) {
    console.error(`Could not delete receipts of ${leadId}.`, removed.error);
  }
}

/** Short-lived link to a private receipt image, or null if there is none. */
export async function getReceiptUrl(leadId: string): Promise<string | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("enrollment_submissions")
    .select("file_path")
    .eq("lead_id", leadId)
    .maybeSingle();
  if (error) throw new Error(`Could not load receipt: ${error.message}`);
  if (!data) return null;

  const signed = await supabase.storage
    .from(RECEIPT_BUCKET)
    .createSignedUrl(data.file_path, 10 * 60);
  if (signed.error) {
    throw new Error(`Could not open receipt: ${signed.error.message}`);
  }
  return signed.data.signedUrl;
}
