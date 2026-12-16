import c from "./content.json";
import { serviceSearch } from "../_managed-data/search";

export const { route, pageMetadata, graph } = serviceSearch(c);

export const quoteConfig = {
  service: c.hero.title,
  focusFormPanel: true,
  sourcePage: route,
  eyebrow: "Get started",
  title: "Which field would you like us to check?",
  intro: "Describe one example or outline your full project. We’ll confirm which sources we can check, what you’ll receive and what the work will cost.",
  defaultIntent: "pilot",
  intents: [
    {
      value: "pilot",
      label: "Sample review",
      description: "Try one record",
      messageLabel: "Record and field to check",
      messagePlaceholder: "Our AI found two closing times for one location. Please check the branch website only, with no calls or emails.",
    },
    {
      value: "quote",
      label: "Request a quote",
      description: "Price a batch or ongoing work",
      messageLabel: "Project scope",
      messagePlaceholder: "How many records, which fields and markets, which sources and what deadline?",
    },
    {
      value: "consult",
      label: "Talk to us",
      description: "Plan a review process",
      messageLabel: "What would you like to discuss?",
      messagePlaceholder: "Describe how you collect your data and where human review could help.",
    },
  ],
  intentHeadings: { pilot: "Request a pilot", quote: "Request a quote", consult: "Discuss your workflow" },
  intentSubmitLabels: { pilot: "Request my sample review", quote: "Request my quote", consult: "Request a consultation" },
  conversionEvents: {
    consult: "data_validation_services_consult_request",
    quote: "data_validation_services_quote_request",
    pilot: "data_validation_services_pilot_request",
  },
  nextSteps: [
    { title: "Choose a field", description: "Share an anonymised example or an estimate of your volume." },
    { title: "Set the boundaries", description: "Name your sources and any website-only restrictions." },
    { title: "Agree on the review", description: "Confirm the output, timing and costs before work starts." },
  ],
  contactPhone: "+1 402-513-7304",
  contactTel: "tel:+14025137304",
  privacy: "Use anonymised sample records. Leave out personal data, passwords and confidential details.",
};
