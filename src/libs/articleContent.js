import blogIndex from "@/data/blogIndex";
import offshore from "@/data/blogContentData/back-office-outsourcing-sop-documentation-offshore-teams.json";
import assistants from "@/data/blogContentData/virtual-assistants-and-ai-tools-lean-leadership-teams.json";
import * as original from "./blogContent";
export { getBlogHtml } from "./blogContent";

const guides = {
  "back-office-outsourcing-sop-documentation-offshore-teams": offshore,
  "virtual-assistants-and-ai-tools-lean-leadership-teams": assistants,
};

export const getBlogs = () => blogIndex;
export const getBlogBySlug = slug => blogIndex.find(post => post.slug === slug) || null;
export const getBlogContent = slug => Object.hasOwn(guides, slug) ? guides[slug] : original.getBlogContent(slug);

export function getRelatedBlogs(post, limit = 3) {
  const matches = original.getRelatedBlogs(post, limit);
  if (!post.guide) return matches;
  const companion = blogIndex.find(item => item.guide && item.slug !== post.slug);
  return [companion, ...matches].filter(Boolean).slice(0, limit);
}
