"use client";

import { useRef, useState } from "react";
import s from "./forms.module.css";

const groups = [
  { label: "Service & scope", indices: [0, 1, 2] },
  { label: "Capture & quality", indices: [3, 6, 7] },
  { label: "Security & delivery", indices: [4, 5, 8] },
  { label: "Pricing & onboarding", indices: [9, 10, 11] },
];

export default function FormsFaq({ items }) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  function select(index, focus = false) {
    if (index < 0 || index >= groups.length) return;
    setActive(index);
    if (focus) {
      tabs.current[index]?.focus({ preventScroll: true });
      tabs.current[index]?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: "auto",
      });
    }
  }
  function move(event, index) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    let next;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = groups.length - 1;
    else if (event.key === "ArrowRight") next = (index + 1) % groups.length;
    else if (event.key === "ArrowLeft")
      next = (index + groups.length - 1) % groups.length;
    else return;
    event.preventDefault();
    select(next, true);
  }
  return (
    <div className={s.faqTabs} data-forms-faq>
      <div
        className={s.faqTabList}
        role="tablist"
        aria-label="FAQ categories"
        aria-orientation="horizontal"
        data-forms-faq-tabs
      >
        {groups.map((group, i) => (
          <button
            key={group.label}
            type="button"
            role="tab"
            id={`forms-faq-tab-${i}`}
            aria-controls={`forms-faq-panel-${i}`}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            onClick={() => select(i)}
            onKeyDown={(event) => move(event, i)}
          >
            {group.label}
          </button>
        ))}
      </div>
      {groups.map((group, i) => (
        <div
          key={group.label}
          className={s.faqPanel}
          id={`forms-faq-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`forms-faq-tab-${i}`}
          hidden={active !== i}
          tabIndex={active === i ? 0 : -1}
          data-forms-faq-panel
        >
          <span className={s.faqGroupLabel}>
            {group.label} / {group.indices.length} questions
          </span>
          <div className={s.faqList}>
            {group.indices.map((index, j) => (
              <details
                className={s.faqItem}
                key={items[index].question}
                name={`forms-faq-group-${i}`}
                open={j === 0 ? true : undefined}
              >
                <summary>
                  <h3>{items[index].question}</h3>
                  <i className={s.faqPlus} aria-hidden="true" />
                </summary>
                <p>{items[index].answer}</p>
              </details>
            ))}
          </div>
        </div>
      ))}
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>[data-forms-faq] [data-forms-faq-tabs]{display:none!important}[data-forms-faq-panel][hidden]{display:block!important}</style>",
        }}
      />
    </div>
  );
}
