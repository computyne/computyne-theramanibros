// Server-side data layer. casestudies.json is the single source of truth:
// add an object there and its card + detail page are created automatically.
import data from "../../public/data/casestudies.json";

// First match wins. Add "industryGroup": "..." to a JSON item to override.
const INDUSTRIES = [
  [/health|medical/i, "Healthcare"],
  [/recruit|staffing/i, "Recruitment"],
  [/real estate|proptech/i, "Real Estate"],
  [/retail.*electronics|online retail|e-?commerce/i, "Ecommerce"],
  [/manufactur(ing|er).*logistics|heavy manufacturing/i, "Manufacturing"],
  [/automotive/i, "Automotive"],
  [/logistic|freight|transport/i, "Logistics"],
  [/telecom/i, "Telecom"],
  [/software|technology/i, "Technology"],
  [/consulting|research|advisory/i, "Consulting"],
];

// Each industry gets its own colours, so detail pages look distinct.
const THEMES = {
  Healthcare: { accent: "#086187", soft: "#e8f6fc" },
  Recruitment: { accent: "#5d39ba", soft: "#f2eeff" },
  "Real Estate": { accent: "#06664f", soft: "#e7f8f2" },
  Ecommerce: { accent: "#a51d5e", soft: "#fdedf5" },
  Manufacturing: { accent: "#465774", soft: "#eef1f6" },
  Automotive: { accent: "#aa2828", soft: "#fdeeee" },
  Logistics: { accent: "#8e5100", soft: "#fff5e4" },
  Telecom: { accent: "#244ea8", soft: "#ebf1ff" },
  Technology: { accent: "#086069", soft: "#e6f7f8" },
  Consulting: { accent: "#78491e", soft: "#f8f0e8" },
};
const DEFAULT_THEME = { accent: "#a03e0b", soft: "#fff1ea" };

const decode = (s = "") =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;/g, "’")
    .replace(/&nbsp;/g, " ")
    .trim();

// clientProfile is stored as HTML strings: turn them into { label, value }
function parseProfile(list = []) {
  return list
    .map((html) => ({
      label: decode(html.match(/<span>([\s\S]*?)<\/span>/)?.[1]),
      value: decode(html.match(/<h6[^>]*>([\s\S]*?)<\/h6>/)?.[1]),
    }))
    .filter((p) => p.label && p.value);
}

// Drops the old template's animation classes and icons (they can hide content)
const cleanHtml = (html = "") =>
  html
    .replace(/<i class="tji-[^"]*"><\/i>/g, "")
    .replace(/\s*\b(wow|fadeInUp)\b/g, "")
    .replace(/\sdata-wow-delay="[^"]*"/g, "");

// Question-and-answer text (for readers, answer engines and FAQPage schema).
// It is built only from the case study's own text. Add "faqs": [{ "question", "answer" }]
// to a JSON item to write your own.
const sentence = (s = "") => {
  const t = s.trim().replace(/[:;,.\s]+$/, "");
  return t ? `${t}.` : "";
};

function keyPoints(html = "") {
  const titled = [...html.matchAll(/<p class="solution-title">([\s\S]*?)<\/p>/g)];
  const found = titled.length ? titled : [...html.matchAll(/<strong>([\s\S]*?)<\/strong>/g)];
  return found.map((m) => decode(m[1]).replace(/^\d+\.\s*/, "").replace(/[:.]+$/, "")).filter(Boolean);
}

function buildFaqs(item, profile, sections) {
  const topic = (item.category?.[0] || "business process").toLowerCase();
  const answerFrom = (re) => {
    const section = sections.find((x) => re.test(x.title));
    if (!section) return "";
    const points = keyPoints(section.html);
    return [sentence(section.subLine), points.length ? `The work focused on ${points.join("; ")}.` : ""]
      .filter(Boolean)
      .join(" ");
  };

  const results = (item.kpiData || [])
    .filter((k) => k.label && (k.value || k.symbol))
    .map((k) => `${k.label}: ${k.value || ""}${k.symbol || ""}`);

  const challenge = answerFrom(/challenge/i) || decode(item.desc);
  const approach = answerFrom(/solution/i) || decode(item.brief || item.desc);
  const services = (item.category || []).filter(Boolean);

  return [
    {
      question: `What challenge did this ${topic} case study address?`,
      answer: challenge,
    },
    {
      question: "How did Computyne approach the project?",
      answer: approach,
    },
    {
      question: "What results did the project achieve?",
      answer: results.length
        ? `The case study reports the following outcomes: ${results.join("; ")}.`
        : decode(item.desc),
    },
    {
      question: "Which services were included in the project?",
      answer: services.length
        ? `The project included ${services.join(", ")}.`
        : "",
    },
  ].filter((faq) => faq.answer);
}

