import blogIndex from "@/data/blogIndex";
import budget from "@/data/blogContentData/outsourcing-budget-checklist.json";
import freight from "@/data/blogContentData/freight-invoice-audit-before-carrier-contract-renewal.json";
import offshore from "@/data/blogContentData/back-office-outsourcing-sop-documentation-offshore-teams.json";
import assistants from "@/data/blogContentData/virtual-assistants-and-ai-tools-lean-leadership-teams.json";
import * as original from "./blogContent";

const guides = {
  "outsourcing-budget-checklist": budget,
  "freight-invoice-audit-before-carrier-contract-renewal": freight,
  "back-office-outsourcing-sop-documentation-offshore-teams": offshore,
  "virtual-assistants-and-ai-tools-lean-leadership-teams": assistants,
};

export const getBlogs = () => blogIndex;
export const getBlogBySlug = slug => blogIndex.find(post => post.slug === slug) || null;
export const getBlogContent = slug => Object.hasOwn(guides, slug) ? guides[slug] : original.getBlogContent(slug);
export const getBlogHtml = slug => original.getBlogHtml(slug, getBlogContent(slug));

export function getRelatedBlogs(post, limit = 3) {
  const matches = original.getRelatedBlogs(post, limit, blogIndex);
  // Keep the two pilot guides paired regardless of publication order.
  const partner = {sop: "assistant", assistant: "sop"}[post.guide];
  if (!partner) return matches;
  const companion = blogIndex.find(item => item.guide === partner);
  return [companion, ...matches.filter(item => item !== companion)].filter(Boolean).slice(0, limit);
}
