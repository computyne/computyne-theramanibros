import blogs from "../../public/data/blogs.json";
import content_0 from "@/data/blogContentData/ai-ocr-invoice-processing-automation-2026.json";
import content_1 from "@/data/blogContentData/best-resume-processing-services-bulk-volumes.json";
import content_2 from "@/data/blogContentData/best-virtual-assistant-services-businesses-2026.json";
import content_3 from "@/data/blogContentData/bulk-invoice-validation-guide.json";
import content_4 from "@/data/blogContentData/consent-gap-ai-data-enrichment-services-2026.json";
import content_5 from "@/data/blogContentData/data-entry-outsourcing-what-businesses-should-know.json";
import content_6 from "@/data/blogContentData/ecommerce-invoice-processing.json";
import content_7 from "@/data/blogContentData/finance-and-accounting-bpo-benefits.json";
import content_8 from "@/data/blogContentData/freight-invoice-audit-checklist.json";
import content_9 from "@/data/blogContentData/how-invoice-validation-works.json";
import content_10 from "@/data/blogContentData/how-to-cleanse-data-in-excel.json";
import content_11 from "@/data/blogContentData/human-in-the-loop-real-estate-data-entry.json";
import content_12 from "@/data/blogContentData/human-oversight-in-automated-invoice-processing.json";
import content_13 from "@/data/blogContentData/invoice-processing-outsourcing-month-end-close.json";
import content_14 from "@/data/blogContentData/manage-ecommerce-product-catalog.json";
import content_15 from "@/data/blogContentData/outsource-real-estate-data-entry.json";
import content_16 from "@/data/blogContentData/outsource-vs-inhouse-freight-audit-roi-comparison.json";
import content_17 from "@/data/blogContentData/pre-vs-post-freight-audit-cost-savings.json";
import content_18 from "@/data/blogContentData/real-estate-data-collection-due-diligence.json";
import content_19 from "@/data/blogContentData/real-estate-data-collection-use-cases-and-sources.json";
import content_20 from "@/data/blogContentData/resume-formatting-services-guide.json";
import content_21 from "@/data/blogContentData/time-recruiters-waste-on-cv-formatting.json";
import content_22 from "@/data/blogContentData/what-is-a-prompt-engineer-and-why-hire-one.json";
import content_23 from "@/data/blogContentData/what-is-resume-parsing-a-beginners-guide.json";
import content_24 from "@/data/blogContentData/why-startups-hire-virtual-assistants.json";

const CONTENT = {
  "ai-ocr-invoice-processing-automation-2026": content_0,
  "best-resume-processing-services-bulk-volumes": content_1,
  "best-virtual-assistant-services-businesses-2026": content_2,
  "bulk-invoice-validation-guide": content_3,
  "consent-gap-ai-data-enrichment-services-2026": content_4,
  "data-entry-outsourcing-what-businesses-should-know": content_5,
  "ecommerce-invoice-processing": content_6,
  "finance-and-accounting-bpo-benefits": content_7,
  "freight-invoice-audit-checklist": content_8,
  "how-invoice-validation-works": content_9,
  "how-to-cleanse-data-in-excel": content_10,
  "human-in-the-loop-real-estate-data-entry": content_11,
  "human-oversight-in-automated-invoice-processing": content_12,
  "invoice-processing-outsourcing-month-end-close": content_13,
  "manage-ecommerce-product-catalog": content_14,
  "outsource-real-estate-data-entry": content_15,
  "outsource-vs-inhouse-freight-audit-roi-comparison": content_16,
  "pre-vs-post-freight-audit-cost-savings": content_17,
  "real-estate-data-collection-due-diligence": content_18,
  "real-estate-data-collection-use-cases-and-sources": content_19,
  "resume-formatting-services-guide": content_20,
  "time-recruiters-waste-on-cv-formatting": content_21,
  "what-is-a-prompt-engineer-and-why-hire-one": content_22,
  "what-is-resume-parsing-a-beginners-guide": content_23,
  "why-startups-hire-virtual-assistants": content_24
};

export const getBlogs = () => blogs;
export const getBlogBySlug = (slug) => blogs.find((blog) => blog.slug === slug) || null;
export const getBlogContent = slug => CONTENT[slug] || {body:[], further:[]};
const escapeHtml = value => String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const serialize = nodes => nodes.map(n => typeof n === "string" ? escapeHtml(n) : `<${n.tag}${Object.entries(n.attrs).map(([k,v])=>` ${k}="${escapeHtml(v)}"`).join("")}>${serialize(n.children)}</${n.tag}>`).join("");
export const getBlogHtml = (slug, content = getBlogContent(slug)) => {const {body,further}=content;return serialize(body)+"<!--BLOG_FURTHER-->"+serialize(further);};
export const getRelatedBlogs = (current, limit = 3, candidates = blogs) => {
  const tokens = (s = "") => new Set(s.toLowerCase().split(/[^a-z0-9]+/).filter((x) => x.length > 3));
  const currentTerms = tokens([current.category, current.title, ...(current.tags || [])].join(" "));
  return candidates.filter((b) => b.slug !== current.slug).map((b) => {
    const terms = tokens([b.category, b.title, ...(b.tags || [])].join(" "));
    const score = [...terms].filter((term) => currentTerms.has(term)).length + (b.category === current.category ? 4 : 0);
    return { blog: b, score };
  }).sort((a, b) => b.score - a.score).slice(0, limit).map((x) => x.blog);
};
