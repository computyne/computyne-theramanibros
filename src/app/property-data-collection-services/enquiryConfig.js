import c from "./content.json";
const route = "/property-data-collection-services";
export const quoteConfig = {
  service: "Property Data Collection Services",
  sourcePage: route,
  eyebrow: "GET IN TOUCH",
  title: c.final.title,
  intro: c.final.text,
  intents: [
    {
      value: "quote",
      label: "Get a quote",
      description: "Pricing for your property dataset requirements",
    },
    {
      value: "pilot",
      label: "Start a free pilot",
      description: "Evaluate a representative data sample",
    },
    {
      value: "consult",
      label: "Discuss requirements",
      description: "Define sources, property types and acceptance",
    },
  ],
  defaultIntent: "quote",
  intentSubmitLabels: {
    quote: "Request my quote",
    pilot: "Request my free pilot",
    consult: "Request a consultation",
  },
  conversionEvents: {
    quote: "property_data_collection_quote_request",
    pilot: "property_data_collection_pilot_request",
    consult: "property_data_collection_consultation_request",
  },
  nextSteps: [
    {
      title: "Share your requirements",
      description:
        "Target jurisdictions, property types, fields and approximate volumes.",
    },
    {
      title: "Agree collection and validation",
      description:
        "Approved sources, licence requirements and acceptance criteria.",
    },
    {
      title: "Evaluate the next step",
      description: "A tailored quote, consultation or representative pilot.",
    },
  ],
  contactPhone: "+1 402-513-7304",
  contactTel: "tel:+14025137304",
  messagePlaceholder:
    "Share your target markets, sources, property types, fields, approximate volumes and delivery frequency. Do not include confidential or restricted records.",
  privacy: c.contact.privacy,
};
