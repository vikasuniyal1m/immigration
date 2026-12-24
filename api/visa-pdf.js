import { BlobNotFoundError, del, head, put } from "@vercel/blob";
import { handleUpload } from "@vercel/blob/client";

const MAX_PDF_BYTES = 15 * 1024 * 1024;
const PASSPORT_RE = /^[A-Z0-9][A-Z0-9_-]{0,40}$/;

function safePassport(value) {
  const text = String(value || "").trim().toUpperCase();
  return PASSPORT_RE.test(text) ? text : "";
}

function blobPath(passport) {
  return "pdfs/" + passport + ".pdf";
}

function json(status, payload) {
  return Response.json(payload, { status });
}

async function findBlob(passport) {
  try {
    return await head(blobPath(passport));
  } catch (error) {
    if (error instanceof BlobNotFoundError) return null;
    throw error;
  }
}

export async function GET(request) {
  const passport = safePassport(new URL(request.url).searchParams.get("passportNumber"));
  if (!passport) return json(400, { ok: false, error: "Passport number is not valid." });
  try {
    const blob = await findBlob(passport);
    if (!blob) return json(404, { ok: false, error: "PDF is not available." });
    return json(200, { ok: true, file: passport + ".pdf", url: blob.url });
  } catch (error) {
    return json(500, { ok: false, error: "PDF could not be checked." });
  }
}

export async function DELETE(request) {
  const passport = safePassport(new URL(request.url).searchParams.get("passportNumber"));
  if (!passport) return json(400, { ok: false, error: "Passport number is not valid." });
  try {
    await del(blobPath(passport));
    return json(200, { ok: true, deleted: true, file: passport + ".pdf" });
  } catch (error) {
    return json(500, { ok: false, error: "PDF could not be deleted." });
  }
}

async function saveUpload(request) {
  const form = await request.formData();
  const passport = safePassport(form.get("passportNumber"));
  const file = form.get("pdf");
  if (!passport) return json(400, { ok: false, error: "Passport number is not valid." });
  if (!file || typeof file.arrayBuffer !== "function") {
    return json(400, { ok: false, error: "Choose a PDF file." });
  }
  const data = Buffer.from(await file.arrayBuffer());
  if (!data.length || data.length > MAX_PDF_BYTES) {
    return json(400, { ok: false, error: "The PDF is empty or too large." });
  }
  if (data.subarray(0, 4).toString() !== "%PDF") {
    return json(400, { ok: false, error: "Only PDF files can be uploaded." });
  }
  const blob = await put(blobPath(passport), data, {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/pdf"
  });
  return json(200, { ok: true, file: passport + ".pdf", url: blob.url });
}

async function authorizeUpload(request) {
  const body = await request.json();
  try {
    const response = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        const match = String(pathname || "").match(/^pdfs\/([A-Z0-9][A-Z0-9_-]{0,40})\.pdf$/);
        if (!match) throw new Error("Passport number is not valid.");
        return {
          allowedContentTypes: ["application/pdf"],
          maximumSizeInBytes: MAX_PDF_BYTES,
          addRandomSuffix: false,
          allowOverwrite: true,
          tokenPayload: JSON.stringify({ passport: match[1] })
        };
      },
      onUploadCompleted: async () => {}
    });
    return Response.json(response);
  } catch (error) {
    return json(400, { ok: false, error: error && error.message ? error.message : "PDF could not be saved." });
  }
}

export async function POST(request) {
  const type = String(request.headers.get("content-type") || "").toLowerCase();
  try {
    if (type.includes("application/json")) return authorizeUpload(request);
    if (type.includes("multipart/form-data")) return saveUpload(request);
    return json(400, { ok: false, error: "PDF could not be saved." });
  } catch (error) {
    return json(500, { ok: false, error: "PDF could not be saved." });
  }
}
