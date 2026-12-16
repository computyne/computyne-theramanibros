// SEO metadata + JSON-LD structured data for the case study pages.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.computyne.com").replace(/\/$/, "");
const SITE_NAME = "Computyne";

export const abs = (path = "") => (/^https?:/.test(path) ? path : `${SITE_URL}${encodeURI(path)}`);
export const caseUrl = (slug) => abs(`/case-studies/${slug}`);

// Social platforms read JPG more reliably than WebP
export const socialImage = (item) => item.story ? {
  url: abs(item.banner.replace(/-1200\.webp$/, "-social.jpg")),
  alt: item.imageAlt, width: 1200, height: 630,
} : ({
  url: abs(item.banner.replace(/(\/topics\/.*)-banner\.webp$/, "$1-social.jpg")),
  alt: item.imageAlt,
  ...(item.banner.includes("/topics/") ? { width: 1200, height: 621 } : {}),
});

export function buildMetadata({ title, description, url, keywords, images = [], type = "website", publishedTime, modifiedTime }) {
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    openGraph: {
      title, description, url, type, siteName: SITE_NAME, locale: "en_US", images,
      ...(type === "article" ? {
        authors: [SITE_NAME],
        ...(publishedTime ? { publishedTime } : {}),
        ...(modifiedTime ? { modifiedTime } : {}),
      } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const detailMetadata = (item) =>
  buildMetadata({
    title: item.meta.metaTitle || `${item.title} | ${SITE_NAME}`,
    description: item.meta.metaDescription || item.desc.slice(0, 160),
    keywords: [...new Set((item.meta.keywords || item.categories || []).filter(Boolean))].slice(0, 8),
    url: caseUrl(item.slug),
    images: item.banner ? [socialImage(item)] : [],
    type: "article",
    publishedTime: item.datePublished || undefined,
    modifiedTime: item.dateModified || item.datePublished || undefined,
  });

const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  telephone: "+1-402-513-7304",
};
const orgRef = { "@id": organization["@id"] };

const breadcrumbs = (url, trail) => ({
  "@type": "BreadcrumbList",
  "@id": `${url}#breadcrumb`,
  itemListElement: trail.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
});

const faqPage = (url, faqs) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});

export function listingSchema(cases, { title, description, faqs }) {
  const url = abs("/case-studies");
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en",
        publisher: orgRef,
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#list` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#list`,
        numberOfItems: cases.length,
        itemListElement: cases.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: caseUrl(c.slug) })),
      },
      breadcrumbs(url, [["Home", abs("/")], ["Case Studies", url]]),
      faqPage(url, faqs),
    ],
  };
}

export function detailSchema(item) {
  const url = caseUrl(item.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: item.meta.metaTitle || item.title,
        inLanguage: "en",
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: { "@id": `${url}#image` },
      },
      { "@type": "ImageObject", "@id": `${url}#image`, url: abs(item.banner), contentUrl: abs(item.banner), caption: item.imageAlt },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: item.title.slice(0, 110),
        description: item.meta.metaDescription || item.desc,
        abstract: item.brief || item.desc,
        articleSection: "Case Study",
        keywords: (item.meta.keywords || item.categories).join(", "),
        about: [item.industry, ...item.categories].map((name) => ({ "@type": "Thing", name })),
        image: { "@id": `${url}#image` },
        author: orgRef,
        publisher: orgRef,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        inLanguage: "en",
        ...(item.datePublished ? { datePublished: item.datePublished } : {}),
        ...(item.dateModified ? { dateModified: item.dateModified } : {}),
      },
      breadcrumbs(url, [["Home", abs("/")], ["Case Studies", abs("/case-studies")], [item.title, url]]),
      ...(item.faqs.length ? [faqPage(url, item.faqs)] : []),
    ],
  };
}
