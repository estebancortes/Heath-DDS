"use client";

import { useEffect, useState } from "react";
import { contactIntentCopy, type ContactIntent } from "@/lib/contact-intents";

type ContactFormProps = {
  intent: ContactIntent;
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  context: string;
  details: string;
  company: string;
};

const initialFormState: FormState = {
  name: "",
  email: "",
  phone: "",
  context: "",
  details: "",
  company: "",
};

export function ContactForm({ intent }: ContactFormProps) {
  const copy = contactIntentCopy[intent];
  const [formState, setFormState] = useState<FormState>(initialFormState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<{ title: string; body: string } | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState("");

  useEffect(() => {
    setFormState(initialFormState);
    setStatus("idle");
    setFeedback(null);
    setSubmittedEmail("");
  }, [intent]);

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setFormState((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setFeedback(null);

    try {
      const emailUsed = formState.email;
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          intent,
          ...formState,
        }),
      });

      const payload = (await response.json()) as { error?: string; message?: string; nextStep?: string };

      if (!response.ok) {
        throw new Error(payload.error ?? "We could not submit the form. Please try again.");
      }

      setStatus("success");
      setSubmittedEmail(emailUsed);
      setFeedback({
        title: payload.message ?? copy.successTitle,
        body: payload.nextStep ?? copy.successNextStep,
      });
      setFormState(initialFormState);
    } catch (error) {
      setStatus("error");
      setFeedback({
        title: "Delivery failed.",
        body:
          error instanceof Error
            ? error.message
            : "We could not deliver your inquiry. Nothing was submitted. Please try again.",
      });
    }
  };

  return (
    <form className="grid gap-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-white/64">
            Full name
          </span>
          <input
            required
            autoComplete="name"
            value={formState.name}
            onChange={(event) => handleFieldChange("name", event.target.value)}
            className="h-12 rounded-2xl border border-white/12 bg-white/[0.04] px-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-bronze/70"
            placeholder="Your name"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-white/64">
            Email
          </span>
          <input
            required
            type="email"
            autoComplete="email"
            value={formState.email}
            onChange={(event) => handleFieldChange("email", event.target.value)}
            className="h-12 rounded-2xl border border-white/12 bg-white/[0.04] px-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-bronze/70"
            placeholder="name@example.com"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-white/64">
            Phone
          </span>
          <input
            autoComplete="tel"
            value={formState.phone}
            onChange={(event) => handleFieldChange("phone", event.target.value)}
            className="h-12 rounded-2xl border border-white/12 bg-white/[0.04] px-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-bronze/70"
            placeholder="Optional"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-white/64">
            Location / practice
          </span>
          <input
            value={formState.context}
            onChange={(event) => handleFieldChange("context", event.target.value)}
            className="h-12 rounded-2xl border border-white/12 bg-white/[0.04] px-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-bronze/70"
            placeholder="Optional"
          />
        </label>
      </div>

      <label className="hidden" aria-hidden="true">
        Company
        <input
          tabIndex={-1}
          autoComplete="off"
          value={formState.company}
          onChange={(event) => handleFieldChange("company", event.target.value)}
        />
      </label>

      <label className="grid gap-2">
        <span className="text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-white/64">
          {copy.detailLabel}
        </span>
        <textarea
          required
          rows={6}
          value={formState.details}
          onChange={(event) => handleFieldChange("details", event.target.value)}
          className="min-h-[10rem] rounded-[1.5rem] border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-bronze/70"
          placeholder="A few clear details are enough."
        />
      </label>

      <div className="flex flex-col gap-4 pt-2 md:flex-row md:items-center md:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center rounded-full bg-ivory px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending..." : copy.submitLabel}
        </button>

        <p className="text-sm text-white/52">A few clear details are enough.</p>
      </div>

      <div aria-live="polite" className="min-h-[1.5rem]">
        {feedback ? (
          <div
            className={
              status === "error"
                ? "rounded-[1.25rem] border border-[#f7b2b2]/30 bg-[#f7b2b2]/10 px-4 py-4"
                : "rounded-[1.25rem] border border-[#c7e5cb]/18 bg-[#c7e5cb]/10 px-4 py-4"
            }
          >
            <p className={status === "error" ? "text-sm font-semibold text-[#f7d0d0]" : "text-sm font-semibold text-[#d5ebd8]"}>
              {feedback.title}
            </p>
            <p className={status === "error" ? "mt-2 text-sm text-[#f7d0d0]/92" : "mt-2 text-sm text-[#d9eadc]/92"}>
              {feedback.body}
            </p>
            {status === "success" && submittedEmail ? (
              <p className="mt-2 text-sm text-[#d9eadc]/92">
                Confirmation was sent to {submittedEmail}.
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </form>
  );
}
