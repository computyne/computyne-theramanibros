import Link from "next/link";
import InsightCard from "@/components/shared/blogs/InsightCard";
import BlogContentRenderer from "@/components/shared/blogs/BlogContentRenderer";
import BlogImage from "@/components/shared/blogs/BlogImage";
import PostNavigation from "@/components/shared/blogs/PostNavigation";
import {ArticleArtwork, ArticleWave} from "@/components/shared/blogs/ArticleArtwork";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import PostShare from "@/components/shared/blogs/PostShare";
import Icon from "@/app/_data-services-shared/HireIcon";
import {BLOG, isoDate} from "@/libs/articleSeo";
import {getBlogContent, getRelatedBlogs} from "@/libs/articleContent";
import {articleDetails, articleOutline, prepareBody} from "@/libs/articleDetails";
import GuideArtwork from "@/components/shared/blogs/GuideArtwork";

import "./article.css";
import "./operationsGuides.css";
import "./assistantGuide.css";
import "./reviewGuides.css";

function AuthorNote({profile}) {
  const {bio, reviewer} = profile;
  if (!bio && !reviewer) return null;
  return <aside className="author-note" aria-label="About the author and review">
    {bio && <p>{bio}</p>}
    {reviewer && <div className="author-review">
      <Icon name="review" size={18}/>
      <span>Reviewed by <strong>{reviewer.name}</strong> {reviewer.scope}.</span>
    </div>}
  </aside>;
}

export default function BlogArticle({item}) {
  const content = getBlogContent(item.slug);
  const outline = articleOutline(content);
  const {label, icon, badge, author, summary} = articleDetails(item);
  const photo = item.authorProfile?.photo || (author === "Ravinder Singh" && "/images/blog/authors/ravinder-singh.webp");
  const {body, further} = content;
  const related = getRelatedBlogs(item, 3);
  const toc = [...outline.sections, {id:"quote-request", label:"Get a Free Quote", intent:"quote"}];
  const guide = item.guide;
  const path = `/blog/${item.slug}`;
  const isSop = guide === "sop";
  const isPilot = isSop || guide === "assistant";
  const sampleId = isSop ? "invoice-sop" : "case-snapshot";
  const artwork = <ArticleArtwork icon={icon} badge={badge}/>;
  const length = item.title.length;
  const titleSize = length > 80 ? "extended" : length > 71 ? "long" : length > 60 ? "regular" : "compact";
  return <>
    <article className="insight-post" aria-labelledby="post-title" data-guide={guide} data-review={item.example ? "" : undefined}>
      <section className="post-hero">
        <div className="post-photo">
          {guide ? <GuideArtwork item={item}/> :
            <BlogImage key={item.slug} src={item.img || item.smallImg} alt={item.imgAlt || item.title} priority/>}
          {artwork}
        </div>
        <ArticleWave/>
        <div className="bl-container post-grid">
          <div className="post-copy">
            <nav className="post-crumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/"><Icon name="house" size={15}/>Home</Link></li>
                <li><Link href="/blog">Blog</Link></li>
                <li aria-current="page">{label}</li>
              </ol>
            </nav>
            <span className="post-label">{item.category}</span>
            <h1 id="post-title" data-size={titleSize}>{item.title}</h1>
            {item.subtitle && <p>{item.subtitle}</p>}
            <div className="post-meta">
              <span className="post-byline">
                {photo ?
                  <img src={photo} alt="" width="44" height="44"/> :
                  <Icon name="team" size={28}/>}
                <span><strong>{author}</strong><small>{item.authorProfile?.role || "Computyne Insights"}</small></span>
              </span>
              <time dateTime={isoDate(item.date)}><Icon name="assistant" size={16}/>{item.date}</time>
              {isoDate(item.dateModified) && item.dateModified !== item.date && <time dateTime={isoDate(item.dateModified)}>Updated {item.dateModified}</time>}
              <span><Icon name="clock" size={16}/>{outline.minutes} min read</span>
            </div>
            {item.example && <div className="guide-buttons">
              <a href="#checklist" className="review-jump"><Icon name="list" size={19}/>Use the checklist</a>
              <a href="#calculator">
                Open calculator <span aria-hidden="true">↓</span>
              </a>
            </div>}
            {isPilot && <div className="guide-buttons">
              <a href={path} data-scroll-target="quote-request" data-quote-intent="pilot">
                Start a free pilot <Icon name="arrow" size={18}/>
              </a>
              <a href={path} data-scroll-target={sampleId}>
                {isSop ? "View the sample SOP" : "View the case snapshot"} <span aria-hidden="true">↓</span>
              </a>
            </div>}
          </div>
        </div>
      </section>
      {!guide && summary && <section className="bl-container post-summary" aria-label="Article summary">
        {artwork}
        <span className="post-label">In a nutshell</span>
        <p>{summary}</p>
      </section>}
      <div className="bl-container post-layout">
        <PostNavigation items={toc} path={path}/>
        <div className="post-main">
          <div className="post-body"><BlogContentRenderer nodes={guide ? body : prepareBody(body)} path={path} example={item.example}/></div>
          {item.authorProfile && <AuthorNote profile={item.authorProfile}/>}
          {item.tags?.length > 0 && <div className="post-tags"><strong>Topics:</strong>{item.tags.map(t => <span key={t}>{t}</span>)}</div>}
          {further.length > 0 && <section className="post-body post-further"><BlogContentRenderer nodes={further} path={path}/></section>}
          <PostShare url={`${BLOG}/${item.slug}`} title={item.title}/>
        </div>
      </div>
    </article>
    {related.length > 0 && <section className="post-related bl-page">
      <div className="bl-container">
        <div className="post-section-head">
          <div><span className="post-label">Keep exploring</span><h2>Related insights</h2></div>
          <Link href="/blog">View all insights <Icon name="arrow" size={18}/></Link>
        </div>
        <div className="post-cards">{related.map(b => <InsightCard key={b.slug} blog={b}/>)}</div>
      </div>
    </section>}
    <ServiceQuoteForm id="quote-request" config={{
      sourcePage: path,
      article: item.title,
      service: item.service || "Data, BPO & AI services",
      title: "Discuss your project.",
      intro: "Tell us which workflow you need help with and how much work it involves. We'll use those details to prepare a quote.",
      ...(isPilot && {
        service: isSop ? "Managed offshore resources" : "Virtual assistant services",
        title: isSop ? "Which process would you like to pilot?" : "Which tasks would you like to delegate?",
        intro: isSop
          ? "Tell us what starts the task, how often it comes up and what a good result looks like."
          : "Tell us which tasks take up your week, which tools you use and where you need someone to review the work.",
        intentHeadings: {pilot: "Start a free pilot"},
        intentSubmitLabels: {pilot: "Request my free pilot"},
      }),
    }}/>
  </>;
}
