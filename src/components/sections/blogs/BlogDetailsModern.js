"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import cleanFragmentLinks from "@/libs/cleanFragmentLinks";

const wordCountFromHtml = (html = "") => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/gi, " ").trim().split(/\s+/).filter(Boolean).length;
const estimateReadTime = (html) => `${Math.max(1, Math.ceil(wordCountFromHtml(html) / 210))} min read`;
const makeId = (value = "") => value.toLowerCase().replace(/<[^>]+>/g, "").replace(/&amp;/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const BlogDetailsModern = ({ currentItem, allBlogs = [], htmlContent = "", option }) => {
    const { title, subtitle, author = "Computyne Editorial Team", date, category, img, smallImg, imgAlt, smallImgAlt, tags = [], toc = [], meta = {} } = currentItem || {};
    const [activeSection, setActiveSection] = useState(toc[0]?.id || "");
    const [copied, setCopied] = useState(false);
    const readTime = useMemo(() => currentItem?.readTime || estimateReadTime(htmlContent), [currentItem?.readTime, htmlContent]);
    const heroImage = img || smallImg;
    const related = allBlogs.filter((item) => item.slug !== currentItem?.slug && (item.category === category || item.tags?.some((tag) => tags.includes(tag)))).slice(0, 3);
    const fallbackRelated = related.length ? related : allBlogs.filter((item) => item.slug !== currentItem?.slug).slice(0, 3);

    useEffect(() => {
        if (!toc.length) return;
        const updateActive = () => {
            const current = toc.filter(({ id }) => {
                const node = document.getElementById(id);
                return node && node.getBoundingClientRect().top <= 170;
            }).at(-1);
            if (current) setActiveSection(current.id);
        };
        updateActive();
        window.addEventListener("scroll", updateActive, { passive: true });
        return () => window.removeEventListener("scroll", updateActive);
    }, [toc]);

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch (_) { setCopied(false); }
    };

    return (
        <div className="cp-blog-article">
            <style>{articleStyles}</style>
            <section className="cp-article-hero">
                <div className="cp-article-orb cp-article-orb-one" />
                <div className="cp-article-orb cp-article-orb-two" />
                <div className="container cp-article-hero-inner">
                    <nav className="cp-article-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blog">Insights</Link><span>/</span><span>{category || "Article"}</span></nav>
                    <div className="cp-article-kicker"><span>{category || "Computyne Insights"}</span><i /> <span>Expert perspectives</span></div>
                    <h1>{title}</h1>
                    {subtitle && <p className="cp-article-subtitle">{subtitle}</p>}
                    <div className="cp-article-byline">
                        <span className="cp-author-avatar" aria-hidden="true">{(author.replace(/^By:\s*/i, "").trim()[0] || "C").toUpperCase()}</span>
                        <span className="cp-author-name">{author.replace(/^By:\s*/i, "")}</span><span className="cp-meta-dot" />
                        {date && <time>{date}</time>}<span className="cp-meta-dot" /><span>{readTime}</span>
                        <button type="button" className="cp-share-link" onClick={copyLink} aria-label="Copy article link">{copied ? "Link copied" : "Share article ↗"}</button>
                    </div>
                    {heroImage && <div className="cp-article-cover"><Image src={heroImage} alt={imgAlt || smallImgAlt || title || "Article cover image"} width={1440} height={720} priority sizes="(max-width: 768px) 100vw, 1200px" /></div>}
                </div>
            </section>

            <section className="cp-article-main container">
                <div className="cp-article-grid">
                    <article className="cp-article-body" aria-label="Article content">
                        <div className="cp-article-html" dangerouslySetInnerHTML={{ __html: cleanFragmentLinks(htmlContent) }} />
                        {tags.length > 0 && <div className="cp-article-tags"><strong>Topics:</strong>{tags.slice(0, 8).map((tag) => <span key={tag}>{tag}</span>)}</div>}
                        <div className="cp-article-author-card"><div className="cp-author-avatar cp-author-avatar-large">{(author.replace(/^By:\s*/i, "").trim()[0] || "C").toUpperCase()}</div><div><small>ABOUT THE AUTHOR</small><h3>{author.replace(/^By:\s*/i, "")}</h3><p>Insights from the Computyne team on business process outsourcing, data operations and practical technology-enabled workflows.</p></div></div>
                        <div className="cp-article-nextprev">{option?.prevItem?.slug && <Link href={`/blog/${option.prevItem.slug}`}><small>PREVIOUS ARTICLE</small><strong>← {option.prevItem.title}</strong></Link>}{option?.nextItem?.slug && <Link href={`/blog/${option.nextItem.slug}`}><small>NEXT ARTICLE</small><strong>{option.nextItem.title} →</strong></Link>}</div>
                    </article>
                    <aside className="cp-article-sidebar">
                        {toc.length > 0 && <div className="cp-article-toc"><span className="cp-sidebar-eyebrow">READING GUIDE</span><h2>In this article</h2><nav>{toc.map((item, index) => <a key={item.id} href="." data-scroll-target={item.id} className={activeSection === item.id ? "is-active" : ""}><span>{String(index + 1).padStart(2, "0")}</span>{item.label}</a>)}</nav></div>}
                        <div className="cp-article-cta"><span>NEED OPERATIONAL SUPPORT?</span><h3>Let’s make your processes work smarter.</h3><p>Talk to our team about scalable data and back-office support.</p><Link href="/contact-us">Discuss your project <b>↗</b></Link></div>
                    </aside>
                </div>
            </section>

            {fallbackRelated.length > 0 && <section className="cp-related-section"><div className="container"><div className="cp-related-heading"><div><span className="cp-sidebar-eyebrow">KEEP EXPLORING</span><h2>Related insights</h2></div><Link href="/blog">View all insights ↗</Link></div><div className="cp-related-grid">{fallbackRelated.map((item) => <Link className="cp-related-card" href={`/blog/${item.slug}`} key={item.slug}><div className="cp-related-image">{(item.smallImg || item.img) && <Image src={item.smallImg || item.img} alt={item.smallImgAlt || item.imgAlt || item.title} width={520} height={300} sizes="(max-width: 768px) 100vw, 33vw" />}</div><span>{item.category}</span><h3>{item.title}</h3><small>{item.readTime || "Read article"} <b>↗</b></small></Link>)}</div></div></section>}
        </div>
    );
};

