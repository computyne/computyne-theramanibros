import c from "./content.json";
import { serviceSearch } from "../_managed-data/search";

export const { route, pageMetadata, graph } = serviceSearch(c);

export const quoteConfig = {
  service: c.hero.title,
  focusFormPanel: true,
  sourcePage: route,
  eyebrow: "GET A QUOTE",
  title: "Request a data extraction quote",
  intro:
    "Tell us what your source looks like and which columns you need back. If your AI already reads the files, describe one error you want us to check.",
  intents: [
    {
      value: "quote",
      label: "Project quote",
      description: "Files or batches",
    },
    {
      value: "consult",
      label: "Discuss a workflow",
      description: "Field mapping and checks",
    },
    {
      value: "pilot",
      label: "Sample extract",
      description: "Test your output",
    },
  ],
  defaultIntent: "quote",
  submitLabel: "Send my enquiry",
  intentHeadings: {
    quote: "Request a quote",
    consult: "Discuss your workflow",
    pilot: "Request a sample extract",
  },
  intentSubmitLabels: {
    quote: "Request my quote",
    consult: "Discuss my workflow",
    pilot: "Discuss my sample",
  },
  conversionEvents: {
    quote: "data_extraction_services_quote_request",
    consult: "data_extraction_services_consult_request",
    pilot: "data_extraction_services_pilot_request",
  },
  nextSteps: [
    {
      title: "Check the source format",
      description: "We identify the layouts and fields to test.",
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
    "Source format, fields, approximate volume, delivery format and deadline. For human review, describe an example of a flagged field.",
  privacy:
    "Use anonymised examples. Leave out passwords, personal records and confidential data. We can agree a secure transfer method separately.",
};