// Pull concise, source-backed points from the authored challenge/solution markup.
// These feed the visual workflow panel on each detail page; no metrics or claims are invented.
function extractVisualItems(html = "", mode = "challenge") {
  const tag = mode === "solution" ? /<li[^>]*>([\s\S]*?)<\/li>/g : /<li[^>]*>([\s\S]*?)<\/li>/g;
  return [...html.matchAll(tag)].map((match) => {
    const raw = match[1];
    const heading = raw.match(mode === "solution" ? /<h3[^>]*>([\s\S]*?)<\/h3>/i : /<strong[^>]*>([\s\S]*?)<\/strong>/i);
    const body = raw
      .replace(/<h3[^>]*>[\s\S]*?<\/h3>/i, "")
      .replace(/<strong[^>]*>[\s\S]*?<\/strong>/i, "")
      .replace(/<p[^>]*>/gi, " ").replace(/<\/p>/gi, " ")
      .replace(/<span[^>]*>/gi, " ").replace(/<\/span>/gi, " ");
    const clean = (value) => decode(value.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " "));
    return { title: clean(heading?.[1] || ""), text: clean(body) };
  }).filter((point) => point.title || point.text).slice(0, 4);
}

function normalize(item) {
  const story = item.story;
  const profile = parseProfile(item.clientProfile);
  const find = (...labels) => profile.find((p) => labels.includes(p.label))?.value || "";
  const rawIndustry = find("Industry");
  const industry =
    item.industryGroup ||
    INDUSTRIES.find(([re]) => re.test(rawIndustry))?.[1] ||
    "Other";

  // Skip sections that are exact copies of an earlier one
  const seen = new Set();
  const sections = (item.content || [])
    .filter((s) => {
      const key = `${s.title}|${s.data}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((s, i) => ({
      id: `section-${i + 1}`,
      title: s.title,
      subLine: s.subLine || "",
      ...(story ? {text: s.data} : {html: cleanHtml(s.data).replace('<div class="cs-tableWrap">',
        `<div class="cs-tableWrap" role="region" aria-labelledby="section-${i + 1}-title" tabindex="0">`)}),
    }));

  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    desc: decode(item.desc),
    brief: item.brief || "",
    img: item.img || "",
    imageAlt: item.imageAlt || `${item.title} - case study illustration`,
    story,
    clientType: story?.client || find("Company Type"),
    industryDetail: rawIndustry,
    datePublished: item.datePublished || "",
    dateModified: item.dateModified || item.datePublished || "",
    banner: item.detailsImg || item.img || "",
    categories: item.category || [],
    industry,
    theme: THEMES[industry] || DEFAULT_THEME,
    location: story?.location || find("Headquarters", "Location", "Region").replace(/\s*\(.*\)/, ""),
    profile,
    sections,
    visual: {
      challenges: extractVisualItems(sections.find((s) => /challenge/i.test(s.title))?.html || "", "challenge"),
      solutions: extractVisualItems(sections.find((s) => /solution/i.test(s.title))?.html || "", "solution"),
    },
    kpis: (item.kpiData || [])
      .filter((k) => k.label && (k.value || k.symbol))
      .map((k) => ({ label: k.label, value: k.value || "", symbol: k.symbol || "" })),
    quote: item.clientWords?.data
      ? { text: decode(item.clientWords.data).replace(/^["“]|["”]$/g, ""), by: item.clientWords.by }
      : null,
    services: item.showedIn || [],
    meta: item.meta || {},
    faqs: item.faqs?.length ? item.faqs : buildFaqs(item, profile, sections),
  };
}

const all = data.map(normalize).sort((a,b) =>
  (a.story?.order ?? data.length) - (b.story?.order ?? data.length)
);

export const getAllCaseStudies = () => all;

export const getCaseStudyBySlug = (slug) => all.find((c) => c.slug === slug) || null;

// Only what the listing cards need, so the browser does not download full articles
export const getCaseStudyCards = () =>
  all.map(({ id, slug, title, desc, img, imageAlt, categories, industry, theme, location, kpis, story, banner }) => ({
    id, slug, title, desc, img, imageAlt, categories, industry, theme, location, kpis: kpis.slice(0, 3),
    ...(story && { illustration: banner, service: story.service }),
  }));

export function getRelatedCaseStudies(current, limit = 3) {
  const score = (c) =>
    (c.industry === current.industry ? 2 : 0) +
    c.categories.filter((x) => current.categories.includes(x)).length;
  return getCaseStudyCards()
    .filter((c) => c.slug !== current.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}
