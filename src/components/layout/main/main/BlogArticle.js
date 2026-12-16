import InsightCard from "@/components/shared/blogs/InsightCard";
import BlogContentRenderer from "@/components/shared/blogs/BlogContentRenderer";
import {isoDate} from "@/libs/blogSeo";
import Link from "next/link";
import { getBlogHtml, getBlogContent, getRelatedBlogs } from "@/libs/blogContent";
import BlogImage from "@/components/shared/blogs/BlogImage";
import ArticleNavigation from "@/components/shared/blogs/ArticleNavigation";
import QuoteForm from "@/components/shared/blogs/BlogQuoteForm";
import BlogShare from "@/components/shared/blogs/BlogShare";

function readTime(html) {
  const words = html.replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}
function tocFromHtml(html, fallback = []) {
  const headings = [...html.matchAll(/<h2[^>]*id=["']([^"']+)["'][^>]*>([\s\S]*?)<\/h2>/gi)];
  const parsed = headings.map((m) => ({ id: m[1], label: m[2].replace(/<[^>]+>/g, "").trim() }));
  return parsed.length ? parsed : fallback.filter((x) => x.id && x.label);
}
export default function BlogArticle({ item }) {
  const raw = getBlogHtml(item.slug);
  const toc = tocFromHtml(raw, item.toc || []).filter(x => !/ravinder-singh|table-of-contents|further-reading/.test(x.id));
  const {body, further} = getBlogContent(item.slug);
  if (item.slug === "time-recruiters-waste-on-cv-formatting") toc.splice(Math.min(2,toc.length),0,{id:"calculate-your-own-cv-formatting-cost",label:"Calculate your own CV formatting cost"});
  toc.push({id:"quote-request",label:"Get a Free Quote"});
  const related = getRelatedBlogs(item, 3);
  const image = item.img || item.smallImg;
  const author = (item.author || "Computyne Editorial Team").replace(/^By:\s*/, "");
  const summary = item.answerSummary || item.meta?.metaDescription || item.subtitle || "Explore the key ideas, workflow considerations and practical takeaways in this Computyne insight.";
  return <div className="bl-page bl-article">
    <section className="bl-articleHero">
      <div className="bl-container">
        <nav className="bl-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/blog">Blog</Link><span aria-hidden="true">›</span><b aria-current="page">{item.title}</b></nav>
        <div className="bl-articleHeroGrid">
          <div className="bl-articleImage" aria-label={item.imgAlt || item.title}>
            <div className="bl-imgFallback"><b>COMPUTYNE INSIGHTS</b><span>{item.category || "Business insights"}</span></div>
            {image && <BlogImage src={image} alt={item.imgAlt || item.title} priority />}
          </div>
          <div className="bl-articleTitle">
            <span className="bl-category">{item.category}</span>
            <h1>{item.title}</h1>
            {item.subtitle && <p>{item.subtitle}</p>}
            <div className="bl-articleMeta">
              {author === "Ravinder Singh" ? <img className="bl-authorPhoto" src="/images/blog/authors/ravinder-singh.webp" alt="Ravinder Singh" width="48" height="48" /> : <span className="bl-authorMark" aria-hidden="true">C</span>}
              <span className="bl-authorIdentity"><b>{author}</b><small>Computyne Insights</small></span>
              <i aria-hidden="true"/><time dateTime={isoDate(item.date)}>{item.date || "Computyne Insights"}</time><i aria-hidden="true"/><span>{readTime(raw)}</span>{isoDate(item.dateModified) && <><i aria-hidden="true"/><span>Updated <time dateTime={isoDate(item.dateModified)}>{item.dateModified}</time></span></>}
            </div>
          </div>
        </div>
      </div>
    </section>
    <div className="bl-container bl-articleLayout">
      <aside className="bl-aside bl-tocAside" aria-label="Article navigation"><ArticleNavigation items={toc}/></aside>
      <article className="bl-content">
        <section className="bl-answerLead" aria-label="Article summary"><span>IN A NUTSHELL</span><p>{summary}</p></section>
        {<div className="bl-rich"><BlogContentRenderer nodes={body}/></div>}
        <div className="bl-quoteTheme"><QuoteForm caseStudyTitle={`Blog enquiry: ${item.title}`} /></div>
        {item.tags?.length > 0 && <div className="bl-tags"><b>Topics:</b>{item.tags.map((t) => <span key={t}>{t}</span>)}</div>}
        {further.length > 0 && <section className="bl-further"><div className="bl-rich"><BlogContentRenderer nodes={further}/></div></section>}
        <BlogShare slug={item.slug} title={item.title}/>
      </article>


    </div>
    {related.length > 0 && <section className="bl-related"><div className="bl-container"><div className="bl-sectionHead"><div><span className="bl-kicker">KEEP EXPLORING</span><h2>Related insights</h2></div><Link href="/blog">View all insights ↗</Link></div><div className="bl-grid">{related.map(b => <InsightCard key={b.slug} blog={b}/>)}</div></div></section>}

  </div>;
}
