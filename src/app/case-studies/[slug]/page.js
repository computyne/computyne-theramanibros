import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import BackToTop from "@/components/shared/others/BackToTop";
import { getAllCaseStudies, getCaseStudyBySlug, getRelatedCaseStudies } from "@/libs/caseStudies";
import { detailMetadata, detailSchema } from "@/libs/caseStudySeo";
import CaseCard from "../CaseCard";
import CaseFaq from "../CaseFaq";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import CaseVisual from "../CaseVisual";
import SectionNav from "../SectionNav";
import JsonLd from "../JsonLd";
import ProjectStory from "../ProjectStory";
import "../caseStudies.css";

// Unknown slugs return a real 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCaseStudies().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = getCaseStudyBySlug(slug);
  return item ? detailMetadata(item) : {};
}

const serviceName = (s) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const item = getCaseStudyBySlug(slug);
  if (!item) notFound();
  const related = getRelatedCaseStudies(item);

  return (
    <>
      <a className="cs-skipLink" href="#main-content" data-scroll-target="main-content">Skip to main content</a>
      <JsonLd data={detailSchema(item)} />
      <Header />
      <main id="main-content" className="cs-page" style={{ "--accent": item.theme.accent, "--soft": item.theme.soft }}>
        {item.story ? <ProjectStory item={item} related={related}/> : <>
        <section className="cs-hero cs-detailHero">
          <div className="cs-container cs-heroGrid">
            <div>
              <nav className="cs-crumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link><span>›</span>
                <Link href="/case-studies">Case Studies</Link><span>›</span>
                <b>{item.industry}</b>
              </nav>
              <div className="cs-tags">{item.categories.map((c) => <span key={c}>{c}</span>)}</div>
              <h1>{item.title}</h1>
              <div className="cs-heroBtns">
                <Link href="/contact-us" className="cs-primary" data-scroll-target="get-a-quote" data-quote-intent="consult">Discuss a Similar Project ↗</Link>
                <Link href="/case-studies" className="cs-secondary">‹ All Case Studies</Link>
              </div>
            </div>
            <div className="cs-banner">
              {item.banner && <img src={encodeURI(item.banner)} alt={item.imageAlt} width={870} height={450} fetchPriority="high" />}
            </div>
          </div>
          <SectionNav sections={item.sections} />
        </section>

        <div className="cs-container cs-detailGrid">
          <aside className="cs-aside">
            {item.profile.length > 0 && (
              <div className="cs-panel">
                <h2>Client Profile</h2>
                <dl>
                  {item.profile.map((p) => (
                    <div key={p.label}><dt>{p.label}</dt><dd>{p.value}</dd></div>
                  ))}
                </dl>
              </div>
            )}
            {item.services.length > 0 && (
              <div className="cs-panel cs-toc">
                <h2>Related Services</h2>
                {item.services.map((s) => <Link key={s} href={`/${s}`}>{serviceName(s)} ↗</Link>)}
              </div>
            )}
          </aside>

          <article>
            <section className="cs-takeaways" aria-labelledby="takeaways">
              <h2 id="takeaways">Project Overview</h2>
              {item.brief && <p className="cs-brief">{item.brief}</p>}
            </section>
            {item.kpis.length > 0 && (
              <section className="cs-resultStrip" aria-label="Key results">
                <h2>Performance snapshot</h2>
                <div className="cs-resultGrid">
                  {item.kpis.map((k) => (
                    <div className="cs-resultItem" key={k.label}>
                      <strong>{k.value}{k.symbol}</strong>
                      <span>{k.label}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
            <CaseVisual item={item} />
            {item.sections.map((s) => (
              <section className="cs-block" id={s.id} key={s.id}>
                <h2 id={s.id + "-title"}>{s.title}</h2>
                {s.subLine && <p className="cs-subLine">{s.subLine}</p>}
                {/* HTML comes from your own casestudies.json */}
                <div className="cs-rich" dangerouslySetInnerHTML={{ __html: s.html }} />
              </section>
            ))}
            {item.quote && (
              <figure className="cs-quote">
                <blockquote>“{item.quote.text}”</blockquote>
                <figcaption>— {item.quote.by}</figcaption>
              </figure>
            )}
            <CaseFaq faqs={item.faqs} />
          </article>
        </div>

        {related.length > 0 && (
          <section className="cs-section cs-related">
            <div className="cs-container">
              <h2>Related Case Studies</h2>
              <div className="cs-cardGrid">
                {related.map((c) => <CaseCard item={c} key={c.slug} showDescription={false} />)}
              </div>
            </div>
          </section>
        )}
        </>}
        <ServiceQuoteForm
          id="quote-request"
          config={{
            sourcePage: `/case-studies/${item.slug}`,
            caseStudy: item.title,
            service: item.story?.service || (item.services.length ? serviceName(item.services[0]) : "Data, BPO & AI services"),
            title: item.story?.cta || "Discuss a similar project.",
            intro: "Tell us about your process, volumes and delivery requirements so we can scope the work for your team.",
          }}
        />
      </main>
      <div className="cs-footerFix"><Footer /></div>
      <BackToTop />
    </>
  );
}
