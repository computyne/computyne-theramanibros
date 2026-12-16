import c from "./content.json";

export const siteUrl = "https://www.computyne.com";
export const route = "/document-digitization-services";
export const canonicalUrl = c.meta.url;
export const socialImage = `${siteUrl}/service-images/${route.slice(1)}-social.png`;

const serviceName = "Document Digitisation Services";
const socialAlt = "Illustration of paper documents being scanned and converted into searchable PDF files, indexed metadata and an organised digital archive.";

export const breadcrumbs = [
  ["Home", "/"],
  [serviceName, route],
];

// Preserve the supplied metadata wording. An absolute title prevents a parent
// title template from repeating the Computyne suffix.
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { absolute: c.meta.title },
  description: c.meta.description,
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
    title: c.meta.title,
    description: c.meta.description,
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
    title: c.meta.title,
    description: c.meta.description,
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

// All capability and FAQ wording is derived from the same unchanged content
// file as the visible page. No case outcome is promoted to a service promise.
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
      name: serviceName,
      serviceType: serviceName,
      url: canonicalUrl,
      description: c.hero.description,
      provider: ref(ids.organization),
      mainEntityOfPage: ref(ids.webpage),
      hasOfferCatalog: ref(ids.catalog),
    },
    {
      "@type": "OfferCatalog",
      "@id": ids.catalog,
      name: c.services.title,
      numberOfItems: c.services.items.length,
      itemListElement: c.services.items.map((item, index) => ({
        "@type": "Offer",
        "@id": `${canonicalUrl}#capability-offer-${index + 1}`,
        name: item.title,
        url: `${canonicalUrl}#services`,
        offeredBy: ref(ids.organization),
        itemOffered: {
          "@type": "Service",
          "@id": `${canonicalUrl}#capability-${index + 1}`,
          name: item.title,
          description: item.text,
          provider: ref(ids.organization),
          isRelatedTo: ref(ids.service),
        },
      })),
    },
    {
      "@type": "WebPage",
      "@id": ids.webpage,
      url: canonicalUrl,
      name: c.hero.title,
      description: c.hero.description,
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
      name: `${serviceName} FAQs`,
      inLanguage: "en-GB",
      isPartOf: ref(ids.webpage),
      about: ref(ids.service),
      mainEntity: c.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};
