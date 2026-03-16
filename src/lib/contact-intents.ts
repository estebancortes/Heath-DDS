export const contactIntentOrder = ["training", "care", "free-dental"] as const;

export type ContactIntent = (typeof contactIntentOrder)[number];

type ContactIntentCopy = {
  label: string;
  title: string;
  description: string;
  submitLabel: string;
  detailLabel: string;
  successTitle: string;
  successBody: string;
  successNextStep: string;
};

export const contactIntentCopy: Record<ContactIntent, ContactIntentCopy> = {
  training: {
    label: "Training inquiry",
    title: "Start the training conversation.",
    description:
      "For dentists exploring wisdom teeth surgery or IV sedation mentorship.",
    submitLabel: "Send training inquiry",
    detailLabel: "What are you looking to build or improve?",
    successTitle: "Training inquiry delivered.",
    successBody: "Your inquiry was delivered to Heath's team.",
    successNextStep:
      "A member of the team will follow up using the email you provided. Keep an eye on that inbox for the next step.",
  },
  care: {
    label: "Care inquiry",
    title: "Start a wisdom teeth care inquiry.",
    description:
      "For patients seeking wisdom teeth care, scheduling, or next-step guidance.",
    submitLabel: "Send care inquiry",
    detailLabel: "How can we help with care?",
    successTitle: "Care inquiry delivered.",
    successBody: "Your inquiry was delivered to the care team.",
    successNextStep:
      "Watch the email you submitted for follow-up about the next step in care.",
  },
  "free-dental": {
    label: "Free dental inquiry",
    title: "Ask about the free dental program.",
    description:
      "For patients seeking help and dentists asking about volunteering.",
    submitLabel: "Send free dental inquiry",
    detailLabel: "What would you like to know?",
    successTitle: "Free dental inquiry delivered.",
    successBody: "Your inquiry was delivered to Heath's team.",
    successNextStep:
      "Watch the email you submitted for follow-up about the free dental program.",
  },
};

export function normalizeContactIntent(value?: string): ContactIntent {
  if (value && contactIntentOrder.includes(value as ContactIntent)) {
    return value as ContactIntent;
  }

  return "training";
}
