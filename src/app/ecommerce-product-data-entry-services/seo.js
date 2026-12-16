import content from "./content.json";
import schema from "./schema.json";

const { title, description, canonical, alt } = content.seo;
const image = {
  url: "/service-images/ecommerce-product-data-entry-services-og.png",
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

// Keep the service descriptions and FAQ answers in sync with the visible page.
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
  service: "eCommerce Product Data Entry Services",
  sourcePage: "/ecommerce-product-data-entry-services",
  eyebrow: "Get started",
  title: "What do you need to upload?",
  intro: "Tell us where the product data comes from and where it needs to go. We’ll confirm the work, timing and fees before we start.",
  defaultIntent: "pilot",
  intents: [
    {
      value: "pilot",
      label: "Sample file",
      description: "Try a few SKUs",
      messageLabel: "Sample products and target platform",
      messagePlaceholder: "We have supplier PDFs and an AI spreadsheet for home textiles. Can you check the sizes and prepare sample rows for Shopify?",
    },
    {
      value: "quote",
      label: "Project quote",
      description: "Price a batch",
      messageLabel: "Batch size and upload requirements",
      messagePlaceholder: "How many SKUs and variants? Tell us about your source files, target stores, languages and deadline.",
    },
    {
      value: "consult",
      label: "Ongoing support",
      description: "Plan recurring updates",
      messageLabel: "What changes regularly?",
      messagePlaceholder: "Tell us how often you receive new products, price updates or AI exceptions and who approves publication.",
    },
  ],
  intentHeadings: { pilot: content.hero.actions[0], quote: content.hero.actions[1], consult: "Plan ongoing support" },
  intentSubmitLabels: { pilot: "Request my sample file", quote: "Request my quote", consult: "Discuss ongoing support" },
  conversionEvents: {
    consult: "ecommerce_product_data_entry_services_consult_request",
    quote: "ecommerce_product_data_entry_services_quote_request",
    pilot: "ecommerce_product_data_entry_services_pilot_request",
  },
  nextSteps: [
    { title: "Describe your source", description: "A supplier sheet, PDF, AI export or public product page is a useful starting point." },
    { title: "Choose a destination", description: "Name your store or marketplace and the fields you need to populate." },
    { title: "Confirm the handover", description: "Agree on sample rows, review checks and who will upload the final file." },
  ],
  contactPhone: "+1 402-513-7304",
  contactTel: "tel:+14025137304",
  privacy: "Use a public or anonymised product example. Leave out passwords, supplier costs and confidential launch details.",
};
