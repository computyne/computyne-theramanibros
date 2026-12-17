import "../case-studies/caseStudies.css";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/shared/others/BackToTop";
import BlogLandingPage from "@/components/layout/main/BlogLandingPage";
import { getBlogs } from "@/libs/articleContent";
import "./blog.css";
import {listingGraph} from "@/libs/articleSeo";
import BlogJsonLd from "@/components/shared/blogs/BlogJsonLd";

const SITE = "https://www.computyne.com";
const title = "Data Operations, AI & Business Process Insights | Computyne";
const description = "Explore practical guidance on data processing, data quality, document automation, ecommerce catalog operations and business process outsourcing from Computyne.";
export const metadata = { metadataBase: new URL(SITE), title, description, alternates: { canonical: `${SITE}/blog`, types: {"application/rss+xml": `${SITE}/blog/rss.xml`} }, robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}}, keywords: ["data operations insights","data processing blog","data quality","document processing","business process outsourcing","ecommerce catalog management"], openGraph: { type:"website", url:`${SITE}/blog`, title, description, siteName:"Computyne", images:[{url:"/images/blog/knowledge-hero.webp",alt:"Abstract data network"}] }, twitter:{ card:"summary_large_image", title, description, images:["/images/blog/knowledge-hero.webp"] } };
const enquiry = {
  sourcePage: "/blog",
  service: "Data, BPO & AI services",
  title: "Tell us about your project.",
  intro: "Talk to Computyne about data services, business process outsourcing, AI workflows or a dedicated team.",
  intents: [
    { value: "quote", label: "Request pricing" },
    { value: "consult", label: "Discuss a project" },
  ],
  messagePlaceholder: "Describe the work, expected volumes and when you would like to start.",
};

export default function BlogPage() {
  const blogs = getBlogs();
  return <>
    <BlogJsonLd data={listingGraph(blogs, title, description)}/>
    <Header/>
    <main id="main-content" className="cs-page bl-shell">
      <BlogLandingPage blogs={blogs}/>
      <ServiceQuoteForm id="quote-request" config={enquiry}/>
    </main>
    <div className="cs-footerFix"><Footer/></div>
    <BackToTop/>
  </>;
}
