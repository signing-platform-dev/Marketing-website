import { contactRequestSchema } from "@/lib/contact-schema";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const maxRequestBytes = 16_000;

function noStoreJson(body: unknown, status: number) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || "0");

  if (Number.isFinite(contentLength) && contentLength > maxRequestBytes) {
    return noStoreJson({ ok: false, message: "Request too large." }, 413);
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return noStoreJson({ ok: false, message: "Invalid request body." }, 400);
  }

  const parsed = contactRequestSchema.safeParse(body);

  if (!parsed.success) {
    return noStoreJson(
      {
        ok: false,
        message: "Check the highlighted details and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      400,
    );
  }

  if (parsed.data.website) {
    return noStoreJson({ ok: true }, 202);
  }

  const deliveryUrl = process.env.CONTACT_DELIVERY_URL?.trim();

  if (!deliveryUrl) {
    return noStoreJson(
      {
        ok: false,
        message: "The enquiry channel is not connected in this environment yet.",
      },
      503,
    );
  }

  let endpoint: URL;

  try {
    endpoint = new URL(deliveryUrl);
  } catch {
    return noStoreJson({ ok: false, message: "Enquiry delivery is misconfigured." }, 500);
  }

  if (endpoint.protocol !== "https:") {
    return noStoreJson({ ok: false, message: "Enquiry delivery is misconfigured." }, 500);
  }

  const {
    intent,
    name,
    workEmail,
    organization,
    industry,
    organizationSize,
    useCase,
    consent,
  } = parsed.data;
  const record = {
    intent,
    name,
    workEmail,
    organization,
    industry,
    organizationSize,
    useCase,
    consent,
  };
  const token = process.env.CONTACT_DELIVERY_TOKEN?.trim();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        ...record,
        source: "signy-marketing-website",
        submittedAt: new Date().toISOString(),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });

    if (!response.ok) {
      return noStoreJson(
        { ok: false, message: "We could not deliver the enquiry. Please try again later." },
        502,
      );
    }
  } catch {
    return noStoreJson(
      { ok: false, message: "We could not deliver the enquiry. Please try again later." },
      502,
    );
  }

  return noStoreJson({ ok: true }, 202);
}
