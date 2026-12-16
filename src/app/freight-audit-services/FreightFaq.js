"use client";

import { useRef, useState } from "react";
import s from "./design.module.css";

const labels = [
  "Service & scope",
  "Audit & controls",
  "Delivery & systems",
  "Pricing & pilot",
];

// All 10 question/answer pairs remain in the server HTML. Native details work
// without JavaScript; the category tabs enhance the existing disclosure controls.
export default function FreightFaq({ items }) {
  // Original numeric category order is preserved; items retain their source order.
  const groups = [0, 1, 2, 3];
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
    <div className={s.faqTabs} data-freight-faq>
      <div
        className={s.faqTabList}
        role="tablist"
        aria-label="FAQ categories"
        aria-orientation="horizontal"
        data-freight-faq-tabs
      >
        {groups.map((group, index) => (
          <button
            type="button"
            role="tab"
            id={`freight-faq-tab-${index}`}
            aria-controls={`freight-faq-panel-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            key={group}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            onClick={() => select(index)}
            onKeyDown={(event) => move(event, index)}
          >
            {labels[index]}
          </button>
        ))}
      </div>
      {groups.map((group, index) => {
        const questions = items.filter((item) => item.group === group);
        return (
          <div
            key={group}
            id={`freight-faq-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`freight-faq-tab-${index}`}
            hidden={active !== index}
            tabIndex={active === index ? 0 : -1}
            className={s.faqPanel}
            data-freight-faq-panel
          >
            <span className={s.faqGroupLabel}>
              {labels[index]} / {questions.length} questions
            </span>
            <div className={s.faqList}>
              {questions.map((item, questionIndex) => (
                <details
                  key={item.title}
                  name={`freight-faq-group-${index}`}
                  open={questionIndex === 0 ? true : undefined}
                  className={s.faqItem}
                >
                  <summary>
                    <span>{item.title}</span>
                    <i className={s.faqPlus} aria-hidden="true" />
                  </summary>
                  <p>{item.text}</p>
                </details>
              ))}
            </div>
          </div>
        );
      })}
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>[data-freight-faq] [data-freight-faq-tabs]{display:none!important}[data-freight-faq] [data-freight-faq-panel][hidden]{display:block!important}</style>",
        }}
      />
    </div>
  );
}
