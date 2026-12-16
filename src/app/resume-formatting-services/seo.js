import solutionItems from "./solutions.json";
import faqs from "./faq.json";

export const siteUrl = "https://www.computyne.com";
export const route = "/resume-formatting-services";
export const canonicalUrl = `${siteUrl}${route}`;
export const socialImage = `${siteUrl}/service-images/resume-formatting-hero-v7.webp`;

// Preserve the supplied route's approved metadata wording and business claims.
const title = "Resume Formatting Services for Recruiters | Computyne";
const description =
  "Outsource resume and CV formatting to Computyne. Get branded, ATS-friendly candidate profiles, bulk processing and human quality review for recruiters.";
const pageTitle =
  "Outsourced Resume Formatting Services for Recruitment Teams";
const serviceDescription =
  "Managed candidate document formatting, branded templates, bulk processing, structured resume data capture and quality review for recruitment teams.";
const socialAlt =
  "Raw candidate CVs converted into branded, ATS-friendly recruiter documents with quality review";

export const breadcrumbs = [
  ["Home", "/"],
  ["Document Processing", "/document-processing-services"],
  ["Resume Formatting", route],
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
    title: "Outsourced Resume & CV Formatting for Recruitment Teams",
    description:
      "Managed candidate document formatting, structured capture and quality review for recruitment agencies and hiring teams.",
    url: canonicalUrl,
    type: "website",
    siteName: "Computyne",
    locale: "en_GB",
    images: [
      {
        url: socialImage,
        width: 1280,
        height: 800,
        type: "image/webp",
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
  catalog: `${canonicalUrl}#catalog`,
  webpage: `${canonicalUrl}#webpage`,
  breadcrumb: `${canonicalUrl}#breadcrumb`,
  faq: `${canonicalUrl}#faq`,
};
const ref = (id) => ({ "@id": id });

// Capability names and FAQ answers use the same unchanged source files as the
// visible page. The unused legacy content.json and schema.json are not imported.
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
      name: "Resume and CV Formatting Services",
      serviceType: "Outsourced resume and CV formatting",
      url: canonicalUrl,
      description: serviceDescription,
      provider: ref(ids.organization),
      mainEntityOfPage: ref(ids.webpage),
      hasOfferCatalog: ref(ids.catalog),
    },
    {
      "@type": "OfferCatalog",
      "@id": ids.catalog,
      name: "Resume formatting solutions",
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
        width: 1280,
        height: 800,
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
      name: "Resume and CV formatting services FAQs",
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
