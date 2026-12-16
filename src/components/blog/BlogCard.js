import Link from "next/link";
import CoverImage from "@/components/blog/CoverImage";

/** Article card used on the listing page and in "Related insights". No hooks or handlers here. */
export default function BlogCard({ blog, variant = "default", priority = false }) {
  const image = blog.smallImg || blog.img;
  const featured = variant === "featured";
  const Heading = featured ? "h2" : "h3";
  return (
    <article className={`bl-card${featured ? " bl-card--featured" : ""}`}>
      <Link href={`/blog/${blog.slug}`} className="bl-cardLink" aria-label={blog.title}>
        <CoverImage
          src={featured ? blog.img || image : image}
          alt={blog.imgAlt || blog.title}
          label={blog.category}
          priority={priority}
        />
        <div className="bl-cardBody">
          <span className="bl-category">{blog.category}</span>
          <Heading>{blog.title}</Heading>
          <p>{blog.subtitle}</p>
          <div className="bl-cardMeta">
            <time dateTime={blog.datePublished}>{blog.date}</time>
            <i aria-hidden="true" />
            <span>{blog.readTime}</span>
            <b aria-hidden="true">Read →</b>
          </div>
        </div>
      </Link>
    </article>
  );
}
