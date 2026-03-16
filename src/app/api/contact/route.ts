import { NextResponse } from "next/server";
import {
  deliverContactInquiry,
  isContactDeliveryConfigurationError,
  isContactDeliveryError,
} from "@/lib/contact-delivery";
import { normalizeContactIntent } from "@/lib/contact-intents";

export const runtime = "nodejs";

type ContactPayload = {
  intent?: string;
  name?: string;
  email?: string;
  phone?: string;
  context?: string;
  details?: string;
  company?: string;
};

function trimValue(value?: string) {
  return value?.trim() ?? "";
}

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as ContactPayload | null;

  if (!payload) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (trimValue(payload.company)) {
    return NextResponse.json({ message: "Thanks. Your inquiry has been received." });
  }

  const intent = normalizeContactIntent(payload.intent);
  const name = trimValue(payload.name);
  const email = trimValue(payload.email);
  const phone = trimValue(payload.phone);
  const context = trimValue(payload.context);
  const details = trimValue(payload.details);

  if (!name || !email || !details) {
    return NextResponse.json(
      { error: "Name, email, and a short message are required." },
      { status: 400 },
    );
  }

  try {
    const result = await deliverContactInquiry({
      intent,
      name,
      email,
      phone,
      context,
      details,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("Contact delivery failed.", error);

    if (isContactDeliveryConfigurationError(error)) {
      return NextResponse.json(
        { error: "The contact inbox is not configured yet. Please try again shortly." },
        { status: 503 },
      );
    }

    if (isContactDeliveryError(error)) {
      return NextResponse.json(
        { error: "We could not deliver your inquiry. Nothing was submitted. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { error: "We could not deliver your inquiry. Nothing was submitted. Please try again." },
      { status: 500 },
    );
  }
}
