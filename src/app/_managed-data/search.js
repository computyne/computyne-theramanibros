const site = "https://www.computyne.com";
const provider = { "@id": site + "/#organization" };

export function serviceSearch(c) {
  const { title, description, canonical } = c.seo;
  const route = new URL(canonical).pathname;
  const name = c.hero.title;
  const image = {
    url: site + "/service-images/" + c.kind + "-workflow.png",
    width: 1200,
    height: 630,
    alt: name + " — " + c.intro.example,
  };
  const pageMetadata = {
    metadataBase: new URL(site),
    title: { absolute: title },
    description,
    alternates: { canonical },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
    openGraph: {
      type: "website", siteName: "Computyne", locale: "en_US",
      title, description, url: canonical, images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };

  const ref = id => ({ "@id": canonical + "#" + id });
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", ...provider, name: "Computyne", url: site + "/" },
      {
        "@type": "WebPage",
        ...ref("webpage"),
        url: canonical,
        name,
        description,
        inLanguage: "en",
        publisher: provider,
        mainEntity: ref("service"),
        breadcrumb: ref("breadcrumb"),
        hasPart: ref("faq"),
        citation: c.cases.map(study => site + study.url),
        relatedLink: c.related.map(([, path]) => site + path),
        primaryImageOfPage: {
          "@type": "ImageObject", url: image.url, width: image.width, height: image.height,
          caption: image.alt,
        },
      },
      {
        "@type": "BreadcrumbList",
        ...ref("breadcrumb"),
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site + "/" },
          { "@type": "ListItem", position: 2, name, item: canonical },
        ],
      },
      {
        "@type": "Service",
        ...ref("service"),
        name,
        url: canonical,
        description: c.hero.description,
        provider,
        mainEntityOfPage: ref("webpage"),
        serviceType: name,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: c.solutionsTitle,
          itemListElement: c.services.map(item => ({
            "@type": "Offer",
            offeredBy: provider,
            itemOffered: {
              "@type": "Service", provider, name: item.title, description: item.description,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        ...ref("faq"),
        name: c.faqTitle,
        inLanguage: "en",
        isPartOf: ref("webpage"),
        about: ref("service"),
        mainEntity: c.faqs.map(([question, text]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ],
  };
  return { route, pageMetadata, graph };
}
