"use client";
import InsightCard from "@/components/shared/blogs/InsightCard";
import Link from "next/link";
import { useMemo, useState } from "react";
import "./BlogLibrary.css";
import "./BlogLandingHero.css";

function HeroIcon({ kind }) {
  const paths = { book: <><path d="M12 7v14M3 5c4-2 7-1 9 2 2-3 5-4 9-2v14c-4-2-7-1-9 2-2-3-5-4-9-2z"/></>, layers: <><path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/></>, workflow: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6h7v8M6 10v7h8"/></>, chart: <><path d="M3 3v18h18M7 15l5-5 4 3 5-7M16 6h5v5"/></> };
  return <span className="bl-libraryIcon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[kind]}</svg></span>;
}

const dateValue = (value) => {
  if (!value) return 0;
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
};

export default function BlogLandingPage({ blogs = [] }) {
  const categories = useMemo(() => ["All insights", ...[...new Set(blogs.map((b) => b.category).filter(Boolean))].sort((a,b) => blogs.filter(x=>x.category===b).length - blogs.filter(x=>x.category===a).length || a.localeCompare(b))], [blogs]);
  const [category, setCategory] = useState("All insights");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [shown, setShown] = useState(5);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = blogs.filter((b) => {
      const inCategory = category === "All insights" || b.category === category;
      const inSearch = !q || [b.title, b.subtitle, b.category, b.topic, ...(b.tags || [])].filter(Boolean).join(" ").toLowerCase().includes(q);
      return inCategory && inSearch;
    });
    return [...result].sort((a, b) => sort === "newest" ? dateValue(b.date2 || b.date) - dateValue(a.date2 || a.date) : 0);
  }, [blogs, category, query, sort]);
  const cards = filtered.slice(0, shown);
  const [expanded, setExpanded] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const counts = useMemo(() => blogs.reduce((acc, b) => { acc[b.category] = (acc[b.category] || 0) + 1; return acc; }, Object.create(null)), [blogs]);
  const reset = () => { setQuery(""); setCategory("All insights"); setSort("newest"); setShown(5); };

  return <div className="bl-page">
    <section className="bl-hero bl-libraryHero">
      <div className="bl-contours" aria-hidden="true"><i/><i/><i/></div>
      <div className="bl-container">
        <nav className="bl-libraryCrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><span aria-current="page">Blog</span></nav>
        <div className="bl-heroGrid bl-libraryHeroGrid">
          <div className="bl-libraryIntro">
            <div className="bl-eyebrow">COMPUTYNE KNOWLEDGE CENTRE</div>
            <h1>Data, AI &amp; outsourcing insights <span>for better decisions.</span></h1>
            <p>Practical guidance for teams managing data operations, document workflows, ecommerce catalogs and business processes at scale.</p>
            <div className="bl-libraryTopics">{["Data operations", "Document workflows", "Ecommerce", "Process improvement"].map(topic => <span key={topic}>{topic}</span>)}</div>
            <button type="button" className="bl-libraryButton" onClick={()=>document.getElementById("insight-library")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}>Explore all insights <span aria-hidden="true">↓</span></button>
          </div>
          <div className="bl-libraryTiles" aria-label="Knowledge centre highlights">
            <div className="bl-libraryTile"><HeroIcon kind="book"/><strong>{blogs.length}</strong><span>Expert articles</span></div>
            <div className="bl-libraryTile"><HeroIcon kind="layers"/><strong>{categories.length - 1}</strong><span>Insight categories</span></div>
            <div className="bl-libraryTile"><HeroIcon kind="workflow"/><strong>Workflows</strong><span>Practical process guides</span></div>
            <div className="bl-libraryTile"><HeroIcon kind="chart"/><strong>Data &amp; AI</strong><span>Business operations insights</span></div>
          </div>
        </div>
      </div>
    </section>
    <section className="bl-trustStrip" aria-label="Trust and accreditation"><div className="bl-container bl-trustItems">
      {["BBB Accredited", "ISO 27001", "GDPR Compliant", "Clutch Top 100", "GoodFirms Verified", "TrustPilot 4.9★"].map(label => <span key={label}><i aria-hidden="true">✓</i>{label}</span>)}
    </div></section>
    <section className="bl-library bl-libraryV31" id="insight-library"><div className="bl-container bl-libraryLayout">
      <div className="bl-libraryMain">
        <div className="bl-sectionHead bl-libraryHead"><div><span className="bl-kicker">EXPLORE THE LIBRARY</span><h2>Insights for better operations</h2><p>Search by business challenge, service or topic.</p></div></div>
        <div className="bl-grid bl-fiveGrid" id="insight-results">{cards.map(b => <InsightCard key={b.slug} blog={b}/>)}</div>
        {!filtered.length && <div className="bl-empty"><h3>No matching articles</h3><p>Try a different keyword or category.</p><button onClick={reset}>Clear filters</button></div>}
        {filtered.length > 0 && <div className="bl-load bl-fiveLoad"><small role="status">Showing {cards.length} of {filtered.length} insights</small><progress value={cards.length} max={filtered.length} aria-label="Insights displayed"/>{cards.length < filtered.length && <button type="button" aria-controls="insight-results" onClick={()=>setShown(n=>n+5)}>Explore More Insights <span aria-hidden="true">↓</span></button>}</div>}
      </div>
      <aside className="bl-librarySidebar" aria-label="Article filters">
        <button type="button" className="bl-mobileFilters" aria-expanded={filtersOpen} onClick={()=>setFiltersOpen(v=>!v)}>Search and filter insights <span>{filtersOpen ? "−" : "+"}</span></button>
        <div className={`bl-sidebarBody ${filtersOpen ? "is-open" : ""}`}>
          <form className="bl-sideSearch" role="search" onSubmit={e=>{e.preventDefault();setShown(5);}}><input type="search" value={query} onChange={e=>{setQuery(e.target.value);setShown(5);}} placeholder="Search articles and topics..." aria-label="Search articles"/><button type="submit">SEARCH</button></form>
          <h3>Filter by insight</h3>
          <div className="bl-sideCategories">{(expanded ? categories : categories.filter((c,i)=>i<10 || c===category)).map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>{setCategory(c);setShown(5);}}><span>{c}</span><span>{c==="All insights" ? blogs.length : counts[c]}</span></button>)}</div>
          {categories.length>10 && <button type="button" className="bl-showCategories" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded ? "Show less" : `Show more (${categories.filter((c,i)=>i>=10 && c!==category).length})`} <span>{expanded ? "−" : "+"}</span></button>}
          <label className="bl-sideSort">Sort by<select value={sort} onChange={e=>{setSort(e.target.value);setShown(5);}}><option value="newest">Newest first</option><option value="relevance">Original order</option></select></label>
          <div className="bl-sideResults" role="status"><b>{filtered.length}</b> {filtered.length===1?"article":"articles"} found</div>
          {(query || category!=="All insights" || sort!=="newest") && <button className="bl-sideReset" type="button" onClick={reset}>Clear filters</button>}
        </div>
      </aside>
    </div><noscript><div className="bl-container"><h2>All articles</h2><ul>{blogs.map(b=><li key={b.slug}><Link href={`/blog/${b.slug}`}>{b.title}</Link></li>)}</ul></div></noscript></section>
  </div>;
}
