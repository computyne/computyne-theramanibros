
"use client";

import getHtmlStringData from "@/libs/getHtmlStringData";
import cleanFragmentLinks from "@/libs/cleanFragmentLinks";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const defaultTocItems = [
    { id: "what-is-resume-processing", label: "What Is Resume Processing?" },
    { id: "evaluation-criteria", label: "Evaluation Criteria" },
    { id: "top-services", label: "Top 7 Compared" },
    { id: "comparison-table", label: "Comparison Table" },
    { id: "why-computyne", label: "Why Computyne" },
    { id: "pricing", label: "Pricing Breakdown" },
    { id: "who-needs-it", label: "Who Needs It" },
    { id: "faq", label: "FAQ" },
];

/* =========================================
   FALLBACK RECENT BLOGS
   Used when parent does not pass allBlogs
========================================= */

const fallbackRecentBlogs = [
    {
        slug: "time-recruiters-waste-on-cv-formatting",
        title: "How Much Time Do Recruiters Waste on CV Formatting? (UK and Australia)",
        smallImg: "/images/orgBlogs/main/manage-ecommerce-product-catalog-thumb1.webp",
        smallImgAlt: "CV formatting services",
        category: "Resume Formatting",
        date: "26 Nov 2026",
    },
    {
        slug: "manage-ecommerce-product-catalog",
        title: "How to Manage 10,000+ Ecommerce Products Without Losing Catalog Accuracy",
        smallImg: "/images/orgBlogs/main/manage-ecommerce-product-catalog-thumb1.webp",
        smallImgAlt: "Ecommerce catalog management",
        category: "Ecommerce",
        date: "22 Oct 2026",
    },
    {
        slug: "freight-invoice-audit-checklist",
        title: "Freight Invoice Audit Checklist: 12 Billing Errors to Catch Before You Pay",
        smallImg: "/images/orgBlogs/main/logistics-freight-invoice-audit-checklist-blog-1.png",
        smallImgAlt: "Freight invoice audit",
        category: "Freight Invoice Audit",
        date: "20 Oct 2026",
    },
    {
        slug: "invoice-processing-outsourcing-month-end-close",
        title: "Invoice Processing Outsourcing: How to Fix Month-End Close Invoice Delays",
        smallImg: "/images/orgBlogs/main/invoice-processing-outsourcing-month-end-close-thumb.webp",
        smallImgAlt: "Invoice processing outsourcing",
        category: "Invoice Process",
        date: "17 Sep 2026",
    },
    {
        slug: "ecommerce-invoice-processing",
        title: "How to Process Thousands of eCommerce Vendor Invoices Without Overwhelming Your AP Team",
        smallImg: "/images/orgBlogs/main/outsource-ecommerce-invoice-processing.webp",
        smallImgAlt: "Ecommerce invoice processing",
        category: "Invoice Process",
        date: "03 Sep 2026",
    },
];

/* =========================================
   READING TIME
========================================= */

const calculateReadTime = (content) => {
    if (!content) return "1 min read";

    const text = content
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;|&#160;/gi, " ")
        .replace(/&amp;/gi, "&")
        .replace(/&lt;/gi, "<")
        .replace(/&gt;/gi, ">")
        .trim();

    const wordCount = text.split(/\s+/).filter(Boolean).length;

    return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
};

/* =========================================
   BLOG DETAILS COMPONENT
========================================= */

