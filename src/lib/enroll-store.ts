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
