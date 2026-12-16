import c from "./flagshipContent.json";

export const siteUrl = "https://www.computyne.com";
export const route = "/invoice-processing-services";
export const canonicalUrl = `${siteUrl}${route}`;
export const socialImage = `${siteUrl}/service-images/invoice-processing-services-social.png`;

const headline = `${c.hero.title} ${c.hero.qualifier}`;
const title = "Outsource Invoice Processing Services | Computyne";
const description =
  "Outsource invoice entry, matching and exception handling, or send only the fields your AI or OCR flags. Get verified data for SAP, Oracle or NetSuite.";
const socialAlt =
  "Computyne invoice processing with human verification of AI-extracted values.";

export const breadcrumbs = [
  ["Home", "/"],
  ["Document Processing", "/document-processing-services"],
  ["Invoice Processing Services", route],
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
    title: headline,
    description,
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
    title: headline,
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

// Derive capability descriptions and FAQ answers from the same data
// as the visible page.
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
      name: headline,
      serviceType: [
        "Human-in-the-loop invoice validation",
        "AI and OCR invoice verification",
        "Three-way invoice matching",
        "Outsourced accounts payable",
      ],
      audience: ["Accounts payable teams", "Financial controllers", "Invoice and expense software providers"]
        .map(audienceType => ({ "@type": "Audience", audienceType })),
      url: canonicalUrl,
      description: c.hero.description,
      provider: ref(ids.organization),
      mainEntityOfPage: ref(ids.webpage),
      hasOfferCatalog: ref(ids.catalog),
    },
    {
      "@type": "OfferCatalog",
      "@id": ids.catalog,
      name: "Invoice processing solutions",
      numberOfItems: c.solutions.length,
      itemListElement: c.solutions.map((item, index) => ({
        "@type": "Offer",
        "@id": `${canonicalUrl}#capability-offer-${index + 1}`,
        name: item.title,
        url: `${canonicalUrl}#solutions`,
        offeredBy: ref(ids.organization),
        itemOffered: {
          "@type": "Service",
          "@id": `${canonicalUrl}#capability-${index + 1}`,
          name: item.title,
          description: item.description,
          provider: ref(ids.organization),
          isRelatedTo: ref(ids.service),
        },
      })),
    },
    {
      "@type": "WebPage",
      "@id": ids.webpage,
      url: canonicalUrl,
      name: headline,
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
      name: "Invoice processing and AI verification FAQs",
      inLanguage: "en-GB",
      isPartOf: ref(ids.webpage),
      about: ref(ids.service),
      mainEntity: c.faqs.map((item) => ({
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
