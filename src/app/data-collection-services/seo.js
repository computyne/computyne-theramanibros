import c from "./content.json";
import { serviceSearch } from "../_managed-data/search";

export const { route, pageMetadata, graph } = serviceSearch(c);

export const quoteConfig = {
  service: c.hero.title,
  focusFormPanel: true,
  sourcePage: route,
  eyebrow: "GET A QUOTE",
  title: "Get a data collection proposal",
  intro:
    "Tell us your target markets, required fields and update schedule. For AI review, describe one match your team finds difficult to verify.",
  intents: [
    {
      value: "quote",
      label: "Project quote",
      description: "New list or feed",
    },
    {
      value: "consult",
      label: "Discuss a workflow",
      description: "Sources and review rules",
    },
    { value: "pilot", label: "Pilot", description: "Check eligibility" },
  ],
  defaultIntent: "quote",
  submitLabel: "Send my enquiry",
  intentHeadings: {
    quote: "Request a quote",
    consult: "Discuss your workflow",
    pilot: "Request a pilot",
  },
  intentSubmitLabels: {
    quote: "Request my quote",
    consult: "Discuss my workflow",
    pilot: "Request my pilot",
  },
  conversionEvents: {
    quote: "data_collection_services_quote_request",
    consult: "data_collection_services_consult_request",
    pilot: "data_collection_services_pilot_request",
  },
  nextSteps: [
    {
      title: "Check source access",
      description: "We confirm which fields the sources can support.",
    },
    {
      title: "Agree the review rules",
      description: "You choose how we handle missing and conflicting values.",
    },
    {
      title: "Confirm cost and delivery",
      description:
        "We outline the sample, schedule and price for your project.",
    },
  ],
  contactPhone: "+1 402-513-7304",
  contactTel: "tel:+14025137304",
  messagePlaceholder:
    "Which sources, markets and fields? Include approximate volume, update frequency, preferred format and deadline.",
  privacy:
    "Use anonymised examples. Leave out passwords, personal records and confidential data. We can agree a secure transfer method separately.",
};
