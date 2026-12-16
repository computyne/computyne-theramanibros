"use client";

import { useEffect, useMemo, useState } from "react";
import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import BackToTop from "@/components/shared/others/BackToTop";
import {StudyCard} from "./StoryCover";
import story from "./story.module.css";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import s from "./listing.module.css";
import CaseHero from "./CaseHero";

const enquiry = {
  sourcePage: "/case-studies",
  service: "Data, BPO & AI services",
  title: "Discuss a similar project.",
  intro: "Tell us which case study caught your interest and what you would like to achieve.",
  intents: [
    { value: "quote", label: "Request pricing" },
    { value: "consult", label: "Discuss a project" },
  ],
  messagePlaceholder: "Describe the work, expected volumes and when you would like to start.",
};

export default function CaseStudiesClient({ cases, faqs }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => { setVisibleCount(6); }, [filter, search]);

  // Filters and counts come from the data
  const industries = useMemo(() => [...new Set(cases.map((c) => c.industry))].sort(), [cases]);
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cases.filter(
      (c) =>
        (filter === "All" || c.industry === filter) &&
        `${c.title} ${c.desc} ${c.service || ""} ${c.industry} ${c.location} ${c.categories.join(" ")}`.toLowerCase().includes(q)
    );
  }, [cases, filter, search]);

  return (
    <>
      <a className="cs-skipLink" href="#main-content" data-scroll-target="main-content">Skip to main content</a>
      <Header />
      <main id="main-content" className="cs-page cs-listing">
        <CaseHero studies={cases.filter(c => c.illustration)} />

        <section id="cases" className={story.library}>
          <div className={story.wrap}>
            <div className={story.tools}>
              <div>
                <h2>Explore the projects</h2>
                <span className={story.count} aria-live="polite">Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} case studies</span>
              </div>
              <div className={story.filters}>
                <label>
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
                  </svg>
                  <input type="search" value={search} onChange={e=>setSearch(e.target.value)}
                    placeholder="Search case studies" aria-label="Search case studies" autoComplete="off"/>
                </label>
                <select aria-label="Filter by industry" value={filter} onChange={e=>setFilter(e.target.value)}>
                  <option value="All">All industries</option>
                  {industries.map(f=><option key={f} value={f}>{f}</option>)}
                </select>
              </div>
            </div>
            <div className={story.cards}>
              {filtered.map((c, index) => (
                <StudyCard key={c.slug} item={c} hidden={index >= visibleCount}/>
              ))}
            </div>
            {filtered.length === 0 && <div className="cs-empty">No case studies match your search. Try another keyword or category.</div>}
            {filtered.length > visibleCount && (
              <button className={`${s.action} ${s.loadMore}`} type="button" onClick={() => setVisibleCount((count) => Math.min(count + 6, filtered.length))}>
                Load More Case Studies <span aria-hidden="true">↓</span>
              </button>
            )}
          </div>
        </section>
        <section className={s.faq} id="faq" aria-labelledby="case-faq-title">
          <div className={`cs-container ${s.faqLayout}`}>
            <div className={s.faqIntro}>
              <div className={s.fileDrawing} aria-hidden="true"><i/><b/></div>
              <h2 id="case-faq-title">Frequently Asked Questions</h2>
            </div>
            <div className={s.answers}>
              {faqs.map(({question, answer}) => (
                <details key={question}>
                  <summary>{question}<span aria-hidden="true"/></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <ServiceQuoteForm id="quote-request" config={enquiry}/>
      </main>
      <div className="cs-footerFix"><Footer /></div>
      <BackToTop />
    </>
  );
}
