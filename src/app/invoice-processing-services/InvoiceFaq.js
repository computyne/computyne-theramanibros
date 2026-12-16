"use client";

import { useRef, useState } from "react";
import s from "./invoice.module.css";

// All question/answer pairs remain in the server HTML. Native details work
// without JavaScript; the category tabs enhance the existing disclosure controls.
export default function InvoiceFaq({ items }) {
  const groups = [...new Set(items.map((item) => item.group))];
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
    <div className={s.faqTabs} data-invoice-faq>
      <div
        className={s.faqTabList}
        role="tablist"
        aria-label="FAQ categories"
        aria-orientation="horizontal"
        data-invoice-faq-tabs
      >
        {groups.map((group, index) => (
          <button
            type="button"
            role="tab"
            id={`invoice-faq-tab-${index}`}
            aria-controls={`invoice-faq-panel-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            key={group}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            onClick={() => select(index)}
            onKeyDown={(event) => move(event, index)}
          >
            {group}
          </button>
        ))}
      </div>
      {groups.map((group, index) => {
        const questions = items.filter((item) => item.group === group);
        return (
          <div
            key={group}
            id={`invoice-faq-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`invoice-faq-tab-${index}`}
            hidden={active !== index}
            tabIndex={active === index ? 0 : -1}
            className={s.faqPanel}
            data-invoice-faq-panel
          >
            <span className={s.faqGroupLabel}>
              {group} / {questions.length} questions
            </span>
            <div className={s.faqList}>
              {questions.map((item, questionIndex) => (
                <details
                  key={item.title}
                  name={`invoice-faq-group-${index}`}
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
            "<style>[data-invoice-faq] [data-invoice-faq-tabs]{display:none!important}[data-invoice-faq] [data-invoice-faq-panel][hidden]{display:block!important}</style>",
        }}
      />
    </div>
  );
}