const BlogDetailsModern = ({ currentItem, allBlogs = [] }) => {

    const {
        title,
        subtitle,
        author = "By: Computyne",
        date,
        category,
        img,
        tags = [],
    } = currentItem || {};

    const tocItems = currentItem?.toc?.length
        ? currentItem.toc
        : defaultTocItems;

    const pathname = usePathname();
    const slug = pathname.split("/").filter(Boolean).pop();

    const [htmlString, setHtmlString] = useState("");
    const [activeSection, setActiveSection] = useState(tocItems[0]?.id);

    const readTime = calculateReadTime(htmlString);

    /* =========================================
       LOAD BLOG CONTENT
    ========================================= */

    useEffect(() => {
        if (!slug) return;

        let isMounted = true;

        setHtmlString("");

        getHtmlStringData(slug)
            .then((data) => {
                if (isMounted) {
                    setHtmlString(data || "<p>Content not found</p>");
                }
            })
            .catch((error) => {
                console.error("Error loading blog content:", error);

                if (isMounted) {
                    setHtmlString("<p>Content not found</p>");
                }
            });

        return () => {
            isMounted = false;
        };
    }, [slug]);

    /* =========================================
       REFRESH LAYOUT
    ========================================= */

    useEffect(() => {
        if (!htmlString) return;

        window.dispatchEvent(new Event("resize"));
    }, [htmlString]);

    /* =========================================
       ACTIVE TABLE OF CONTENTS
    ========================================= */

    useEffect(() => {
        if (!htmlString) return;

        const getActiveSection = () => {
            const scrollPosition = window.scrollY + 180;

            const sectionPositions = tocItems
                .map(({ id }) => {
                    const section = document.getElementById(id);

                    return section
                        ? { id, top: section.offsetTop }
                        : null;
                })
                .filter(Boolean);

            const currentSection = sectionPositions
                .filter(({ top }) => top <= scrollPosition)
                .at(-1);

            setActiveSection(
                currentSection?.id || tocItems[0]?.id
            );
        };

        getActiveSection();

        window.addEventListener("scroll", getActiveSection, {
            passive: true,
        });

        window.addEventListener("resize", getActiveSection);

        return () => {
            window.removeEventListener("scroll", getActiveSection);
            window.removeEventListener("resize", getActiveSection);
        };
    }, [htmlString, tocItems]);

    /* =========================================
       RECENT BLOG DATA

       Use parent data when provided.
       Otherwise use the built-in fallback.
    ========================================= */

    const recentBlogSource =
        Array.isArray(allBlogs) && allBlogs.length > 0
            ? allBlogs
            : fallbackRecentBlogs;

    const recentBlogs = recentBlogSource
        .filter((blog) => blog?.slug && blog.slug !== slug)
        .slice(0, 2);

    /* =========================================
       RENDER
    ========================================= */

    return (
        <div className="modern-blog-details">

            <style>{recentBlogsStyles}</style>

            {/* BLOG HERO */}

            <section className="modern-blog-hero">
                <div className="container">

                    <div className="modern-blog-breadcrumb">
                        <Link href="/blog">Blog</Link>
                        <span>/</span>
                        <span>{category}</span>
                    </div>

                    <div className="modern-blog-title-grid">
                        <div>

                            <h1>{title}</h1>

                            {subtitle ? <p>{subtitle}</p> : null}

                            <div className="modern-blog-meta">

                                <div className="modern-blog-author">
                                    <span>C</span>

                                    <div>
                                        <strong>
                                            {author.replace("By:", "").trim()}
                                        </strong>

                                        <small>Content Marketing Team</small>
                                    </div>
                                </div>

                                <span>{date}</span>
                                <span>{readTime}</span>

                            </div>

                        </div>
                    </div>

                    {img && (
                        <div className="modern-blog-featured-image">
                            <Image
                                src={img}
                                alt={title || "Blog image"}
                                width={1280}
                                height={560}
                                priority
                                style={{
                                    width: "100%",
                                    height: "auto",
                                }}
                            />
                        </div>
                    )}

                </div>
            </section>

            {/* BLOG CONTENT */}

            <section className="modern-blog-content-section">
                <div className="container">

                    <div className="modern-blog-layout">

                        <article
                            className="modern-blog-content"
                            dangerouslySetInnerHTML={{
                                  __html: cleanFragmentLinks(htmlString),
                            }}
                        />

                        {/* SIDEBAR */}

                        <aside className="modern-blog-aside">
                            <div className="modern-blog-aside-inner">

                                {/* TABLE OF CONTENTS */}

                                <div className="modern-blog-toc">

                                    <h3>In this article</h3>

                                    <nav>
                                        {tocItems.map(
                                            ({ id, label }, idx) => (
                                                <a
                                                    key={id}
                                                    href="."
                                                    data-scroll-target={id}
                                                    className={
                                                        activeSection === id
                                                            ? "active"
                                                            : ""
                                                    }
                                                >
                                                    <span>
                                                        {String(idx + 1).padStart(2, "0")}
                                                    </span>

                                                    {label}
                                                </a>
                                            )
                                        )}
                                    </nav>

                                </div>

                                {/* RECENT BLOGS */}

                                <div className="modern-blog-recent">

                                    <h3>Recent Blogs</h3>

                                    <div className="modern-blog-recent-list">

                                        {recentBlogs.map((blog) => (
                                            <Link
                                                href={`/blog/${blog.slug}`}
                                                key={blog.slug}
                                                className="modern-blog-recent-item"
                                            >

                                                {blog.smallImg && (
                                                    <div className="modern-blog-recent-image">
                                                        <Image
                                                            src={blog.smallImg}
                                                            alt={
                                                                blog.smallImgAlt ||
                                                                blog.title ||
                                                                "Recent blog"
                                                            }
                                                            width={100}
                                                            height={80}
                                                        />
                                                    </div>
                                                )}

                                                <div className="modern-blog-recent-info">

                                                    {blog.category && (
                                                        <small>
                                                            {blog.category}
                                                        </small>
                                                    )}

                                                    <h4>{blog.title}</h4>

                                                    {blog.date && (
                                                        <span>
                                                            {blog.date}
                                                        </span>
                                                    )}

                                                </div>

                                            </Link>
                                        ))}

                                        {recentBlogs.length === 0 && (
                                            <p className="modern-blog-recent-empty">
                                                No recent blogs available.
                                            </p>
                                        )}

                                    </div>

                                </div>

                            </div>
                        </aside>

                    </div>

                    {/* BLOG TAGS */}

                    {tags?.length > 0 && (
                        <div className="modern-blog-tags">
                            {tags.map((tag) => (
                                <Link href="/blog" key={tag}>
                                    {tag}
                                </Link>
                            ))}
                        </div>
                    )}

                </div>
            </section>

        </div>
    );
};

