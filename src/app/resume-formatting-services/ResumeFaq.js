"use client";
import { useState, useRef } from "react";
import v from "./design.module.css";
export default function ResumeFaq({ items }) {
  const groups = [0, 1, 2, 3];
  const labels = [
    "Service & scope",
    "Quality & security",
    "Delivery & technology",
    "Pricing & pilot",
  ];
  const [active, setActive] = useState(0),
    tabs = useRef([]);
  function select(i, focus = false) {
    if (i < 0 || i >= groups.length) return;
    setActive(i);
    if (focus) {
      tabs.current[i]?.focus({ preventScroll: true });
      tabs.current[i]?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: "auto",
      });
    }
  }
  function move(e, i) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const n = groups.length;
    let j =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? n - 1
          : e.key === "ArrowRight"
            ? (i + 1) % n
            : e.key === "ArrowLeft"
              ? (i + n - 1) % n
              : null;
    if (j !== null) {
      e.preventDefault();
      select(j, true);
    }
  }
  return (
    <div className={v.faqTabs} data-resume-faq>
      <div
        className={v.faqTabList}
        data-resume-faq-tabs
        role="tablist"
        aria-label="FAQ categories"
        aria-orientation="horizontal"
      >
        {groups.map((g, i) => (
          <button
            type="button"
            role="tab"
            id={`resume-faq-tab-${i}`}
            aria-controls={`resume-faq-panel-${i}`}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            key={g}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            onClick={() => select(i)}
            onKeyDown={(e) => move(e, i)}
          >
            {labels[i]}
          </button>
        ))}
      </div>
      {groups.map((g, i) => {
        const questions = items.filter((x) => x.group === g);
        return (
          <div
            key={g}
            id={`resume-faq-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`resume-faq-tab-${i}`}
            hidden={active !== i}
            tabIndex={active === i ? 0 : -1}
            className={v.faqPanel}
            data-resume-faq-panel
          >
            <span className={v.faqGroupLabel}>
              {labels[i]} / {questions.length} questions
            </span>
            <div className={v.faqList}>
              {questions.map((x, j) => (
                <details
                  key={x.title}
                  name={`resume-faq-group-${i}`}
                  open={j === 0 ? true : undefined}
                  className={v.faqItem}
                >
                  <summary>
                    <span>{x.title}</span>
                    <i className={v.faqPlus} aria-hidden="true" />
                  </summary>
                  <p>{x.text}</p>
                </details>
              ))}
            </div>
          </div>
        );
      })}
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>[data-resume-faq-tabs]{display:none!important}[data-resume-faq-panel][hidden]{display:block!important}[data-resume-faq-panel]{margin-bottom:1.5rem}</style>",
        }}
      />
    </div>
  );
}
