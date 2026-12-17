import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { notFound } from "next/navigation";
import { getBlogs, getBlogBySlug, getBlogContent } from "@/libs/articleContent";
import BlogArticle from "@/components/layout/main/BlogArticle";
import BlogJsonLd from "@/components/shared/blogs/BlogJsonLd";
import {articleMetadata,articleGraph} from "@/libs/articleSeo";
import "../blog.css";
import "../../case-studies/caseStudies.css";

export const dynamicParams=false;
export function generateStaticParams(){return getBlogs().map(({slug})=>({slug}));}
export async function generateMetadata({params}){const {slug}=await params;const item=getBlogBySlug(slug);if(!item)notFound();return articleMetadata(item);}
export default async function BlogDetails({params}){const {slug}=await params;const item=getBlogBySlug(slug);if(!item)notFound();return <><BlogJsonLd data={articleGraph(item,getBlogContent(slug))}/><Header/><main id="main-content" className="cs-page bl-shell"><BlogArticle item={item}/></main><div className="cs-footerFix"><Footer/></div><BackToTop/></>;}
