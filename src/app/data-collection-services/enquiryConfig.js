import c from "./content.json";
const route = "/data-collection-services";
export const quoteConfig = {
  service: "Data Collection Services",
  sourcePage: route,
  eyebrow: "GET A QUOTE",
  title: c.contact[0],
  intro: c.contact[1],
  intents: [
    {
      value: "quote",
      label: "Request a quote",
      description: "Define scope and price",
    },
    {
      value: "pilot",
      label: "Start a free pilot",
      description: "Review sample eligibility",
    },
  ],
  defaultIntent: "quote",
  intentSubmitLabels: {
    quote: "Request a Quote",
    pilot: "Request a Free Pilot",
  },
  conversionEvents: {
    quote: "data_collection_quote_request",
    pilot: "data_collection_pilot_request",
  },
  nextSteps: [
    {
      title: "Agree the research brief",
      description: "Sources, fields and coverage.",
    },
    {
      title: "Define quality checks",
      description: "Verification and acceptance rules.",
    },
    {
      title: "Confirm delivery",
      description: "Format, refresh and agreed scope.",
    },
  ],
  messagePlaceholder:
    "Describe sources, required fields, coverage, volume, update frequency and delivery format.",
  privacy:
    "Do not include confidential records or personal data in this enquiry form.",
};
