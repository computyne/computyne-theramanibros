"use client";

import { useEffect, useState } from "react";

const shortLabel = (title = "") => {
  if (/objective|overview|background/i.test(title)) return "Overview";
  if (/challenge|problem/i.test(title)) return "Challenges";
  if (/solution|approach/i.test(title)) return "Solutions";
  if (/result|impact|outcome/i.test(title)) return "Results";
  if (/why\s+.*computyne|why\s+choose|why\s+work/i.test(title)) return "Why Computyne";
  return title.length > 18 ? `${title.slice(0, 17).trimEnd()}…` : title;
};

export default function SectionNav({ sections = [] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id || "");

  useEffect(() => {
    if (!sections.length) return;
    const nodes = sections.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (!nodes.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sections]);

  if (!sections.length) return null;

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  };

  return (
    <nav className="cs-sectionNav" aria-label="Case study sections">
      <div className="cs-sectionNavInner">
        <div className="cs-sectionNavLinks">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.id)}
              className={activeId === section.id ? "is-active" : undefined}
              aria-current={activeId === section.id ? "location" : undefined}
              title={section.title}
            >
              {shortLabel(section.title)}
            </button>
          ))}
          <button
            type="button"
            className="cs-navQuote"
            data-scroll-target="quote-request"
            data-quote-intent="quote"
          >
            Get Free Quote <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
