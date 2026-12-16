import solutionItems from "./solutions.json";
import faqs from "./faq.json";

export const siteUrl = "https://www.computyne.com";
export const route = "/freight-audit-services";
export const canonicalUrl = `${siteUrl}${route}`;
export const socialImage = `${siteUrl}/service-images/freight-audit-services-social.png`;

// Preserve the supplied route's approved metadata wording and business claims.
const title = "Freight Audit Services | Freight Bill Auditing | Computyne";
const description =
  "Outsource freight audit services to Computyne for carrier invoice validation, rate checks, dispute resolution, payment support and spend reporting.";
const pageTitle =
  "Outsourced Freight Audit Services for Better Cost Control";
const serviceDescription =
  "Computyne delivers outsourced freight audit services for logistics providers, shippers and finance teams, combining carrier invoice validation, contract rate verification, discrepancy resolution and payment support within a structured processing workflow. Control avoidable freight costs, improve billing accuracy and give your teams clearer visibility into transportation spend.";
const socialAlt =
  "Freight invoice, rate card and shipment evidence with a flagged charge variance";

export const breadcrumbs = [
  ["Home", "/"],
  ["Freight Audit Services", route],
];

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { absolute: title },
  description,
  alternates: { canonical: canonicalUrl },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Freight Audit Services for Better Cost Control | Computyne",
    description:
      "Validate carrier invoices, investigate billing discrepancies and prepare payment-ready freight records with managed audit support.",
    url: canonicalUrl,
    type: "website",
    siteName: "Computyne",
    locale: "en_GB",
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: socialAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: socialImage, alt: socialAlt }],
  },
};

const ids = {
  organization: `${siteUrl}/#organization`,
  service: `${canonicalUrl}#service`,
  catalog: `${canonicalUrl}#offer-catalog`,
  webpage: `${canonicalUrl}#webpage`,
  breadcrumb: `${canonicalUrl}#breadcrumb`,
  faq: `${canonicalUrl}#faq`,
};
const ref = (id) => ({ "@id": id });

// Capability names and FAQ answers use the same unchanged source files as the
// visible page. The legacy content.json and schemaBase.json are not imported.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ids.organization,
      name: "Computyne",
      url: `${siteUrl}/`,
    },
    {
      "@type": "Service",
      "@id": ids.service,
      name: "Freight Audit Services",
      serviceType: "Freight audit services",
      url: canonicalUrl,
      description: serviceDescription,
      provider: ref(ids.organization),
      mainEntityOfPage: ref(ids.webpage),
      hasOfferCatalog: ref(ids.catalog),
    },
    {
      "@type": "OfferCatalog",
      "@id": ids.catalog,
      name: "Freight audit solutions",
      numberOfItems: solutionItems.length,
      itemListElement: solutionItems.map((item, index) => ({
        "@type": "Offer",
        "@id": `${canonicalUrl}#capability-offer-${index + 1}`,
        name: item.title,
        url: `${canonicalUrl}#solutions`,
        offeredBy: ref(ids.organization),
        itemOffered: {
          "@type": "Service",
          "@id": `${canonicalUrl}#capability-${index + 1}`,
          name: item.title,
          provider: ref(ids.organization),
          isRelatedTo: ref(ids.service),
        },
      })),
    },
    {
      "@type": "WebPage",
      "@id": ids.webpage,
      url: canonicalUrl,
      name: pageTitle,
      description,
      inLanguage: "en-GB",
      publisher: ref(ids.organization),
      about: ref(ids.service),
      mainEntity: ref(ids.service),
      breadcrumb: ref(ids.breadcrumb),
      hasPart: ref(ids.faq),
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: socialImage,
        contentUrl: socialImage,
        width: 1200,
        height: 630,
        caption: socialAlt,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": ids.breadcrumb,
      itemListElement: breadcrumbs.map(([name, path], index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: new URL(path, siteUrl).href,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": ids.faq,
      url: `${canonicalUrl}#faq`,
      name: "Freight audit services FAQs",
      inLanguage: "en-GB",
      isPartOf: ref(ids.webpage),
      about: ref(ids.service),
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.title,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.text,
        },
      })),
    },
  ],
};
