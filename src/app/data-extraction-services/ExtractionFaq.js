"use client";

import React from "react";
import s from "./design.module.css";

const groups = [
  { label: "Service & scope", indices: [0, 1, 2, 7] },
  { label: "Quality & security", indices: [3, 4, 8] },
  { label: "Delivery & formats", indices: [5, 6, 9] },
  { label: "Pricing & pilot", indices: [10, 11] },
];

export default class ExtractionFaq extends React.Component {
  constructor(props) {
    super(props);
    this.state = { active: 0 };
    this.tabs = [];
  }
  select(index, focus = false) {
    if (index < 0 || index >= groups.length) return;
    this.setState({ active: index }, () => {
      if (focus) {
        this.tabs[index]?.focus({ preventScroll: true });
        this.tabs[index]?.scrollIntoView({
          block: "nearest",
          inline: "nearest",
          behavior: "auto",
        });
      }
    });
  }
  move(event, index) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    let next;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = groups.length - 1;
    else if (event.key === "ArrowRight") next = (index + 1) % groups.length;
    else if (event.key === "ArrowLeft")
      next = (index + groups.length - 1) % groups.length;
    else return;
    event.preventDefault();
    this.select(next, true);
  }
  render() {
    const { items } = this.props,
      { active } = this.state;
    return (
      <div className={s.faqTabs} data-extraction-faq>
        <div
          className={s.faqTabList}
          role="tablist"
          aria-label="FAQ categories"
          aria-orientation="horizontal"
          data-extraction-faq-tabs
        >
          {groups.map((group, i) => (
            <button
              key={group.label}
              type="button"
              role="tab"
              id={`extraction-faq-tab-${i}`}
              aria-controls={`extraction-faq-panel-${i}`}
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              ref={(el) => {
                this.tabs[i] = el;
              }}
              onClick={() => this.select(i)}
              onKeyDown={(event) => this.move(event, i)}
            >
              {group.label}
            </button>
          ))}
        </div>
        {groups.map((group, i) => (
          <div
            key={group.label}
            className={s.faqPanel}
            id={`extraction-faq-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`extraction-faq-tab-${i}`}
            hidden={active !== i}
            tabIndex={active === i ? 0 : -1}
            data-extraction-faq-panel
          >
            <span className={s.faqGroupLabel}>
              {group.label} / {group.indices.length} questions
            </span>
            <div className={s.faqList}>
              {group.indices.map((index, j) => (
                <details
                  className={s.faqItem}
                  key={items[index].question}
                  name={`extraction-faq-group-${i}`}
                  open={j === 0 ? true : undefined}
                >
                  <summary>
                    <h3>{items[index].question}</h3>
                    <span className={s.faqPlus} aria-hidden="true" />
                  </summary>
                  <p>{items[index].answer}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<style>[data-extraction-faq-tabs]{display:none!important}[data-extraction-faq-panel][hidden]{display:block!important}[data-extraction-faq-panel]+[data-extraction-faq-panel]{margin-top:28px}</style>`,
          }}
        />
      </div>
    );
  }
}
