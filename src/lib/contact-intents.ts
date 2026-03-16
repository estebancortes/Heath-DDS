export const contactIntentOrder = ["training", "care", "free-dental"] as const;

export type ContactIntent = (typeof contactIntentOrder)[number];

type ContactIntentCopy = {
  label: string;
  title: string;
  description: string;
  submitLabel: string;
  detailLabel: string;
  checklist: string[];
  successTitle: string;
  successBody: string;
  successNextStep: string;
};

export const contactIntentCopy: Record<ContactIntent, ContactIntentCopy> = {
  training: {
    label: "Training inquiry",
    title: "Start the training conversation.",
    description:
      "Share what you want to build in wisdom teeth surgery or IV sedation, and the inquiry will land in the right lane.",
    submitLabel: "Send training inquiry",
    detailLabel: "What are you looking to build or improve?",
    checklist: [
      "Which part of training matters most right now",
      "Your current practice or city",
      "Anything urgent or time-sensitive",
    ],
    successTitle: "Training inquiry delivered.",
    successBody: "Your inquiry was delivered to Heath's team.",
    successNextStep:
      "A member of the team will follow up using the email you provided. Keep an eye on that inbox for the next step.",
  },
  care: {
    label: "Care inquiry",
    title: "Start a wisdom teeth care inquiry.",
    description:
      "Use this route for focused wisdom teeth care questions, scheduling interest, or next-step guidance.",
    submitLabel: "Send care inquiry",
    detailLabel: "How can we help with care?",
    checklist: [
      "What kind of care you are seeking",
      "Who the inquiry is for",
      "Preferred timing or urgency",
    ],
    successTitle: "Care inquiry delivered.",
    successBody: "Your inquiry was delivered to the care team.",
    successNextStep:
      "Watch the email you submitted for follow-up about the next step in care.",
  },
  "free-dental": {
    label: "Free dental inquiry",
    title: "Ask about the free dental program.",
    description:
      "Use this route for free dental questions, event interest, or volunteer inquiries.",
    submitLabel: "Send free dental inquiry",
    detailLabel: "What would you like to know?",
    checklist: [
      "Whether you are asking for help or volunteering",
      "Your city or region",
      "Any details that will help route the request",
    ],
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
