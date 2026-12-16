import Link from "next/link";
import BlogImage from "./BlogImage";
import GuideArtwork from "./GuideArtwork";
import "./InsightCard.css";

function tone(category = "") {
  if (/freight/i.test(category)) return "logistics";
  if (/invoice|finance/i.test(category)) return "finance";
  if (/resume|virtual assistant/i.test(category)) return "people";
  if (/estate/i.test(category)) return "property";
  if (/ecommerce/i.test(category)) return "commerce";
  return "data";
}
export default function InsightCard({ blog: b }) {
  const alt = b.smallImgAlt || b.imgAlt || b.title;
  return (
    <Link href={`/blog/${b.slug}`} aria-label={b.title} data-guide={b.guide} className={`bl-insightCard bl-tone-${tone(b.topic || b.category || "")}`}>
      <div className="bl-insightPhoto">
        {b.guide ? <GuideArtwork item={b} compact/> : <BlogImage key={b.smallImg || b.img} src={b.smallImg || b.img} alt={alt} />}
      </div>
      <div className="bl-insightContent">
        <span className="bl-insightCategory">{b.category || "Business insights"}</span>
        <h3 className="bl-insightTitle">{b.title}</h3>
        {b.date && <span className="bl-insightDate">{b.date}</span>}
      </div>
    </Link>
  );
}
