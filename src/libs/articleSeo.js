import {articleGraph as baseArticleGraph, articleMetadata as baseMetadata, isoDate as baseIsoDate, SITE, BLOG, absolute} from "./blogSeo";
import {articleDetails, articleOutline, plain} from "./articleDetails";

// Retain the site's listing, sitemap and feed helpers.
export * from "./blogSeo";

// The editorial dates are calendar days. Local midnight in India falls on the previous UTC day.
export function isoDate(value) {
  return baseIsoDate(/^\d{1,2} [A-Za-z]+ \d{4}$/.test(value) ? value + " UTC" : value);
}

function withCalendarDates(post) {
  return {...post, date: isoDate(post.date), dateModified: isoDate(post.dateModified)};
}

// GuideArtwork serves the same full-size WebP for the article and link previews.
const guideImage = {width: 1500, height: 1000};

function articleKeywords(post, label) {
  return post.guide ? post.meta?.keywords || post.tags : [label, post.category];
}

export function articleMetadata(post) {
  const base = baseMetadata(withCalendarDates(post));
  const {title, description, label} = articleDetails(post);
  const keywords = articleKeywords(post, label);
  return {
    ...base, title, description, keywords,
    alternates: {...base.alternates, types: {"application/rss+xml": BLOG + "/rss.xml"}},
    openGraph: {
      ...base.openGraph, title, description, tags: post.guide ? post.tags : keywords,
      ...(post.guide && {images: base.openGraph.images.map(image => ({...image, ...guideImage, type: "image/webp"}))}),
      ...(post.authorProfile && {locale: "en_GB"}),
    },
    twitter: {...base.twitter, title, description},
  };
}

function sources(nodes, urls = new Set()) {
  for (const node of nodes) {
    if (typeof node === "string") continue;
    if (node.tag === "a" && node.attrs.href?.startsWith("https://")) urls.add(node.attrs.href);
    sources(node.children, urls);
  }
  return [...urls];
}

export function articleGraph(post, content) {
  const result = baseArticleGraph(withCalendarDates(post), content);
  const graph = result["@graph"];
  const node = type => graph.find(item => item["@type"] === type);
  const {description, label, summary} = articleDetails(post);
  const {sections, wordCount, minutes} = articleOutline(content);
  const article = node("BlogPosting");
  const page = node("WebPage");
  const publisher = node("Organization");
  if (post.authorProfile) {
    const {type, role, photo, bio, reviewer} = post.authorProfile;
    article["@type"] = "Article";
    article.author = type === "Organization"
      ? {"@type": type, "@id": publisher["@id"], name: post.author, url: publisher.url}
      : {"@type": "Person", name: post.author, jobTitle: role, image: absolute(photo), description: bio};
    // A software check is disclosed in the byline, never attributed to a human reviewer.
    if (reviewer?.type === "Person" || reviewer?.type === "Organization") {
      page.reviewedBy = {"@type": reviewer.type, name: reviewer.name};
    }
  }
  publisher.logo = { "@type": "ImageObject", url: absolute("/images/site-logo/blue-logo.svg") };
  node("BreadcrumbList").itemListElement.at(-1).name = label;
  page.description = description;
  page.datePublished = article.datePublished;
  page.dateModified = article.dateModified;
  graph.push({
    "@type": "Blog", "@id": BLOG + "#blog", url: BLOG, name: "Computyne Insights",
    publisher: {"@id": publisher["@id"]}, isPartOf: {"@id": SITE + "/#website"}, inLanguage: "en"
  });
  Object.assign(article, {
    description, abstract: summary, wordCount, timeRequired: "PT" + minutes + "M",
    keywords: articleKeywords(post, label), isAccessibleForFree: true,
    hasPart: sections.map(({id, label: name}) => ({
      "@type": "WebPageElement", "@id": page.url + "#" + id, name,
    })),
  });
  if (post.guide && node("ImageObject")) {
    Object.assign(node("ImageObject"), guideImage, {encodingFormat: "image/webp"});
  }

  // Use the visible checklist labels, in reading order, for the section's structured list.
  const checklist = content.body.find(item => item.attrs?.class === "guide-checklist");
  const section = article.hasPart.find(part => part["@id"] === page.url + "#checklist");
  if (section && checklist) {
    const items = checklist.children.flatMap(group => group.children[1].children);
    section.mainEntity = {
      "@type": "ItemList", name: section.name, numberOfItems: items.length,
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem", position: i + 1, name: plain(item.children).trim(),
      })),
    };
  }
  const citations = sources(content.body);
  if (citations.length) article.citation = citations;
  const faq = node("FAQPage");
  if (faq) {
    const questions = [];
    function visit(items) {
      for (const item of items) {
        if (typeof item === "string") continue;
        if (item.tag === "details" && item.attrs.class === "bl-faqItem") {
          const name = plain(item.children.filter(child => child.tag === "summary")).trim();
          const text = plain(item.children.filter(child => child.tag !== "summary")).trim();
          if (name && text) questions.push({"@type":"Question", name, acceptedAnswer:{"@type":"Answer", text}});
        } else visit(item.children);
      }
    }
    visit(content.body);
    faq.mainEntity = questions;
    page.hasPart = {"@id": faq["@id"]};
  }
  return result;
}