export default BlogDetailsModern;

/* =========================================
   RECENT BLOGS CSS
   Embedded in this JS file
========================================= */

const recentBlogsStyles = `
.modern-blog-recent {
    margin-top: 30px;
    padding-top: 26px;
    border-top: 1px solid #e5e7eb;
}

.modern-blog-recent h3 {
    font-size: 20px;
    font-weight: 700;
    color: #10213a;
    margin-bottom: 20px;
    line-height: 1.4;
}

.modern-blog-recent-list {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.modern-blog-recent-item {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    text-decoration: none !important;
    padding: 12px;
    border: 1px solid #edf0f4;
    border-radius: 12px;
    background: #ffffff;
    transition: all 0.3s ease;
}

.modern-blog-recent-item:hover {
    border-color: #f47b20;
    box-shadow: 0 6px 20px rgba(16, 33, 58, 0.08);
    transform: translateY(-2px);
}

.modern-blog-recent-image {
    flex: 0 0 100px;
    width: 100px;
    height: 85px;
    overflow: hidden;
    border-radius: 8px;
    background: #f3f5f8;
}

.modern-blog-recent-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.4s ease;
}

.modern-blog-recent-item:hover
.modern-blog-recent-image img {
    transform: scale(1.05);
}

.modern-blog-recent-info {
    flex: 1;
    min-width: 0;
}

.modern-blog-recent-info small {
    display: inline-block;
    color: #f47b20;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 6px;
}

.modern-blog-recent-info h4 {
    color: #10213a;
    font-size: 14px;
    line-height: 1.5;
    font-weight: 700;
    margin: 0 0 8px;
    transition: color 0.3s ease;
}

.modern-blog-recent-item:hover
.modern-blog-recent-info h4 {
    color: #f47b20;
}

.modern-blog-recent-info span {
    display: block;
    color: #7b8492;
    font-size: 12px;
    line-height: 1.5;
}

.modern-blog-recent-empty {
    color: #64748b;
    font-size: 14px;
}

@media (max-width: 991px) {
    .modern-blog-recent-item {
        gap: 12px;
    }

    .modern-blog-recent-image {
        flex: 0 0 90px;
        width: 90px;
        height: 75px;
    }
}

@media (max-width: 575px) {
    .modern-blog-recent h3 {
        font-size: 18px;
    }

    .modern-blog-recent-item {
        padding: 10px;
    }

    .modern-blog-recent-image {
        flex: 0 0 85px;
        width: 85px;
        height: 72px;
    }

    .modern-blog-recent-info h4 {
        font-size: 13px;
    }
}
`;