const articleStyles = `
.cp-blog-article{--cp-navy:#10213a;--cp-orange:#ff641f;--cp-muted:#64748b;color:var(--cp-navy);background:#fff}.cp-article-hero{position:relative;overflow:hidden;padding:44px 0 54px;background:linear-gradient(120deg,#f7f9fc 0%,#fff 56%,#fff3ec 100%)}.cp-article-hero:before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(16,33,58,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(16,33,58,.035) 1px,transparent 1px);background-size:48px 48px;mask-image:linear-gradient(90deg,#000,transparent 78%);pointer-events:none}.cp-article-orb{position:absolute;border:1px solid rgba(255,100,31,.16);border-radius:50%;pointer-events:none}.cp-article-orb-one{width:360px;height:360px;right:-90px;top:-180px}.cp-article-orb-two{width:520px;height:520px;right:-170px;top:-250px}.cp-article-hero-inner{position:relative;z-index:1}.cp-article-breadcrumb{display:flex;gap:11px;align-items:center;color:#7b8798;font-size:13px;margin-bottom:40px}.cp-article-breadcrumb a{color:#52627a}.cp-article-breadcrumb a:hover{color:var(--cp-orange)}.cp-article-kicker{display:flex;align-items:center;gap:11px;color:var(--cp-orange);font-size:12px;font-weight:800;letter-spacing:.11em;text-transform:uppercase;margin-bottom:18px}.cp-article-kicker span:first-child{padding:8px 13px;background:#fff0e8;border:1px solid #ffddca;border-radius:30px}.cp-article-kicker i{width:5px;height:5px;border-radius:50%;background:#ff9a69}.cp-article-hero h1{max-width:1020px;font-size:clamp(36px,5.2vw,66px);line-height:1.08;letter-spacing:-.045em;font-weight:800;margin:0 0 20px;color:#10213a}.cp-article-subtitle{max-width:850px;color:#596b82;font-size:19px;line-height:1.7;margin:0 0 25px}.cp-article-byline{display:flex;align-items:center;gap:12px;flex-wrap:wrap;color:#64748b;font-size:13px}.cp-author-avatar{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:#10213a;color:#fff;font-weight:800}.cp-author-name{color:#10213a;font-weight:700}.cp-meta-dot{width:4px;height:4px;background:#ff8b54;border-radius:50%}.cp-share-link{border:0;background:transparent;color:#f15b20;font-weight:700;cursor:pointer;margin-left:auto}.cp-article-cover{margin-top:36px;border-radius:22px;overflow:hidden;box-shadow:0 24px 60px rgba(16,33,58,.15);background:#e9eef5;max-height:560px}.cp-article-cover img{display:block;width:100%;height:auto;max-height:560px;object-fit:cover}.cp-article-main{padding-top:64px;padding-bottom:76px}.cp-article-grid{display:grid;grid-template-columns:minmax(0,1fr) 310px;gap:64px;align-items:start}.cp-article-body{min-width:0;max-width:850px}.cp-article-introline{display:flex;gap:15px;align-items:center;padding:20px 22px;margin-bottom:32px;border:1px solid #e7edf5;border-radius:14px;background:linear-gradient(110deg,#f7f9fc,#fff)}.cp-intro-mark{flex:0 0 38px;height:38px;display:grid;place-items:center;background:#10213a;color:#fff;border-radius:11px;font-weight:800}.cp-article-introline p{margin:0;color:#52627a;font-size:14px;line-height:1.6}.cp-article-html{color:#34445a;font-size:16px;line-height:1.85;overflow-wrap:anywhere}.cp-article-html h2{font-size:clamp(25px,3vw,34px);line-height:1.2;letter-spacing:-.025em;color:#10213a;font-weight:800;margin:54px 0 18px;scroll-margin-top:120px}.cp-article-html h3{font-size:22px;line-height:1.35;color:#10213a;font-weight:750;margin:34px 0 13px;scroll-margin-top:120px}.cp-article-html h4{font-size:18px;color:#10213a;margin:26px 0 10px}.cp-article-html p{margin:0 0 18px}.cp-article-html a{color:#e95b20;text-decoration:underline;text-underline-offset:3px}.cp-article-html ul,.cp-article-html ol{padding-left:24px;margin:0 0 24px}.cp-article-html li{padding-left:4px;margin:7px 0}.cp-article-html blockquote{margin:28px 0;padding:22px 26px;border-left:4px solid #ff641f;background:#fff5ef;border-radius:0 12px 12px 0;color:#24364d}.cp-article-html img{max-width:100%;height:auto;border-radius:14px}.cp-article-html figure{margin:28px 0}.cp-article-html table{width:100%;border-collapse:collapse;min-width:560px;font-size:14px}.cp-article-html th{background:#10213a;color:#fff;text-align:left}.cp-article-html th,.cp-article-html td{padding:13px 15px;border:1px solid #e4eaf1}.cp-article-html .tw,.cp-article-html .fig-scroll{max-width:100%;overflow-x:auto}.cp-article-html .callout,.cp-article-html .cta{padding:24px;border:1px solid #ffd7c4;background:#fff7f2;border-radius:16px;margin:26px 0}.cp-article-html .btn{display:inline-flex;padding:12px 18px;background:#ff641f;color:white;border-radius:9px;text-decoration:none;font-weight:700}.cp-article-sidebar{position:sticky;top:110px}.cp-article-toc{padding:24px;border:1px solid #e5ebf3;border-radius:16px;background:#fff;box-shadow:0 12px 34px rgba(16,33,58,.055)}.cp-sidebar-eyebrow{display:block;color:#f15e22;font-size:10px;font-weight:800;letter-spacing:.14em}.cp-article-toc h2{font-size:21px;font-weight:800;margin:8px 0 17px}.cp-article-toc nav{display:flex;flex-direction:column;gap:4px;max-height:55vh;overflow:auto}.cp-article-toc nav a{display:flex;gap:10px;align-items:flex-start;padding:9px 10px;border-radius:8px;color:#64748b;font-size:13px;line-height:1.45}.cp-article-toc nav a span{color:#a0aaba;font-size:10px;font-weight:800;padding-top:2px}.cp-article-toc nav a.is-active{background:#fff1e9;color:#10213a;font-weight:700}.cp-article-toc nav a.is-active span{color:#f15e22}.cp-article-cta{margin-top:18px;padding:23px;border-radius:16px;background:#10213a;color:white;position:relative;overflow:hidden}.cp-article-cta:after{content:"";position:absolute;width:180px;height:180px;border:1px solid rgba(255,255,255,.12);border-radius:50%;right:-85px;top:-80px}.cp-article-cta>span{font-size:9px;font-weight:800;letter-spacing:.13em;color:#ff9a69}.cp-article-cta h3{font-size:22px;line-height:1.25;color:#fff;margin:13px 0}.cp-article-cta p{font-size:13px;line-height:1.65;color:#c6d0df}.cp-article-cta a{display:inline-flex;gap:14px;align-items:center;color:white;background:#ff641f;padding:11px 14px;border-radius:8px;font-size:12px;font-weight:800}.cp-article-tags{display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin:36px 0}.cp-article-tags strong{font-size:13px}.cp-article-tags span{padding:7px 11px;border-radius:30px;background:#f1f4f8;color:#596b82;font-size:11px}.cp-article-author-card{display:flex;gap:18px;padding:24px;border:1px solid #e5ebf3;border-radius:16px;background:#f8fafc;margin:36px 0}.cp-author-avatar-large{width:52px;height:52px;flex:0 0 52px;font-size:20px}.cp-article-author-card small{font-size:9px;letter-spacing:.12em;color:#f15e22;font-weight:800}.cp-article-author-card h3{font-size:18px;margin:5px 0}.cp-article-author-card p{font-size:13px;color:#64748b;margin:0;line-height:1.6}.cp-article-nextprev{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:28px}.cp-article-nextprev a{padding:17px;border:1px solid #e5ebf3;border-radius:12px;display:flex;flex-direction:column;gap:8px}.cp-article-nextprev small{font-size:9px;color:#f15e22;font-weight:800;letter-spacing:.1em}.cp-article-nextprev strong{font-size:13px;line-height:1.5;color:#10213a}.cp-related-section{padding:70px 0;background:#f5f7fa}.cp-related-heading{display:flex;align-items:end;justify-content:space-between;margin-bottom:25px}.cp-related-heading h2{font-size:34px;font-weight:800;margin:7px 0 0}.cp-related-heading>a{color:#f15e22;font-weight:700;font-size:13px}.cp-related-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}.cp-related-card{padding:12px 12px 20px;background:white;border:1px solid #e5ebf3;border-radius:15px;transition:transform .25s,box-shadow .25s}.cp-related-card:hover{transform:translateY(-5px);box-shadow:0 16px 35px rgba(16,33,58,.09)}.cp-related-image{height:180px;overflow:hidden;border-radius:10px;background:#e9eef5;margin-bottom:17px}.cp-related-image img{width:100%;height:100%;object-fit:cover}.cp-related-card>span{color:#f15e22;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.08em}.cp-related-card h3{font-size:18px;line-height:1.4;margin:9px 0 15px;color:#10213a}.cp-related-card small{color:#7b8798;font-size:11px}.cp-related-card small b{float:right;color:#f15e22}@media(max-width:991px){.cp-article-grid{grid-template-columns:1fr;gap:35px}.cp-article-body{max-width:none}.cp-article-sidebar{position:static;display:grid;grid-template-columns:1fr 1fr;gap:16px}.cp-article-cta{margin-top:0}.cp-article-toc nav{max-height:300px}}@media(max-width:767px){.cp-article-hero{padding:28px 0 38px}.cp-article-breadcrumb{margin-bottom:28px}.cp-article-subtitle{font-size:16px}.cp-article-cover{margin-top:25px;border-radius:14px}.cp-article-main{padding-top:38px;padding-bottom:48px}.cp-article-sidebar{grid-template-columns:1fr}.cp-related-grid{grid-template-columns:1fr}.cp-related-heading{align-items:flex-start;gap:15px;flex-direction:column}.cp-article-nextprev{grid-template-columns:1fr}.cp-article-introline{align-items:flex-start;padding:16px}.cp-article-html{font-size:15px}.cp-article-html h2{margin-top:40px}.cp-share-link{margin-left:0}}
`;

export default BlogDetailsModern;
