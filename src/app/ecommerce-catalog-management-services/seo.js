import content from "./content.json";
import schema from "./schema.json";

const { title, description, canonical, alt } = content.seo;
const image = {
  url: "/service-images/ecommerce-catalog-management-services-og.png",
  width: 1200,
  height: 630,
  alt,
};

export const metadata = {
  metadataBase: new URL("/", canonical),
  title: { absolute: title },
  description,
  alternates: { canonical },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: { type: "website", siteName: "Computyne", title, description, url: canonical, locale: "en_GB", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image.url] },
};

// Keep the service catalog and FAQ answers in sync with the visible page.
export const structuredData = {
  ...schema,
  "@graph": schema["@graph"].map(node => {
    if (node["@type"] === "Service") {
      return {
        ...node,
        description: content.hero.description,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: node.name,
          itemListElement: content.roles.map(role => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: role.title, description: role.description },
          })),
        },
      };
    }
    if (node["@type"].includes("FAQPage")) {
      return {
        ...node,
        name: title,
        description,
        mainEntity: content.faqs.map(([, name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      };
    }
    return node;
  }),
};

export const quoteConfig = {
  service: "E-commerce Catalog Management Services",
  sourcePage: "/ecommerce-catalog-management-services",
  eyebrow: "Get started",
  title: "What would you like to list?",
  intro: "Describe one product or your entire range. We’ll confirm how we can help, what you’ll receive and what it will cost.",
  defaultIntent: "pilot",
  intents: [
    {
      value: "pilot",
      label: "Sample listing",
      description: "Try one SKU",
      messageLabel: "Product and target channel",
      messagePlaceholder: "We sell bedding on Shopify. Can you turn a supplier row into a listing and check the AI draft against the pack contents?",
    },
    {
      value: "quote",
      label: "Request a quote",
      description: "Price a project",
      messageLabel: "Catalog scope",
      messagePlaceholder: "Include your SKU count, channels, source formats, languages and target launch date.",
    },
    {
      value: "consult",
      label: "Ongoing support",
      description: "Plan regular updates",
      messageLabel: "Current catalog workflow",
      messagePlaceholder: "Which fields change regularly? Tell us how you handle supplier files, AI drafts and approvals today.",
    },
  ],
  intentHeadings: { pilot: content.hero.actions[0], quote: content.hero.actions[1], consult: "Plan ongoing support" },
  intentSubmitLabels: { pilot: "Request my sample listing", quote: "Request my quote", consult: "Discuss ongoing support" },
  conversionEvents: {
    consult: "ecommerce_catalog_management_services_consult_request",
    quote: "ecommerce_catalog_management_services_quote_request",
    pilot: "ecommerce_catalog_management_services_pilot_request",
  },
  nextSteps: [
    { title: "Describe your source", description: "Tell us if you have supplier sheets, PDFs, product images or AI drafts." },
    { title: "Choose the output", description: "Name your store, marketplace or PIM and the fields you need." },
    { title: "Agree on a sample", description: "We’ll confirm the review process, timing and fees before work begins." },
  ],
  contactPhone: "+1 402-513-7304",
  contactTel: "tel:+14025137304",
  privacy: "Use a public or anonymised example. Leave out supplier costs, account passwords and confidential launch details.",
};
