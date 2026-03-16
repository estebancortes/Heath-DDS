import { contactIntentCopy, type ContactIntent } from "@/lib/contact-intents";

type ContactDeliveryInput = {
  intent: ContactIntent;
  name: string;
  email: string;
  phone: string;
  context: string;
  details: string;
};

type ContactDeliveryResult = {
  message: string;
  nextStep: string;
};

class ContactDeliveryConfigurationError extends Error {}
class ContactDeliveryError extends Error {}

type DeliveryConfig = {
  resendApiKey: string;
  fromEmail: string;
  toEmails: string[];
  notificationWebhookUrl?: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getEnv(name: string) {
  return process.env[name]?.trim() ?? "";
}

function getConfig(): DeliveryConfig {
  const resendApiKey = getEnv("RESEND_API_KEY");
  const fromEmail = getEnv("CONTACT_FROM_EMAIL");
  const toEmails = getEnv("CONTACT_TO_EMAILS")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (!resendApiKey || !fromEmail || toEmails.length === 0) {
    throw new ContactDeliveryConfigurationError(
      "Contact delivery is not configured. Set RESEND_API_KEY, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAILS.",
    );
  }

  return {
    resendApiKey,
    fromEmail,
    toEmails,
    notificationWebhookUrl: getEnv("CONTACT_NOTIFICATION_WEBHOOK_URL") || undefined,
  };
}

function buildInternalEmail(input: ContactDeliveryInput) {
  const copy = contactIntentCopy[input.intent];
  const subject = `Heath site: ${copy.label}`;
  const details = escapeHtml(input.details).replaceAll("\n", "<br />");
  const contextLine = input.context ? `<p><strong>Location / practice:</strong> ${escapeHtml(input.context)}</p>` : "";
  const phoneLine = input.phone ? `<p><strong>Phone:</strong> ${escapeHtml(input.phone)}</p>` : "";

  return {
    subject,
    text: [
      `${copy.label}`,
      ``,
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      input.phone ? `Phone: ${input.phone}` : "",
      input.context ? `Location / practice: ${input.context}` : "",
      ``,
      input.details,
    ]
      .filter(Boolean)
      .join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
        <p style="font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase; color: #8c6a40;">${escapeHtml(copy.label)}</p>
        <h1 style="font-size: 24px; margin: 0 0 16px;">New inquiry from the Heath site</h1>
        <p><strong>Name:</strong> ${escapeHtml(input.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(input.email)}</p>
        ${phoneLine}
        ${contextLine}
        <p><strong>Details:</strong></p>
        <p>${details}</p>
      </div>
    `,
  };
}

function buildConfirmationEmail(input: ContactDeliveryInput) {
  const copy = contactIntentCopy[input.intent];

  return {
    subject: `We received your ${copy.label.toLowerCase()}`,
    text: [
      `We received your ${copy.label.toLowerCase()}.`,
      ``,
      `${copy.successBody}`,
      `${copy.successNextStep}`,
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
        <p style="font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase; color: #8c6a40;">${escapeHtml(copy.label)}</p>
        <h1 style="font-size: 24px; margin: 0 0 16px;">${escapeHtml(copy.successTitle)}</h1>
        <p>${escapeHtml(copy.successBody)}</p>
        <p>${escapeHtml(copy.successNextStep)}</p>
      </div>
    `,
  };
}

async function sendResendEmail(config: DeliveryConfig, payload: {
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.fromEmail,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
      reply_to: payload.replyTo,
    }),
  });

  const result = (await response.json().catch(() => null)) as { id?: string; message?: string } | null;

  if (!response.ok || !result?.id) {
    throw new ContactDeliveryError(result?.message ?? "Resend could not deliver the inquiry.");
  }

  return result.id;
}

async function notifyOperations(config: DeliveryConfig, input: ContactDeliveryInput) {
  if (!config.notificationWebhookUrl) return;

  const response = await fetch(config.notificationWebhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      source: "heath-site",
      intent: input.intent,
      name: input.name,
      email: input.email,
      phone: input.phone,
      context: input.context,
      receivedAt: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    console.error("Contact ops notification failed.", await response.text().catch(() => ""));
  }
}

export async function deliverContactInquiry(input: ContactDeliveryInput): Promise<ContactDeliveryResult> {
  const config = getConfig();
  const internalEmail = buildInternalEmail(input);

  await sendResendEmail(config, {
    to: config.toEmails,
    replyTo: input.email,
    subject: internalEmail.subject,
    html: internalEmail.html,
    text: internalEmail.text,
  });

  await notifyOperations(config, input);

  const confirmationEmail = buildConfirmationEmail(input);

  try {
    await sendResendEmail(config, {
      to: [input.email],
      subject: confirmationEmail.subject,
      html: confirmationEmail.html,
      text: confirmationEmail.text,
    });
  } catch (error) {
    console.error("Contact confirmation email failed.", error);
  }

  return {
    message: contactIntentCopy[input.intent].successTitle,
    nextStep: contactIntentCopy[input.intent].successNextStep,
  };
}

export function isContactDeliveryConfigurationError(error: unknown) {
  return error instanceof ContactDeliveryConfigurationError;
}

export function isContactDeliveryError(error: unknown) {
  return error instanceof ContactDeliveryError;
}
